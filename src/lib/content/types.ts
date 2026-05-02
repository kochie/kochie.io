export type EngagementShape = "sprint" | "audit" | "embedded";
export type Status = "completed" | "active" | "reserved";
export type ProductStatus = "active" | "maintenance" | "archived";
export type Constellation = "α" | "β" | "γ" | "δ" | "ε" | "ζ" | "η" | "θ";

export type WorkItem = {
  slug: string;
  title: string;
  client: string | null;
  year: number;
  duration: string;
  shape: EngagementShape;
  role: string;
  scope: string[];
  outcomes: string[];
  deck: string;
  hero?: string;
  publishedDate: string;
  featured: boolean;
  status: Status;
  constellation: Constellation;
  body: string;
};

export type Product = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  platforms: string[];
  oss: boolean;
  repoUrl?: string;
  siteUrl: string;
  deck: string;
  hero?: string;
  constellation: Constellation;
  status: ProductStatus;
  body: string;
};
