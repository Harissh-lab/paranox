"use client";

import React from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Filter, Search } from 'lucide-react';
import { jobs, applications } from '@/lib/data';
import { JobCard } from './job-card';
import { ApplicationCard } from './application-card';
import { Card, CardContent } from '../ui/card';

export function JobBoard() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Tabs defaultValue="board">
      <div className="flex justify-between items-center mb-4">
        <TabsList>
          <TabsTrigger value="board">Find Jobs</TabsTrigger>
          <TabsTrigger value="applications">My Applications</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="board">
        <div className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search jobs or keywords..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cafe">Cafe</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="pharmacy">Pharmacy</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Distance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5"> &lt; 5 min walk</SelectItem>
                <SelectItem value="10"> &lt; 10 min walk</SelectItem>
                <SelectItem value="15"> &lt; 15 min walk</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full md:w-auto">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>
          {loading ? (
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
               {[...Array(6)].map((_, i) => <JobCard key={i} loading />)}
             </div>
          ) : (
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
               {jobs.map((job) => <JobCard key={job.id} job={job} />)}
             </div>
          )}
        </div>
      </TabsContent>
      <TabsContent value="applications">
        <Card>
            <CardContent className="p-6 space-y-4">
                {applications.length > 0 ? applications.map((app) => {
                const job = jobs.find(j => j.id === app.jobId);
                return job ? <ApplicationCard key={app.id} application={app} job={job} /> : null;
                }) : <p className="text-muted-foreground text-center">You haven't applied to any jobs yet.</p>}
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
