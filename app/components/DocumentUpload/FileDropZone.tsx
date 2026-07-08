// components/DocumentUpload/FileDropZone.tsx (Enhanced with Preview)
'use client';

import { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, Image, File, AlertCircle, CheckCircle, Eye } from 'lucide-react';
import { cn } from '@/app/utils/classnames';

interface FileDropZoneProps {
  onFileAccepted: (file: File) => void;
  onFileRejected?: (error: string) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  maxFiles?: number;
  className?: string;
  showPreview?: boolean;
}

export function FileDropZone({
  onFileAccepted,
  onFileRejected,
  accept = {
    'application/pdf': ['.pdf'],
    'image/png': ['.png'],
    'image/jpeg': ['.jpg', '.jpeg'],
  },
  maxSize = 10 * 1024 * 1024,
  maxFiles = 1,
  className,
  showPreview = true,
}: FileDropZoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    // Clean up preview URL when component unmounts or file changes
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        const errorMessage = rejection.errors[0]?.message || 'File rejected';
        setError(errorMessage);
        onFileRejected?.(errorMessage);
        return;
      }

      if (acceptedFiles.length > 0) {
        const acceptedFile = acceptedFiles[0];
        setFile(acceptedFile);
        setError(null);
        
        // Generate preview for images
        if (acceptedFile.type.startsWith('image/')) {
          const url = URL.createObjectURL(acceptedFile);
          setPreviewUrl(url);
        }
        
        onFileAccepted(acceptedFile);
      }
    },
    [onFileAccepted, onFileRejected]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept,
    maxSize,
    maxFiles,
    multiple: false,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  });

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setError(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) {
      return <FileText className="w-8 h-8 text-red-500" />;
    }
    if (fileType.includes('image')) {
      return <Image className="w-8 h-8 text-blue-500" />;
    }
    return <File className="w-8 h-8 text-gray-500" />;
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer',
          'hover:border-blue-400 hover:bg-blue-50/50',
          isDragActive && 'border-blue-500 bg-blue-50/70 shadow-lg scale-[1.02]',
          error && 'border-red-400 bg-red-50/50 hover:border-red-400',
          file && !error && 'border-green-400 bg-green-50/50',
          'min-h-[200px] flex items-center justify-center',
          file && showPreview && previewUrl && 'p-4'
        )}
      >
        <input {...getInputProps()} />

        <AnimatePresence mode="wait">
          {!file && !error && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center space-y-4"
            >
              <div className="flex justify-center">
                <div className={cn(
                  'p-4 rounded-full transition-colors duration-300',
                  isDragActive ? 'bg-blue-100' : 'bg-gray-100'
                )}>
                  <Upload className={cn(
                    'w-10 h-10 transition-colors duration-300',
                    isDragActive ? 'text-blue-600' : 'text-gray-400'
                  )} />
                </div>
              </div>
              <div>
                <p className="text-lg font-medium text-gray-700">
                  {isDragActive ? 'Drop your file here' : 'Drag & drop your document'}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  or click to browse
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                    PDF
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                    PNG
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                    JPG
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-400">
                Max file size: {(maxSize / (1024 * 1024)).toFixed(0)}MB
              </div>
            </motion.div>
          )}

          {file && !error && (
            <motion.div
              key="file"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full"
            >
              {showPreview && previewUrl ? (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={previewUrl}
                      alt={file.name}
                      className="w-full h-auto max-h-48 object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {getFileIcon(file.type)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB • {file.type.split('/')[1].toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <button
                        onClick={removeFile}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Remove file"
                      >
                        <X className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border border-green-200">
                  <div className="flex-shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024).toFixed(1)} KB • {file.type.split('/')[1].toUpperCase()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <button
                      onClick={removeFile}
                      className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                      aria-label="Remove file"
                    >
                      <X className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full"
            >
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border border-red-200">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">
                    Upload Failed
                  </p>
                  <p className="text-xs text-red-600">
                    {error}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setError(null);
                    setFile(null);
                    if (previewUrl) {
                      URL.revokeObjectURL(previewUrl);
                      setPreviewUrl(null);
                    }
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Dismiss error"
                >
                  <X className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {file && !error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center space-x-2 text-sm"
        >
          <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
            />
          </div>
          <span className="text-xs text-gray-500 whitespace-nowrap">
            Ready to process
          </span>
        </motion.div>
      )}

      <AnimatePresence>
        {isDragActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-blue-500/10 rounded-xl pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
}