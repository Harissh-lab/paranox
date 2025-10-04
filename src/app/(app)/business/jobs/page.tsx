import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { jobs } from "@/lib/data";
import { JobCard } from "@/components/student/job-card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function JobsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Your Job Postings</CardTitle>
                    <CardDescription>View and manage your active job listings.</CardDescription>
                </div>
                <Button asChild>
                    <Link href="/business">
                        <PlusCircle className="mr-2 h-4 w-4"/>
                        Post New Job
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                {jobs.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {jobs.map(job => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-center py-8">You have no active job postings.</p>
                )}
            </CardContent>
        </Card>
    );
}
