// utils/form-validation.ts
import { z } from 'zod';
import { FormField } from '@/app/types';

export function createFieldValidation(field: FormField) {
  let schema: any = z.any();
  
  if (field.required) {
    schema = schema.refine((val: unknown) => val !== undefined && val !== null && val !== '', {
      message: `${field.label} is required`,
    });
  }
  
  switch (field.type) {
    case 'number':
      schema = schema.pipe(z.coerce.number().optional());
      break;
    case 'date':
      schema = schema.pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional());
      break;
    case 'checkbox':
      schema = field.required ? z.boolean().refine(val => val === true) : z.boolean().optional();
      break;
    case 'dropdown':
      if (field.options && field.options.length > 0) {
        schema = schema.pipe(z.enum(field.options as [string, ...string[]]));
      }
      break;
  }
  
  return schema;
}

export function createFormSchema(fields: FormField[]) {
  const shape: Record<string, any> = {};
  fields.forEach(field => {
    shape[field.id] = createFieldValidation(field);
  });
  return z.object(shape);
}