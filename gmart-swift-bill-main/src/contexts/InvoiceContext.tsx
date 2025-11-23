import { createContext, useContext, useState, ReactNode } from "react";

export interface Invoice {
  id: string;
  date: string;
  customer: string;
  phone: string;
  total: number;
  items: number;
  subtotal: number;
  gstAmount: number;
  itemsList: {
    id: string;
    name: string;
    quantity: number;
    price: number;
    total: number;
  }[];
}

interface InvoiceContextType {
  invoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, "id" | "date">) => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export const InvoiceProvider = ({ children }: { children: ReactNode }) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const addInvoice = (invoice: Omit<Invoice, "id" | "date">) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: `INV-${String(invoices.length + 1).padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
    };
    setInvoices((prev) => [newInvoice, ...prev]);
  };

  return (
    <InvoiceContext.Provider value={{ invoices, addInvoice }}>
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoice = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error("useInvoice must be used within InvoiceProvider");
  }
  return context;
};
