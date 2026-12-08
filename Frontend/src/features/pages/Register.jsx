import React,{useState} from 'react';
import { Link, useNavigate } from 'react-router';
import {useauth} from "../auth/services/hooks/useauth.js";
const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {loading, handleRegister} = useauth();
  const handleSubmit = async (event) => {
    event.preventDefault();
    await handleRegister(username, email, password);
    navigate("/"); // Redirect to login page after successful registration
  }  
    if(loading){
    return <main><h1>Loading...</h1></main>
  }
  return (
    <main>
        <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
                <label htmlFor="username">Username:</label>
                <input onChange={(e) => {setUsername(e.target.value)}}
                type="text" id="username" name="username" required />
            </div>
            <div className="input-group">
                <label htmlFor="email">Email:</label>
                <input onChange={(e) => {setEmail(e.target.value)}}
                type="email" id="email" name="email" required />
            </div>
            <div className="input-group">
                <label htmlFor="password">Password:</label>
                <input onChange={(e) => {setPassword(e.target.value)}}
                type="password" id="password" name="password" required />
            </div>
            <button className="button primary-button">Register</button>
        </form>
        <div className="login-link">
        <p>Already have an account?</p><Link to="/login" className='login-link'>Login</Link></div>
        </div>
    </main>
  )
}
export default Register;