import { z } from 'zod';

/** CNPJ (CGC) */
const cnpjSchema = z
  .string()
  .regex(
    /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$|^\d{14}$/,
    'CNPJ deve estar no formato XX.XXX.XXX/XXXX-XX ou XXXXXXXXXXXXXX'
  );

/** Telefone (Tel, Tel2, Tel3) */
const phoneSchema = z
  .string()
  .regex(
    /^\+?55?\s?\(?[0-9]{2}\)?\s?9?[0-9]{4}-?[0-9]{4}$|^\+?55?\s?\(?[0-9]{2}\)?\s?[0-9]{4}-?[0-9]{4}$/,
    'Telefone inválido'
  )
  .optional()
  .or(z.literal(''));

/**
 * 📌 SCHEMA PRINCIPAL DA EMPRESA
 * Campos em português, iguais ao Prisma.
 */
export const empresaSchema = z.object({
  CGC: cnpjSchema,                     // CNPJ
  Razao: z.string().min(3).max(255),   // Razão social
  Empresa: z.string().min(3).max(255), // Nome fantasia

  Endereco: z.string().max(255).optional().or(z.literal('')),
  Bairro: z.string().max(255).optional().or(z.literal('')),
  Cidade: z.string().max(100).optional().or(z.literal('')),
  Estado: z.string().length(2).optional().or(z.literal('')),
  CEP: z.string().max(10).optional().or(z.literal('')),
  Numero: z.string().max(20).optional().or(z.literal('')),
  Complemento: z.string().max(255).optional().or(z.literal('')),

  Tel: phoneSchema,
  Tel2: phoneSchema,
  Tel3: phoneSchema,

  EMail: z.string().email().optional().or(z.literal('')),

  Atividade: z.string().max(255).optional().or(z.literal('')),

  /** Inativa = varchar(1) — "0" ativo, "1" inativo */
  Inativa: z.enum(['0', '1']).default('0'),
  Site: z.string().url().optional().or(z.literal('')),
});

/**
 * 📌 SCHEMA DE BUSCA
 * Parâmetros em português, iguais aos da API.
 */
export const empresaSearchSchema = z.object({
  filtro: z.string().optional(),   // Razao, Empresa, CGC, Cidade
  cnpj: z.string().optional(),
  cidade: z.string().optional(),
  estado: z.string().optional(),
  atividade: z.string().optional(),

  ativo: z.boolean().optional(),   // convertida na API para Inativa = '0'/'1'

  pagina: z.number().int().positive().default(1),
  limite: z.number().int().positive().max(100).default(10),
});

/** Contato */
export const empresaContactSchema = z.object({
  nome: z.string().min(3).max(255),
  tipoContato: z.enum(['gerente', 'vendedor', 'suporte', 'financeiro', 'outro']),
  email: z.string().email().optional().or(z.literal('')),
  telefone: phoneSchema,
  cargo: z.string().max(100).optional().or(z.literal('')),
});

/** Login */
export const loginSchema = z.object({
  email: z.string().email(),
  senha: z.string().min(6),
});

/** Registro */
export const registerSchema = z
  .object({
    nome: z.string().min(3),
    email: z.string().email(),
    senha: z.string().min(6),
    confirmarSenha: z.string(),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: 'Senhas não conferem',
    path: ['confirmarSenha'],
  });

/** Types */
export type Empresa = z.infer<typeof empresaSchema>;
export type EmpresaSearch = z.infer<typeof empresaSearchSchema>;
export type EmpresaContact = z.infer<typeof empresaContactSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;