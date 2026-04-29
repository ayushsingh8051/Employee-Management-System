import axios from "axios";
import React, { createContext, useState, useContext, useEffect } from "react";

const userContext = createContext();


const AuthContext = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const verifyuser = async () => {
            
            try {
                const token = localStorage.getItem("token")
                if(token){
                    const response = await axios.get('http/localhost:5001/api/auth/verify', {
                    headers: {
                        'Authorization': `Bearer ${token}` 
                    }
                })
                if(response.data.success){
                    setUser(response.data.user)
                }
                }else{
                    setUser(null)
                    setLoading(false)
                }
            }catch (error) {
                if(error.response && !error.response.data.success){
                    setUser(null)
                }
            }finally{
                setLoading(false)
            }
        }
        verifyuser()
    }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = (user) => {
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("employee");
  };

  return (
    <userContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </userContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(userContext);
};

export default AuthContext;