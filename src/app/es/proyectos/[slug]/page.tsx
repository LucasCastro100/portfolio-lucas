import { ProjectView, projectMetadata, projectParams, requireProject } from "@/views/project";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps) {
  return projectMetadata("es", (await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <ProjectView lang="es" slug={requireProject((await params).slug)} />;
}
