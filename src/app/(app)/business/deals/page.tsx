import { AddDealForm } from '@/components/business/add-deal-form';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function DealsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Post a Flash Deal</CardTitle>
                <CardDescription>Create a limited-time offer for products nearing expiry or for stock clearance.</CardDescription>
            </CardHeader>
            <CardContent>
                <AddDealForm />
            </CardContent>
        </Card>
    );
}
