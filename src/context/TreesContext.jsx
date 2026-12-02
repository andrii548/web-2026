import { createContext, useContext, useState } from 'react';

const TreesContext = createContext(null);

const DEFAULT_FILTERS = { query: '', material: 'all', height: 'all', sort: '' };


export function TreesProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  function changeFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return (
    <TreesContext.Provider value={{ filters, changeFilter, resetFilters }}>
      {children}
    </TreesContext.Provider>
  );
}

export function useTrees() {
  return useContext(TreesContext);
}
