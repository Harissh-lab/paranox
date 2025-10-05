import { DealCard, DealCardSkeleton } from '@/components/shopper/deal-card';
import { deals } from '@/lib/data';

export default function ShopperDealsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Flash Deals</h1>
                <p className="text-muted-foreground">Grab these limited-time offers before they're gone!</p>
            </div>
            {deals.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {deals.map(deal => (
                        <DealCard key={deal.id} deal={deal} />
                    ))}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {[...Array(4)].map((_, i) => <DealCardSkeleton key={i} />)}
                </div>
            )}
        </div>
    );
}
