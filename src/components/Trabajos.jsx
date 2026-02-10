function Trabajos() {
  return (
    <section className="work">
      <div className="separar2"></div>

      <div className="trabajosContainer">
        <h1 className="titulo">Mis Trabajos</h1>

        <div className="trabajosCard">
          {/* SudFinanzas */}
          <div className="cardWork">
            <h1 className="titulo">SudFinanzas</h1>

            <div className="descripcion">
              <p>
                <strong>SudFinanzas</strong> es una aplicación web desarrollada
                para la empresa{" "}
                <a href="https://sudcap.cl/" target="_blank" rel="noopener noreferrer">
                  Sudcap
                </a>
                , enfocada en la gestión financiera interna.
              </p>

              <div className="funciones">
                <h5 style={{ paddingTop: "20px", textDecoration: "underline" }}>
                  Funciones del sistema
                </h5>
                <ol>
                  <li>Registro manual de ingresos y egresos</li>
                  <li>Administración de activos de la empresa</li>
                  <li>CRUD de usuarios con distintos accesos</li>
                  <li>Control y visualización de movimientos financieros</li>
                </ol>
              </div>

              <img
                src="/img/Finanzas/Finanzas.png"
                alt="Imagen de SudFinanzas"
              />
            </div>
          </div>

          {/* SudMarcaje */}
          <div className="cardWork">
            <h1 className="titulo">SudMarcaje</h1>

            <div className="descripcion">
              <p>
                <strong>SudMarcaje</strong> es una aplicación web creada para la
                empresa{" "}
                <a href="https://sudcap.cl/" target="_blank" rel="noopener noreferrer">
                  Sudcap
                </a>
                , que permite el control de asistencia de los trabajadores.
              </p>

              <div className="funciones">
                <h5 style={{ paddingTop: "20px", textDecoration: "underline" }}>
                  Funciones del sistema
                </h5>
                <ol>
                  <li>Registro de entrada y salida de trabajadores</li>
                  <li>Gestión de usuarios (CRUD)</li>
                  <li>Historial de marcajes</li>
                  <li>Geolocalización</li>
                </ol>
              </div>

              <h3>Inicia el turno del trabajador, a su vez aparece en el mapa</h3>
              <img
                src="/img/marcaje/marcaje.png"
                alt="Imagen de SudMarcaje"
              />

              <h3>En el mapa aparecen donde están los trabajadores</h3>
              <img
                src="/img/marcaje/marcaje2.png"
                alt="Mapa de trabajadores"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Trabajos;