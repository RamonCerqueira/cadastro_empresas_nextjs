"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { Company } from "@/lib/validations";

interface CompanyWithUser extends Company {
  id: number;
  user?: {
    id: number;
    name?: string;
    email?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

interface PaginatedData {
  success: boolean;
  data: CompanyWithUser[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export default function EmpresasPage() {
  const [companies, setCompanies] = useState<CompanyWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterState, setFilterState] = useState("");
  const [filterCity, setFilterCity] = useState("");

  // Carregar empresas
  useEffect(() => {
    loadCompanies();
  }, [page, searchQuery, filterState, filterCity]);

  const loadCompanies = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: "10",
        ...(searchQuery && { query: searchQuery }),
        ...(filterState && { state: filterState }),
        ...(filterCity && { city: filterCity }),
      });

      const response = await axios.get<PaginatedData>(
        `/api/companies?${params}`
      );

      if (response.data.success) {
        setCompanies(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch (err) {
      setError("Erro ao carregar empresas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja deletar esta empresa?")) return;

    try {
      await axios.delete(`/api/companies/${id}`);
      setCompanies(companies.filter((c) => c.id !== id));
    } catch (err) {
      setError("Erro ao deletar empresa");
      console.error(err);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    loadCompanies();
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setFilterState("");
    setFilterCity("");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Empresas</h1>

        <Link href="/empresas/nova" className="btn btn-primary">
          + Nova Empresa
        </Link>
      </div>

      {/* Filtros */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Filtros</h3>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="form-label">Buscar</label>
              <input
                type="text"
                placeholder="Nome, CNPJ ou cidade"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Estado</label>
              <input
                type="text"
                placeholder="UF"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value.toUpperCase())}
                maxLength={2}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Cidade</label>
              <input
                type="text"
                placeholder="Cidade"
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="flex items-end gap-2">
              <button type="submit" className="btn btn-primary flex-1">
                Buscar
              </button>

              <button
                type="button"
                onClick={handleClearFilters}
                className="btn btn-secondary flex-1"
              >
                Limpar
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Erro */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Tabela */}
      <div className="card overflow-x-auto">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Carregando...</div>
        ) : companies.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Nenhuma empresa encontrada
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Razão Social</th>
                <th>CNPJ</th>
                <th>Localização</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {companies.map((company) => (
                <tr key={company.id}>
                  <td className="font-medium">{company.legalName}</td>
                  <td>{company.cnpj}</td>
                  <td>
                    {company.city}, {company.state}
                  </td>
                  <td>{company.phone || "-"}</td>
                  <td>{company.email || "-"}</td>

                  <td className="flex gap-2">
                    <Link
                      href={`/empresas/${company.id}`}
                      className="btn btn-sm bg-blue-500 text-white hover:bg-blue-600"
                    >
                      Ver
                    </Link>

                    <Link
                      href={`/empresas/${company.id}/editar`}
                      className="btn btn-sm bg-yellow-500 text-white hover:bg-yellow-600"
                    >
                      Editar
                    </Link>

                    <button
                      onClick={() => handleDelete(company.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Deletar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="btn btn-secondary disabled:opacity-50"
          >
            ← Anterior
          </button>

          <span className="text-gray-700">
            Página {page} de {totalPages}
          </span>

          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="btn btn-secondary disabled:opacity-50"
          >
            Próxima →
          </button>
        </div>
      )}
    </div>
  );
}
