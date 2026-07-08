// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/app/utils/file-validation';
import { extractTextFromFile } from '@/app/utils/server-file-extraction';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    const validation = validateFile(file);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    const text = await extractTextFromFile(file);
    
    return NextResponse.json({ 
      success: true,
      text,
      filename: file.name,
      size: file.size,
      type: file.type
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process uploaded file' },
      { status: 500 }
    );
  }
}