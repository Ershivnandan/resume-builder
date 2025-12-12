import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Plus, FileText } from 'lucide-react';
import Link from 'next/link';

export default async function Dashboard() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/api/auth/signin');
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container mx-auto px-4 pt-24 pb-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">Manage your resumes and check ATS scores.</p>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/ats-check">
                            <Button variant="outline">
                                <FileText className="mr-2 h-4 w-4" /> Check ATS Score
                            </Button>
                        </Link>
                        <Link href="/builder">
                            <Button>
                                <Plus className="mr-2 h-4 w-4" /> Create New Resume
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Resume List Placeholder */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Empty State for now */}
                    <div className="col-span-full text-center py-12 border border-dashed border-border rounded-xl bg-card/50">
                        <h3 className="text-lg font-medium mb-2">No resumes found</h3>
                        <p className="text-muted-foreground mb-4">Get started by creating your first AI-powered resume.</p>
                        <Link href="/builder">
                            <Button variant="outline">Create Resume</Button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
