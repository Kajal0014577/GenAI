import {createContext,useEffect} from 'react';
import { useState } from 'react';
import { getMe } from './auth.api';
export const AuthContext = createContext()
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getAndSetUser = async () => {
            try{
            const userData = await getMe();
            setUser(userData);
            }finally{
            setLoading(false);
            }
        }
        getAndSetUser();
    }, []);
    return (
        <AuthContext.Provider value={{user, setUser, loading, setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}