"use client";

import { differenceInDays, format } from "date-fns";
import { products, getExpiryStatus, type Product } from "@/lib/data";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const ExpiryIndicator = ({ date }: { date: Date }) => {
    const daysLeft = differenceInDays(date, new Date());
    let colorClass = "bg-green-500"; // Safe
    let label = `${daysLeft+1} days left`;
  
    if (daysLeft < 0) {
      colorClass = "bg-red-500";
      label = `Expired`;
    } else if (daysLeft <= 2) {
      colorClass = "bg-yellow-500"; // Nearing
      if(daysLeft === 0) label = 'Expires today';
      else if (daysLeft === 1) label = 'Expires tomorrow';
      else label = `${daysLeft} days left`;
    }
  
    return (
        <div className="flex items-center gap-2">
            <span className={cn("h-2.5 w-2.5 rounded-full", colorClass)} />
            <span className="text-muted-foreground text-xs">{label}</span>
        </div>
    )
};


export function InventoryTable() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[80px]">Image</TableHead>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {products.sort((a, b) => a.expiryDate.getTime() - b.expiryDate.getTime()).map((product) => {
                    const image = PlaceHolderImages.find((p) => p.id === product.imageId);
                    const status = getExpiryStatus(product.expiryDate);
                    const isMilk = product.name.toLowerCase().includes('milk');

                    return (
                        <TableRow key={product.id} className={cn(status === 'nearing' && 'bg-yellow-500/10', status === 'expired' && 'bg-red-500/10')}>
                            <TableCell>
                                {image && (
                                    <Image
                                        src={image.imageUrl}
                                        alt={product.name}
                                        width={48}
                                        height={48}
                                        className="rounded-md object-cover"
                                    />
                                )}
                            </TableCell>
                            <TableCell className="font-medium">
                                {product.name}
                                {isMilk && status === 'nearing' && <Badge variant="destructive" className="ml-2 animate-pulse">Check Milk</Badge>}
                            </TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell>{format(product.expiryDate, "dd/MM/yyyy")}</TableCell>
                            <TableCell>
                                <ExpiryIndicator date={product.expiryDate} />
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}
