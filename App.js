import React, { useState } from 'react';
import './App.css'; // Conectamos nuestro archivo CSS clásico

// === 1. IMPORTACIÓN DE IMÁGENES ===
import logoMea from './assets/images/logo museo negro.png'; 
import heroFacade from './assets/images/museoaAntppal2.jpg.jpeg';
import salaBoteroImg from './assets/images/q5a2976_39996969_20220518184457.webp';
import variacionesImg from './assets/images/e2987f_8d6d08646e28445ca4296192d3ac3657~mv2.avif';
import derivasImg from './assets/images/MdA-Transmigraciones-04-scaled.webp';
import sculMujer from './assets/images/Famosa-estatua-de-bronce-Mujer-Botero-en-el-Parque-de-Fernando-Botero.avif';
import sculMontecarlo from './assets/images/botero-en-montecarlo.jpg.jpeg';
import imagenExtra from './assets/images/20240119_183851653_iOS-1024x576.jpg.jpeg';

// Comodines para imágenes faltantes
const sculGato = imagenExtra; 
const sculDescarga = imagenExtra;

function App() {
  const [lang, setLang] = useState('es');

  // === 2. TODOS LOS TEXTOS BILINGÜES DE LA RÚBRICA ===
  const content = {
    es: {
      nav: ["Programa tu visita", "Exposiciones", "Colección", "Educación", "Casa del Encuentro", "Tienda del Museo"],
      heroTitle: "Museo de Antioquia",
      heroSub: "Plaza Botero, Carrera 52 No. 52-43 · Medellín, Colombia",
      cta1: "Programa tu visita", cta2: "Ver exposiciones",
      hours: "Lunes a sábado: 10:00 a.m. – 5:40 p.m. | Domingos y festivos: 10:00 a.m. – 4:40 p.m.",
      closed: "Cerrado: 1 de enero, 1 de mayo y 25 de diciembre",
      ratesLink: "Ver tarifas →",
      
      exposTitle: "Exposiciones",
      expos: [
        { large: true, img: salaBoteroImg, tag: "Larga duración — LA MÁS DESTACADA", title: "Sala Fernando Botero", desc: "Estas salas reúnen lo mejor de la producción del artista antioqueño, cuya propuesta formal y temática es reconocida en todo el mundo." },
        { large: false, img: variacionesImg, tag: "Larga duración", title: "Variaciones del Presente", desc: "Resultado de un proceso de 10 años que comenzó con el planteamiento del proyecto Museo 360°." },
        { large: false, img: derivasImg, tag: "Exposición temporal", title: "Derivas de lo indeleble", desc: "Esta exposición se concibe desde un panorama Trans/Travesti que no pide permiso." }
      ],

      museumTitle: "En el Museo",
      plazaTitle: "Plaza Botero",
      plazaDesc: "23 esculturas monumentales en bronce de Fernando Botero. Acceso libre las 24 horas. Destacadas: Mano (1992), Esfinge (1995), Perro (1993), Hombre Caminante (1999)...",
      shopTitle: "Tienda del Museo",
      shopDesc: "Productos inspirados en la colección: Set Vajilla Botero, Agenda Botero, Gorra Botero...",
      houseTitle: "Casa del Encuentro",
      houseDesc: "Espacio de encuentro, biblioteca y formación cultural abierto a la comunidad.",
      rentalTitle: "Alquiler de Espacios",
      rentalDesc: "Auditorios y salones disponibles para eventos culturales y académicos.",

      arriveTitle: "Cómo Llegar",
      address: "Carrera 52 No. 52-43, Plaza Botero, El Centro, Medellín",
      contact: "Teléfono: (604) 251 3636 | Correo: info@museodeantioquia.co",
      metro: "Metro: Estación Parque Berrío, Línea A — a 50 metros del museo",
      transport: "Bus: Múltiples rutas | EnCicla: Parque Berrío | Taxi: 'Plaza Botero, Centro'",
      
      podcastTitle: "MdeA Señal 360° (Videopodcast)",
      podcastDesc: "Episodio reciente: En conversación con Patricia Bacci, nieta de la artista Ana Fonnegra.",
      
      featuredShopTitle: "Tienda Destacada",
      products: ["Set Vajilla Botero", "Agenda Botero", "Gorra Botero", "Buzo Museo"],
      
      newsTitle: "Sé parte de lo que está pasando",
      newsDesc: "Recibe últimas noticias, historias, exposiciones, eventos e información directamente en tu correo.",
      
      footerCol1: "Sobre el Museo", footerLinks1: ["Aliados", "Histórico", "Publicaciones"],
      footerCol2: "Educación", footerLinks2: ["Proyectos", "Formación de Públicos"],
      footerCol3: "Servicios", footerLinks3: ["Alquiler de espacios", "Visitas para grupos", "Tienda"],
      social: "Síguenos en",
      copy: "©️ Museo de Antioquia 2025"
    },
    en: {
      nav: ["Plan your visit", "Exhibitions", "Collection", "Education", "House of Encounter", "Museum Shop"],
      heroTitle: "Museum of Antioquia",
      heroSub: "Botero Plaza, Carrera 52 No. 52-43 · Medellín, Colombia",
      cta1: "Plan your visit", cta2: "See exhibitions",
      hours: "Monday to Saturday: 10:00 a.m. – 5:40 p.m. | Sundays & holidays: 10:00 a.m. – 4:40 p.m.",
      closed: "Closed: January 1, May 1 and December 25",
      ratesLink: "View rates →",
      
      exposTitle: "Exhibitions",
      expos: [
        { large: true, img: salaBoteroImg, tag: "Long-duration — MOST FEATURED", title: "Fernando Botero Gallery", desc: "These rooms bring together the best of the production of the Antioquian artist." },
        { large: false, img: variacionesImg, tag: "Long-duration", title: "Variations of the Present", desc: "Result of a 10-year process that began with the Museo 360° project." },
        { large: false, img: derivasImg, tag: "Temporary Exhibition", title: "Traces of the Indelible", desc: "This exhibition is conceived from a Trans/Travesti panorama." }
      ],

      museumTitle: "In the Museum",
      plazaTitle: "Botero Plaza",
      plazaDesc: "23 monumental bronze sculptures by Fernando Botero. Free access 24 hours.",
      shopTitle: "Museum Shop",
      shopDesc: "Products inspired by the institutional collection.",
      houseTitle: "House of Encounter",
      houseDesc: "Meeting space, library, and cultural formation open to the community.",
      rentalTitle: "Space Rental",
      rentalDesc: "Auditoriums and rooms available for cultural and academic events.",

      arriveTitle: "How to Get There",
      address: "Carrera 52 No. 52-43, Botero Plaza, Downtown Medellín",
      contact: "Phone: (604) 251 3636 | Email: info@museodeantioquia.co",
      metro: "Metro: Parque Berrío Station, Line A — 50 meters from the museum",
      transport: "Bus: Multiple routes | EnCicla: Parque Berrío | Taxi: 'Botero Plaza'",
      
      podcastTitle: "MdeA Sign 360°",
      podcastDesc: "Recent Episode: In conversation with Patricia Bacci.",
      
      featuredShopTitle: "Featured Shop",
      products: ["Botero Dinnerware Set", "Botero Notebook", "Botero Cap", "Museum Hoodie"],
      
      newsTitle: "Be part of what's happening",
      newsDesc: "Receive news, stories, exhibitions and events directly in your inbox.",
      
      footerCol1: "About the Museum", footerLinks1: ["Partners", "Historical", "Publications"],
      footerCol2: "Education", footerLinks2: ["Projects", "Public Formation"],
      footerCol3: "Services", footerLinks3: ["Space Rental", "Group Visits", "Shop"],
      social: "Follow us",
      copy: "©️ Museum of Antioquia 2025"
    }
  };

  const t = content[lang];
  const boteroImages = [sculGato, sculMujer, sculMontecarlo, sculDescarga];

  return (
    <div>
      {/* NAVEGACIÓN */}
      <nav className="navbar">
        <div className="nav-brand">
          <img src={logoMea} alt="Logo" />
          <span>Museo de Antioquia</span>
        </div>
        <div className="nav-links">
          {t.nav.map((link, idx) => <a key={idx} href="#!">{link}</a>)}
        </div>
        <button className="lang-btn" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="hero" style={{ backgroundImage: `url(${heroFacade})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroSub}</p>
          <button className="btn-primary">{t.cta1}</button>
          <button className="btn-secondary">{t.cta2}</button>
        </div>
      </header>

      {/* HORARIOS (BARRA RÁPIDA) */}
      <div className="info-bar">
        <div>
          <strong>{lang === 'es' ? "Horarios: " : "Hours: "}</strong> {t.hours} | <em>{t.closed}</em>
        </div>
        <a href="#!">{t.ratesLink}</a>
      </div>

      {/* EXPOSICIONES */}
      <section className="section-container">
        <h2 className="section-title">{t.exposTitle}</h2>
        <div className="grid-3">
          {t.expos.map((expo, idx) => (
            <div key={idx} className={`card ${expo.large ? 'large' : ''}`}>
              <img src={expo.img} alt={expo.title} />
              <span className="card-tag">{expo.tag}</span>
              <h3>{expo.title}</h3>
              <p>{expo.desc}</p>
              <br/>
              <a href="#!">{lang === 'es' ? "Ver más →" : "See more →"}</a>
            </div>
          ))}
        </div>
      </section>

      {/* EN EL MUSEO */}
      <section className="section-container bg-light">
        <h2 className="section-title">{t.museumTitle}</h2>
        <div className="grid-2">
          <div className="museum-box">
            <h3>{t.plazaTitle}</h3>
            <p>{t.plazaDesc}</p>
            <div className="sculpture-grid">
              {boteroImages.map((img, idx) => <img key={idx} src={img} alt="Botero Sculpture" />)}
            </div>
          </div>
          <div className="grid-2">
             <div className="museum-box" style={{ gridColumn: 'span 2' }}>
                <h3>{t.shopTitle}</h3>
                <p>{t.shopDesc}</p>
             </div>
             <div className="museum-box">
                <h4>{t.houseTitle}</h4>
                <p style={{fontSize: '14px', marginTop: '10px'}}>{t.houseDesc}</p>
             </div>
             <div className="museum-box">
                <h4>{t.rentalTitle}</h4>
                <p style={{fontSize: '14px', marginTop: '10px'}}>{t.rentalDesc}</p>
             </div>
          </div>
        </div>
      </section>

      {/* CÓMO LLEGAR & PODCAST */}
      <section className="section-container">
        <div className="grid-2">
          <div className="museum-box">
            <h2 className="section-title" style={{marginBottom: '20px'}}>{t.arriveTitle}</h2>
            <p><strong>📍 {t.address}</strong></p>
            <p>📞 {t.contact}</p>
            <hr style={{margin: '20px 0', border: 'none', borderTop: '1px solid #ddd'}} />
            <p>{t.metro}</p>
            <p>{t.transport}</p>
          </div>
          <div className="museum-box">
             <h2 className="section-title" style={{marginBottom: '20px'}}>{t.podcastTitle}</h2>
             <p>{t.podcastDesc}</p>
             <br/><br/>
             <button className="btn-dark">YouTube / Spotify</button>
          </div>
        </div>
      </section>


      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>{t.newsTitle}</h2>
        <p>{t.newsDesc}</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder={lang === 'es' ? "Correo electrónico" : "Email address"} />
          <button className="btn-primary" style={{margin: 0}}>{lang === 'es' ? "Suscribirme" : "Subscribe"}</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
             <div className="footer-logo">MUSEO DE ANTIOQUIA</div>
             <p>{t.contact}</p>
             <p>{t.address}</p>
          </div>
          <div>
            <h4>{t.footerCol1}</h4>
            <ul>{t.footerLinks1.map((l, i) => <li key={i}><a href="#!">{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>{t.footerCol2}</h4>
            <ul>{t.footerLinks2.map((l, i) => <li key={i}><a href="#!">{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>{t.footerCol3}</h4>
            <ul>{t.footerLinks3.map((l, i) => <li key={i}><a href="#!">{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>{t.social}</h4>
            <ul>
              <li><a href="#!">Facebook</a></li>
              <li><a href="#!">Instagram</a></li>
              <li><a href="#!">X (Twitter)</a></li>
              <li><a href="#!">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.copy}</p>
          <div style={{display: 'flex', gap: '20px'}}>
            <a href="#!">Aviso Legal</a>
            <a href="#!">Privacidad</a>
          </div>
        </div>
      </footer>

      {/* BOTONES FLOTANTES */}
      <div className="floating-btns">
        <button className="btn-float btn-donate">{lang === 'es' ? "Dona al Museo" : "Donate"}</button>
        <button className="btn-float btn-whatsapp">WhatsApp</button>
      </div>

    </div>
  );
}

export default App;