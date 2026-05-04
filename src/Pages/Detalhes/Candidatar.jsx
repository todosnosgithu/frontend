import "./Candidatar.css";

function Candidatar() {
  return (
    <div className="cand-container">
      <section className="about-hero">
        <h1>BEM-VINDO E FAÇA PARTE DA NOSSA EQUIPE</h1>
        <p>
          És um profissional na área jurídica? Candidate-se e venha crescer
          connosco.
        </p>
      </section>

      <section className="form-cont">
        <form className="cand-form">
          <input type="text" name="nome" placeholder="Seu nome" required />

          <input
            type="email"
            name="email"
            placeholder="usuario@gmail.com"
            required
          />

          <input type="text" name="assunto" placeholder="Assunto" required />

          <select name="nivel" required>
            <option value="">Selecione o teu nível acadêmico</option>
            <option value="secundario">Ensino Secundário</option>
            <option value="licenciado">Licenciado</option>
            <option value="mestre">Mestre</option>
          </select>

          <fieldset className="area-cand">
            <div>
                <legend>Área de candidatura</legend>
            </div>
            
            <div className="area-det">
              <label>
                <input type="radio" name="area" value="advogado" required />
                Advogado Sénior
              </label>
              <label>
                <input type="radio" name="area" value="estagiario" />
                Estagiário de Direito
              </label>
              <label>
                <input type="radio" name="area" value="assistente" />
                Assistente Jurídico
              </label>
            </div>
          </fieldset>

          <textarea
            name="detalhes"
            placeholder="Detalhes da sua candidatura"
            required
          />

          <button type="submit">Enviar Candidatura</button>

          <p className="success"></p>
        </form>
      </section>
    </div>
  );
}

export default Candidatar;
