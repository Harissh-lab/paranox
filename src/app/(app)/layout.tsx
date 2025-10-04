"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Briefcase,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBag,
  User,
  Users,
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
  const isBusiness = pathname.startsWith("/business");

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
    { href: "/business/profile", label: "Profile", icon: User },
  ];

  const navLinks = isBusiness ? businessLinks : studentLinks;

  const studentAvatar = PlaceHolderImages.find((p) => p.id === "avatar-student");
  const businessAvatar = PlaceHolderImages.find((p) => p.id === "avatar-business");

  const pageTitle = navLinks.find(
    (link) => pathname.startsWith(link.href) && (link.href.length > (isBusiness ? 9 : 8) || link.href === pathname)
  )?.label || (isBusiness ? "Business Dashboard" : "Student Dashboard");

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
                <Link href={link.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(link.href) && (link.href.length > (isBusiness ? 9 : 8) || link.href === pathname)}
                    tooltip={link.label}
                  >
                    <link.icon />
                    <span>{link.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/settings" legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === "/settings"}
                  tooltip="Settings"
                >
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/" legacyBehavior passHref>
                <SidebarMenuButton tooltip="Logout">
                  <LogOut />
                  <span>Logout</span>
                </SidebarMenuButton>
              </Link>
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
            <Link href={isBusiness ? "/business/profile" : "/student/profile"}>
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={
                    isBusiness
                      ? businessAvatar?.imageUrl
                      : studentAvatar?.imageUrl
                  }
                  alt="Avatar"
                />
                <AvatarFallback>{isBusiness ? "BG" : "SA"}</AvatarFallback>
              </Avatar>
            </Link>
          </Button>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
