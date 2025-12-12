

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ParkingCircle,
  Search,
  PlusCircle,
  LayoutDashboard,
  Calendar,
  LogOut,
  Menu,
  User
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const publicNav = [
    {
      title: "Home",
      url: createPageUrl("Home"),
      icon: ParkingCircle,
    },
    {
      title: "Browse Parking",
      url: createPageUrl("Browse"),
      icon: Search,
    },
  ];

  const customerNav = [
    {
      title: "Home",
      url: createPageUrl("Home"),
      icon: ParkingCircle,
    },
    {
      title: "Browse Parking",
      url: createPageUrl("Browse"),
      icon: Search,
    },
    {
      title: "My Bookings",
      url: createPageUrl("MyBookings"),
      icon: Calendar,
    },
  ];

  const ownerNav = [
    {
      title: "Home",
      url: createPageUrl("Home"),
      icon: ParkingCircle,
    },
    {
      title: "Browse Parking",
      url: createPageUrl("Browse"),
      icon: Search,
    },
    {
      title: "My Listings",
      url: createPageUrl("MyListings"),
      icon: LayoutDashboard,
    },
    {
      title: "Add Parking Space",
      url: createPageUrl("AddParkingSpace"),
      icon: PlusCircle,
    },
    {
      title: "My Bookings",
      url: createPageUrl("MyBookings"),
      icon: Calendar,
    },
  ];

  const navigationItems = !user ? publicNav : (user?.role === 'admin' ? ownerNav : customerNav);

  const handleLogout = () => {
    base44.auth.logout();
  };

  const getUserInitials = () => {
    if (!user?.full_name) return "U";
    return user.full_name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
        <Sidebar className="border-r border-slate-200/50 backdrop-blur-xl bg-white/80 relative overflow-hidden">
          {/* Animated Cars in Sidebar */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
            <motion.div
              className="absolute text-4xl"
              animate={{
                y: ['-10%', '110%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              🚗
            </motion.div>
            <motion.div
              className="absolute right-0 text-3xl"
              animate={{
                y: ['110%', '-10%'],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
                delay: 5,
              }}
            >
              🚕
            </motion.div>
          </div>

          <SidebarHeader className="border-b border-slate-200/50 p-6 relative z-10">
            <Link to={createPageUrl("Browse")} className="flex items-center gap-3 group">
              <motion.div 
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ParkingCircle className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h2 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  ParkEasy
                </h2>
                <p className="text-xs text-slate-500">Find Your Perfect Spot</p>
              </div>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="p-3 relative z-10">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-xl mb-1 ${
                          location.pathname === item.url 
                            ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:from-blue-700 hover:to-teal-700 hover:text-white shadow-lg' 
                            : ''
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-slate-200/50 p-4 relative z-10">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start hover:bg-slate-100 rounded-xl">
                    <div className="flex items-center gap-3 w-full">
                      <Avatar className="w-10 h-10 border-2 border-slate-200">
                        <AvatarFallback className="bg-gradient-to-br from-blue-600 to-teal-600 text-white font-semibold">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0 text-left">
                        <p className="font-semibold text-sm truncate">{user.full_name}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {user.role === 'admin' ? 'Owner Account' : 'Customer Account'}
                        </p>
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                onClick={() => base44.auth.redirectToLogin()} 
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
              >
                Sign In
              </Button>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200/50 px-6 py-4 lg:hidden sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-slate-100 p-2 rounded-lg transition-colors duration-200">
                <Menu className="w-5 h-5" />
              </SidebarTrigger>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <ParkingCircle className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  ParkEasy
                </h1>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

