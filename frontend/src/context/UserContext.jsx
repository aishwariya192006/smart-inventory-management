import { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('smartInventoryUser');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      fullName: 'Admin User',
      email: 'admin@smartinventory.com',
      role: 'System Administrator'
    };
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smartInventoryTheme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('smartInventoryUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('smartInventoryTheme', theme);
    if (theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [theme]);

  const updateUser = (newUserData) => {
    setUser(newUserData);
  };

  return (
    <UserContext.Provider value={{ user, updateUser, theme, setTheme }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
