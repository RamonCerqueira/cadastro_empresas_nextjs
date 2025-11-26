export interface Empresa {
  codEmp: number;

  empresa?: string | null;
  razao?: string | null;
  endereco?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
  tel?: string | null;
  tel2?: string | null;
  cgc?: string | null;
  ie?: string | null;
  im?: string | null;
  observacao?: string | null;
  site?: string | null;
  eMail?: string | null;

  createdAt?: string;
  updatedAt?: string;
}
