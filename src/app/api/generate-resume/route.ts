import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { prompt, currentData } = await req.json();

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const systemPrompt = `
      You are an expert resume writer. 
      Generate a professional resume JSON based on the user's input or description.
      The output MUST be valid JSON matching this structure:
      {
        "personalInfo": { "fullName": "", "email": "", "phone": "", "linkedin": "", "summary": "" },
        "experience": [{ "company": "", "position": "", "startDate": "", "endDate": "", "current": boolean, "description": "" }],
        "education": [{ "institution": "", "degree": "", "fieldOfStudy": "", "startDate": "", "endDate": "" }],
        "skills": ["skill1", "skill2"],
        "projects": [{ "name": "", "description": "", "technologies": ["tech1"] }]
      }
      
      If the user provides partial data, enhance it. If they provide a job description, tailor the resume to it.
      Do not include markdown formatting (like \`\`\`json), just return the raw JSON string.
    `;

        const userPrompt = `
      User Input: ${prompt}
      Current Data: ${JSON.stringify(currentData)}
      
      Generate/Improve the resume data.
    `;

        const result = await model.generateContent([systemPrompt, userPrompt]);
        const response = result.response;
        let text = response.text();

        // Clean up markdown if present
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const resumeData = JSON.parse(text);

        return NextResponse.json({ data: resumeData });
    } catch (error) {
        console.error('AI Generation Error:', error);
        return NextResponse.json({ error: 'Failed to generate resume' }, { status: 500 });
    }
}
