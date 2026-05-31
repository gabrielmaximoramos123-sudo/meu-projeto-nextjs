// components/Titulo.tsx
interface TituloProps {
  texto: string;
}

export default function Titulo({ texto }: TituloProps) {
  return (
    <h1 className="text-3xl font-bold text-blue-600 mb-4">
      {texto}
    </h1>
  );
}