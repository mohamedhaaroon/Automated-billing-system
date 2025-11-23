import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Plus, Minus, Printer, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useBilling } from "@/contexts/BillingContext";
import { useInvoice } from "@/contexts/InvoiceContext";
import { useNavigate } from "react-router-dom";

const Billing = () => {
  const { items, addItem: addItemToCart, removeItem, updateQuantity, clearItems } = useBilling();
  const { addInvoice } = useInvoice();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [currentItem, setCurrentItem] = useState({ name: "", quantity: 1, price: 0 });

  const gstRate = 5;
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const gstAmount = (subtotal * gstRate) / 100;
  const grandTotal = subtotal + gstAmount;

  const addItem = () => {
    if (!currentItem.name || currentItem.price <= 0) {
      toast.error("Please enter valid item details");
      return;
    }

    addItemToCart(currentItem.name, currentItem.price, currentItem.quantity);
    setCurrentItem({ name: "", quantity: 1, price: 0 });
    toast.success("Item added to invoice");
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
    toast.success("Item removed");
  };

  const clearAll = () => {
    clearItems();
    setCustomerName("");
    setCustomerPhone("");
    toast.success("Invoice cleared");
  };

  const generateInvoice = () => {
    if (!customerName || items.length === 0) {
      toast.error("Please add customer details and items");
      return;
    }
    
    addInvoice({
      customer: customerName,
      phone: customerPhone,
      total: grandTotal,
      items: items.length,
      subtotal,
      gstAmount,
      itemsList: items,
    });
    
    clearItems();
    setCustomerName("");
    setCustomerPhone("");
    toast.success("Invoice saved successfully!");
    navigate("/invoices");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        Create Invoice
      </h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Input Section */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Customer Details</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="customerName">Customer Name</Label>
                <Input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <Label htmlFor="customerPhone">Phone Number</Label>
                <Input
                  id="customerPhone"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Add Products</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="itemName">Product Name</Label>
                <Input
                  id="itemName"
                  value={currentItem.name}
                  onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })}
                  placeholder="Enter product name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={currentItem.quantity}
                    onChange={(e) => setCurrentItem({ ...currentItem, quantity: parseInt(e.target.value) || 1 })}
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price (₹)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={currentItem.price}
                    onChange={(e) => setCurrentItem({ ...currentItem, price: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <Button onClick={addItem} className="w-full" size="lg">
                <Plus className="mr-2 h-5 w-5" /> Add to Invoice
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column - Invoice Preview */}
        <div>
          <Card className="p-6 sticky top-24">
            <div className="text-center mb-6 pb-4 border-b-2 border-dashed">
              <h2 className="text-3xl font-bold text-primary mb-1">GMART</h2>
              <p className="text-sm text-muted-foreground">Invoice Preview</p>
              <p className="text-xs text-muted-foreground mt-1">Date: {new Date().toLocaleDateString()}</p>
            </div>

            {customerName && (
              <div className="mb-4 pb-4 border-b">
                <p className="font-semibold">Customer: {customerName}</p>
                {customerPhone && <p className="text-sm text-muted-foreground">Phone: {customerPhone}</p>}
              </div>
            )}

            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {items.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No items added yet</p>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 p-2 bg-secondary/30 rounded">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.name}</p>
                      <p className="text-sm text-muted-foreground">₹{item.price} × {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, -1)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button size="icon" variant="destructive" className="h-7 w-7" onClick={() => handleRemoveItem(item.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <span className="font-semibold min-w-[60px] text-right">₹{item.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2 pt-4 border-t-2 border-dashed">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>GST ({gstRate}%):</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Grand Total:</span>
                <span className="text-primary">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button onClick={generateInvoice} className="gap-2">
                <Save className="h-4 w-4" /> Save
              </Button>
              <Button onClick={() => window.print()} variant="secondary" className="gap-2">
                <Printer className="h-4 w-4" /> Print
              </Button>
            </div>
            <Button onClick={clearAll} variant="outline" className="w-full mt-3 gap-2">
              <Trash2 className="h-4 w-4" /> Clear All
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Billing;
