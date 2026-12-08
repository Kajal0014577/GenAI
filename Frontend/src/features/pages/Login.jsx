import React,{useState} from "react";
import { Link } from "react-router";
import './auth.form.scss';
import {useauth} from "../auth/services/hooks/useauth.js";
import { useNavigate } from "react-router";
const Login = () => {
  const {loading, handleLogin} = useauth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const handleSubmit = async (e) => {
    e.preventDefault()
    const sucess = await handleLogin(email, password);
    if(sucess) {
    navigate("/") // Redirect to home page after successful login
  }
}
  if(loading){
    return <main><h1>Loading...</h1></main>
  }
    return (
    <main>
        <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <label htmlFor="email">Email:</label>
                <input onChange={(e) => {setEmail(e.target.value)}} value={email} 
                type="email" id="email" name="email" required />
            </div>
            <div className="input-group">
                <label htmlFor="password">Password:</label>
                <input onChange={(e) => {setPassword(e.target.value)}} value={password} 
                type="password" id="password" name="password" required />
            </div>
            <button className="button primary-button">Login</button>
        </form>
        <div className="footer">
        <p>Don't have an account?</p><Link to="/register">Register</Link></div>
        </div>
    </main>
  )
}
export default Login;