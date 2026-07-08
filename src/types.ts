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
