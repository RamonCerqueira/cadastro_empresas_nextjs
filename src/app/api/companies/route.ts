import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { companySchema, companySearchSchema } from '@/lib/validations';
import { paginatedResponse, errorResponse, successResponse } from '@/lib/api-response';
import { ZodError } from 'zod';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const pagina = parseInt(searchParams.get('pagina') || '1');
    const limite = parseInt(searchParams.get('limite') || '10');

    const filtro = searchParams.get('filtro');
    const cnpj = searchParams.get('cnpj');
    const cidade = searchParams.get('cidade');
    const estado = searchParams.get('estado');
    const atividade = searchParams.get('atividade');
    const ativo = searchParams.get('ativo');

    const params = companySearchSchema.parse({
      filtro,
      cnpj,
      cidade,
      estado,
      atividade,
      ativo: ativo ? ativo === 'true' : undefined,
      pagina,
      limite,
    });

    const where: any = {};

    // Filtro geral
    if (params.filtro) {
      where.OR = [
        { Razao: { contains: params.filtro, mode: 'insensitive' } },
        { Empresa: { contains: params.filtro, mode: 'insensitive' } },
        { CGC: { contains: params.filtro } },
        { Cidade: { contains: params.filtro, mode: 'insensitive' } },
      ];
    }

    if (params.cnpj) where.CGC = { contains: params.cnpj };
    if (params.cidade) where.Cidade = { contains: params.cidade, mode: 'insensitive' };
    if (params.estado) where.Estado = params.estado.toUpperCase();
    if (params.atividade) where.Atividade = { contains: params.atividade, mode: 'insensitive' };

    // Inativa → varchar(1)
    if (params.ativo !== undefined) {
      where.Inativa = params.ativo ? '0' : '1';
    }

    const total = await prisma.empresa.count({ where });

    const empresas = await prisma.empresa.findMany({
      where,
      skip: (params.pagina - 1) * params.limite,
      take: params.limite,
      orderBy: { CodEmp: 'desc' },
    });

    return NextResponse.json(
      paginatedResponse(
        empresas,
        params.pagina,
        params.limite,
        total,
        'Empresas listadas com sucesso'
      )
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Erro de validação', error.errors[0].message),
        { status: 400 }
      );
    }

    return NextResponse.json(
      errorResponse('Erro interno', 'Não foi possível listar as empresas'),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const dados = companySchema.parse(body);

    const existente = await prisma.empresa.findUnique({
      where: { CGC: dados.CGC },
    });

    if (existente) {
      return NextResponse.json(
        errorResponse('CNPJ já cadastrado', 'Este CNPJ já existe no sistema'),
        { status: 409 }
      );
    }

    const empresa = await prisma.empresa.create({
      data: dados,
    });

    return NextResponse.json(successResponse(empresa, 'Empresa criada com sucesso'), {
      status: 201,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Erro de validação', error.errors[0].message),
        { status: 400 }
      );
    }

    return NextResponse.json(
      errorResponse('Erro interno', 'Não foi possível criar a empresa'),
      { status: 500 }
    );
  }
}
