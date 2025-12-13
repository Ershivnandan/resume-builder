'use client';

import { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { ResumeData } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';

const defaultValues: ResumeData = {
    personalInfo: { fullName: '', email: '', phone: '', linkedin: '', summary: '' },
    experience: [],
    education: [],
    skills: [],
    projects: []
};

export default function ResumeForm() {
    const [isGenerating, setIsGenerating] = useState(false);
    const { control, register, handleSubmit, setValue, watch, getValues } = useForm<ResumeData>({
        defaultValues
    });

    const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
        control,
        name: 'experience'
    });

    const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
        control,
        name: 'education'
    });

    const { fields: projFields, append: appendProj, remove: removeProj } = useFieldArray({
        control,
        name: 'projects'
    });

    const handleGenerateAI = async (prompt: string) => {
        setIsGenerating(true);
        try {
            const currentData = getValues();
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
            const response = await axios.post(`${apiUrl}/generate-resume`, {
                prompt,
                currentData
            });

            const newData = response.data.data;

            // Update form values
            if (newData.personalInfo) {
                Object.keys(newData.personalInfo).forEach(key => {
                    setValue(`personalInfo.${key}` as any, newData.personalInfo[key]);
                });
            }
            if (newData.experience) setValue('experience', newData.experience);
            if (newData.education) setValue('education', newData.education);
            if (newData.skills) setValue('skills', newData.skills);
            if (newData.projects) setValue('projects', newData.projects);

        } catch (error) {
            console.error("AI Generation failed", error);
            alert("Failed to generate resume. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const onSubmit = async (data: ResumeData) => {
        console.log("Form Data:", data);
        // Save to DB (TODO)
        alert("Resume saved! (Mock)");
    };

    return (
        <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Resume Details</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleGenerateAI("Improve my resume based on the current fields")}
                            disabled={isGenerating}
                        >
                            {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            AI Enhance
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <Tabs defaultValue="personal" className="w-full">
                                <TabsList className="grid w-full grid-cols-5">
                                    <TabsTrigger value="personal">Personal</TabsTrigger>
                                    <TabsTrigger value="experience">Exp</TabsTrigger>
                                    <TabsTrigger value="education">Edu</TabsTrigger>
                                    <TabsTrigger value="skills">Skills</TabsTrigger>
                                    <TabsTrigger value="projects">Proj</TabsTrigger>
                                </TabsList>

                                {/* Personal Info */}
                                <TabsContent value="personal" className="space-y-4 mt-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Full Name</Label>
                                            <Input {...register('personalInfo.fullName')} placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Email</Label>
                                            <Input {...register('personalInfo.email')} placeholder="john@example.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Phone</Label>
                                            <Input {...register('personalInfo.phone')} placeholder="+1 234 567 890" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>LinkedIn</Label>
                                            <Input {...register('personalInfo.linkedin')} placeholder="linkedin.com/in/johndoe" />
                                        </div>
                                        <div className="col-span-2 space-y-2">
                                            <Label>Professional Summary</Label>
                                            <Textarea {...register('personalInfo.summary')} placeholder="Experienced software engineer..." className="h-32" />
                                        </div>
                                    </div>
                                </TabsContent>

                                {/* Experience */}
                                <TabsContent value="experience" className="space-y-4 mt-4">
                                    {expFields.map((field, index) => (
                                        <Card key={field.id} className="p-4 relative">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 text-destructive"
                                                onClick={() => removeExp(index)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label>Company</Label>
                                                    <Input {...register(`experience.${index}.company`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Position</Label>
                                                    <Input {...register(`experience.${index}.position`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Start Date</Label>
                                                    <Input {...register(`experience.${index}.startDate`)} type="date" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>End Date</Label>
                                                    <Input {...register(`experience.${index}.endDate`)} type="date" />
                                                </div>
                                                <div className="col-span-2 space-y-2">
                                                    <Label>Description</Label>
                                                    <Textarea {...register(`experience.${index}.description`)} className="h-24" />
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                    <Button type="button" variant="outline" className="w-full" onClick={() => appendExp({ company: '', position: '', startDate: '', endDate: '', current: false, description: '' })}>
                                        <Plus className="mr-2 h-4 w-4" /> Add Experience
                                    </Button>
                                </TabsContent>

                                {/* Education */}
                                <TabsContent value="education" className="space-y-4 mt-4">
                                    {eduFields.map((field, index) => (
                                        <Card key={field.id} className="p-4 relative">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 text-destructive"
                                                onClick={() => removeEdu(index)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label>Institution</Label>
                                                    <Input {...register(`education.${index}.institution`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Degree</Label>
                                                    <Input {...register(`education.${index}.degree`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Start Date</Label>
                                                    <Input {...register(`education.${index}.startDate`)} type="date" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>End Date</Label>
                                                    <Input {...register(`education.${index}.endDate`)} type="date" />
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                    <Button type="button" variant="outline" className="w-full" onClick={() => appendEdu({ institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' })}>
                                        <Plus className="mr-2 h-4 w-4" /> Add Education
                                    </Button>
                                </TabsContent>

                                {/* Skills */}
                                <TabsContent value="skills" className="space-y-4 mt-4">
                                    <div className="space-y-2">
                                        <Label>Skills (Comma separated)</Label>
                                        <Textarea
                                            placeholder="React, Node.js, TypeScript..."
                                            {...register('skills')}
                                            // Simple handling for array of strings via comma separation for now
                                            // In a real app, use a tag input
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                setValue('skills', value.split(',').map(s => s.trim()));
                                            }}
                                        />
                                        <p className="text-xs text-muted-foreground">Separate skills with commas.</p>
                                    </div>
                                </TabsContent>

                                {/* Projects */}
                                <TabsContent value="projects" className="space-y-4 mt-4">
                                    {projFields.map((field, index) => (
                                        <Card key={field.id} className="p-4 relative">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 text-destructive"
                                                onClick={() => removeProj(index)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label>Project Name</Label>
                                                    <Input {...register(`projects.${index}.name`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Description</Label>
                                                    <Textarea {...register(`projects.${index}.description`)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Technologies (Comma separated)</Label>
                                                    <Input
                                                        {...register(`projects.${index}.technologies`)}
                                                        onChange={(e) => {
                                                            const value = e.target.value;
                                                            setValue(`projects.${index}.technologies`, value.split(',').map(s => s.trim()));
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                    <Button type="button" variant="outline" className="w-full" onClick={() => appendProj({ name: '', description: '', technologies: [] })}>
                                        <Plus className="mr-2 h-4 w-4" /> Add Project
                                    </Button>
                                </TabsContent>
                            </Tabs>

                            <Button type="submit" className="w-full">Save Resume</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Preview Section */}
            <div className="hidden lg:block">
                <Card className="h-full sticky top-24">
                    <CardHeader>
                        <CardTitle>Live Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[calc(100vh-200px)] overflow-y-auto bg-white text-black p-8 rounded border shadow-inner">
                        {/* Simple HTML Preview */}
                        <div className="space-y-6">
                            <div className="text-center border-b pb-4">
                                <h1 className="text-2xl font-bold uppercase">{watch('personalInfo.fullName') || 'Your Name'}</h1>
                                <p className="text-sm text-gray-600">
                                    {watch('personalInfo.email')} | {watch('personalInfo.phone')} | {watch('personalInfo.linkedin')}
                                </p>
                            </div>

                            {watch('personalInfo.summary') && (
                                <div>
                                    <h2 className="text-lg font-bold uppercase border-b mb-2">Summary</h2>
                                    <p className="text-sm">{watch('personalInfo.summary')}</p>
                                </div>
                            )}

                            {expFields.length > 0 && (
                                <div>
                                    <h2 className="text-lg font-bold uppercase border-b mb-2">Experience</h2>
                                    <div className="space-y-4">
                                        {watch('experience')?.map((exp, i) => (
                                            <div key={i}>
                                                <div className="flex justify-between font-semibold text-sm">
                                                    <span>{exp.company}</span>
                                                    <span>{exp.startDate} - {exp.endDate || 'Present'}</span>
                                                </div>
                                                <div className="text-sm italic">{exp.position}</div>
                                                <p className="text-sm mt-1 whitespace-pre-line">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {eduFields.length > 0 && (
                                <div>
                                    <h2 className="text-lg font-bold uppercase border-b mb-2">Education</h2>
                                    <div className="space-y-2">
                                        {watch('education')?.map((edu, i) => (
                                            <div key={i}>
                                                <div className="flex justify-between font-semibold text-sm">
                                                    <span>{edu.institution}</span>
                                                    <span>{edu.startDate} - {edu.endDate}</span>
                                                </div>
                                                <div className="text-sm">{edu.degree}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {watch('skills') && (watch('skills').length > 0) && (
                                <div>
                                    <h2 className="text-lg font-bold uppercase border-b mb-2">Skills</h2>
                                    <p className="text-sm">{Array.isArray(watch('skills')) ? watch('skills').join(', ') : watch('skills')}</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
