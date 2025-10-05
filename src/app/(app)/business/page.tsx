import { BusinessDashboard } from '@/components/business/business-dashboard';

export default function BusinessDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, Mr. Gupta!</h1>
        <p className="text-muted-foreground">Manage your jobs, deals, and inventory from one place.</p>
      </div>
      <BusinessDashboard />
    </div>
  );
}
