import { Listing } from "@/data/listings";
import { supabase } from "@/lib/aupabase";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";

type ListingsValue = {
  listings: Listing[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const ListingsContext = createContext<ListingsValue | null>(null);

export function ListingsProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const { data, error } = await supabase
      .from("listings")
      .select("*, agent:agents(*)")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else {
      setListings(data as Listing[]);
      setError(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <ListingsContext.Provider value={{ listings, loading, error, refresh }}>
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings() {
  const value = useContext(ListingsContext);
  if (!value) throw new Error("useListings must be used inside ListingsProvider");
  return value;
}