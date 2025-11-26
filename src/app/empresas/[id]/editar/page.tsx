'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { empresaSchema, Empresa } from '@/lib/validations';
import { ZodError } from 'zod';

export default function EditarEmpresaPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<Partial<Empresa>>({
    CGC: '',
    Empresa: '',
    Razao: '',
    Atividade: '',
    Endereco: '',
    Bairro: '',
    Cidade: '',
    Estado: '',
    CEP: '',
    Tel: '',
    Tel2: '',
    EMail: '',
    Site: '',
  });

  // Carregar dados da empresa
  useEffect(() => {
    if (!id) return;
    loadCompany();
  }, [id]);

  const loadCompany = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/empresas/${id}`);
      if (response.data?.success) {
        setFormData(response.data.data);
      } else {
        console.error('Erro ao carregar empresa', response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar empresa:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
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
      const validated = empresaSchema.parse(formData);

      const response = await axios.put(`/api/empresas/${id}`, validated);
      if (response.data.success) {
        router.push(`/empresas/${id}`);
      } else {
        setErrors({ submit: response.data.error || 'Erro ao salvar' });
      }
    } catch (error: any) {
      if (error instanceof ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          newErrors[String(err.path[0])] = err.message;
        });
        setErrors(newErrors);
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
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Editar Empresa
      </h1>

      {errors.submit && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded mb-6">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">

        {/* Dados Básicos */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">
            Dados Básicos
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="form-label">CNPJ *</label>
              <input
                type="text"
                name="cgc"
                value={formData.CGC || ''}
                onChange={handleChange}
                className="form-input"
              />
              {errors.cgc && <p className="text-red-500 text-sm">{errors.cgc}</p>}
            </div>

            <div>
              <label className="form-label">Razão Social *</label>
              <input
                type="text"
                name="razao"
                value={formData.Razao || ''}
                onChange={handleChange}
                className="form-input"
              />
              {errors.Razao && (
                <p className="text-red-500 text-sm">{errors.Razao}</p>
              )}
            </div>

            <div>
              <label className="form-label">Nome Fantasia</label>
              <input
                type="text"
                name="Empresa"
                value={formData.Empresa || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Atividade</label>
              <input
                type="text"
                name="Atividade"
                value={formData.Atividade || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

          </div>
        </fieldset>

        {/* Endereço */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">
            Endereço
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="form-label">Endereço</label>
              <input
                type="text"
                name="Endereco"
                value={formData.Endereco || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Bairro</label>
              <input
                type="text"
                name="Bairro"
                value={formData.Bairro || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Cidade</label>
              <input
                type="text"
                name="Cidade"
                value={formData.Cidade || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Estado</label>
              <input
                type="text"
                name="Estado"
                maxLength={2}
                value={formData.Estado || ''}
                onChange={(e) =>
                  handleChange({
                    ...e,
                    target: {
                      ...e.target,
                      value: e.target.value.toUpperCase(),
                    },
                  })
                }
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">CEP</label>
              <input
                type="text"
                name="CEP"
                value={formData.CEP || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

          </div>
        </fieldset>

        {/* Contato */}
        <fieldset>
          <legend className="text-lg font-semibold mb-4 pb-2 border-b">
            Contato
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="form-label">Telefone</label>
              <input
                type="text"
                name="Tel"
                value={formData.Tel || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Telefone 2</label>
              <input
                type="text"
                name="Tel2"
                value={formData.Tel2 || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                name="EMail"
                value={formData.EMail || ''}
                onChange={handleChange}
                className="form-input"
              />
              {errors.EMail && (
                <p className="text-red-500 text-sm">{errors.eMail}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Website</label>
              <input
                type="url"
                name="Site"
                value={formData.Site || ''}
                onChange={handleChange}
                className="form-input"
              />
            </div>

          </div>
        </fieldset>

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
