export type Availability = {
  status: "available" | "limited" | "closed";
  slotsOpen: number;
  quarter: string;
  notes?: string;
};

export const AVAILABILITY: Availability = {
  status: "available",
  slotsOpen: 2,
  quarter: "Q3 2026",
};
