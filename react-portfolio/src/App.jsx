import foto from "./assets/foto.jpg";

export default function App() {
  const projetos = [
    {
      titulo: "Portfólio HTML",
      descricao: "Projeto feito com HTML, CSS e JavaScript.",
      link: "https://simaoh11-hash.github.io/Simao---Portifolio-/",
    },
    {
      titulo: "Projeto React",
      descricao: "Aplicação em desenvolvimento com React.",
      link: "#",
    },
  ];

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <header style={styles.header}>
        <img src={foto} alt="Minha foto" style={styles.foto} />

        <h1>Simão Henrique</h1>
        <p>Desenvolvedor em formação</p>

        {/* REDES SOCIAIS */}
        <div style={styles.redes}>
          <a
            href="https://github.com/simaoh11-hash"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/simao-henrique-7b7040257?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:simaoh11@gmail.com">Email</a>
        </div>
      </header>

      {/* SOBRE */}
      <section style={styles.section}>
        <h2>Sobre mim</h2>
        <p>
          Sou estudante de Sistemas para Internet, interessado em
          desenvolvimento web e criação de interfaces modernas.
        </p>
      </section>

      {/* PROJETOS */}
      <section style={styles.section}>
        <h2>Meus Projetos</h2>

        <div style={styles.grid}>
          {projetos.map((p, i) => (
            <div key={i} style={styles.card}>
              <h3>{p.titulo}</h3>
              <p>{p.descricao}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                style={styles.button}
              >
                Ver Projeto
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>© 2026 - Simão Henrique</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    padding: "20px",
    background: "#f4f4f4",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  foto: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid #007BFF",
    marginBottom: "10px",
  },
  redes: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  section: {
    marginBottom: "30px",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  button: {
    display: "inline-block",
    marginTop: "10px",
    padding: "8px 12px",
    background: "#007BFF",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
  },
  footer: {
    textAlign: "center",
    marginTop: "40px",
  },
};
