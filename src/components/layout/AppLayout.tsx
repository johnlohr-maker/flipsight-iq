import React from "react";
import { Search, User } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Footer } from "@/components/layout/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useWatchlistStore } from "@/store/use-watchlist-store";
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  contentClassName?: string;
};
export function AppLayout({ children, container = false, className, contentClassName }: AppLayoutProps): JSX.Element {
  const searchQuery = useWatchlistStore(s => s.searchQuery);
  const setSearchQuery = useWatchlistStore(s => s.setSearchQuery);
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <SidebarInset className={`flex flex-col min-h-screen ${className || ""}`}>
        {/* Sticky Global Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-md md:px-6">
          <SidebarTrigger className="-ml-1" />
          <div className="flex flex-1 items-center gap-4 md:gap-8">
            <div className="relative w-full max-w-[400px] hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search metrics, items, markets..."
                className="h-9 w-full rounded-lg bg-secondary pl-9 text-sm border-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle className="relative top-0 right-0 h-9 w-9" />
            <Avatar className="h-8 w-8 border border-border cursor-pointer hover:opacity-80 transition-opacity">
              <AvatarFallback className="bg-emerald-500 text-white">
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1">
          {container ? (
            <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12" + (contentClassName ? ` ${contentClassName}` : "")}>
              {children}
            </div>
          ) : (
            children
          )}
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}