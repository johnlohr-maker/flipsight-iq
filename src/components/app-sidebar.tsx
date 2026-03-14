import React from "react";
import { LayoutDashboard, Bookmark, Settings, HelpCircle, TrendingUp, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { useWatchlistStore } from "@/store/use-watchlist-store";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  const items = useWatchlistStore((s) => s.items);
  const watchlistCount = items?.length || 0;
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Hot Flips", href: "/hot-flips", icon: Zap, badge: "NEW" },
    { name: "Watchlist", href: "/watchlist", icon: Bookmark, badge: watchlistCount > 0 ? watchlistCount : undefined },
    { name: "Trends", href: "/dashboard", icon: TrendingUp },
  ];
  const handleSupportClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.info("Priority Support", {
      description: "Support portal is currently being upgraded for Pro users. Expected online: Q3 2026.",
    });
  };
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-4 border-b border-border/50">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            FlipSight <span className="text-emerald-500">IQ</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navigation.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === item.href}
                  tooltip={item.name}
                  className="transition-all duration-200"
                >
                  <Link to={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span className="font-medium flex-1">{item.name}</span>
                    {item.badge !== undefined && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          "ml-auto h-5 px-1.5 text-[10px] font-bold",
                          item.badge === "NEW"
                            ? "bg-indigo-500 text-white border-none"
                            : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-border/50 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings" isActive={location.pathname === "/settings"}>
              <Link to="/settings">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Support" onClick={handleSupportClick}>
              <HelpCircle className="h-4 w-4" />
              <span>Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}