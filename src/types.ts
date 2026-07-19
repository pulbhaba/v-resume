export interface SectionConfig {
  id: string;
  title: string;
  component: string;
  fontSize?: string;
  props?: Record<string, unknown>;
}

export interface TemplateStructure {
  header?: SectionConfig[];
  left?: SectionConfig[];
  right?: SectionConfig[];
  [key: string]: SectionConfig[] | undefined;
}

export interface LayoutConfig {
  layout: string;
  templates: Record<string, SectionConfig[] | TemplateStructure>;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  accomplishments?: string[];
  technologies?: string[];
}

export interface EducationItem {
  school: string;
  period: string;
  course: string;
  location?: string;
  gpa?: string;
  details?: string[];
}

export interface AchievementItem {
  name: string;
  institution: string;
  period: string;
  location?: string;
  achievements?: string[];
}

export interface ReferenceItem {
  name: string;
  position: string;
  email: string;
  phone?: string;
  company?: string;
}

export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillGroup {
  category: string;
  items: (string | SkillItem)[] | string;
}

export interface ContactItem {
  label: string;
  value: string | string[];
}

export interface ContactData {
  wide?: boolean;
  items: ContactItem[];
}

export interface HeaderData {
  name: string;
  title: string;
  photo?: string;
}

export interface HeaderDataAts {
  title: string;
  subtitle: string;
}


export interface CvSectionData {
  text?: string;
}
