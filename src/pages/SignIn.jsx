import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { login } from "../services/AuthService";
import { toastSuccess, toastError } from "../services/ToastService";

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    padding: "40px",
    width: "100%",
    maxWidth: "420px",
    animation: "fadeIn 0.5s ease-out",
  },
  logo: {
    textAlign: "center",
    marginBottom: "30px",
  },
  logoIcon: {
    width: "60px",
    height: "60px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    color: "#fff",
    fontSize: "28px",
    fontWeight: "bold",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#333",
    marginBottom: "8px",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    textAlign: "center",
    marginBottom: "30px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    padding: "14px 16px",
    borderRadius: "10px",
    border: "2px solid #e0e0e0",
    fontSize: "15px",
    transition: "all 0.3s ease",
    outline: "none",
    backgroundColor: "#fafafa",
  },
  inputFocus: {
    borderColor: "#667eea",
    backgroundColor: "#fff",
    boxShadow: "0 0 0 4px rgba(102, 126, 234, 0.1)",
  },
  button: {
    padding: "16px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  },
  buttonHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
    transform: "none",
  },
  error: {
    padding: "12px 16px",
    borderRadius: "10px",
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    fontSize: "14px",
    border: "1px solid #fecaca",
    animation: "shake 0.5s ease-in-out",
  },
  footer: {
    marginTop: "25px",
    textAlign: "center",
    fontSize: "13px",
    color: "#888",
  },
};

function SignIn() {
  const [email, setEmail] = useState("admin@spsgroup.com.br");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [inputFocus, setInputFocus] = useState({ email: false, password: false });
  const [buttonHover, setButtonHover] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/users";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      toastSuccess({
        title: 'Login realizado!',
        text: 'Bem-vindo ao sistema.'
      });
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      const errorMessage = 
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Credenciais inválidas.";
      toastError({
        title: 'Erro no login',
        text: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
          @media (max-width: 480px) {
            .signin-card {
              padding: 30px 20px !important;
            }
          }
        `}
      </style>
      
      <div style={styles.card} className="signin-card">
        <div style={styles.logo}>
          <div style={styles.logoIcon}>SP</div>
          <h1 style={styles.title}>Bem-vindo</h1>
          <p style={styles.subtitle}>Faça login para continuar</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.error}>{error}</div>}

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setInputFocus({ ...inputFocus, email: true })}
              onBlur={() => setInputFocus({ ...inputFocus, email: false })}
              required
              placeholder="seu@email.com"
              style={{
                ...styles.input,
                ...(inputFocus.email ? styles.inputFocus : {}),
              }}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="password">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setInputFocus({ ...inputFocus, password: true })}
              onBlur={() => setInputFocus({ ...inputFocus, password: false })}
              required
              placeholder="••••••••"
              style={{
                ...styles.input,
                ...(inputFocus.password ? styles.inputFocus : {}),
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            onMouseEnter={() => setButtonHover(true)}
            onMouseLeave={() => setButtonHover(false)}
            style={{
              ...styles.button,
              ...(buttonHover && !loading ? styles.buttonHover : {}),
              ...(loading ? styles.buttonDisabled : {}),
            }}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div style={styles.footer}>
          <p>© 2026 SPS Group - Todos os direitos reservados</p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
