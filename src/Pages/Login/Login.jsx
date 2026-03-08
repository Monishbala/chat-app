import React, { useState } from 'react'
import "./Login.css"
import assets from "../../assets/assets.js"
import { signup, login, resetPass } from '../../Config/firebase.js'

const Login = () => {
  const [currState, setCurrState] = useState("Sign Up");
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (currState === "Sign Up") {
      signup(username, email, password);
    }
    else {
      login(email, password)
    }
  }



  return (
    <div className='login'>
      <img className='logo' src={assets.logo_big} alt='' />
      <form onSubmit={onSubmitHandler} className="login-form">
        <h2>{currState}</h2>
        {currState === "Sign Up" ? <input onChange={(e) => setUserName(e.target.value)} value={username} type="text" placeholder='username' required className="form-input" /> : null}
        <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder='Email address' required className="form-input" />
        <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder='password' required className="form-input" />
        <button type='submit'>{currState === "Sign Up" ? "Create Account" : "Login Now"}</button>
        <div className="login-term">
          <input type='checkbox' />
          <p>Agree to the terms of use & privacy policy</p>
        </div>
        <div className="login-forgot">
          {currState === "Sign Up" ? <p className='login-toggle'> Already have an account <span onClick={() => setCurrState("Login")}>click here</span></p> :
            <p className='login-toggle'> Create an account <span onClick={() => setCurrState("Sign Up")}>click here</span></p>
          }
          {
            currState === "Login" ? <p className='login-toggle'> Forgot Password <span onClick={() => resetPass(email)}>reset here</span></p> : null
          }
        </div>
      </form>
    </div>
  )
}

export default Login
