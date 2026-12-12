import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_PROPERTIES } from '../data/properties';
import type { Property, SellerInquiry } from '../types/property';

interface MarketplaceContextValue {
  properties: Property[];
  favorites: string[];
  inquiries: SellerInquiry[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  addProperty: (property: Property) => void;
  addInquiry: (inquiry: Omit<SellerInquiry, 'id' | 'createdAt'>) => SellerInquiry;
  getPropertyById: (id: string) => Property | undefined;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const FAVORITES_KEY = 'estatepro_favorites_v1';
const USER_PROPERTIES_KEY = 'estatepro_user_properties_v1';
const INQUIRIES_KEY = 'estatepro_inquiries_v1';

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return ['EP-1001', 'EP-1030', 'EP-1043'];
  });

  const [userProperties, setUserProperties] = useState<Property[]>(() => {
    try {
      const saved = localStorage.getItem(USER_PROPERTIES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [inquiries, setInquiries] = useState<SellerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(USER_PROPERTIES_KEY, JSON.stringify(userProperties));
    } catch {
      // ignore
    }
  }, [userProperties]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  const properties = useMemo(() => {
    return [...userProperties, ...INITIAL_PROPERTIES];
  }, [userProperties]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  const addProperty = (property: Property) => {
    setUserProperties((prev) => [property, ...prev]);
  };

  const addInquiry = (inquiry: Omit<SellerInquiry, 'id' | 'createdAt'>) => {
    const newInquiry: SellerInquiry = {
      ...inquiry,
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return newInquiry;
  };

  const getPropertyById = (id: string) => properties.find((p) => p.id === id);

  return (
    <MarketplaceContext.Provider
      value={{
        properties,
        favorites,
        inquiries,
        toggleFavorite,
        isFavorite,
        addProperty,
        addInquiry,
        getPropertyById,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used inside MarketplaceProvider');
  }
  return ctx;
}
