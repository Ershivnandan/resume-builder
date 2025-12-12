import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ResumeForm from '../../components/ResumeForm';

export default async function BuilderPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/api/auth/signin');
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container mx-auto px-4 pt-24 pb-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Create Your Resume</h1>
                    <p className="text-muted-foreground">Fill in your details or use AI to generate content.</p>
                </div>

                <ResumeForm />
            </main>
        </div>
    );
}
