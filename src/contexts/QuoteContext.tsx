import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the structure of a quote item
export interface QuoteItem {
  id: string;
  title: string;
  price: string;
  quantity: number;
}

// Define the context type
interface QuoteContextType {
  quoteItems: QuoteItem[];
  addToQuote: (item: QuoteItem) => void;
  removeFromQuote: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearQuote: () => void;
}

// Create the context
const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

// Provider component
export const QuoteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);

  const addToQuote = (item: QuoteItem) => {
    // Check if item already exists
    const existingItemIndex = quoteItems.findIndex(i => i.id === item.id);
    
    if (existingItemIndex > -1) {
      // If item exists, update its quantity
      const updatedQuoteItems = [...quoteItems];
      updatedQuoteItems[existingItemIndex].quantity += item.quantity;
      setQuoteItems(updatedQuoteItems);
    } else {
      // If item doesn't exist, add it
      setQuoteItems([...quoteItems, item]);
    }
  };

  const removeFromQuote = (itemId: string) => {
    setQuoteItems(quoteItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    const updatedQuoteItems = quoteItems.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    );
    setQuoteItems(updatedQuoteItems);
  };

  const clearQuote = () => {
    setQuoteItems([]);
  };

  return (
    <QuoteContext.Provider 
      value={{ 
        quoteItems, 
        addToQuote, 
        removeFromQuote, 
        updateQuantity, 
        clearQuote 
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

// Custom hook for using the quote context
export const useQuote = () => {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
};
