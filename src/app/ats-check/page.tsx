import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ATSAnalyzer from '@/components/ATSAnalyzer';

export default async function ATSPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/api/auth/signin');
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container mx-auto px-4 pt-24 pb-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">ATS Resume Checker</h1>
                    <p className="text-muted-foreground">Upload your resume to see how well it parses.</p>
                </div>

                <ATSAnalyzer />
            </main>
        </div>
    );
}
