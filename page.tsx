// app/sobre/page.tsx
// app/sobre/page.tsx
import Titulo from '../../components/Titulo'; // Adicionado mais um par de pontos

export default function Sobre() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 text-gray-800">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md text-center">
        {/* Componente reutilizável */}
        <Titulo texto="Sobre Mim" />
        
        <p className="text-lg font-medium text-gray-700 mb-2">
          anderson gabriel
        </p>
        
        <p className="text-gray-500">
          Sou desenvolvedor em aprendizado, focado em dominar o ecossistema React e Next.js para criar aplicações incríveis e performáticas.
        </p>
      </div>
    </main>
  );
}