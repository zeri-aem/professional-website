export type casObject = {
  id: number;
  challenge: string;
  solution: string;
};

export type Project = {
  id: number;
  authors: string[];
  title: string;
  overview: string;
  description: string;
  category: string;
  image: string;
  tech: string[];
  github: string;
  year: number;
  difficulty: number;
  cas: casObject[];
};

export type ProjectCardProps = Pick<
  Project,
  | "id"
  | "authors"
  | "title"
  | "overview"
  | "description"
  | "year"
  | "category"
  | "image"
>;
