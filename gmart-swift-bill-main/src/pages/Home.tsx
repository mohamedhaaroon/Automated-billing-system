import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, FileText, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-grocery.jpg";

const Home = () => {
  const features = [
    {
      icon: ShoppingCart,
      title: "Quick Billing",
      description: "Generate invoices in seconds with our intuitive interface",
      color: "text-primary",
    },
    {
      icon: Package,
      title: "Product Management",
      description: "Manage your inventory with ease and efficiency",
      color: "text-accent",
    },
    {
      icon: FileText,
      title: "Invoice History",
      description: "Access and reprint all your past invoices anytime",
      color: "text-primary",
    },
    {
      icon: TrendingUp,
      title: "Sales Analytics",
      description: "Track your business growth with detailed reports",
      color: "text-accent",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-brand font-extrabold mb-6 animate-fade-in tracking-wide">
            Welcome to GMART
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-95 animate-fade-in">
            Your Complete Grocery Billing & Invoice Management Solution
          </p>
          <div className="flex gap-4 justify-center animate-fade-in">
            <Link to="/billing">
              <Button size="lg" variant="secondary" className="text-lg px-8 shadow-lg hover:shadow-xl transition-all">
                Start Billing
                <ShoppingCart className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/products">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 border-white text-white hover:bg-white hover:text-primary shadow-lg">
                View Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose GMART?</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Powerful features designed for modern grocery stores
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card"
                >
                  <Icon className={`h-12 w-12 mb-4 ${feature.color}`} />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-95">
            Create your first invoice in under a minute
          </p>
          <Link to="/billing">
            <Button size="lg" variant="secondary" className="text-lg px-10 shadow-xl hover:shadow-2xl">
              Create Invoice Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
