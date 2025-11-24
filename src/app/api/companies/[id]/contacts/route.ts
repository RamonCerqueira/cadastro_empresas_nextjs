import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { companyContactSchema } from '@/lib/validations';
import { errorResponse, successResponse } from '@/lib/api-response';
import { ZodError } from 'zod';

export async function GET(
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

    const company = await prisma.company.findUnique({
      where: { id },
    });
    if (!company) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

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

    const body = await request.json();
    const validatedData = companyContactSchema.parse(body);

    const company = await prisma.company.findUnique({
      where: { id },
    });
    if (!company) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    const contact = await prisma.companyContact.create({
      data: {
        ...validatedData,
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
