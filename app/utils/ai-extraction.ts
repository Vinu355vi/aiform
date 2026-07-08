// utils/ai-extraction.ts (enhanced version)
import { FormField, ExtractedData } from '@/app/types';

// For real AI extraction using OpenAI
export async function extractDataFromText(
  text: string,
  fields: FormField[]
): Promise<Record<string, any>> {
  // Check if we should use mock data
  if (process.env.USE_MOCK_EXTRACTION === 'true') {
    return mockExtraction(text, fields);
  }

  try {
    // Real OpenAI extraction
    const response = await fetch('/api/extract', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, fields }),
    });

    if (!response.ok) {
      throw new Error('Failed to extract data');
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error('AI extraction failed, using fallback:', error);
    return mockExtraction(text, fields);
  }
}

// Mock extraction for demo/fallback
function mockExtraction(text: string, fields: FormField[]): Record<string, any> {
  const extractedData: Record<string, any> = {};
  
  fields.forEach(field => {
    const value = extractValueFromText(text, field);
    if (value !== undefined && value !== null && value !== '') {
      extractedData[field.id] = value;
    }
  });
  
  return extractedData;
}

function extractValueFromText(text: string, field: FormField): any {
  const lowerText = text.toLowerCase();
  const label = field.label.toLowerCase();
  const words = text.split(/\s+/);
  
  // Advanced pattern matching
  switch (field.type) {
    case 'text':
    case 'multiline':
      // Try to find content after label
      if (lowerText.includes(label)) {
        const index = lowerText.indexOf(label);
        const after = text.substring(index + label.length).trim();
        const match = after.match(/^[^.!?]*[.!?]?/);
        if (match && match[0].length > 0 && match[0].length < 100) {
          return match[0].trim();
        }
      }
      
      // Look for common patterns
      if (label.includes('name')) {
        const nameMatch = text.match(/[A-Z][a-z]+ [A-Z][a-z]+/);
        if (nameMatch) return nameMatch[0];
      }
      if (label.includes('email')) {
        const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (emailMatch) return emailMatch[0];
      }
      if (label.includes('phone') || label.includes('mobile')) {
        const phoneMatch = text.match(/\+?[\d\s-]{10,15}/);
        if (phoneMatch) return phoneMatch[0];
      }
      break;
      
    case 'number':
      if (label.includes('years') || label.includes('experience')) {
        const yearMatch = text.match(/(\d+)\s*(?:years?|yrs?)/i);
        if (yearMatch) return parseInt(yearMatch[1]);
      }
      const numbers = text.match(/\d+/g);
      if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
      }
      break;
      
    case 'date':
      const datePatterns = [
        /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
        /(\d{4})-(\d{2})-(\d{2})/,
        /(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})/i,
      ];
      for (const pattern of datePatterns) {
        const match = text.match(pattern);
        if (match) {
          return match[0];
        }
      }
      break;
      
    case 'checkbox':
      // Check for affirmative responses
      const affirmative = ['yes', 'true', 'agree', 'accepted', 'approved', 'confirmed'];
      for (const word of words) {
        if (affirmative.includes(word.toLowerCase())) {
          return true;
        }
      }
      break;
  }
  
  return undefined;
}