import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Deal } from '@/lib/data';
import { Badge } from '../ui/badge';
import { Clock, Package } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type DealCardProps = {
  deal: Deal;
};

export function DealCard({ deal }: DealCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === deal.imageId);

  return (
    <Card className="flex flex-col overflow-hidden">
      <CardHeader className="p-0 relative">
        <Badge variant="destructive" className="absolute top-2 right-2 z-10">Flash Deal</Badge>
        <div className="relative aspect-[4/3] w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={deal.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg">{deal.title}</CardTitle>
        <CardDescription className="text-sm mt-1">{deal.business}</CardDescription>
        <div className="flex items-baseline gap-2 mt-2">
            <p className="text-2xl font-bold text-destructive">₹{deal.dealPrice}</p>
            <p className="text-sm text-muted-foreground line-through">₹{deal.originalPrice}</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <Package className="h-4 w-4"/>
            <span>{deal.quantity} available</span>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0 bg-secondary/50">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-4 w-4"/>
            <span>Expires {formatDistanceToNow(deal.expiryDate, { addSuffix: true })}</span>
        </div>
        <Button size="sm">Claim Deal</Button>
      </CardFooter>
    </Card>
  );
}

export function DealCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />
      <CardContent className="flex-grow p-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-2" />
        <Skeleton className="h-8 w-1/4 mt-2" />
         <Skeleton className="h-4 w-1/3 mt-2" />
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-9 w-2/5" />
      </CardFooter>
    </Card>
  );
}
