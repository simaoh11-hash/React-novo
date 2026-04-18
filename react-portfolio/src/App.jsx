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
            style={styles.link}
            href="https://github.com/simaoh11-hash"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            style={styles.link}
            href="https://www.linkedin.com/in/simao-henrique-7b7040257"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a style={styles.link} href="mailto:simaoh11@gmail.com">
            Email
          </a>
        </div>
      </header>

      {/* SOBRE */}
      <section style={styles.section}>
        <h2>Sobre mim</h2>
        <p>
          Sou o Simão Henrique, formado em História e graduando em Sistemas para
          Internet. Unindo o rigor da pesquisa acadêmica com a paixão técnica,
          hoje atuo no desenvolvimento web com foco em interfaces modernas.
          Busco oportunidades para aplicar meus conhecimentos e criar aplicações
          que realmente façam diferença para o usuário.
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
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    background: "#0d1117",
    color: "#e6edf3",
    minHeight: "100vh",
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
    border: "3px solid #58a6ff",
    marginBottom: "10px",
  },
  redes: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  link: {
    color: "#58a6ff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  section: {
    maxWidth: "800px",
    margin: "0 auto 30px auto",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    background: "#161b22",
    padding: "15px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0 0 15px rgba(0,0,0,0.5)",
    border: "1px solid #30363d",
  },
  button: {
    display: "inline-block",
    marginTop: "10px",
    padding: "8px 12px",
    background: "#238636",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    marginTop: "40px",
    color: "#8b949e",
  },
};
