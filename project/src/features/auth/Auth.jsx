import { useState } from 'react';

function Auth() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  function login() {
    if (username.trim() === "") return;

    setUser({ name: username.trim() });
    setUsername("");
  }

  function logout() {
    setUser(null);
  }

  return (
    <section>
      <h2>Account</h2>

      {user ? (
        <div>
          <p>Welcome, {user.name}</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter username"
          />

          <button onClick={login}>Login</button>
        </div>
      )}
    </section>
  );
}

export default Auth;