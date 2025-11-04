import { createContext, useState,type ReactNode } from "react"

type SearchContextType = {
  isFirstSearch: boolean;
  toggleIsfirstSearch: () => void;
};

export const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isFirstSearch, setIsfirstSearch] = useState<boolean>(false);

  const toggleIsfirstSearch = () => {
    setIsfirstSearch(true);
  };

  return (
    <SearchContext.Provider value={{ isFirstSearch, toggleIsfirstSearch }}>
      {children}
    </SearchContext.Provider>
  );
}