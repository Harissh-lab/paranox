"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Briefcase,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  User,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const getRole = () => {
    if (pathname.startsWith("/business")) return "business";
    if (pathname.startsWith("/student")) return "student";
    if (pathname.startsWith("/shopper")) return "customer";
    return "customer";
  }

  const role = getRole();
  const isBusiness = role === 'business';
  const isStudent = role === 'student';
  const isCustomer = role === 'customer';

  const studentLinks = [
    { href: "/student", label: "Job Board", icon: LayoutDashboard },
    { href: "/student/applications", label: "My Applications", icon: Briefcase },
    { href: "/student/deals", label: "Local Deals", icon: ShoppingBag },
    { href: "/student/profile", label: "Profile", icon: User },
  ];

  const businessLinks = [
    { href: "/business", label: "Dashboard", icon: LayoutDashboard },
    { href: "/business/jobs", label: "Job Postings", icon: Briefcase },
    { href: "/business/applicants", label: "Applicants", icon: Users },
    { href: "/business/deals", label: "Flash Deals", icon: ShoppingBag },
    { href: "/business/inventory", label: "Inventory", icon: Package },
    { href: "/business/profile", label: "Profile", icon: User },
  ];

  const customerLinks = [
    { href: "/shopper", label: "Products", icon: ShoppingBag },
    { href: "/shopper/deals", label: "Flash Deals", icon: Zap },
    { href: "/student/profile", label: "Profile", icon: User }, // Reuse student profile for now
  ];

  const navLinks = isStudent ? studentLinks : (isBusiness ? businessLinks : customerLinks);
  const studentAvatar = PlaceHolderImages.find((p) => p.id === "avatar-student");
  const businessAvatar = PlaceHolderImages.find((p) => p.id === "avatar-business");
  const customerAvatar = PlaceHolderImages.find((p) => p.id === "avatar-customer"); 

  const getPageTitle = () => {
    // Handle exact matches first
    if (pathname === '/shopper') return "Products";
    if (pathname === '/shopper/deals') return "Flash Deals";

    const link = navLinks.find(link => pathname.startsWith(link.href) && (link.href === pathname || pathname.length > link.href.length));
    if (link) return link.label;
    if (isBusiness) return "Business Dashboard";
    if (isStudent) return "Student Dashboard";
    if (isCustomer) return "Products";
    return "CampusConnect";
  };
  
  const pageTitle = getPageTitle();

  const getProfileLink = () => {
    if(isBusiness) return "/business/profile";
    if(isStudent) return "/student/profile";
    return "/student/profile"; // Reuse student profile for now
  }

  const getAvatar = () => {
    if(isBusiness) return businessAvatar;
    if(isStudent) return studentAvatar;
    return customerAvatar;
  }

  const getFallback = () => {
    if(isBusiness) return "BG";
    if(isStudent) return "SA";
    return "CU";
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary-foreground/90" />
            <h2 className="text-lg font-semibold font-headline text-primary-foreground/90">
              CampusConnect
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href + '/'))}
                  tooltip={link.label}
                >
                  <Link href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/settings"}
                tooltip="Settings"
              >
                <Link href="/settings">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Logout">
                <Link href="/">
                  <LogOut />
                  <span>Logout</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold font-headline">{pageTitle}</h1>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href={getProfileLink()}>
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={getAvatar()?.imageUrl}
                  alt="Avatar"
                />
                <AvatarFallback>{getFallback()}</AvatarFallback>
              </Avatar>
            </Link>
          </Button>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
