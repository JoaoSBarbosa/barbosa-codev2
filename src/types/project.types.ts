export type ProjectDisplayType = "browser" | "diagram" | "card" | "custom";

export interface Project {
  number: string;
  name: string;
  type: string;
  description: string;
  problem: string;
  stack: string[];
  code?: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  displayType?: ProjectDisplayType;
}
