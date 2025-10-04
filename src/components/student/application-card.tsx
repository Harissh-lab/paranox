import type { Job, Application } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type ApplicationCardProps = {
  application: Application;
  job: Job;
};

const getStatusVariant = (status: Application['status']): "default" | "secondary" | "outline" | "destructive" => {
  switch (status) {
    case 'Interview': return 'default';
    case 'Offered': return 'default'; // Using same as Interview for visual cue
    case 'Applied': return 'secondary';
    case 'Viewed': return 'outline';
    case 'Rejected': return 'destructive';
    default: return 'outline';
  }
};

export function ApplicationCard({ application, job }: ApplicationCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="flex-grow">
          <h3 className="font-semibold">{job.title}</h3>
          <p className="text-sm text-muted-foreground">{job.business}</p>
          <p className="text-xs text-muted-foreground">Applied {application.appliedDate}</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant={getStatusVariant(application.status)} className="capitalize">{application.status}</Badge>
          <Button variant="outline" size="sm">View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}
