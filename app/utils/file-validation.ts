// utils/file-validation.ts

export function validateFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024;

  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 10MB limit' };
  }

  const validTypes = ['application/pdf', 'image/png', 'image/jpeg'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Unsupported file type. Please upload PDF, PNG, or JPG' };
  }

  return { valid: true };
}