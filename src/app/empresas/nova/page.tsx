'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { empresaSchema, Empresa } from '@/lib/validations';
import { ZodError } from 'zod';

export default function NovaEmpresaPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<Partial<Empresa>>({
    CGC: '',
    Empresa: '',
    Razao: '',
    Atividade: '',
    Endereco: '',
    Numero: '',
    Complemento: '',
    Bairro: '',
    Cidade: '',
    Estado: '',
    CEP: '',
    Tel: '',
    Tel2: '',
    EMail: '',
    Site: '',
    // não colocamos campos extras pesados por padrão; o schema vai preencher defaults
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? '1' : '0') : value,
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
      // Valida com o Zod (empresaSchema deve aceitar os nomes em português)
      const validated = empresaSchema.parse(formData);

      const response = await axios.post('/api/empresas', validated);

      if (response.data?.success) {
        router.push('/empresas');
      } else {
        setErrors({ submit: response.data?.error || 'Erro ao criar empresa' });
      }
    } catch (error: any) {
      if (error instanceof ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = String(err.path?.[0] ?? 'unknown');
          newErrors[path] = err.message;
        });
        setErrors(newErrors);
      } else if (axios.isAxiosError(error)) {
        setErrors({
          submit: error.response?.data?.error || 'Erro ao criar empresa',
        });
      } else {
        setErrors({ submit: 'Erro ao criar empresa' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Nova Empresa</h1>

      {errors.submit && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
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
                name="CGC"
                value={formData.CGC || ''}
                onChange={handleChange}
                placeholder="XX.XXX.XXX/XXXX-XX"
                className={`form-input ${errors.CGC ? 'border-red-500' : ''}`}
                required
              />
              {errors.cgc && (
                <p className="text-red-500 text-sm mt-1">{errors.cgc}</p>
              )}
            </div>

            <div>
              <label className="form-label">Razão Social *</label>
              <input
                type="text"
                name="Razao"
                value={formData.Razao || ''}
                onChange={handleChange}
                placeholder="Razão social"
                className={`form-input ${errors.Razao ? 'border-red-500' : ''}`}
                required
              />
              {errors.Razao && (
                <p className="text-red-500 text-sm mt-1">{errors.Razao}</p>
              )}
            </div>

            <div>
              <label className="form-label">Nome Fantasia</label>
              <input
                type="text"
                name="Empresa"
                value={formData.Empresa || ''}
                onChange={handleChange}
                placeholder="Nome fantasia"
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
                placeholder="Ramo de atividade"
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

          <div className="space-y-4">
            <div>
              <label className="form-label">Endereço</label>
              <input
                type="text"
                name="Endereco"
                value={formData.Endereco || ''}
                onChange={handleChange}
                placeholder="Rua / Av."
                className="form-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="form-label">Número</label>
                <input
                  type="text"
                  name="Numero"
                  value={formData.Numero || ''}
                  onChange={handleChange}
                  placeholder="Nº"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Complemento</label>
                <input
                  type="text"
                  name="Complemento"
                  value={formData.Complemento || ''}
                  onChange={handleChange}
                  placeholder="Apto, sala"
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
                  name="Cidade"
                  value={formData.Cidade || ''}
                  onChange={handleChange}
                  placeholder="Cidade"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Estado</label>
                <input
                  type="text"
                  name="Estado"
                  value={formData.Estado || ''}
                  onChange={(e) =>
                    handleChange({
                      ...e,
                      target: {
                        ...e.target,
                        value: e.target.value.toUpperCase(),
                      },
                    } as unknown as React.ChangeEvent<HTMLInputElement>)
                  }
                  placeholder="UF"
                  maxLength={2}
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
                  placeholder="Bairro"
                  className="form-input"
                />
              </div>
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
                placeholder="(XX) XXXXX-XXXX"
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
                placeholder="(XX) XXXXX-XXXX"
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
                placeholder="email@exemplo.com"
                className={`form-input ${errors.EMail ? 'border-red-500' : ''}`}
              />
              {errors.EMail && (
                <p className="text-red-500 text-sm mt-1">{errors.EMail}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Website</label>
              <input
                type="url"
                name="Site"
                value={formData.Site || ''}
                onChange={handleChange}
                placeholder="https://example.com"
                className="form-input"
              />
            </div>
          </div>
        </fieldset>

        {/* Ações */}
        <div className="flex gap-4 pt-6 border-t">
          <button
            type="submit"
            disabled={submitting}
            onClick={handleSubmit}
            className="btn btn-primary flex-1 disabled:opacity-50"
          >
            {submitting ? 'Cadastrando...' : 'Cadastrar'}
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