"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import "./login.css";
import Link from "next/link";

const Page = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email: formData.email,
      password: formData.password,
    });

    setLoading(false);

    if (res?.error) {
      console.log(res.error);
      setError("Email ou mot de passe incorrect ou utilisateur non approuvé");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="loginContainer">
      <div className="loginCard">
        <h1 className="title">📘 AbsenceScolaire</h1>
        <p className="subtitle">Connexion à votre compte</p>

        {error && <div className="errorMessage">{error}</div>}

        <form className="formContent" onSubmit={handleSubmit}>
          <div className="formGroup">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="exemple@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submitButton" disabled={loading}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="regi">
          <Link href="/register">s'inscrire</Link>
        </div>

        <div className="forgot">
          <Link href="/forgot-password">mot de passe oublié</Link>
        </div>

        <div className="footerText">© 2026 AbsenceScolaire</div>
      </div>
    </div>
  );
};

export default Page;