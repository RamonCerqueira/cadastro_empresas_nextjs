import { z } from 'zod';

/** CNPJ Schema */
const cnpjSchema = z
  .string()
  .regex(
    /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$|^\d{14}$/,
    'CNPJ deve estar no formato XX.XXX.XXX/XXXX-XX ou XXXXXXXXXXXXXX'
  );

/** Telefone */
const phoneSchema = z
  .string()
  .regex(
    /^\+?55?\s?\(?[0-9]{2}\)?\s?9?[0-9]{4}-?[0-9]{4}$|^\+?55?\s?\(?[0-9]{2}\)?\s?[0-9]{4}-?[0-9]{4}$/,
    'Telefone inválido'
  )
  .optional()
  .or(z.literal(''));

/** Empresa */
export const companySchema = z.object({
  cnpj: cnpjSchema,
  legalName: z
    .string()
    .min(3, 'Razão social deve ter pelo menos 3 caracteres')
    .max(255, 'Razão social não pode exceder 255 caracteres'),
  tradeName: z.string().max(255).optional().or(z.literal('')),
  industry: z.string().max(255).optional().or(z.literal('')),
  address: z.string().max(500).optional().or(z.literal('')),
  addressNumber: z.string().max(20).optional().or(z.literal('')),
  addressComplement: z.string().max(255).optional().or(z.literal('')),
  city: z.string().max(100).optional().or(z.literal('')),
  state: z
    .string()
    .length(2, 'Estado deve ter 2 caracteres')
    .optional()
    .or(z.literal('')),
  zipCode: z.string().max(10).optional().or(z.literal('')),
  phone: phoneSchema,
  phoneSecondary: phoneSchema,
  email: z.string().email().optional().or(z.literal('')),
  emailSecondary: z.string().email().optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
  isActive: z.boolean().default(true),
});

/** Busca */
export const companySearchSchema = z.object({
  query: z.string().optional(),
  cnpj: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  industry: z.string().optional(),
  isActive: z.boolean().optional(),
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().positive().max(100).default(10),
});

/** Contato */
export const companyContactSchema = z.object({
  name: z.string().min(3).max(255),
  contactType: z.enum(['gerente', 'vendedor', 'suporte', 'financeiro', 'outro']),
  email: z.string().email().optional().or(z.literal('')),
  phone: phoneSchema,
  position: z.string().max(100).optional().or(z.literal('')),
});

/** Login */
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

/** Registro */
export const registerSchema = z
  .object({
    name: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Senhas não conferem',
    path: ['confirmPassword'],
  });

/** Types */
export type Company = z.infer<typeof companySchema>;
export type CompanySearch = z.infer<typeof companySearchSchema>;
export type CompanyContact = z.infer<typeof companyContactSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
