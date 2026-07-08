// hooks/useDocumentExtraction.ts
'use client';

import { useState } from 'react';
import { FormField } from '@/app/types';
import { validateFile } from '@/app/utils/file-validation';
import { extractDataFromText } from '@/app/utils/ai-extraction';

export function useDocumentExtraction() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<Record<string, any>>({});

  const processDocument = async (file: File, fields: FormField[]) => {
    setIsProcessing(true);
    setError(null);

    try {
      const validation = validateFile(file);
      if (!validation.valid) {
        throw new Error(validation.error || 'Invalid file');
      }

      const uploadFormData = new FormData();
      uploadFormData.append('file', file);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      if (!uploadResponse.ok) {
        const payload = await uploadResponse.json().catch(() => null);
        throw new Error(payload?.error || 'Failed to process document');
      }

      const { text } = await uploadResponse.json();
      const data = await extractDataFromText(text, fields);
      setExtractedData(data);
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process document';
      setError(errorMessage);
      throw err;
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    isProcessing,
    error,
    extractedData,
    processDocument,
    clearError: () => setError(null),
    clearData: () => setExtractedData({}),
  };
}