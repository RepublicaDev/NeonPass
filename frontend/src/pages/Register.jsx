import { useState } from "react";
import { register } from "../api";
import NeonButton from "../components/NeonButton";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await register(form);

      if (res?.token) {
        localStorage.setItem("neonpass_token", res.token);
        setMessage("Cadastro realizado com sucesso!");
        setTimeout(() => (window.location.href = "/"), 1000);
      } else {
        setMessage(res?.message || "Erro ao cadastrar.");
      }
    } catch {
      setMessage("Erro de conexão.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Criar Conta — NeonPass</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Nome completo"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Senha"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
        />

        <NeonButton>
          {loading ? "Cadastrando..." : "Criar Conta"}
        </NeonButton>
      </form>

      {message && <p style={styles.message}>{message}</p>}
    </main>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "60px auto",
  },

  title: {
    fontSize: 30,
    marginBottom: 14,
  },

  form: {
    display: "grid",
    gap: 12,
  },

  input: {
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    background: "rgba(255,255,255,0.06)",
    color: "#fff",
  },

  message: {
    marginTop: 12,
    color: "#ffd1f0",
  },
};
