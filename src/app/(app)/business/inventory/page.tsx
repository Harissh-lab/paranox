import { AddProductForm } from "@/components/business/add-product-form";
import { InventoryTable } from "@/components/business/inventory-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventoryPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Add New Product</CardTitle>
                    <CardDescription>Add a new item to your inventory stock.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AddProductForm />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Current Inventory</CardTitle>
                    <CardDescription>Track your stock and identify products nearing expiration.</CardDescription>
                </CardHeader>
                <CardContent>
                    <InventoryTable />
                </CardContent>
            </Card>
        </div>
    )
}
