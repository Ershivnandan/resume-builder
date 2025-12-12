export interface ResumeData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        linkedin?: string;
        portfolio?: string;
        summary?: string;
    };
    experience: {
        company: string;
        position: string;
        startDate: string;
        endDate: string;
        current: boolean;
        description: string;
    }[];
    education: {
        institution: string;
        degree: string;
        fieldOfStudy: string;
        startDate: string;
        endDate: string;
    }[];
    skills: string[];
    projects: {
        name: string;
        description: string;
        technologies: string[];
        link?: string;
    }[];
}
