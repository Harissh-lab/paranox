import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ApplicationCard } from "@/components/student/application-card";
import { jobs, applications } from '@/lib/data';

export default function ApplicationsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track the status of all your job applications here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {applications.length > 0 ? applications.map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  return job ? <ApplicationCard key={app.id} application={app} job={job} /> : null;
                }) : <p className="text-muted-foreground text-center py-8">You haven't applied to any jobs yet.</p>}
            </CardContent>
        </Card>
    );
}
