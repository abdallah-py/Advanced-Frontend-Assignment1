import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function Auth() {
  const {
    user,
    busy,
    error,
    login,
    register,
    updateProfile,
    logout,
    clearError
  } = useContext(AuthContext);

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  async function handleAuthSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    const success = isRegisterMode
      ? await register({ username, password, name, email })
      : await login(username, password);

    if (success) {
      setUsername("");
      setPassword("");
      setName("");
      setEmail("");
    }
  }

  function startEditing() {
    clearError();
    setEditName(user.name);
    setEditEmail(user.email || "");
    setIsEditing(true);
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    if (!editName.trim()) return;

    const success = await updateProfile({
      name: editName,
      email: editEmail
    });

    if (success) {
      setIsEditing(false);
    }
  }

  function toggleMode() {
    clearError();
    setIsRegisterMode(prev => !prev);
  }

  return (
    <section>
      <h2>Account</h2>
      {error && <p style={{ color: "#dc2626" }}>Error: {error}</p>}

      {user ? (
        isEditing ? (
          <form onSubmit={handleProfileSave}>
            <fieldset disabled={busy} style={{ border: "none", padding: 0, margin: 0 }}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  placeholder="Full name"
                  required
                />
                <input
                  type="email"
                  value={editEmail}
                  onChange={e => setEditEmail(e.target.value)}
                  placeholder="Email address"
                />
              </div>
              <button type="submit">Save Profile</button>
              <button type="button" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </fieldset>
          </form>
        ) : (
          <div>
            <p><strong>Name:</strong> {user.name} (@{user.username})</p>
            <p><strong>Email:</strong> {user.email || "Not provided"}</p>
            <button onClick={startEditing}>Edit Profile</button>
            <button onClick={logout}>Logout</button>
          </div>
        )
      ) : (
        <form onSubmit={handleAuthSubmit}>
          <fieldset disabled={busy} style={{ border: "none", padding: 0, margin: 0 }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Username (e.g. student)"
                required
              />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password (e.g. 123)"
                required
              />
              {isRegisterMode && (
                <>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Display Name"
                    required
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email (optional)"
                  />
                </>
              )}
            </div>

            <button type="submit">
              {isRegisterMode ? "Create Account" : "Login"}
            </button>
            <button type="button" onClick={toggleMode}>
              {isRegisterMode ? "Back to Login" : "Register New Account"}
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
}

export default Auth;