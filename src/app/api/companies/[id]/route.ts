import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { companySchema } from '@/lib/validations';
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
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        contacts: true,
      },
    });

    if (!company) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    return NextResponse.json(successResponse(company, 'Empresa obtida com sucesso'));
  } catch (error) {
    console.error('Erro ao obter empresa:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível obter a empresa'),
      { status: 500 }
    );
  }
}

export async function PUT(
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
    const validatedData = companySchema.parse(body);

    const existingCompany = await prisma.company.findUnique({ where: { id } });
    if (!existingCompany) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    if (validatedData.cnpj !== existingCompany.cnpj) {
      const duplicateCnpj = await prisma.company.findUnique({
        where: { cnpj: validatedData.cnpj },
      });
      if (duplicateCnpj) {
        return NextResponse.json(
          errorResponse('CNPJ já cadastrado', 'Este CNPJ já existe no sistema'),
          { status: 409 }
        );
      }
    }

    const updatedCompany = await prisma.company.update({
      where: { id },
      data: validatedData,
      include: {
        user: { select: { id: true, name: true, email: true } },
        contacts: true,
      },
    });

    return NextResponse.json(
      successResponse(updatedCompany, 'Empresa atualizada com sucesso')
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        errorResponse('Validação falhou', error.errors[0].message),
        { status: 400 }
      );
    }

    console.error('Erro ao atualizar empresa:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível atualizar a empresa'),
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    const existingCompany = await prisma.company.findUnique({ where: { id } });
    if (!existingCompany) {
      return NextResponse.json(
        errorResponse('Empresa não encontrada', 'A empresa solicitada não existe'),
        { status: 404 }
      );
    }

    await prisma.company.delete({ where: { id } });

    return NextResponse.json(successResponse(null, 'Empresa deletada com sucesso'));
  } catch (error) {
    console.error('Erro ao deletar empresa:', error);
    return NextResponse.json(
      errorResponse('Erro interno do servidor', 'Não foi possível deletar a empresa'),
      { status: 500 }
    );
  }
}
