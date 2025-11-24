'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { companySchema, Company } from '@/lib/validations';
import { ZodError } from 'zod';

export default function EditarEmpresaPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<Partial<Company>>({
    cnpj: '',
    legalName: '',
    tradeName: '',
    industry: '',
    address: '',
    addressNumber: '',
    addressComplement: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    phoneSecondary: '',
    email: '',
    emailSecondary: '',
    website: '',
    isActive: true,
  });

  // Carregar dados da empresa
  useEffect(() => {
    if (!id) return;
    loadCompany();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadCompany = async () => {
    setLoading(true);

    try {
      const response = await axios.get(`/api/companies/${id}`);
      if (response.data?.success) {
        setFormData(response.data.data || {});
      } else {
        console.error('Resposta inválida ao carregar empresa', response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar empresa:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    try {
      const validatedData = companySchema.parse(formData);
      const response = await axios.put(`/api/companies/${id}`, validatedData);

      if (response.data?.success) {
        router.push(`/empresas/${id}`);
      } else {
        setErrors({ submit: response.data?.error || 'Erro desconhecido' });
      }
    } catch (error) {
      if (error instanceof ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = (err.path?.[0] as string) || 'unknown';
          newErrors[path] = err.message;
        });
        setErrors(newErrors);
      } else if (axios.isAxiosError(error)) {
        setErrors({ submit: error.response?.data?.error || 'Erro ao atualizar empresa' });
      } else {
        setErrors({ submit: 'Erro ao atualizar empresa' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Empresa</h1>

      {errors.submit && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        {/* Informações Básicas */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">Informações Básicas</legend>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">CNPJ *</label>
              <input
                type="text"
                name="cnpj"
                value={formData.cnpj || ''}
                onChange={handleChange}
                placeholder="XX.XXX.XXX/XXXX-XX"
                className={`form-input ${errors.cnpj ? 'border-red-500' : ''}`}
                required
              />
              {errors.cnpj && <p className="text-red-500 text-sm mt-1">{errors.cnpj}</p>}
            </div>

            <div>
              <label className="form-label">Razão Social *</label>
              <input
                type="text"
                name="legalName"
                value={formData.legalName || ''}
                onChange={handleChange}
                placeholder="Nome oficial"
                className={`form-input ${errors.legalName ? 'border-red-500' : ''}`}
                required
              />
              {errors.legalName && <p className="text-red-500 text-sm mt-1">{errors.legalName}</p>}
            </div>

            <div>
              <label className="form-label">Nome Fantasia</label>
              <input
                type="text"
                name="tradeName"
                value={formData.tradeName || ''}
                onChange={handleChange}
                placeholder="Nome comercial"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Ramo de Atividade</label>
              <input
                type="text"
                name="industry"
                value={formData.industry || ''}
                onChange={handleChange}
                placeholder="Ex: Comércio"
                className="form-input"
              />
            </div>
          </div>
        </fieldset>

        {/* Endereço */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">Endereço</legend>

          <div className="space-y-4">
            <div>
              <label className="form-label">Rua/Avenida</label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                placeholder="Nome da rua"
                className="form-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="form-label">Número</label>
                <input
                  type="text"
                  name="addressNumber"
                  value={formData.addressNumber || ''}
                  onChange={handleChange}
                  placeholder="Nº"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Complemento</label>
                <input
                  type="text"
                  name="addressComplement"
                  value={formData.addressComplement || ''}
                  onChange={handleChange}
                  placeholder="Apto, sala"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">CEP</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode || ''}
                  onChange={handleChange}
                  placeholder="XXXXX-XXX"
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="form-label">Cidade</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleChange}
                  placeholder="Cidade"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Estado</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state || ''}
                  onChange={(e) =>
                    handleChange({
                      ...e,
                      target: {
                        ...e.target,
                        value: e.target.value.toUpperCase(),
                      },
                    })
                  }
                  placeholder="UF"
                  maxLength={2}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        </fieldset>

        {/* Contato */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">Contato</legend>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Telefone Principal</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
                placeholder="(XX) XXXXX-XXXX"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Telefone Secundário</label>
              <input
                type="tel"
                name="phoneSecondary"
                value={formData.phoneSecondary || ''}
                onChange={handleChange}
                placeholder="(XX) XXXXX-XXXX"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Email Principal</label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleChange}
                placeholder="email@example.com"
                className={`form-input ${errors.email ? 'border-red-500' : ''}`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="form-label">Email Secundário</label>
              <input
                type="email"
                name="emailSecondary"
                value={formData.emailSecondary || ''}
                onChange={handleChange}
                placeholder="email2@example.com"
                className={`form-input ${errors.emailSecondary ? 'border-red-500' : ''}`}
              />
              {errors.emailSecondary && (
                <p className="text-red-500 text-sm mt-1">{errors.emailSecondary}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Website</label>
              <input
                type="url"
                name="website"
                value={formData.website || ''}
                onChange={handleChange}
                placeholder="https://www.example.com"
                className="form-input"
              />
            </div>
          </div>
        </fieldset>

        {/* Status */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">Status</legend>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive || false}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <span className="text-gray-700">Empresa Ativa</span>
          </label>
        </fieldset>

        {/* Botões */}
        <div className="flex gap-4 pt-6 border-t">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary flex-1 disabled:opacity-50"
          >
            {submitting ? 'Salvando...' : 'Salvar Alterações'}
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="btn btn-secondary flex-1"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
