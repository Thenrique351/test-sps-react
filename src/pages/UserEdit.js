import React, { useState, useEffect } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import UserService from "../services/UserService";
import { isAuthenticated, isAdmin, getUser } from "../services/AuthService";
import { toastSuccess, toastError } from "../services/ToastService";

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "20px",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  maxWidth: {
    maxWidth: "500px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
  },
  backBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "18px",
    color: "#64748b",
    textDecoration: "none",
    transition: "all 0.2s",
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: "4px 0 0 0",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    padding: "32px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  required: {
    color: "#dc2626",
  },
  input: {
    padding: "14px 16px",
    borderRadius: "10px",
    border: "2px solid #e5e7eb",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    background: "#f9fafb",
  },
  inputFocus: {
    borderColor: "#667eea",
    background: "#fff",
    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
  },
  select: {
    padding: "14px 16px",
    borderRadius: "10px",
    border: "2px solid #e5e7eb",
    fontSize: "15px",
    outline: "none",
    backgroundColor: "#f9fafb",
    cursor: "pointer",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },
  submitBtn: {
    flex: 1,
    padding: "14px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 4px 6px -1px rgba(102, 126, 234, 0.3)",
  },
  cancelBtn: {
    flex: 1,
    padding: "14px 24px",
    background: "#f3f4f6",
    color: "#4b5563",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  error: {
    padding: "16px",
    background: "#fef2f2",
    color: "#dc2626",
    borderRadius: "12px",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  loading: {
    textAlign: "center",
    padding: "60px 40px",
    color: "#64748b",
  },
  loadingSpinner: {
    width: "40px",
    height: "40px",
    border: "3px solid #e2e8f0",
    borderTop: "3px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    margin: "0 auto 16px",
  },
  infoBox: {
    padding: "16px",
    background: "#eff6ff",
    borderRadius: "10px",
    border: "1px solid #bfdbfe",
    marginBottom: "8px",
  },
  infoText: {
    fontSize: "14px",
    color: "#1e40af",
    margin: 0,
  },
  passwordSection: {
    border: "2px dashed #e5e7eb",
    borderRadius: "12px",
    padding: "20px",
    marginTop: "8px",
    background: "#f9fafb",
  },
  changePasswordBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.3s ease",
    width: "100%",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
  },
  changePasswordBtnHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
  },
  passwordFields: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  passwordInputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  cancelPasswordBtn: {
    padding: "10px 20px",
    background: "#f3f4f6",
    color: "#4b5563",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    marginTop: "8px",
    transition: "all 0.2s",
  },
  cancelPasswordBtnHover: {
    background: "#e5e7eb",
  },
};

export async function userLoader({ params }) {
  const { userId } = params;
  
  console.log('userLoader called with userId:', userId);
  
  // If userId is "new", this is a create new user form
  if (userId === "new") {
    console.log('Creating new user form');
    return { user: null, isNew: true };
  }

  // UUID validation regex (supports standard UUID format)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const isValidUuid = uuidRegex.test(userId);
  
  // Check if userId is a valid number or UUID
  const isValidId = isValidUuid || (!isNaN(Number(userId)) && userId);
  
  if (!isValidId) {
    console.log('Invalid userId, treating as new user');
    return { user: null, isNew: true };
  }

  try {
    console.log('Fetching user with id:', userId);
    const user = await UserService.get(userId);
    console.log('User fetched:', user);
    
    // If user is null or undefined, treat as new user
    if (!user) {
      return { user: null, isNew: true };
    }
    
    return { user, isNew: false };
  } catch (error) {
    console.error('Error fetching user:', error);
    // If we can't fetch the user (e.g., API error), treat as new user
    return { user: null, isNew: true };
  }
}

function UserEdit() {
  const loaderData = useLoaderData();
  const { userId } = useParams();
  const navigate = useNavigate();

  // Handle case where loader returns null for non-new users (user not found)
  const { user: loadedUser, isNew } = loaderData || { user: null, isNew: true };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "user",
    password: "",
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [inputFocus, setInputFocus] = useState({});
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [passwordBtnHover, setPasswordBtnHover] = useState(false);
  const [cancelBtnHover, setCancelBtnHover] = useState(false);

  // If we tried to load an existing user but got null (not new), redirect
  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }

    // Non-admin users can only edit their own profile
    if (!isNew && !isAdmin()) {
      const currentUser = getUser();
      if (currentUser && currentUser.id !== Number(userId)) {
        navigate("/users");
        return;
      }
    }

    // If we tried to load an existing user but got null (user not found), redirect
    if (!isNew && !loadedUser) {
      navigate("/users");
      return;
    }

    // Load user data into form
    if (!isNew && loadedUser) {
      setFormData({
        name: loadedUser.name || "",
        email: loadedUser.email || "",
        type: loadedUser.type || "user",
        password: "",
      });
    }
    setLoading(false);
  }, [loadedUser, isNew, navigate, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (isNew) {
        await UserService.create(formData);
        toastSuccess({
          title: 'Usuário criado!',
          text: 'O usuário foi criado com sucesso.'
        });
      } else {
        const updateData = { ...formData };
        if (!updateData.password) {
          delete updateData.password;
        }
        await UserService.update(userId, updateData);
        toastSuccess({
          title: 'Usuário atualizado!',
          text: 'As informações foram salvas com sucesso.'
        });
      }
      navigate("/users");
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.error || err.message || 'Não foi possível salvar. Tente novamente.';
      toastError({
        title: 'Erro ao salvar',
        text: errorMessage
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate("/users");
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.maxWidth}>
          <div style={styles.card}>
            <div style={styles.loading}>
              <div style={styles.loadingSpinner}></div>
              Carregando...
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getTitle = () => {
    if (isNew) {
      return isAdmin() ? "Criar Novo Usuário" : "Novo Usuário";
    }
    return isAdmin() ? "Editar Usuário" : "Editar Meu Perfil";
  };

  const getSubtitle = () => {
    if (isNew) {
      return "Preencha os dados para criar um novo usuário";
    }
    return isAdmin() 
      ? "Atualize as informações do usuário" 
      : "Atualize suas informações pessoais";
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .form-input:focus {
            border-color: #667eea !important;
            background: #fff !important;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
          }
          .cancel-btn:hover {
            background: #e5e7eb !important;
          }
          .submit-btn:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 6px 8px -1px rgba(102, 126, 234, 0.4) !important;
          }
          .back-btn:hover {
            background: #f3f4f6 !important;
            color: #374151 !important;
          }
        `}
      </style>

      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <button 
            onClick={() => navigate("/users")} 
            style={styles.backBtn}
            className="back-btn"
          >
            ←
          </button>
          <div style={styles.headerInfo}>
            <h1 style={styles.title}>{getTitle()}</h1>
            <p style={styles.subtitle}>{getSubtitle()}</p>
          </div>
        </div>

        <div style={styles.card}>
          {!isNew && !isAdmin() && (
            <div style={styles.infoBox}>
              <p style={styles.infoText}>
                Você está editando suas informações pessoais. Apenas administradores podem alterar o tipo de usuário.
              </p>
            </div>
          )}

          {error && (
            <div style={styles.error}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="name">
                Nome <span style={styles.required}>*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setInputFocus({ ...inputFocus, name: true })}
                onBlur={() => setInputFocus({ ...inputFocus, name: false })}
                required
                style={{
                  ...styles.input,
                  ...(inputFocus.name ? styles.inputFocus : {}),
                }}
                className="form-input"
                placeholder="Digite o nome completo"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="email">
                E-mail <span style={styles.required}>*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setInputFocus({ ...inputFocus, email: true })}
                onBlur={() => setInputFocus({ ...inputFocus, email: false })}
                required
                style={{
                  ...styles.input,
                  ...(inputFocus.email ? styles.inputFocus : {}),
                }}
                className="form-input"
                placeholder="seu@email.com"
              />
            </div>

            {isAdmin() && (
              <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="type">
                  Tipo <span style={styles.required}>*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  style={styles.select}
                >
                  <option value="user">Usuário</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>
            )}

            <div style={styles.inputGroup}>
              {!isNew && !showPasswordFields ? (
                <div style={styles.passwordSection}>
                  <button
                    type="button"
                    onClick={() => setShowPasswordFields(true)}
                    onMouseEnter={() => setPasswordBtnHover(true)}
                    onMouseLeave={() => setPasswordBtnHover(false)}
                    style={{
                      ...styles.changePasswordBtn,
                      ...(passwordBtnHover ? styles.changePasswordBtnHover : {}),
                    }}
                  >
                    <span></span> Trocar senha
                  </button>
                </div>
              ) : (
                <div style={styles.passwordFields}>
                  <div style={styles.passwordInputGroup}>
                    <label style={styles.label} htmlFor="password">
                      {isNew ? "Senha " : "Nova senha "}
                      {isNew && <span style={styles.required}>*</span>}
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      onFocus={() => setInputFocus({ ...inputFocus, password: true })}
                      onBlur={() => setInputFocus({ ...inputFocus, password: false })}
                      required={isNew || showPasswordFields}
                      style={{
                        ...styles.input,
                        ...(inputFocus.password ? styles.inputFocus : {}),
                      }}
                      className="form-input"
                      placeholder={isNew ? "Digite a senha" : "Digite a nova senha"}
                    />
                  </div>
                  {!isNew && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordFields(false);
                        setFormData({ ...formData, password: "" });
                      }}
                      onMouseEnter={() => setCancelBtnHover(true)}
                      onMouseLeave={() => setCancelBtnHover(false)}
                      style={{
                        ...styles.cancelPasswordBtn,
                        ...(cancelBtnHover ? styles.cancelPasswordBtnHover : {}),
                      }}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              )}
            </div>

            <div style={styles.buttonGroup}>
              <button
                type="button"
                onClick={handleCancel}
                style={styles.cancelBtn}
                disabled={saving}
                className="cancel-btn"
              >
                Cancelar
              </button>
              <button
                type="submit"
                style={styles.submitBtn}
                disabled={saving}
                className="submit-btn"
              >
                {saving ? "Salvando..." : "Salvar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserEdit;
