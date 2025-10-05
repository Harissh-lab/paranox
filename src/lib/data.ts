export type Job = {
  id: string;
  title: string;
  business: string;
  logoId: string;
  location: string;
  distance: string;
  pay: string;
  hours: string;
  type: 'Cafe' | 'Retail' | 'Pharmacy' | 'Other';
};

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Barista & Counter Staff',
    business: 'Campus Coffee Co.',
    logoId: 'cafe-logo',
    location: 'Main Street',
    distance: '5 min walk',
    pay: '₹150/hr',
    hours: '4-8 PM, Mon-Fri',
    type: 'Cafe',
  },
  {
    id: '2',
    title: 'Shelf Stocker',
    business: 'Gupta Supermarket',
    logoId: 'supermarket-logo',
    location: 'University Avenue',
    distance: '10 min walk',
    pay: '₹120/hr',
    hours: 'Weekends, 6-10 PM',
    type: 'Retail',
  },
  {
    id: '3',
    title: 'Cashier & Sales',
    business: 'The Book Nook',
    logoId: 'bookstore-logo',
    location: 'College Road',
    distance: '2 min walk',
    pay: '₹130/hr',
    hours: 'Flexible 10-15 hrs/week',
    type: 'Retail',
  },
  {
    id: '4',
    title: 'Pharmacy Assistant',
    business: 'HealthFirst Pharmacy',
    logoId: 'pharmacy-logo',
    location: 'South Campus Gate',
    distance: '15 min walk',
    pay: '₹170/hr',
    hours: 'Evenings',
    type: 'Pharmacy',
  },
];

export type Application = {
  id: string;
  jobId: string;
  status: 'Applied' | 'Viewed' | 'Interview' | 'Offered' | 'Rejected';
  appliedDate: string;
};

export const applications: Application[] = [
  { id: '1', jobId: '1', status: 'Interview', appliedDate: '2 days ago' },
  { id: '2', jobId: '2', status: 'Viewed', appliedDate: '5 days ago' },
];

export type StudentApplicant = {
    id: string;
    name: string;
    university: string;
    skills: string[];
    availability: string;
    avatarUrlId: string;
};

export const applicants: StudentApplicant[] = [
    {
        id: 's1',
        name: 'Anya Sharma',
        university: 'City Engineering College',
        skills: ['Communication', 'Teamwork', 'Cash Handling'],
        availability: 'Mon-Fri 4 PM - 9 PM, Weekends free',
        avatarUrlId: 'avatar-student'
    },
    {
        id: 's2',
        name: 'Rohan Verma',
        university: 'State Arts University',
        skills: ['Customer Service', 'Problem Solving'],
        availability: 'Mon, Wed, Fri 10 AM - 2 PM',
        avatarUrlId: 'avatar-student'
    }
];

export type UserRole = 'student' | 'business' | 'customer';
