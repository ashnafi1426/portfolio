import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const RoleContext = createContext();

const STORAGE_KEY = 'portfolio-active-role';

const HASH_TO_ROLE = {
  '#marketing': 'smm',
  '#developer': 'fullstack',
  '#mobile': 'mobile',
};

const ROLE_TO_HASH = {
  smm: '#marketing',
  fullstack: '#developer',
  mobile: '#mobile',
};

const VALID_ROLES = new Set(['smm', 'fullstack', 'mobile']);

function getInitialRole() {
  if (typeof window !== 'undefined') {
    const hashRole = HASH_TO_ROLE[window.location.hash.toLowerCase()];
    if (hashRole) {
      return hashRole;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_ROLES.has(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors (e.g., private browsing or disabled storage)
    }
  }
  return 'smm';
}

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within RoleProvider');
  }
  return context;
};

export const RoleProvider = ({ children }) => {
  const [activeRole, setActiveRole] = useState(getInitialRole);

  const selectRole = useCallback((roleId) => {
    if (!VALID_ROLES.has(roleId)) return;
    setActiveRole(roleId);

    try {
      window.localStorage.setItem(STORAGE_KEY, roleId);
    } catch {
      // Ignore storage errors
    }

    const nextHash = ROLE_TO_HASH[roleId];
    if (nextHash && window.location.hash.toLowerCase() !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hashRole = HASH_TO_ROLE[window.location.hash.toLowerCase()];
      if (hashRole) {
        setActiveRole(hashRole);
        try {
          window.localStorage.setItem(STORAGE_KEY, hashRole);
        } catch {
          // Ignore storage errors
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <RoleContext.Provider value={{ activeRole, selectRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export default RoleContext;
