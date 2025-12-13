'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';

interface ATSResult {
    score: number;
    missingKeywords: string[];
    formattingIssues: string[];
    suggestions: string[];
}

export default function ATSAnalyzer() {
    const [file, setFile] = useState<File | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<ATSResult | null>(null);

    const handleAnalyze = async () => {
        if (!file) return;

        setAnalyzing(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
            const response = await axios.post(`${apiUrl}/ats-score`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data.analysis);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("Failed to analyze resume.");
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Upload Resume</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition-colors">
                        <Input
                            type="file"
                            accept=".pdf"
                            className="hidden"
                            id="resume-upload"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                        />
                        <Label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center gap-2">
                            <Upload className="h-8 w-8 text-muted-foreground" />
                            <span className="text-sm font-medium">
                                {file ? file.name : "Click to upload PDF"}
                            </span>
                        </Label>
                    </div>

                    <Button
                        className="w-full"
                        onClick={handleAnalyze}
                        disabled={!file || analyzing}
                    >
                        {analyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Analyze Resume"}
                    </Button>
                </CardContent>
            </Card>

            {result && (
                <Card>
                    <CardHeader>
                        <CardTitle>Analysis Result</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-center">
                            <div className="relative h-32 w-32 flex items-center justify-center rounded-full border-8 border-primary/20">
                                <span className="text-4xl font-bold">{result.score}</span>
                                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="46"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-primary"
                                        strokeDasharray={`${result.score * 2.89} 289`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-yellow-500" />
                                Missing Keywords
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {result.missingKeywords.map((kw, i) => (
                                    <span key={i} className="px-2 py-1 bg-muted rounded text-xs">{kw}</span>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Suggestions
                            </h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {result.suggestions.map((s, i) => (
                                    <li key={i}>{s}</li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
