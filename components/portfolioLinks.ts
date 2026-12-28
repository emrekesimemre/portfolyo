import { projects, type Language } from "@/data/portfolio";

export function cvLink(lang: Language) {
  return "/Emre-Kesim-CV-" + lang.toUpperCase() + ".pdf";
}

export const demoIds = ["search", "idempotency", "sync"];
export function demoLink(index: number) {
  return "?demo=" + demoIds[index] + "#lab";
}
export function projectLink(index: number) {
  return "?project=" + projects[index].id;
}

export function readSelection() {
  const params = new URLSearchParams(location.search);
  const project = projects.findIndex((p) => p.id === params.get("project"));
  const demo = demoIds.indexOf(params.get("demo") ?? "");
  return { project, demo };
}
