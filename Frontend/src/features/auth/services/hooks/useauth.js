import {useContext} from "react";
import { AuthContext } from "../auth.context.jsx";
import {login, register, logout, getMe} from "../auth.api.js";
export const useauth = () => {
    const context = useContext(AuthContext);
    const {user, setUser, loading, setLoading} = context
    const handleLogin = async (email, password) => {
        setLoading(true)
        try {
            const data = await login({email, password})
            if(data?.user){
            setUser(data.user)
            return true;
            }
            return false;
        } catch (error) {
            console.error("login failed:", error.response?.data?.message || error.message);
            return false;
        }finally{
            setLoading(false)
        }
    };
       // const data =await login({email, password})
        //setUser(data.user)
        //etLoading(false)
    const handleRegister = async (username, email, password) => {
        setLoading(true)
        try {
        const data = await register({username, email, password})
        setUser(data.user)
        }catch (error) {
        }finally{
            setLoading(false)
        }
    }
    const handleLogout = async () => {
        setLoading(true)
        try {
        const data =await logout()
        setUser(null)
        }catch (error) {
        }finally{
        setLoading(false)
        }
    }
    /*useEffect(() => {
        const getAndSetUser = async () => {
            const userData = await getMe();
            setUser(userData);
            setLoading(false);
        }
        getAndSetUser();
    }, []);*/
    return {user, loading, handleLogin, handleRegister, handleLogout}
}