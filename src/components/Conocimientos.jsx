function Conocimientos() {
  return (
    <section className="conocimiento">
      <div className="separar"></div>

      <div className="prog">
        <h1 className="titulo">Mis Conocimientos</h1>

        <div className="skills">
          <div className="card">
            <h1 className="titulo">Front End</h1>
            <div className="icons">
              <div className="icono">
                <i className="devicon-html5-plain colored iconito"></i>
                <h4>HTML5</h4>
              </div>
              <div className="icono">
                <i className="devicon-css3-plain colored iconito"></i>
                <h4>CSS</h4>
              </div>
              <div className="icono">
                <i className="devicon-javascript-plain colored iconito"></i>
                <h4>JS</h4>
              </div>
            </div>
          </div>

          <div className="card">
            <h1 className="titulo">Back End</h1>
            <div className="icons">
              <div className="icono">
                <i className="devicon-flask-original iconito"></i>
                <h4>Flask</h4>
              </div>
              <div className="icono">
                <i className="devicon-mysql-plain-wordmark colored iconito"></i>
                <h4>MySQL</h4>
              </div>
              <div className="icono">
                <i className="devicon-sqldeveloper-plain iconito"></i>
                <h4>SQL Developer</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Conocimientos;