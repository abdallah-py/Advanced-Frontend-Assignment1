import { useState } from 'react';

function Auth() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  function login() {
    if (!username.trim()) return;

    setUser({
      name: username.trim(),
      email: ""
    });

    setUsername("");
  }

  function logout() {
    setUser(null);
  }

  function editProfile() {
    const name = prompt("Enter your name:", user.name);
    if (!name?.trim()) return;

    const email = prompt("Enter your email:", user.email);
    if (email === null) return;

    setUser({
      name: name.trim(),
      email: email.trim()
    });
  }

  return (
    <section>
      <h2>Account</h2>

      {user ? (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email || "Not provided"}</p>

          <button onClick={editProfile}>Edit Profile</button>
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