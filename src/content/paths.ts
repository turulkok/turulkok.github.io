import { projects } from "./public";
import { publicProjectList } from "./model";

export function getCasePaths() {
  return publicProjectList(projects).map((project) => ({ params: { slug: project.slug }, props: { project } }));
}
