import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  adapter: {
    provider: "sqlserver",
    url: "sqlserver://sa:!sandrolisboa#22@SRV-S\\SQL2019,6973;database=TESTE;encrypt=true;trustServerCertificate=true"
  }
});
