'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { Empresa } from '@/types/empresa';

export default function EmpresaDetalhesPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [empresa, setEmpresa] = useState<Empresa | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    carregarEmpresa();
  }, [id]);

  const carregarEmpresa = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`/api/empresas/${id}`);
      if (response.data.success) {
        setEmpresa(response.data.data);
      } else {
        setError('Erro ao carregar empresa');
      }
    } catch (err) {
      setError('Erro ao carregar empresa');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  if (error || !empresa) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error || 'Empresa não encontrada'}</p>
        <Link href="/empresas" className="btn btn-primary">
          Voltar para Empresas
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Cabeçalho */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {empresa.razao || 'Sem Razão Social'}
          </h1>

          {empresa.empresa && (
            <p className="text-gray-600 mt-1">{empresa.empresa}</p>
          )}
        </div>

        <div className="flex gap-2">
          <Link
            href={`/empresas/${empresa.codEmp}/editar`}
            className="btn btn-primary"
          >
            Editar
          </Link>

          <Link href="/empresas" className="btn btn-secondary">
            Voltar
          </Link>
        </div>
      </div>

      {/* Informações Cadastrais */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Dados Cadastrais</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {empresa.cgc && (
            <div>
              <p className="text-gray-600 text-sm">CNPJ</p>
              <p className="font-medium">{empresa.cgc}</p>
            </div>
          )}

          {empresa.ie && (
            <div>
              <p className="text-gray-600 text-sm">Inscrição Estadual</p>
              <p className="font-medium">{empresa.ie}</p>
            </div>
          )}

          {empresa.im && (
            <div>
              <p className="text-gray-600 text-sm">Inscrição Municipal</p>
              <p className="font-medium">{empresa.im}</p>
            </div>
          )}
        </div>
      </div>

      {/* Endereço */}
      {(empresa.endereco ||
        empresa.cidade ||
        empresa.estado ||
        empresa.cep) && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Endereço</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {empresa.endereco && (
              <div>
                <p className="text-gray-600 text-sm">Endereço</p>
                <p className="font-medium">{empresa.endereco}</p>
              </div>
            )}

            {empresa.bairro && (
              <div>
                <p className="text-gray-600 text-sm">Bairro</p>
                <p className="font-medium">{empresa.bairro}</p>
              </div>
            )}

            {empresa.cidade && (
              <div>
                <p className="text-gray-600 text-sm">Cidade</p>
                <p className="font-medium">{empresa.cidade}</p>
              </div>
            )}

            {empresa.estado && (
              <div>
                <p className="text-gray-600 text-sm">Estado</p>
                <p className="font-medium">{empresa.estado}</p>
              </div>
            )}

            {empresa.cep && (
              <div>
                <p className="text-gray-600 text-sm">CEP</p>
                <p className="font-medium">{empresa.cep}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Contato */}
      {(empresa.tel ||
        empresa.tel2 ||
        empresa.eMail ||
        empresa.site) && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Contato</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {empresa.tel && (
              <div>
                <p className="text-gray-600 text-sm">Telefone Principal</p>
                <p className="font-medium">{empresa.tel}</p>
              </div>
            )}

            {empresa.tel2 && (
              <div>
                <p className="text-gray-600 text-sm">Telefone Secundário</p>
                <p className="font-medium">{empresa.tel2}</p>
              </div>
            )}

            {empresa.eMail && (
              <div>
                <p className="text-gray-600 text-sm">Email</p>
                <p className="font-medium">{empresa.eMail}</p>
              </div>
            )}

            {empresa.site && (
              <div className="md:col-span-2">
                <p className="text-gray-600 text-sm">Website</p>
                <a
                  href={empresa.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {empresa.site}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Datas */}
      <div className="card text-sm text-gray-600">
        <p>
          Criado em:{' '}
          {empresa.createdAt
            ? new Date(empresa.createdAt).toLocaleDateString('pt-BR')
            : '-'}
        </p>
        <p>
          Atualizado em:{' '}
          {empresa.updatedAt
            ? new Date(empresa.updatedAt).toLocaleDateString('pt-BR')
            : '-'}
        </p>
      </div>
    </div>
  );
}
