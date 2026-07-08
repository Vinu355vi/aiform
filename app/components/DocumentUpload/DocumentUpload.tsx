'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles, FileText, AlertCircle } from 'lucide-react';
import { FormSchema } from '@/app/types';
import { Card } from '@/app/components/UI/Card';
import { FileDropZone } from './FileDropZone';
import { extractDataFromText } from '@/app/utils/ai-extraction';

interface DocumentUploadProps {
  formSchema: FormSchema;
  onExtractionComplete: (data: Record<string, any>) => void;
}

export function DocumentUpload({ formSchema, onExtractionComplete }: DocumentUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [extractionProgress, setExtractionProgress] = useState(0);

  const handleFileAccepted = async (file: File) => {
    setUploadedFile(file);
    setError(null);
    await processFile(file);
  };

  const handleFileRejected = (message: string) => {
    setError(message);
  };

  const processFile = async (file: File) => {
    setIsProcessing(true);
    setError(null);
    setExtractionProgress(0);

    let progressInterval: ReturnType<typeof setInterval> | undefined;

    try {
      progressInterval = setInterval(() => {
        setExtractionProgress((previous) => {
          if (previous >= 90) {
            if (progressInterval) {
              clearInterval(progressInterval);
            }
            return previous;
          }

          return previous + 10;
        });
      }, 200);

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

      const uploadResult = await uploadResponse.json();
      const text = uploadResult.text as string;

      setExtractionProgress(70);

      const extractedData = await extractDataFromText(text, formSchema.fields);
      setExtractionProgress(100);

      if (progressInterval) {
        clearInterval(progressInterval);
      }

      await new Promise((resolve) => setTimeout(resolve, 500));
      onExtractionComplete(extractedData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process document');
      setExtractionProgress(0);
      if (progressInterval) {
        clearInterval(progressInterval);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Upload Document</h2>
          <p className="text-sm text-gray-500 mt-1">Upload a PDF or image to auto-fill your form</p>
        </div>
        {uploadedFile && (
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600">{uploadedFile.name}</span>
          </div>
        )}
      </div>

      <FileDropZone
        onFileAccepted={handleFileAccepted}
        onFileRejected={handleFileRejected}
        className="mb-4"
        showPreview
      />

      {isProcessing && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 space-y-4"
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-3">
              <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Processing document with AI...</span>
            </div>
            <span className="text-gray-500">{extractionProgress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${extractionProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Sparkles className="w-3 h-3" />
            <span>AI is analyzing document content</span>
          </div>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3"
        >
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-800 font-medium">Upload Error</p>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </motion.div>
      )}

      {uploadedFile && !isProcessing && !error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <FileText className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="text-green-800 font-medium">Document ready</p>
              <p className="text-green-600 text-sm">AI is extracting information from your document</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-5 h-5 text-green-500" />
          </motion.div>
        </motion.div>
      )}
    </Card>
  );
}