import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Printer, Download } from "lucide-react";
import { toast } from "sonner";
import { useInvoice } from "@/contexts/InvoiceContext";

const Invoices = () => {
  const { invoices } = useInvoice();

  const handlePrint = (invoiceId: string) => {
    toast.success(`Printing invoice ${invoiceId}`);
  };

  const handleDownload = (invoiceId: string) => {
    toast.success(`Downloading invoice ${invoiceId}`);
  };

  const totalSales = invoices.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Invoice History
        </h1>
        <p className="text-muted-foreground">View and manage all your invoices</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
          <p className="text-sm text-muted-foreground mb-1">Total Invoices</p>
          <p className="text-3xl font-bold text-primary">{invoices.length}</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5">
          <p className="text-sm text-muted-foreground mb-1">Total Sales</p>
          <p className="text-3xl font-bold text-accent">₹{totalSales.toFixed(2)}</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10">
          <p className="text-sm text-muted-foreground mb-1">Avg. Invoice Value</p>
          <p className="text-3xl font-bold text-primary">₹{(totalSales / invoices.length).toFixed(2)}</p>
        </Card>
      </div>

      <div className="space-y-4">
        {invoices.length === 0 ? (
          <Card className="p-12 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Invoices Yet</h3>
            <p className="text-muted-foreground">Create your first invoice from the Billing page</p>
          </Card>
        ) : (
          invoices.map((invoice) => (
          <Card key={invoice.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{invoice.id}</h3>
                    <Badge variant="outline">{invoice.items} items</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{invoice.customer}</p>
                  <p className="text-xs text-muted-foreground">Phone: {invoice.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">₹{invoice.total.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">{invoice.date}</p>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handlePrint(invoice.id)}
                  >
                    <Printer className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handleDownload(invoice.id)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Invoices;
