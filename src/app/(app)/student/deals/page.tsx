import { DealCard, DealCardSkeleton } from '@/components/shopper/deal-card';
import { deals } from '@/lib/data';

export default function DealsPage() {
    // This page is now intended for all users, not just students.
    // The content is the same as the new /shopper/deals page.
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Local Deals</h1>
                <p className="text-muted-foreground">Find exclusive deals from businesses around your campus.</p>
            </div>
            {deals.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {deals.map(deal => (
                        <DealCard key={deal.id} deal={deal} />
                    ))}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {[...Array(8)].map((_, i) => <DealCardSkeleton key={i} />)}
                </div>
            )}
        </div>
    );
}
