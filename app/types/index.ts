// types/index.ts
export type FieldType = 'text' | 'multiline' | 'number' | 'date' | 'dropdown' | 'checkbox';

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
  value?: string | number | boolean;
  confidence?: 'high' | 'medium' | 'low';
}

export interface FormSchema {
  id: string;
  name: string;
  fields: FormField[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ExtractedData {
  fieldId: string;
  value: string | number | boolean;
  confidence: 'high' | 'medium' | 'low' | 'none';
  source?: string;
}