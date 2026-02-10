function Principal() {
  return (
    <section className="principal">
      <div className="infoMain">
        <h1 className="titulo">Te doy la bienvenida</h1>
        <p>
          Soy Benjamín Barra estudiante de Ingeniería Informática en{" "}
          <a
            href="https://portal.inacap.cl/"
            style={{ color: "red" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inacap
          </a>{" "}
          y programador Full-Stack Python por{" "}
          <a
            href="https://www.skillnest.com/"
            style={{ color: "#00ade5" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Skillnest
          </a>
        </p>

        <div className="contact">
          <div className="contactos">
            <div className="iconosContactos">
              <div className="red">
                <a href="https://www.instagram.com/" className="link" target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-instagram redes"></i>
                </a>
                </div>

                <div className="red">
                <a href="https://github.com/Benjamin-Barra" className="link" target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-github redes"></i>
                </a>
                </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Principal;

