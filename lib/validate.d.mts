export declare const OFFRES: string[];
export declare function validate(b: Record<string, unknown>): {
  ok: boolean;
  spam?: boolean;
  error?: string;
  value?: { email: string; offre: string; objectif: string };
};
