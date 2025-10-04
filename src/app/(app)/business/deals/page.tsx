import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";

export default function DealsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Flash Deals</CardTitle>
                <CardDescription>Post and manage flash deals for end-of-day or excess inventory.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center text-center py-12 border-2 border-dashed rounded-lg">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">Coming Soon!</h3>
                    <p className="text-muted-foreground">The "Sell Stock" feature for businesses will be available in Phase 2.</p>
                </div>
            </CardContent>
        </Card>
    );
}
