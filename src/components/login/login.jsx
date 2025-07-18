import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import stylelogin from "./login.module.css";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://fakestoreapi.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
      });

    let isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      navigate("/home");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please fill in both fields');
      return;
    }

    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "fake-jwt-token");
      navigate("/home");
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className={stylelogin.login}>
      <h2>
        <span style={{olor:"#a749ff", }}>Login</span> | <b>Register</b>
      </h2>

      <form onSubmit={handleSubmit} className={stylelogin.form}>
        <div className={stylelogin.formGroup}>
          {/* <label htmlFor="email">Username</label><br /> */}
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={stylelogin.formGroupPassword}>
          {/* <label htmlFor="password">Password</label><br /> */}
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* <div className={stylelogin.options}>
          <label>
            <input type="checkbox" id="remember" />
            Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div> */}

        <div className={stylelogin.formGroupLogin}>
          <button type="submit">LOGIN</button>
        </div>
      </form>
    </div>
  );
}

export default Login;
