// hooks/useFormBuilder.ts
'use client';

import { useState } from 'react';
import { FormField, FormSchema } from '@/app/types';

export function useFormBuilder() {
  const [fields, setFields] = useState<FormField[]>([]);
  const [formName, setFormName] = useState('My Form');

  const addField = () => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      label: 'New Field',
      type: 'text',
      required: false,
      options: [],
    };
    setFields([...fields, newField]);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ));
  };

  const removeField = (id: string) => {
    setFields(fields.filter(field => field.id !== id));
  };

  const reorderFields = (startIndex: number, endIndex: number) => {
    const result = Array.from(fields);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setFields(result);
  };

  const getSchema = (): FormSchema => ({
    id: `schema_${Date.now()}`,
    name: formName,
    fields,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return {
    fields,
    formName,
    setFormName,
    addField,
    updateField,
    removeField,
    reorderFields,
    getSchema,
  };
}