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
    <section className="card">
      <h2 className="card-title">Account</h2>
      {error && <div className="error-banner">{error}</div>}

      {user ? (
        isEditing ? (
          <form onSubmit={handleProfileSave}>
            <fieldset disabled={busy} className="clean-fieldset">
              <div className="form-row">
                <input
                  className="input-field input-grow"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  placeholder="Full name"
                  required
                />
                <input
                  className="input-field input-grow"
                  type="email"
                  value={editEmail}
                  onChange={e => setEditEmail(e.target.value)}
                  placeholder="Email address"
                />
              </div>
              <div className="button-group">
                <button type="submit" className="btn btn-primary">
                  Save Profile
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </fieldset>
          </form>
        ) : (
          <div>
            <div className="profile-details">
              <div className="profile-item">
                <span className="profile-label">Name</span>
                <span className="profile-value">
                  {user.name} (@{user.username})
                </span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Email</span>
                <span className="profile-value">
                  {user.email || "Not provided"}
                </span>
              </div>
            </div>
            <div className="button-group">
              <button className="btn btn-secondary" onClick={startEditing}>
                Edit Profile
              </button>
              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        )
      ) : (
        <form onSubmit={handleAuthSubmit}>
          <fieldset disabled={busy} className="clean-fieldset">
            <div className="form-row">
              <input
                className="input-field input-grow"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Username (e.g. student)"
                required
              />
              <input
                className="input-field input-grow"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password (e.g. 123)"
                required
              />
              {isRegisterMode && (
                <>
                  <input
                    className="input-field input-grow"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Display Name"
                    required
                  />
                  <input
                    className="input-field input-grow"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email (optional)"
                  />
                </>
              )}
            </div>

            <div className="button-group">
              <button type="submit" className="btn btn-primary">
                {isRegisterMode ? "Create Account" : "Login"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={toggleMode}
              >
                {isRegisterMode ? "Back to Login" : "Register New Account"}
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </section>
  );
}

export default Auth;