// components/FormBuilder/FormBuilder.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, GripVertical, Eye } from 'lucide-react';
import { FormSchema, FormField, FieldType } from '@/app/types';
import { Button } from '@/app/components/UI/Button';
import { Input } from '@/app/components/UI/Input';
import { Select } from '@/app/components/UI/Select';
import { Card } from '@/app/components/UI/Card';

interface FormBuilderProps {
  onSchemaUpdate: (schema: FormSchema) => void;
  onSchemaChange?: (schema: FormSchema) => void;
}

const fieldTypes: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Single Line Text' },
  { value: 'multiline', label: 'Multi Line Text' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
];

export function FormBuilder({ onSchemaUpdate, onSchemaChange }: FormBuilderProps) {
  const [fields, setFields] = useState<FormField[]>([]);
  const [formName, setFormName] = useState('My Form');

  const buildSchema = (nextFields: FormField[], nextFormName: string): FormSchema => ({
    id: 'draft-schema',
    name: nextFormName,
    fields: nextFields,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const addField = () => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      label: 'New Field',
      type: 'text',
      required: false,
      options: [],
    };
    const nextFields = [...fields, newField];
    setFields(nextFields);
    onSchemaChange?.(buildSchema(nextFields, formName));
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    const nextFields = fields.map((field) =>
      field.id === id ? { ...field, ...updates } : field
    );
    setFields(nextFields);
    onSchemaChange?.(buildSchema(nextFields, formName));
  };

  const removeField = (id: string) => {
    const nextFields = fields.filter((field) => field.id !== id);
    setFields(nextFields);
    onSchemaChange?.(buildSchema(nextFields, formName));
  };

  const handleFormNameChange = (value: string) => {
    setFormName(value);
    onSchemaChange?.(buildSchema(fields, value));
  };

  const handleSave = () => {
    onSchemaUpdate(buildSchema(fields, formName));
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Form Builder</h2>
          <div className="flex space-x-3">
            <Button
              onClick={addField}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Field
            </Button>
            <Button
              onClick={handleSave}
              disabled={fields.length === 0}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Form
            </Button>
          </div>
        </div>

        <div className="mb-4">
          <Input
            label="Form Name"
            value={formName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormNameChange(e.target.value)}
            placeholder="Enter form name"
          />
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {fields.map((field, index) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <div className="cursor-move mt-2">
                    <GripVertical className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Label"
                      value={field.label}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField(field.id, { label: e.target.value })}
                      placeholder="Field label"
                    />
                    
                    <Select
                      label="Type"
                      value={field.type}
                      onChange={(value: string) => updateField(field.id, { type: value as FieldType })}
                      options={fieldTypes}
                    />

                    <div className="md:col-span-2 rounded-lg bg-white px-3 py-2 text-xs text-gray-500 ring-1 ring-gray-200">
                      Selected type: <span className="font-medium text-gray-700">{field.type}</span>
                    </div>
                    
                    {field.type === 'dropdown' && (
                      <div className="md:col-span-2">
                        <Input
                          label="Options (comma separated)"
                          value={field.options?.join(', ') || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField(field.id, { 
                            options: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean)
                          })}
                          placeholder="Option 1, Option 2, Option 3"
                        />
                      </div>
                    )}

                    {field.type === 'multiline' && (
                      <div className="md:col-span-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs text-blue-700">
                        This field will render as a multi-line textarea in the form filler.
                      </div>
                    )}

                    {field.type === 'number' && (
                      <div className="md:col-span-2 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-700">
                        Numeric input enabled for this field.
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-4 md:col-span-2">
                      <label className="flex items-center space-x-2 text-sm text-gray-700">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField(field.id, { required: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>Required field</span>
                      </label>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => removeField(field.id)}
                    variant="danger"
                    className="mt-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {fields.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-sm">
              No fields added yet. Click "Add Field" to start building your form.
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}