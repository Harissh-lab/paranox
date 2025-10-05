
"use client";

import Link from "next/link";
import {
  Activity,
  Briefcase,
  User,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.021 35.596 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
  )
}

export function AuthForm() {
  const [role, setRole] = useState("student");
  const [tab, setTab] = useState("login");
  const isLogin = tab === 'login';

  const buttonText = isLogin ? "Login to your Dashboard" : "Create Account";
  
  const getLinkHref = () => {
    if (role === 'student') return '/student';
    if (role === 'business') return '/business';
    if (role === 'customer') return '/shopper';
    return '/'; // Fallback
  }

  const linkHref = getLinkHref();

  return (
    <div className="flex flex-col items-center space-y-4">
       <div className="flex items-center space-x-2">
         <Activity className="h-8 w-8 text-primary" />
         <h1 className="text-3xl font-bold font-headline text-foreground">CampusConnect</h1>
       </div>
       <p className="text-muted-foreground text-center">Your hyper-local student ecosystem.</p>

      <Tabs defaultValue="login" className="w-full" onValueChange={setTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Welcome Back</CardTitle>
              <CardDescription>
                How are you using CampusConnect today?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <RadioGroup value={role} onValueChange={setRole} className="grid grid-cols-3 gap-4">
                <div>
                  <RadioGroupItem value="student" id="student-login" className="peer sr-only" />
                  <Label
                    htmlFor="student-login"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <User className="mb-3 h-6 w-6" />
                    Student
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="business" id="business-login" className="peer sr-only" />
                  <Label
                    htmlFor="business-login"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <Briefcase className="mb-3 h-6 w-6" />
                    Business
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="customer" id="customer-login" className="peer sr-only" />
                  <Label
                    htmlFor="customer-login"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <ShoppingBag className="mb-3 h-6 w-6" />
                    Shopper
                  </Label>
                </div>
              </RadioGroup>
              <div className="space-y-2">
                <Label htmlFor="email-login">Email</Label>
                <Input id="email-login" type="email" placeholder="you@email.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="password-login">Password</Label>
                  <Link href="#" className="ml-auto inline-block text-sm underline">
                    Forgot your password?
                  </Link>
                </div>
                <Input id="password-login" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full" asChild>
                <Link href={linkHref}>{buttonText}</Link>
              </Button>
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <GoogleIcon /> Login with Google
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>How will you be using CampusConnect?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <RadioGroup value={role} onValueChange={setRole} className="grid grid-cols-3 gap-4">
                 <div className="group">
                  <RadioGroupItem value="student" id="student" className="peer sr-only" />
                  <Label
                    htmlFor="student"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <User className="mb-3 h-6 w-6" />
                    Student
                    <span className="text-xs text-muted-foreground peer-data-[state=checked]:text-primary-foreground group-hover:text-primary-foreground mt-1 text-center">Find local jobs and deals</span>
                  </Label>
                </div>
                <div className="group">
                  <RadioGroupItem value="business" id="business" className="peer sr-only" />
                  <Label
                    htmlFor="business"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <Briefcase className="mb-3 h-6 w-6" />
                    Business
                    <span className="text-xs text-muted-foreground peer-data-[state=checked]:text-primary-foreground group-hover:text-primary-foreground mt-1 text-center">Hire staff and sell stock</span>
                  </Label>
                </div>
                <div className="group">
                  <RadioGroupItem value="customer" id="customer" className="peer sr-only" />
                  <Label
                    htmlFor="customer"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                  >
                    <ShoppingBag className="mb-3 h-6 w-6" />
                    Shopper
                    <span className="text-xs text-muted-foreground peer-data-[state=checked]:text-primary-foreground group-hover:text-primary-foreground mt-1 text-center">Browse and buy local deals</span>
                  </Label>
                </div>
              </RadioGroup>
              <div className="space-y-2">
                <Label htmlFor="email-signup">Email</Label>
                <Input id="email-signup" type="email" placeholder={role === 'student' ? "student@university.edu" : (role === 'business' ? "owner@business.com" : "shopper@email.com")} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-signup">Password</Label>
                <Input id="password-signup" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full" asChild>
                <Link href={linkHref}>{buttonText}</Link>
              </Button>
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <GoogleIcon /> Sign up with Google
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      <p className="px-8 text-center text-sm text-muted-foreground">
        By clicking continue, you agree to our{" "}
        <Link
          href="#"
          className="underline underline-offset-4 hover:text-primary"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          href="#"
          className="underline underline-offset-4 hover:text-primary"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}

    
    
    