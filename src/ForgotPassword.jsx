import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  const handleReset = () => {
    // For now, just alert. In real app, send reset email.
    alert(`Password reset link sent to ${email}`);
    nav("/login");
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f0f0'
    }}>
      <div style={{
        backgroundColor: '#00008B',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        width: '300px',
        textAlign: 'center',
        transition: 'transform 0.3s',
      }}
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      >
        <h2 style={{ color: '#ADD8E6', marginBottom: '20px' }}>Forgot Password</h2>
        <input
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            margin: '10px 0',
            border: '1px solid #ccc',
            borderRadius: '5px',
            transition: 'border-color 0.3s',
            boxSizing: 'border-box'
          }}
          onFocus={(e) => e.target.style.borderColor = '#FFA500'}
          onBlur={(e) => e.target.style.borderColor = '#ccc'}
        />
        <button
          onClick={handleReset}
          style={{
            width: '100%',
            padding: '10px',
            margin: '20px 0',
            backgroundColor: '#00008B',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#FFA500'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#00008B'}
        >
          Send Reset Link
        </button>
        <p
          onClick={() => nav("/login")}
          style={{
            cursor: 'pointer',
            color: '#ADD8E6',
            transition: 'color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.color = '#FFA500'}
          onMouseLeave={(e) => e.target.style.color = '#ADD8E6'}
        >
          Back to Login
        </p>
      </div>
    </div>
  );
}
