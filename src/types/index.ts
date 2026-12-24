export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'leadership'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'contact';

export interface NavItem {
  id: Exclude<SectionId, 'hero'>;
  label: string;
  /** Two-digit index rendered as editorial metadata. */
  index: string;
}

/** A named build inside a role, with its own stack and bullets. */
export interface ExperienceBuild {
  name: string;
  /** Technologies as listed on the résumé line. */
  stack: string;
  points: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  /** Verbatim bullets from the résumé. Never paraphrase or extend these. */
  points: string[];
  /** Named builds, when the role's résumé entry is split into them. */
  builds?: ExperienceBuild[];
  /** Completion certificate image in /public. When set, a button opens it. */
  certificate?: string;
  /** Letter of recommendation image in /public. When set, an LOR button opens it. */
  recommendation?: string;
}

export interface Leadership {
  organization: string;
  position: string;
  period: string;
  points: string[];
  /** Optional skill pills rendered beneath the description. */
  skills?: string[];
}

export interface Project {
  /** Display index, e.g. "01". */
  number: string;
  title: string;
  period: string;
  /** Description paragraphs. Same shape as Leadership.points. */
  points: string[];
  /** Skill / technology pills rendered beneath the description. */
  skills: string[];
  /**
   * Visual treatment. 'fakenews' renders a bespoke interactive panel; the
   * others are abstract decorative motifs carrying no data.
   */
  visual: 'fakenews' | 'text' | 'flow' | 'finance' | 'adversarial' | 'architecture' | 'credit';
  /**
   * Optional live demo. A site-relative path to a page in /public (served as
   * a static file) or an absolute URL. Renders a button under the date when
   * present.
   */
  demo?: string;
  /**
   * Button text for `demo`. Defaults to "Live Site" for an absolute URL and
   * "Live Demo" for a path in /public.
   */
  demoLabel?: string;
  /**
   * Public GitHub repository. Renders a "GitHub" button beside the date,
   * for projects whose code is the thing to look at.
   */
  repo?: string;
}

export interface Certification {
  title: string;
  /** Short qualifier from the résumé line, e.g. "Tableau dashboards". */
  detail: string;
  issuer: string;
  /** Fuller description of the work, written by Akshat. */
  description: string;
  /** Badge image in /public. When set, a "View" button opens it. */
  badge?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}
