import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  adapter: {
    provider: "sqlserver",
    url: "sqlserver://Soft Line:4321@SRV-S\\SQL2019,6973;database=TESTE;encrypt=true;trustServerCertificate=true"
  }
});
