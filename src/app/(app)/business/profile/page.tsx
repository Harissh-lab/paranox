import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { MapPin, Pen, Phone } from "lucide-react";

export default function ProfilePage() {
    const businessAvatar = PlaceHolderImages.find(p => p.id === 'avatar-business');
    const businessLogo = PlaceHolderImages.find(p => p.id === 'supermarket-logo');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                     <div className="flex flex-col md:flex-row items-start gap-4">
                        <Avatar className="h-24 w-24">
                            {businessLogo && <AvatarImage src={businessLogo.imageUrl} className="object-contain" />}
                            <AvatarFallback>GS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <CardTitle className="text-2xl">Gupta Supermarket</CardTitle>
                            <div className="text-muted-foreground space-y-1 pt-2">
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    <span>123 University Avenue, New City, 110011</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    <span>+91 98765 43210</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="outline" size="sm"><Pen className="h-4 w-4 mr-2"/>Edit Business Profile</Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <h3 className="font-semibold">About Us</h3>
                    <p className="text-muted-foreground text-sm mt-1">A popular local supermarket serving the campus community for over 20 years. We pride ourselves on fresh produce and friendly service.</p>
                </CardContent>
            </Card>
        </div>
    );
}
