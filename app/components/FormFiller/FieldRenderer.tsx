// components/FormFiller/FieldRenderer.tsx
'use client';

import { FormField } from '@/app/types';
import { Input } from '@/app/components/UI/Input';
import { Select } from '@/app/components/UI/Select';

interface FieldRendererProps {
  field: FormField;
  value: any;
  onChange: (value: any) => void;
}

export function FieldRenderer({ field, value, onChange }: FieldRendererProps) {
  switch (field.type) {
    case 'text':
      return (
        <Input
          value={value || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
          placeholder={`Enter ${field.label.toLowerCase()}`}
        />
      );

    case 'multiline':
      return (
        <textarea
          value={value || ''}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
          placeholder={`Enter ${field.label.toLowerCase()}`}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
        />
      );

    case 'number':
      return (
        <Input
          type="number"
          value={value || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(parseFloat(e.target.value))}
          placeholder={`Enter ${field.label.toLowerCase()}`}
        />
      );

    case 'date':
      return (
        <Input
          type="date"
          value={value || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        />
      );

    case 'dropdown':
      return (
        <Select
          value={value || ''}
          onChange={onChange}
          options={field.options?.map(opt => ({ value: opt, label: opt })) || []}
          placeholder={`Select ${field.label.toLowerCase()}`}
        />
      );

    case 'checkbox':
      return (
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-gray-700">{field.label}</span>
        </label>
      );

    default:
      return null;
  }
}