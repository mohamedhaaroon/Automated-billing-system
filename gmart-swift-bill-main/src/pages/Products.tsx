import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useBilling } from "@/contexts/BillingContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { addItem } = useBilling();
  const navigate = useNavigate();
  
  const products = [
    { id: 1, name: "Fresh Tomatoes", price: 40, unit: "kg", category: "Vegetables", stock: 50 },
    { id: 2, name: "Basmati Rice", price: 120, unit: "kg", category: "Grains", stock: 100 },
    { id: 3, name: "Milk", price: 55, unit: "liter", category: "Dairy", stock: 30 },
    { id: 4, name: "Bread", price: 35, unit: "piece", category: "Bakery", stock: 25 },
    { id: 5, name: "Chicken", price: 180, unit: "kg", category: "Meat", stock: 20 },
    { id: 6, name: "Apples", price: 150, unit: "kg", category: "Fruits", stock: 40 },
    { id: 7, name: "Potatoes", price: 30, unit: "kg", category: "Vegetables", stock: 80 },
    { id: 8, name: "Yogurt", price: 45, unit: "piece", category: "Dairy", stock: 35 },
    { id: 9, name: "Cooking Oil", price: 140, unit: "liter", category: "Oils", stock: 45 },
    { id: 10, name: "Eggs", price: 70, unit: "dozen", category: "Dairy", stock: 60 },
    { id: 11, name: "Bananas", price: 50, unit: "dozen", category: "Fruits", stock: 55 },
    { id: 12, name: "Onions", price: 35, unit: "kg", category: "Vegetables", stock: 70 },
  ];

  const categories = ["All", "Vegetables", "Fruits", "Dairy", "Grains", "Bakery", "Meat", "Oils"];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Vegetables: "bg-green-100 text-green-800",
      Fruits: "bg-orange-100 text-orange-800",
      Dairy: "bg-blue-100 text-blue-800",
      Grains: "bg-yellow-100 text-yellow-800",
      Bakery: "bg-pink-100 text-pink-800",
      Meat: "bg-red-100 text-red-800",
      Oils: "bg-purple-100 text-purple-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const addToBilling = (productName: string, price: number) => {
    addItem(productName, price, 1);
    toast.success(`${productName} added to billing`);
    navigate("/billing");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Product Catalog
        </h1>
        <p className="text-muted-foreground">Browse our fresh products and add them to your invoice</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Button
            key={category}
            variant={category === "All" ? "default" : "outline"}
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <ShoppingCart className="h-20 w-20 text-primary/30" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <Badge className={getCategoryColor(product.category)}>
                  {product.category}
                </Badge>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                <span className="text-sm text-muted-foreground">per {product.unit}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Stock: {product.stock}</span>
                <Button
                  size="sm"
                  onClick={() => addToBilling(product.name, product.price)}
                  className="gap-1"
                >
                  <ShoppingCart className="h-3 w-3" /> Add
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Products;
