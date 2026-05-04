import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import "./ContactForm.css";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  return (
    <form className="contact-form">

      {/* Nome */}
      <div className="form-group">
        <label>Nome Completo</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="O seu nome"
        />
      </div>

      {/* Email + Telefone */}
      <div className="form-row">
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="exemplo@email.com"
          />
        </div>

        <div className="form-group">
          <label>Telefone</label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+244 900 000 000"
          />
        </div>
      </div>

      {/* Assunto */}
      <div className="form-group">
        <label>Assunto</label>
        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          placeholder="Descreva brevemente o assunto"
        />
      </div>

      {/* Mensagem */}
      <div className="form-group">
        <label>Mensagem</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Descreva o seu caso..."
        />
      </div>

      

      {/* Botão */}
      <motion.button
        type="submit"
        
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`submit-btn "urgent-btn" : ""}`}
      >
        
          <Loader2 size={18} className="spin" />
          <>
            Enviar Mensagem
            <Send size={16} />
          </>
      </motion.button>

    </form>
  );
}