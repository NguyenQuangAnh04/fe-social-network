import { createContext, useContext, useEffect, useState } from "react";
import { getInforUser } from "../api/userService";
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  useEffect(() => {
    const fetchUser = async () => {
      const res = await getInforUser();
      setCurrentUser(res.data);
    };
    fetchUser();
  }, []);
  
  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
