import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, FileText, Package, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/gmart-logo-circle.png";

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/billing", label: "Billing", icon: ShoppingCart },
    { path: "/products", label: "Products", icon: Package },
    { path: "/invoices", label: "Invoices", icon: FileText },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="GMART" className="h-12 w-12 rounded-full transition-transform group-hover:scale-110" />
            <span className="text-2xl font-brand font-bold tracking-wide bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              GMART
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
