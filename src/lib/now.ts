/** Hand-edited "what the studio is doing right now" config. Single source of
 *  truth — surfaces in Hero's trust line, Live Studio's second row, and the
 *  closer block. Update by editing this file and pushing. */

export type NowState = {
  /** First-person, present-tense — "shipping AI security infra at Redactive" */
  currently: string;
  /** Last meaningful release: { what, when ISO date } */
  recentShip: { what: string; whenISO: string };
  /** Optional reading line — appears in colophon but not the hero */
  reading?: string;
};

export const NOW: NowState = {
  currently: "shipping AI security infrastructure at Redactive",
  recentShip: { what: "MetaFixer 1.2", whenISO: "2026-04-28" },
  reading: "Designing Data-Intensive Applications (Kleppmann)",
};
