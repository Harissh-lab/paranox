import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";

export default function DealsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Local Deals</CardTitle>
                <CardDescription>Find exclusive deals from businesses around your campus.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center text-center py-12 border-2 border-dashed rounded-lg">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">Coming Soon!</h3>
                    <p className="text-muted-foreground">The "Sell Stock" feature for businesses and "Local Deals" for students will be available in Phase 2.</p>
                </div>
            </CardContent>
        </Card>
    );
}
