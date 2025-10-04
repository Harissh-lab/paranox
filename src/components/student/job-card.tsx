import Image from 'next/image';
import { Clock, MapPin, IndianRupee, Briefcase } from 'lucide-react';
import type { Job } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type JobCardProps = {
  job?: Job;
  loading?: boolean;
};

export function JobCard({ job, loading }: JobCardProps) {
  if (loading || !job) {
    return (
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
          <Skeleton className="h-12 w-12 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3 p-4 pt-0">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Skeleton className="h-10 w-full" />
        </CardFooter>
      </Card>
    );
  }

  const logo = PlaceHolderImages.find((p) => p.id === job.logoId);

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
        <div className="w-12 h-12 flex-shrink-0 bg-secondary rounded-lg flex items-center justify-center">
            {logo ? (
            <Image
                src={logo.imageUrl}
                alt={`${job.business} logo`}
                width={48}
                height={48}
                className="rounded-md object-cover"
                data-ai-hint={logo.imageHint}
            />
            ) : <Briefcase className="h-6 w-6 text-muted-foreground" />}
        </div>
        <div className="flex-1">
          <CardTitle className="text-base font-bold">{job.title}</CardTitle>
          <CardDescription>{job.business}</CardDescription>
        </div>
        <Badge variant="outline">{job.type}</Badge>
      </CardHeader>
      <CardContent className="flex-grow space-y-2 text-sm text-muted-foreground p-4 pt-0">
        <div className="flex items-center gap-2">
          <IndianRupee className="h-4 w-4 flex-shrink-0" />
          <span>{job.pay}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 flex-shrink-0" />
          <span>{job.location} ({job.distance})</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 flex-shrink-0" />
          <span>{job.hours}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">Apply Now</Button>
      </CardFooter>
    </Card>
  );
}
