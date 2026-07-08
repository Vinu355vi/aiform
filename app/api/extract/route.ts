// app/api/extract/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { FormField } from '@/app/types';
import { extractDataFromText } from '@/app/utils/ai-extraction';

export async function POST(request: NextRequest) {
  try {
    const { text, fields } = await request.json();

    if (!text || !fields) {
      return NextResponse.json(
        { error: 'Missing required fields: text and fields' },
        { status: 400 }
      );
    }

    const extractedData = await extractDataFromText(text, fields as FormField[]);
    
    return NextResponse.json({ data: extractedData });
  } catch (error) {
    console.error('Extraction error:', error);
    return NextResponse.json(
      { error: 'Failed to extract data from document' },
      { status: 500 }
    );
  }
}