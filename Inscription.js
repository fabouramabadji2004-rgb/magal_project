import React, { useState } from "react";
import axios from "axios";

function Inscription() {
  const [form, setForm] = useState({ nom: "", prenom: "", telephone: "", email: "", ville: "", date_inscription: "" });
  const [message, setMessage] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/pelerins", form)
      .then(res => setMessage("Inscription réussie !"))
      .catch(err => {
        if (err.response && err.response.data && err.response.data.errors) {
          const errs = Object.values(err.response.data.errors).flat().join(' ');
          setMessage('Erreur: ' + errs);
        } else {
          setMessage("Erreur lors de l'inscription");
        }
      });
  };

  return (
    <div className="container mt-4">
      <h2>Inscription des Pèlerins</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="nom" placeholder="Nom" onChange={handleChange} required />
        <input className="form-control mb-2" name="prenom" placeholder="Prénom" onChange={handleChange} required />
        <input className="form-control mb-2" name="telephone" placeholder="Téléphone" onChange={handleChange} required />
        <input className="form-control mb-2" name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input className="form-control mb-2" name="ville" placeholder="Ville" onChange={handleChange} required />
        <input className="form-control mb-2" name="date_inscription" type="date" onChange={handleChange} required />
        <button className="btn btn-primary">S'inscrire</button>
      </form>
    </div>
  );
}
export default Inscription;
