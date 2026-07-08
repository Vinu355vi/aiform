// utils/server-file-extraction.ts
import pdfParse from 'pdf-parse';
import Tesseract from 'tesseract.js';

export async function extractTextFromFile(file: File): Promise<string> {
  try {
    if (file.type === 'application/pdf') {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfParse(Buffer.from(arrayBuffer));
      return pdf.text;
    }

    if (file.type.startsWith('image/')) {
      const result = await Tesseract.recognize(file, 'eng');
      return result.data.text;
    }

    throw new Error('Unsupported file type');
  } catch (error) {
    console.error('Error extracting text:', error);
    throw new Error('Failed to extract text from document');
  }
}