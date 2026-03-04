import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated } from "../services/AuthService";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/users");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div style={{ padding: 20 }}>
      <h1>SPS REACT TEST</h1>

      <p>Bem-vindo ao teste técnico.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Link to="/login">Ir para Login</Link>
        <Link to="/users">Gerenciar Usuários</Link>
      </div>
    </div>
  );
}

export default Home;