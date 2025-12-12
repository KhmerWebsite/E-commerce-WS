import React, { useState } from 'react';

const Login = () => {
  const [txtuser, setUser] = useState("");
  const [txtPass, setPass] = useState("");

  function login() {
    if (txtuser === "" || txtPass === "") {
      alert("Empty username or password");
    } else {
      localStorage.setItem('USER', txtuser);
      window.location.href = "/";
    }
  }

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #e1d1e2ff, #de55c3ff)',
    fontFamily: 'Arial, sans-serif',
  };

  const formStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    border: '2px solid #de55ceff',
    boxShadow: '0px 4px 10px rgba(0,0,0,0.2)',
    width: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  };

  const inputStyle = {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '14px',
    outline: 'none',
  };

  const buttonStyle = {
    padding: '10px',
    backgroundColor: '#de55dcff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  };

  const labelStyle = {
    fontWeight: 'bold',
    fontSize: '14px',
    color: '#333',
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#f13ccdff',
    marginBottom: '10px',
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle}>
        <h3 style={titleStyle}>Login E-Commerce Account</h3>

        <label style={labelStyle}>Username:</label>
        <input
          type="text"
          value={txtuser}
          onChange={(e) => setUser(e.target.value)}
          style={inputStyle}
          placeholder="Enter username"
        />

        <label style={labelStyle}>Password:</label>
        <input
          type="password"
          value={txtPass}
          onChange={(e) => setPass(e.target.value)}
          style={inputStyle}
          placeholder="Enter password"
        />

        <button type="button" onClick={login} style={buttonStyle}>
          Sign in
        </button>
      </form>
    </div>
  );
};

export default Login;
