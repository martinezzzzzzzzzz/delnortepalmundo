import "../styles/Home.css"

function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Del Norte pa'l Mundo</h1>
          <p>
            Impulsamos artistas con visión global, llevando el talento local a escenarios internacionales.
          </p>
          <a href="/representados" className="btn-hero">Conoce a nuestros artistas</a>
        </div>
      </section>

      {/* MANAGER */}
      <section className="manager" id="manager">
        <div className="manager-img">
          <img
            src="https://img.freepik.com/free-photo/smiling-businessman-suit_23-2149004804.jpg"
            alt="Luis Saldarriaga"
          />
        </div>
        <div className="manager-info">
          <h2>Luis Saldarriaga – Manager y Líder Cultural</h2>
          <p>
            Luis Saldarriaga es un representante artístico y gestor cultural de Girardota, Antioquia,
            que impulsa el talento con visión global. Con experiencia en la música, el deporte y la educación,
            ha acompañado a artistas emergentes en lanzamientos, conciertos y campañas digitales con impacto regional.
          </p>
          <p>
            Su trabajo integra pasión, estrategia y compromiso social, abriendo caminos para que nuevas generaciones
            brillen en escenarios locales, nacionales e internacionales.
          </p>
          <a href="/servicios" className="btn">Ver más</a>
        </div>
      </section>

{/* REPRESENTADOS */}
<section className="representados-preview">
  <h2>Representados</h2>
  <div className="representados-list">

    {/* Bohorquez */}
    <div className="artista">
      <img
        src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1"
        alt="Bohorquez"
      />
      <h3>Bohorquez</h3>
      <p>Redes sociales, creador de contenido.</p>
    </div>

    {/* DAS */}
    <div className="artista">
      <img
        src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
        alt="DAS"
      />
      <h3>DAS</h3>
      <p>Cantante y artista con proyección internacional.</p>
    </div>

    {/* NIUPI */}
    <div className="artista">
      <img
        src="https://images.unsplash.com/photo-1502877338535-766e1452684a"
        alt="NIUPI FC"
      />
      <h3>NIUPI FC</h3>
      <p>Equipo de fútbol juvenil que inspira disciplina y sueños.</p>
    </div>

  </div>
  <a href="/representados" className="btn">Ver todos</a>
</section>



      {/* EVENTOS */}
      <section className="eventos-preview" id="eventos">
        <h2>Próximos Eventos</h2>
        <div className="evento">
          <img
            src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
            alt="Concierto Medellín"
          />
          <div>
            <h3>Concierto en Medellín</h3>
            <p>
              Un evento que reúne lo mejor del talento local en un escenario inolvidable.
            </p>
          </div>
        </div>
        <a href="/eventos" className="btn">Ver todos los eventos</a>
      </section>

      {/* GALERÍA */}
      <section className="galeria-preview" id="galeria">
        <h2>Galería</h2>
        <div className="galeria-grid">
          <img
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
            alt="Galería 1"
          />
          <img
            src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
            alt="Galería 2"
          />
          <img
            src="https://images.unsplash.com/photo-1487215078519-e21cc028cb29"
            alt="Galería 3"
          />
        </div>
        <a href="/eventos" className="btn">Ver más fotos</a>
      </section>

    </div>
  )
}

export default Home
