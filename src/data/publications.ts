/**
 * Publications.
 *
 * Every entry in this file is a claim a reader can check, so the list ships
 * empty and stays empty until a real paper exists. To add one, copy the
 * template below into `publications` — the section fills itself in, no
 * component edits needed.
 */

export type PublicationKind =
  | 'conference'
  | 'workshop'
  | 'journal'
  | 'preprint'
  | 'thesis';

export type PublicationStatus =
  | 'published'
  | 'accepted'
  | 'preprint'
  | 'under-review'
  | 'in-preparation';

export interface PublicationLink {
  /** Button text: 'PDF', 'DOI', 'arXiv', 'Code', 'Slides', 'Poster'. */
  label: string;
  href: string;
}

export interface Publication {
  /** Stable id — used as the React key and the #anchor. */
  id: string;
  title: string;
  /** Author names in the order printed on the paper. */
  authors: string[];
  year: number | null;
  kind: PublicationKind;
  status: PublicationStatus;
  /** Short venue name, e.g. 'NeurIPS', 'ACL Findings', 'arXiv'. */
  venue?: string;
  /** Full proceedings line, acceptance note, or arXiv identifier. */
  venueDetail?: string;
  abstract?: string;
  links: PublicationLink[];
  /** Rendered behind a "BibTeX" button when present. */
  bibtex?: string;
  /** Pins the entry to the top and highlights its left edge. */
  selected?: boolean;
}

/** The name emphasised inside author lists. */
export const selfName = 'Rakib Uddin';

export const publications: Publication[] = [
  // Template — remove the comment markers and fill in real values.
  //
  // {
  //   id: 'pets-domain-shift',
  //   title: 'How Much Fine-Tuning Does a Vision Transformer Actually Need?',
  //   authors: ['Rakib Uddin', 'Co-author Name'],
  //   year: 2027,
  //   kind: 'workshop',
  //   status: 'under-review',
  //   venue: 'NeurIPS Workshop on ...',
  //   venueDetail: 'Under review',
  //   abstract:
  //     'Two or three sentences: the question, the setup, and the single result the paper claims.',
  //   links: [
  //     { label: 'PDF', href: '/papers/pets-domain-shift.pdf' },
  //     { label: 'Code', href: 'https://github.com/MDrakib-uddin/...' },
  //   ],
  //   bibtex: `@inproceedings{uddin2027pets,
  //   title={...},
  //   author={Uddin, Rakib and ...},
  //   year={2027}
  // }`,
  //   selected: true,
  // },
];

/**
 * Work that is not submitted yet. Kept in a separate list so nothing above can
 * be mistaken for a paper that already exists.
 */
export interface PendingWork {
  title: string;
  /** 'Drafting', 'Running baselines', 'Internal review' — whatever is true. */
  stage: string;
  note: string;
}

export const inPreparation: PendingWork[] = [
  // { title: '...', stage: 'Drafting', note: 'What still has to happen first.' },
];

export const kindLabel: Record<PublicationKind, string> = {
  conference: 'Conference',
  workshop: 'Workshop',
  journal: 'Journal',
  preprint: 'Preprint',
  thesis: 'Thesis',
};

export const statusLabel: Record<PublicationStatus, string> = {
  published: 'Published',
  accepted: 'Accepted',
  preprint: 'Preprint',
  'under-review': 'Under review',
  'in-preparation': 'In preparation',
};

const statusRank: Record<PublicationStatus, number> = {
  published: 0,
  accepted: 1,
  preprint: 2,
  'under-review': 3,
  'in-preparation': 4,
};

/** Selected first, then newest year, then closest to publication. */
export const sortedPublications = [...publications].sort((a, b) => {
  if (Boolean(b.selected) !== Boolean(a.selected)) return b.selected ? 1 : -1;
  if ((b.year ?? 0) !== (a.year ?? 0)) return (b.year ?? 0) - (a.year ?? 0);
  return statusRank[a.status] - statusRank[b.status];
});
