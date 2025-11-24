'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

interface Company {
  id: number;
  cnpj: string;
  legalName: string;
  tradeName?: string;
  industry?: string;
  address?: string;
  addressNumber?: string;
  addressComplement?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  phoneSecondary?: string;
  email?: string;
  emailSecondary?: string;
  website?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
  user?: {
    id: number;
    name?: string;
    email?: string;
  };
  contacts?: any[];
}

export default function EmpresaDetalhesPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCompany();
  }, [id]);

  const loadCompany = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`/api/companies/${id}`);
      if (response.data.success) {
        setCompany(response.data.data);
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

  if (error || !company) {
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
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{company.legalName}</h1>
          {company.tradeName && (
            <p className="text-gray-600 mt-1">{company.tradeName}</p>
          )}
        </div>

        <div className="flex gap-2">
          <Link href={`/empresas/${company.id}/editar`} className="btn btn-primary">
            Editar
          </Link>
          <Link href="/empresas" className="btn btn-secondary">
            Voltar
          </Link>
        </div>
      </div>

      {/* Status */}
      <div className="card">
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Status:</span>
          <span className={`badge ${company.isActive ? 'badge-success' : 'badge-danger'}`}>
            {company.isActive ? 'Ativa' : 'Inativa'}
          </span>
        </div>
      </div>

      {/* Informações Básicas */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Informações Básicas</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 text-sm">CNPJ</p>
            <p className="font-medium">{company.cnpj}</p>
          </div>

          {company.industry && (
            <div>
              <p className="text-gray-600 text-sm">Ramo de Atividade</p>
              <p className="font-medium">{company.industry}</p>
            </div>
          )}
        </div>
      </div>

      {/* Endereço */}
      {(company.address || company.city || company.state) && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Endereço</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {company.address && (
              <div>
                <p className="text-gray-600 text-sm">Rua/Avenida</p>
                <p className="font-medium">{company.address}</p>
              </div>
            )}

            {company.addressNumber && (
              <div>
                <p className="text-gray-600 text-sm">Número</p>
                <p className="font-medium">{company.addressNumber}</p>
              </div>
            )}

            {company.addressComplement && (
              <div>
                <p className="text-gray-600 text-sm">Complemento</p>
                <p className="font-medium">{company.addressComplement}</p>
              </div>
            )}

            {company.city && (
              <div>
                <p className="text-gray-600 text-sm">Cidade</p>
                <p className="font-medium">{company.city}</p>
              </div>
            )}

            {company.state && (
              <div>
                <p className="text-gray-600 text-sm">Estado</p>
                <p className="font-medium">{company.state}</p>
              </div>
            )}

            {company.zipCode && (
              <div>
                <p className="text-gray-600 text-sm">CEP</p>
                <p className="font-medium">{company.zipCode}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Contato */}
      {(company.phone || company.email || company.website) && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Contato</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {company.phone && (
              <div>
                <p className="text-gray-600 text-sm">Telefone Principal</p>
                <p className="font-medium">{company.phone}</p>
              </div>
            )}

            {company.phoneSecondary && (
              <div>
                <p className="text-gray-600 text-sm">Telefone Secundário</p>
                <p className="font-medium">{company.phoneSecondary}</p>
              </div>
            )}

            {company.email && (
              <div>
                <p className="text-gray-600 text-sm">Email Principal</p>
                <p className="font-medium">{company.email}</p>
              </div>
            )}

            {company.emailSecondary && (
              <div>
                <p className="text-gray-600 text-sm">Email Secundário</p>
                <p className="font-medium">{company.emailSecondary}</p>
              </div>
            )}

            {company.website && (
              <div className="md:col-span-2">
                <p className="text-gray-600 text-sm">Website</p>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {company.website}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Metadados */}
      <div className="card text-sm text-gray-600">
        <p>
          Criado em:{' '}
          {company.createdAt
            ? new Date(company.createdAt).toLocaleDateString('pt-BR')
            : '-'}
        </p>
        <p>
          Atualizado em:{' '}
          {company.updatedAt
            ? new Date(company.updatedAt).toLocaleDateString('pt-BR')
            : '-'}
        </p>
      </div>
    </div>
  );
}
