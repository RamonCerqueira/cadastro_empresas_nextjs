import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { companySchema, companySearchSchema } from '@/lib/validations';
import { paginatedResponse, errorResponse, successResponse } from '@/lib/api-response';
import { ZodError } from 'zod';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '10');
    const query = searchParams.get('query');
    const cnpj = searchParams.get('cnpj');
    const city = searchParams.get('city');
    const state = searchParams.get('state');
    const industry = searchParams.get('industry');
    const isActive = searchParams.get('isActive');

    const validatedParams = companySearchSchema.parse({
      query,
      cnpj,
      city,
      state,
      industry,
      isActive: isActive ? isActive === 'true' : undefined,
      page,
      pageSize,
    });

    const where: any = {};

    if (query) {
      where.OR = [
        { legalName: { contains: query, mode: 'insensitive' } },
        { tradeName: { contains: query, mode: 'insensitive' } },
        { cnpj: { contains: query } },
        { city: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (cnpj) where.cnpj = { contains: cnpj };
    if (city) where.city = { contains: city, mode: 'insensitive' };
    if (state) where.state = state.toUpperCase();
    if (industry) where.industry = { contains: industry, mode: 'insensitive' };
    if (validatedParams.isActive !== undefined) where.isActive = validatedParams.isActive;

    const total = await prisma.company.count({ where });

    const companies = await prisma.company.findMany({
      where,
      skip: (validatedParams.page - 1) * validatedParams.pageSize,
      take: validatedParams.pageSize,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      paginatedResponse(
        companies,
        validatedParams.page,
        validatedParams.pageSize,
        total,
        'Empresas listadas com sucesso'
      )
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Validação falhou', error.errors[0].message),
        { status: 400 }
      );
    }

    console.error('Erro ao listar empresas:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível listar as empresas'),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = companySchema.parse(body);

    const existingCompany = await prisma.company.findUnique({
      where: { cnpj: validatedData.cnpj },
    });

    if (existingCompany) {
      return NextResponse.json(
        errorResponse('CNPJ já cadastrado', 'Este CNPJ já existe no sistema'),
        { status: 409 }
      );
    }

    const company = await prisma.company.create({
      data: {
        ...validatedData,
        userId: 1, // Substituir com userId do usuário autenticado
      },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    return NextResponse.json(successResponse(company, 'Empresa criada com sucesso'), {
      status: 201,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Validação falhou', error.errors[0].message),
        { status: 400 }
      );
    }

    console.error('Erro ao criar empresa:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível criar a empresa'),
      { status: 500 }
    );
  }
}
