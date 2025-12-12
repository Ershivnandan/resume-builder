import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
const pdf = require('pdf-parse');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Parse PDF
        const data = await pdf(buffer);
        const resumeText = data.text;

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `
      You are an expert ATS (Applicant Tracking System) analyzer.
      Analyze the following resume text and provide a score out of 100.
      Also provide a list of missing keywords, formatting issues, and improvement suggestions.
      
      Resume Text:
      ${resumeText.substring(0, 10000)} // Limit text length
      
      Output MUST be valid JSON:
      {
        "score": number,
        "missingKeywords": ["keyword1", "keyword2"],
        "formattingIssues": ["issue1"],
        "suggestions": ["suggestion1"]
      }
      Do not include markdown formatting.
    `;

        const result = await model.generateContent(prompt);
        const response = result.response;
        let text = response.text();
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const analysis = JSON.parse(text);

        return NextResponse.json({ analysis });
    } catch (error) {
        console.error('ATS Analysis Error:', error);
        return NextResponse.json({ error: 'Failed to analyze resume' }, { status: 500 });
    }
}
