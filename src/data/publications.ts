/**
 * Publications.
 *
 * Kept empty as a placeholder until peer-reviewed papers, workshop submissions,
 * or preprints are ready to be listed. To add a paper, append an entry to
 * `publications` below and the section renders it automatically.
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
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number | null;
  kind: PublicationKind;
  status: PublicationStatus;
  venue?: string;
  venueDetail?: string;
  abstract?: string;
  links: PublicationLink[];
  bibtex?: string;
  selected?: boolean;
}

export const selfName = 'Rakib Uddin';

export const publications: Publication[] = [
  // Add real papers here when published or posted:
  // {
  //   id: 'paper-id-2026',
  //   title: 'Paper Title',
  //   authors: ['Rakib Uddin'],
  //   year: 2026,
  //   kind: 'conference',
  //   status: 'accepted',
  //   venue: 'Venue Name',
  //   abstract: 'Concise abstract.',
  //   links: [
  //     { label: 'PDF', href: '/papers/paper.pdf' },
  //     { label: 'arXiv', href: 'https://arxiv.org/abs/...' },
  //     { label: 'Code', href: 'https://github.com/MDrakib-uddin/...' },
  //   ],
  //   bibtex: `@inproceedings{uddin2026paper, ...}`,
  //   selected: true,
  // },
];

export interface PendingWork {
  title: string;
  stage: string;
  note: string;
}

export const inPreparation: PendingWork[] = [];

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

export const sortedPublications = [...publications].sort((a, b) => {
  if (Boolean(b.selected) !== Boolean(a.selected)) return b.selected ? 1 : -1;
  if ((b.year ?? 0) !== (a.year ?? 0)) return (b.year ?? 0) - (a.year ?? 0);
  return statusRank[a.status] - statusRank[b.status];
});
