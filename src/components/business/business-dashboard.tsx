"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Briefcase, IndianRupee, ShoppingBag, Users, Package } from "lucide-react";
import { applicants, jobs } from "@/lib/data";
import { ApplicantCard } from "./applicant-card";
import { PostJobForm } from "./post-job-form";
import { JobCard } from "../student/job-card";
import { AddDealForm } from "./add-deal-form";
import { InventoryTable } from "./inventory-table";

export function BusinessDashboard() {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="mb-4 grid w-full grid-cols-4">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="jobs">Hire Staff</TabsTrigger>
        <TabsTrigger value="deals">Sell Stock</TabsTrigger>
        <TabsTrigger value="inventory">Inventory</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{jobs.length}</div>
              <p className="text-xs text-muted-foreground">
                Currently listed jobs
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Applicants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{applicants.length}</div>
              <p className="text-xs text-muted-foreground">
                This week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Deals Sold</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                Today's flash deals sold
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Items in Stock</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">125</div>
              <p className="text-xs text-muted-foreground">
                Total products in inventory
              </p>
            </CardContent>
          </Card>
        </div>
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Applicants</CardTitle>
            <CardDescription>A quick look at students who applied recently.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {applicants.map(applicant => (
                  <ApplicantCard key={applicant.id} applicant={applicant} />
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="jobs">
        <Tabs defaultValue="applicants" className="w-full">
            <TabsList>
                <TabsTrigger value="applicants">Applicants</TabsTrigger>
                <TabsTrigger value="posted">Posted Jobs</TabsTrigger>
                <TabsTrigger value="new">Post New Job</TabsTrigger>
            </TabsList>
            <TabsContent value="applicants" className="pt-6">
                 <div className="space-y-4">
                    <h3 className="text-xl font-semibold">Recent Applicants</h3>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {applicants.map(applicant => (
                            <ApplicantCard key={applicant.id} applicant={applicant} />
                        ))}
                    </div>
                 </div>
            </TabsContent>
            <TabsContent value="posted" className="pt-6">
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {jobs.map(job => <JobCard key={job.id} job={job} />)}
                 </div>
            </TabsContent>
            <TabsContent value="new" className="pt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Post a New Job</CardTitle>
                        <CardDescription>Fill in the details to find your next hire.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PostJobForm />
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </TabsContent>
      
      <TabsContent value="deals">
        <Card>
            <CardHeader>
                <CardTitle>Post a Flash Deal</CardTitle>
                <CardDescription>Create a limited-time offer for products nearing expiry or for stock clearance.</CardDescription>
            </CardHeader>
            <CardContent>
                <AddDealForm />
            </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="inventory">
        <Card>
            <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
                <CardDescription>Track your stock and identify products nearing expiration.</CardDescription>
            </CardHeader>
            <CardContent>
                <InventoryTable />
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
