import { redirect } from "next/navigation";

// Estudo conceitual descontinuado. Mantido só como redirecionamento
// para não deixar links antigos quebrados; pode ser apagado junto com
// a pasta opengraph-image.tsx desta rota.
export default function CafeCaseRedirect() {
  redirect("/cases");
}
