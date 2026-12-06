import { useState } from "react";
import { register } from "../api/authApi";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await register(email, password);

      setMessage(
        "Registratie gelukt. Je account heeft de rol Gast."
      );

      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Registreren</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="register-email">E-mail</label>
          <br />
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="register-password">
            Wachtwoord
          </label>
          <br />
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Registreren</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;