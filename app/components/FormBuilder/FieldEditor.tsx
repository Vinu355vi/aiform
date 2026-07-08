// components/FormBuilder/FieldEditor.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { FormField, FieldType } from '@/app/types';
import { Input } from '@/app/components/UI/Input';
import { Select } from '@/app/components/UI/Select';
import { Button } from '@/app/components/UI/Button';

interface FieldEditorProps {
  field: FormField;
  onUpdate: (updates: Partial<FormField>) => void;
  onRemove: () => void;
}

const fieldTypes: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Single Line Text' },
  { value: 'multiline', label: 'Multi Line Text' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
];

export function FieldEditor({ field, onUpdate, onRemove }: FieldEditorProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
    >
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <div className="cursor-move">
            <GripVertical className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-4">
              <span className="font-medium text-gray-700">{field.label || 'Untitled Field'}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                {field.type}
              </span>
              {field.required && (
                <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-600">
                  Required
                </span>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>

          <Button variant="danger" size="sm" onClick={onRemove}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <Input
              label="Field Label"
              value={field.label}
              onChange={(e) => onUpdate({ label: e.target.value })}
              placeholder="Enter field label"
            />

            <Select
              label="Field Type"
              value={field.type}
              onChange={(value) => onUpdate({ type: value as FieldType })}
              options={fieldTypes}
            />

            {field.type === 'dropdown' && (
              <div className="md:col-span-2">
                <Input
                  label="Dropdown Options (comma separated)"
                  value={field.options?.join(', ') || ''}
                  onChange={(e) => onUpdate({ 
                    options: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  placeholder="Option 1, Option 2, Option 3"
                />
              </div>
            )}

            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={field.required}
                  onChange={(e) => onUpdate({ required: e.target.checked })}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Required field</span>
              </label>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}