import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserService from "../services/UserService";
import { isAuthenticated, logout, getUser, isAdmin } from "../services/AuthService";
import { toastSuccess, toastError, confirmDialog } from "../services/ToastService";

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "20px",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  maxWidth: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "16px",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  logo: {
    width: "48px",
    height: "48px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "20px",
    fontWeight: "bold",
  },
  titleGroup: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: "4px 0 0 0",
  },
  headerActions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "8px 16px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
  },
  userName: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#1e293b",
  },
  userRole: {
    fontSize: "12px",
    color: "#64748b",
  },
  createBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 2px 4px rgba(102, 126, 234, 0.3)",
  },
  logoutBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    background: "#fff",
    color: "#dc2626",
    border: "1px solid #fee2e2",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    overflow: "hidden",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "16px 20px",
    background: "#f8fafc",
    borderBottom: "2px solid #e2e8f0",
    fontSize: "13px",
    fontWeight: "600",
    color: "#475569",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  td: {
    padding: "16px 20px",
    borderBottom: "1px solid #f1f5f9",
    fontSize: "14px",
    color: "#334155",
  },
  tr: {
    transition: "background-color 0.2s",
  },
  actionBtn: {
    padding: "8px 16px",
    marginRight: "8px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition: "transform 0.2s, opacity 0.2s",
  },
  editBtn: {
    background: "#eff6ff",
    color: "#2563eb",
  },
  deleteBtn: {
    background: "#fef2f2",
    color: "#dc2626",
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
  error: {
    padding: "16px 20px",
    background: "#fef2f2",
    color: "#dc2626",
    borderRadius: "12px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "14px",
  },
  empty: {
    textAlign: "center",
    padding: "60px 40px",
    color: "#64748b",
  },
  emptyIcon: {
    width: "64px",
    height: "64px",
    background: "#f1f5f9",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
    fontSize: "28px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },
  badgeAdmin: {
    background: "#fef3c7",
    color: "#d97706",
  },
  badgeUser: {
    background: "#dbeafe",
    color: "#2563eb",
  },
  // Responsive styles
  "@media (maxWidth: 768px)": {
    header: {
      flexDirection: "column",
      alignItems: "flex-start",
    },
    headerActions: {
      width: "100%",
      flexWrap: "wrap",
    },
    table: {
      display: "block",
      overflowX: "auto",
    },
  },
};

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    setCurrentUser(getUser());
    loadUsers();
  }, [navigate]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await UserService.list();
      setUsers(data);
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.error || err.message || 'Erro ao carregar usuários';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = await confirmDialog({
      title: 'Excluir Usuário',
      text: 'Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.',
      confirmText: 'Excluir',
      cancelText: 'Cancelar',
      type: 'danger'
    });
    
    if (!confirmed) {
      return;
    }

    try {
      await UserService.delete(id);
      loadUsers();
      toastSuccess({
        title: 'Usuário excluído!',
        text: 'O usuário foi removido com sucesso.'
      });
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Não foi possível excluir o usuário. Tente novamente.';
      toastError({
        title: 'Erro ao excluir',
        text: errorMessage
      });
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const isUserAdmin = currentUser?.type === "admin";

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .user-row:hover {
            background-color: #f8fafc;
          }
          .action-btn:hover {
            transform: translateY(-1px);
            opacity: 0.9;
          }
          @media (max-width: 768px) {
            .header-mobile {
              flex-direction: column !important;
              align-items: flex-start !important;
            }
            .actions-mobile {
              width: 100% !important;
              justify-content: space-between !important;
            }
          }
        `}
      </style>

      <div style={styles.maxWidth}>
        <div style={styles.header} className="header-mobile">
          <div style={styles.headerLeft}>
            <div style={styles.logo}>SP</div>
            <div style={styles.titleGroup}>
              <h1 style={styles.title}>
                {isUserAdmin ? "Lista de Usuários" : "Meu Perfil"}
              </h1>
              <p style={styles.subtitle}>
                {isUserAdmin
                  ? `Gerencie os usuários do sistema (${users.length} usuários)`
                  : "Visualize suas informações"}
              </p>
            </div>
          </div>
          <div style={styles.headerActions} className="actions-mobile">
            <div style={styles.userInfo}>
              <div style={styles.avatar}>
                {currentUser ? getInitials(currentUser.name) : "?"}
              </div>
              <div>
                <div style={styles.userName}>{currentUser?.name}</div>
                <div style={styles.userRole}>
                  {currentUser?.type === "admin" ? "Administrador" : "Usuário"}
                </div>
              </div>
            </div>
            {isAdmin() && (
              <Link to="/users/new" style={styles.createBtn}>
                <span>+</span> Novo Usuário
              </Link>
            )}
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Sair
            </button>
          </div>
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <div style={styles.card}>
          {loading ? (
            <div style={styles.loading}>
              <div style={styles.loadingSpinner}></div>
              Carregando usuários...
            </div>
          ) : users.length === 0 ? (
            <div style={styles.empty}>
              <p>Nenhum usuário encontrado</p>
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Nome</th>
                  <th style={styles.th}>E-mail</th>
                  <th style={styles.th}>Tipo</th>
                  {isAdmin() && <th style={styles.th}>Ações</th>}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="user-row"
                    style={styles.tr}
                  >
                    <td style={styles.td}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div
                          style={{
                            ...styles.avatar,
                            width: "32px",
                            height: "32px",
                            fontSize: "12px",
                          }}
                        >
                          {getInitials(user.name)}
                        </div>
                        <span style={{ fontWeight: "500" }}>{user.name}</span>
                      </div>
                    </td>
                    <td style={styles.td}>{user.email}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.badge,
                          ...(user.type === "admin" ? styles.badgeAdmin : styles.badgeUser),
                        }}
                      >
                        {user.type === "admin" ? "Administrador" : "Usuário"}
                      </span>
                    </td>
                    {isAdmin() && (
                      <td style={styles.td}>
                        <Link to={`/users/edit/${user.id}`}>
                          <button
                            className="action-btn"
                            style={{ ...styles.actionBtn, ...styles.editBtn }}
                          >
                            Editar
                          </button>
                        </Link>
                        <button
                          className="action-btn"
                          style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                          onClick={() => handleDelete(user.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Users;
