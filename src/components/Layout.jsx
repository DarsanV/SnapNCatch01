import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Bot, LayoutDashboard, Mail, MessageSquare, TrendingUp, Sparkles, Target, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const navItems = [
    { path: "/", label: "Home", icon: Sparkles },
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/campaign-generator", label: "Campaign Generator", icon: Mail },
    { path: "/chatbot", label: "Insights Chatbot", icon: MessageSquare },
    { path: "/lead-scorer", label: "Lead Scorer", icon: Target },
    { path: "/content-recommender", label: "Content Recommender", icon: Bot },
    { path: "/sentiment-tracker", label: "Sentiment Tracker", icon: TrendingUp },
  ];

  const handleLogout = () => {
    localStorage.removeItem("clids_auth");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 to-background">
      <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CLIDS
          </h1>
          <p className="text-xs text-sidebar-foreground/60 mt-1">Marketing AI Suite</p>
        </div>
        
        <nav className="px-3 space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </Button>
        </div>
      </aside>

      <main className="ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
};

export default Layout;
