import { getDict, type Lang } from "@/i18n";
import { getProjects } from "@/i18n/projects";
import { ProjectList } from "./project-list";

export function Projects({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  // Só os textos deste idioma vão para o navegador.
  return (
    <ProjectList id={t.ids.projects} projects={getProjects(lang)} lang={lang} t={t.projects} cover={t.cover} />
  );
}
