import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { companyContactSchema } from '@/lib/validations';
import { errorResponse, successResponse } from '@/lib/api-response';
import { ZodError } from 'zod';

// Buscar contatos de uma empresa
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);

    // Validação simples do ID
    if (isNaN(id)) {
      return NextResponse.json(
        errorResponse('ID inválido', 'O ID deve ser um número'),
        { status: 400 }
      );
    }

    // Verifica se a empresa existe
    const company = await prisma.company.findUnique({ where: { id } });
    if (!company) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    // Busca os contatos relacionados à empresa
    const contacts = await prisma.companyContact.findMany({
      where: { companyId: id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      successResponse(contacts, 'Contatos listados com sucesso')
    );

  } catch (error) {
    console.error('Erro ao listar contatos:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível listar os contatos'),
      { status: 500 }
    );
  }
}

// Criar contato para uma empresa
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);

    if (isNaN(id)) {
      return NextResponse.json(
        errorResponse('ID inválido', 'O ID deve ser um número'),
        { status: 400 }
      );
    }

    // Valida entrada com Zod
    const body = await request.json();
    const validatedData = companyContactSchema.parse(body);

    // Confirma que a empresa existe
    const company = await prisma.company.findUnique({ where: { id } });
    if (!company) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    // Criação do contato com campos em português
    const contact = await prisma.companyContact.create({
      data: {
        nome: validatedData.nome,
        tipoContato: validatedData.tipoContato,
        email: validatedData.email,
        telefone: validatedData.telefone,
        cargo: validatedData.cargo,
        companyId: id,
      },
    });

    return NextResponse.json(
      successResponse(contact, 'Contato criado com sucesso'),
      { status: 201 }
    );

  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Validação falhou', error.errors[0].message),
        { status: 400 }
      );
    }

    console.error('Erro ao criar contato:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível criar o contato'),
      { status: 500 }
    );
  }
}
