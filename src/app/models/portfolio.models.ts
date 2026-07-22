export interface NavigationItem {
  readonly label: string;
  readonly sectionId: string;
}

export interface Experience {
  readonly role: string;
  readonly company: string;
  readonly dates: string;
  readonly meta: readonly string[];
  readonly summary: string;
  readonly responsibilities: readonly string[];
}

export interface Project {
  readonly index: string;
  readonly title: string;
  readonly type: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly link?: string;
  readonly linkLabel?: string;
}

export interface SkillGroup {
  readonly title: string;
  readonly icon: string;
  readonly skills: readonly string[];
}

export interface Education {
  readonly institution: string;
  readonly qualification: string;
  readonly dates: string;
  readonly status?: string;
  readonly details: readonly string[];
}

export interface ContactInformation {
  readonly name: string;
  readonly location: string;
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly github: string;
  readonly linkedIn: string;
  readonly facts: readonly string[];
}
