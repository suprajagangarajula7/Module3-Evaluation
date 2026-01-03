import React, { useContext, useRef } from 'react'
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
const emailRef= useRef();
const passwordRef=useRef();
const {login}= useContext(AuthContext);
const navigate = useNavigate();
   const handleLogin= ()=>{
    const role=login(
        emailRef.current.value,
        passwordRef.current.value 
    )
    if(!role){
        alert("Invalid Email/Password");
        return
    }
    if (role === "admin") navigate("/admin/dashboard")
    if (role === "customer") navigate("/customers/dashboard")
   }

  return (
    <div className='login'>
      <h2>Login</h2>
      <input type="text" ref={emailRef} placeholder='Enter email'/>
      <input type="password" ref={passwordRef} placeholder='Enter password'/>
        <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login