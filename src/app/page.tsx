import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
        <h2 className="text-4xl font-bold mb-4">Bem-vindo ao Sistema de Cadastro</h2>

        <p className="text-lg mb-6">
          Gerencie suas empresas de forma simples e eficiente
        </p>

        <Link
          href="/empresas"
          className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold 
                     hover:bg-gray-100 transition"
        >
          Acessar Empresas
        </Link>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="text-3xl mb-4">📋</div>
          <h3 className="text-xl font-semibold mb-2">Cadastro Completo</h3>
          <p className="text-gray-600">
            Registre todas as informações da sua empresa de forma organizada
          </p>
        </div>

        <div className="card">
          <div className="text-3xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">Busca Avançada</h3>
          <p className="text-gray-600">
            Encontre empresas rapidamente com filtros por CNPJ, cidade, estado e mais
          </p>
        </div>

        <div className="card">
          <div className="text-3xl mb-4">👥</div>
          <h3 className="text-xl font-semibold mb-2">Contatos</h3>
          <p className="text-gray-600">
            Gerencie múltiplos contatos por empresa com facilidade
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Funcionalidades</h3>

          <ul className="space-y-2 text-gray-700">
            <li>✓ Criar, editar e deletar empresas</li>
            <li>✓ Validação automática de dados</li>
            <li>✓ Paginação de resultados</li>
            <li>✓ Filtros avançados</li>
            <li>✓ Gerenciamento de contatos</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Tecnologias</h3>

          <ul className="space-y-2 text-gray-700">
            <li>✓ Next.js 14 com App Router</li>
            <li>✓ TypeScript para segurança de tipos</li>
            <li>✓ Tailwind CSS para estilos</li>
            <li>✓ Prisma ORM para banco de dados</li>
            <li>✓ Zod para validação de dados</li>
          </ul>
        </div>
      </div> */}
    </div>
  );
}
