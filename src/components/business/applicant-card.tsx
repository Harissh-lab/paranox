import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { StudentApplicant } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Clock, MessageSquare, University } from 'lucide-react';

export function ApplicantCard({ applicant }: { applicant: StudentApplicant }) {
  const avatar = PlaceHolderImages.find(p => p.id === applicant.avatarUrlId);
  return (
    <Card className="flex flex-col text-center">
      <CardHeader className="items-center">
        <Avatar className="h-20 w-20">
            {avatar && <AvatarImage src={avatar.imageUrl} alt={applicant.name} data-ai-hint={avatar.imageHint} />}
            <AvatarFallback>{applicant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="pt-2">
            <CardTitle>{applicant.name}</CardTitle>
            <CardDescription className="flex items-center justify-center gap-1.5 pt-1">
              <University className="h-4 w-4"/> {applicant.university}
            </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex flex-wrap justify-center gap-1">
            {applicant.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
        </div>
         <div className="text-sm text-muted-foreground pt-2 flex items-start gap-2 text-left">
            <Clock className="h-4 w-4 mt-1 shrink-0"/>
            <div><span className="font-medium text-foreground">Availability:</span> {applicant.availability}</div>
         </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" /> Message
        </Button>
        <Button>Shortlist</Button>
      </CardFooter>
    </Card>
  )
}
