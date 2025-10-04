import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { applicants } from "@/lib/data";
import { ApplicantCard } from "@/components/business/applicant-card";

export default function ApplicantsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>All Applicants</CardTitle>
                <CardDescription>Review and manage all applicants for your job postings.</CardDescription>
            </CardHeader>
            <CardContent>
                {applicants.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {applicants.map(applicant => (
                            <ApplicantCard key={applicant.id} applicant={applicant} />
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-center py-8">No applicants yet.</p>
                )}
            </CardContent>
        </Card>
    );
}
