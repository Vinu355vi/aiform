// app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FormField } from '@/app/types';
import { FormBuilder } from '@/app/components/FormBuilder/FormBuilder';
import { DocumentUpload } from '@/app/components/DocumentUpload/DocumentUpload';
import { FormFiller } from '@/app/components/FormFiller/FormFiller';
import { FormSchema } from '@/app/types';

const emptySchema: FormSchema = {
  id: 'draft-schema',
  name: 'My Form',
  fields: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default function Home() {
  const [formSchema, setFormSchema] = useState<FormSchema>(emptySchema);
  const [extractedData, setExtractedData] = useState<Record<string, any>>({});
  const [currentStep, setCurrentStep] = useState<'build' | 'upload' | 'fill'>('build');

  const handleSchemaUpdate = (schema: FormSchema) => {
    setFormSchema(schema);
    if (schema.fields.length > 0) {
      setCurrentStep('upload');
    }
  };

  const handleSchemaChange = (schema: FormSchema) => {
    setFormSchema(schema);
  };

  const handleExtractionComplete = (data: Record<string, any>) => {
    setExtractedData(data);
    setCurrentStep('fill');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            AI Form Builder
          </h1>
          <p className="text-gray-600 text-lg">
            Build custom forms and auto-fill from documents using AI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Step Indicator */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                {['Build Form', 'Upload Document', 'Review & Fill'].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-semibold
                      ${index === 0 && currentStep === 'build' ? 'bg-blue-600 text-white' : ''}
                      ${index === 1 && currentStep === 'upload' ? 'bg-blue-600 text-white' : ''}
                      ${index === 2 && currentStep === 'fill' ? 'bg-blue-600 text-white' : ''}
                      ${index < ['build', 'upload', 'fill'].indexOf(currentStep) ? 'bg-green-500 text-white' : ''}
                      ${index > ['build', 'upload', 'fill'].indexOf(currentStep) ? 'bg-gray-200 text-gray-500' : ''}
                    `}>
                      {index + 1}
                    </div>
                    <span className="ml-2 text-sm font-medium text-gray-700 hidden sm:inline">
                      {step}
                    </span>
                    {index < 2 && (
                      <div className={`
                        w-16 h-0.5 mx-2
                        ${index < ['build', 'upload', 'fill'].indexOf(currentStep) ? 'bg-green-500' : 'bg-gray-200'}
                      `} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 'build' && (
                <FormBuilder onSchemaUpdate={handleSchemaUpdate} onSchemaChange={handleSchemaChange} />
              )}
              {currentStep === 'upload' && formSchema && (
                <DocumentUpload
                  formSchema={formSchema}
                  onExtractionComplete={handleExtractionComplete}
                />
              )}
              {currentStep === 'fill' && formSchema && (
                <FormFiller
                  formSchema={formSchema}
                  extractedData={extractedData}
                />
              )}
            </motion.div>
          </div>

          {/* Sidebar Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="font-semibold text-gray-700 mb-4">Form Preview</h3>
                {formSchema.fields.length > 0 ? (
                  <div className="space-y-4">
                    {formSchema.fields.map((field) => (
                      <div key={field.id} className="border-b border-gray-100 pb-3 last:border-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {field.label}
                          </span>
                          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                            {field.type}
                          </span>
                        </div>
                        {field.required && (
                          <span className="text-xs text-red-500">*Required</span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">No fields added yet</p>
                )}

                {Object.keys(extractedData).length > 0 && (
                  <div className="mt-6 rounded-lg bg-blue-50 p-4">
                    <h4 className="text-sm font-semibold text-blue-800">Extracted Document Data</h4>
                    <div className="mt-3 space-y-2">
                      {Object.entries(extractedData).map(([key, value]) => {
                        const matchedField = formSchema.fields.find((field) => field.id === key || field.label === key);
                        const label = matchedField?.label || key;

                        return (
                          <div key={key} className="flex items-start justify-between gap-3 rounded-md bg-white px-3 py-2 text-sm text-gray-700 shadow-sm">
                            <span className="font-medium">{label}</span>
                            <span className="text-right text-gray-500">{String(value)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}