export interface Role {
  id: string;
  /** Sets the size of the title. "now" also fills the row with lime. */
  tier: "now" | "senior" | "mid" | "first";
  title: string;
  employer: string;
  via?: string;
  type: "Full-time" | "Contract";
  years: string;
  paragraphs: string[];
}
