// utils/form-schema.ts
import { FormField, FormSchema } from '@/app/types';

export function validateFormSchema(schema: FormSchema): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!schema.name || schema.name.trim() === '') {
    errors.push('Form name is required');
  }

  if (schema.fields.length === 0) {
    errors.push('Form must have at least one field');
  }

  schema.fields.forEach((field, index) => {
    if (!field.label || field.label.trim() === '') {
      errors.push(`Field ${index + 1} must have a label`);
    }

    if (field.type === 'dropdown' && (!field.options || field.options.length === 0)) {
      errors.push(`Field "${field.label}" must have at least one option`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function exportFormSchema(schema: FormSchema): string {
  return JSON.stringify(schema, null, 2);
}

export function importFormSchema(json: string): FormSchema | null {
  try {
    const schema = JSON.parse(json) as FormSchema;
    const validation = validateFormSchema(schema);
    if (!validation.valid) {
      console.error('Invalid schema:', validation.errors);
      return null;
    }
    return schema;
  } catch (error) {
    console.error('Failed to import schema:', error);
    return null;
  }
}

export function cloneFormSchema(schema: FormSchema): FormSchema {
  return {
    ...schema,
    id: `schema_${Date.now()}`,
    createdAt: new Date(),
    updatedAt: new Date(),
    fields: schema.fields.map(field => ({
      ...field,
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    })),
  };
}