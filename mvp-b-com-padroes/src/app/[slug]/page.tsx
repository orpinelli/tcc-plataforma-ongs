import { PaginaEntidadeContainer } from "@/features/entidades/containers/PaginaEntidadeContainer";

export default async function PaginaEntidade({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  return <PaginaEntidadeContainer slug={slug} />;
}
