import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Pen } from "lucide-react";

function AvailabilityCalendar() {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const timeSlots = ["Morning", "Afternoon", "Evening"];
    // Mock availability data
    const availability = {
        Mon: ["Evening"],
        Tue: [],
        Wed: ["Afternoon", "Evening"],
        Thu: [],
        Fri: ["Evening"],
        Sat: ["Morning", "Afternoon", "Evening"],
        Sun: ["Morning", "Afternoon", "Evening"],
    };

    return (
        <div className="grid grid-cols-8 gap-1 text-center text-xs">
            <div />
            {days.map(day => <div key={day} className="font-semibold">{day}</div>)}

            {timeSlots.map(slot => (
                <React.Fragment key={slot}>
                    <div className="font-semibold text-right pr-2">{slot}</div>
                    {days.map(day => (
                        <div key={`${day}-${slot}`} className={`p-2 rounded-md ${availability[day as keyof typeof availability].includes(slot) ? 'bg-primary/80' : 'bg-muted/50'}`}>
                        </div>
                    ))}
                </React.Fragment>
            ))}
        </div>
    );
}

export default function ProfilePage() {
    const studentAvatar = PlaceHolderImages.find(p => p.id === 'avatar-student');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col md:flex-row items-start gap-4">
                    <Avatar className="h-24 w-24">
                        {studentAvatar && <AvatarImage src={studentAvatar.imageUrl} />}
                        <AvatarFallback>AS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <CardTitle className="text-2xl">Anya Sharma</CardTitle>
                        <CardDescription>City Engineering College</CardDescription>
                        <p className="pt-2 text-sm">"Enthusiastic and hardworking engineering student looking for part-time opportunities to learn and contribute."</p>
                    </div>
                    <Button variant="outline" size="sm"><Pen className="h-4 w-4 mr-2"/>Edit Profile</Button>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>My Availability</CardTitle>
                    <CardDescription>A visual representation of when you're available for work. Green blocks indicate free time.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AvailabilityCalendar />
                </CardContent>
            </Card>
        </div>
    );
}
