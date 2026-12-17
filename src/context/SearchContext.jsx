import { createContext, useContext, useState } from 'react'

// Texto del buscador: lo escribe el encabezado y lo usa el catálogo.
const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [search, setSearch] = useState('')
  return <SearchContext.Provider value={{ search, setSearch }}>{children}</SearchContext.Provider>
}

export const useSearch = () => useContext(SearchContext)
