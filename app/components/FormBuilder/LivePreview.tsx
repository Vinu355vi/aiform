// components/FormBuilder/LivePreview.tsx
'use client';

import { FormField } from '@/app/types';

interface LivePreviewProps {
  fields: FormField[];
}

export function LivePreview({ fields }: LivePreviewProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Live Preview</h3>
      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.id} className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            
            {field.type === 'text' && (
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={`Enter ${field.label.toLowerCase()}`}
                disabled
              />
            )}
            
            {field.type === 'multiline' && (
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                disabled
              />
            )}
            
            {field.type === 'number' && (
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={`Enter ${field.label.toLowerCase()}`}
                disabled
              />
            )}
            
            {field.type === 'date' && (
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled
              />
            )}
            
            {field.type === 'dropdown' && (
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled
              >
                <option value="">Select {field.label.toLowerCase()}</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
            
            {field.type === 'checkbox' && (
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  disabled
                />
                <span className="text-sm text-gray-600">I agree to the terms</span>
              </div>
            )}
          </div>
        ))}
        
        {fields.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-8">
            No fields added yet. Start building your form!
          </p>
        )}
      </div>
    </div>
  );
}