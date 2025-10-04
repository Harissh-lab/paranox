import { JobBoard } from '@/components/student/job-board';

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, Anya!</h1>
        <p className="text-muted-foreground">Here are the latest opportunities near you.</p>
      </div>
      <JobBoard />
    </div>
  );
}
