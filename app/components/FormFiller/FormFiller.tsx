// components/FormFiller/FormFiller.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, AlertCircle, Edit2, Save } from 'lucide-react';
import { FormSchema, FormField } from '@/app/types';
import { Button } from '@/app/components/UI/Button';
import { Card } from '@/app/components/UI/Card';
import { FieldRenderer } from './FieldRenderer';

interface FormFillerProps {
  formSchema: FormSchema;
  extractedData: Record<string, any>;
}

export function FormFiller({ formSchema, extractedData }: FormFillerProps) {
  const [fields, setFields] = useState<FormField[]>(formSchema.fields);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Merge extracted data with fields
    const updatedFields = formSchema.fields.map((field: FormField) => ({
      ...field,
      value: extractedData[field.id] || '',
    }));
    setFields(updatedFields);
  }, [formSchema, extractedData]);

  const handleFieldChange = (fieldId: string, value: any) => {
    setFields(fields.map((field: FormField) =>
      field.id === fieldId ? { ...field, value } : field
    ));
  };

  const handleSave = () => {
    setIsSaved(true);
    const formData = fields.reduce((acc, field) => ({
      ...acc,
      [field.label]: field.value,
    }), {});
    console.log('Form data saved:', formData);
    // In production, save to database
  };

  const getFieldStatus = (field: FormField) => {
    if (field.required && !field.value) {
      return 'required';
    }
    if (field.value !== undefined && field.value !== '') {
      return 'filled';
    }
    return 'empty';
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Review & Fill Form
          </h2>
          <div className="flex space-x-3">
            <Button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Form
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {fields.map((field) => {
            const status = getFieldStatus(field);
            return (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`
                  p-4 rounded-lg border-2 transition-colors
                  ${status === 'required' ? 'border-red-300 bg-red-50' : ''}
                  ${status === 'filled' ? 'border-green-300 bg-green-50' : ''}
                  ${status === 'empty' ? 'border-gray-200 bg-gray-50' : ''}
                `}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-700">
                      {field.label}
                    </span>
                    {field.required && (
                      <span className="text-red-500 text-sm">*</span>
                    )}
                    {field.confidence && (
                      <span className={`
                        text-xs px-2 py-0.5 rounded-full
                        ${field.confidence === 'high' ? 'bg-green-200 text-green-800' : ''}
                        ${field.confidence === 'medium' ? 'bg-yellow-200 text-yellow-800' : ''}
                        ${field.confidence === 'low' ? 'bg-red-200 text-red-800' : ''}
                      `}>
                        {field.confidence} confidence
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {status === 'filled' && (
                      <Check className="w-4 h-4 text-green-600" />
                    )}
                    {status === 'required' && (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>

                <FieldRenderer
                  field={field}
                  value={field.value}
                  onChange={(value) => handleFieldChange(field.id, value)}
                />

                {status === 'required' && (
                  <p className="text-red-500 text-sm mt-2">
                    This field is required and must be filled
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {isSaved && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
          >
            <p className="text-green-700 font-medium">
              ✓ Form saved successfully!
            </p>
          </motion.div>
        )}
      </Card>
    </div>
  );
}