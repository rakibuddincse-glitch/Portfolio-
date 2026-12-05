/**
 * Academic identity links.
 *
 * Paste a URL for any profile that exists and it renders automatically in the
 * Contact section. Leave the field as `null` until the profile is created —
 * the UI never invents or guesses an identifier.
 */
export interface AcademicProfile {
  label: string;
  href: string | null;
  /** Shown in the Contact list, e.g. 'h-index and citations'. */
  note?: string;
}

export const academicProfiles: AcademicProfile[] = [
  {
    label: 'Google Scholar',
    // TODO: replace with your Scholar profile URL once it exists.
    href: null,
    note: 'citation record',
  },
  {
    label: 'ORCID',
    // TODO: replace with your ORCID iD URL (https://orcid.org/0000-...).
    href: null,
    note: 'persistent researcher identifier',
  },
  {
    label: 'Hugging Face',
    href: 'https://huggingface.co/rakib730',
    note: 'model cards and spaces',
  },
];

export const configuredProfiles = academicProfiles.filter(
  (profile): profile is AcademicProfile & { href: string } => Boolean(profile.href),
);
