import "./SkyToursProposal.css";
import imgTourstodo from "../../assets/tourstodo-website/tours2do 1.jpg";
import imgEliots from "../../assets/eliots-adventure/eliots 1.jpg";
import imgCajamarca from "../../assets/cajamarca/cajamarca 1.jpg";

// Textos basados en las descripciones de src/data/casestudies.js.
const PORTAFOLIO = [
    {
        nombre: "Tours ToDo PR",
        lugar: "Puerto Rico",
        img: imgTourstodo,
        texto: "Reemplazamos su sitio de WordPress por un catálogo de tours con filtros, guías de la isla y reservas con pago en línea. El caso más parecido al de Sky Tours.",
        sitio: "https://tourstodopr.com/",
        caso: "/case-studies/tourstodo-website",
    },
    {
        nombre: "Eliot's Adventures",
        lugar: "Puerto Rico",
        img: imgEliots,
        texto: "De no tener presencia en línea a un sitio de reservas con CRM en 4 meses: más de 100 reservas y unas 20 horas de trabajo al mes automatizadas.",
        sitio: "https://www.eliotsadventures.com/",
        caso: "/case-studies/eliots-adventures",
    },
    {
        nombre: "Cajamarca.com",
        lugar: "Cajamarca, Perú",
        img: imgCajamarca,
        texto: "Guía de viaje bilingüe de Cajamarca, con un panel que el cliente administra y reservas de tours con pago con tarjeta.",
        sitio: "https://cajamarca.com/",
        caso: "/case-studies/cajamarca",
    },
];

/**
 * Propuesta privada para Sky Tours & Travel Inc. (/propuestas/skytours).
 *
 * Todo lo que falta por completar vive aquí. Mientras un valor sea `null`,
 * la página muestra la etiqueta entre corchetes resaltada, para que nada se
 * envíe al cliente con un hueco sin que se note.
 */
const DATOS = {
    preparadoPor: "URAWAKE Stackhouse",
    correo: "info@urawake.dev",
    portafolio: "https://urawake.dev",

    fecha: "2 de diciembre de 2026",
    validaHasta: "1 de enero de 2027",

    demoUrl: "https://skytours-demo.vercel.app/",

    // Stripe: el pago inicial cobra $489.50 = $475 + comisión de tarjeta.
    pagoInicialUrl: "https://buy.stripe.com/dRm5kCa717p90B3gQTdwc0e",
    pagoInicialConTarjeta: "$489.50",
    mantenimientoUrl: "https://buy.stripe.com/00w8wOenhgZJabD7gjdwc0d",
    // Cada vídeo ya muestra "Sitio actual" y "Nuevo sitio" lado a lado.
    // Deben servirse desde este dominio (la CSP bloquea YouTube/Vimeo).
    videos: [
        {
            src: "/skytours-comparacion.mp4",
            poster: "/propuestas/skytours/skytours-comparacion.jpg",
            titulo: "Navegación",
            texto: "Menú, páginas de tours, cómo encontrar un viaje, idiomas y versión móvil.",
        },
        {
            src: "/skytours-comparacion-2.mp4",
            poster: "/propuestas/skytours/skytours-comparacion-2.jpg",
            titulo: "Contacto, servicios y contenido",
            texto: "Cotizador, botones para cotizar cada servicio, pie de página y guías de viaje.",
        },
        {
            src: "/skytours-comparacion-3-reservas.mp4",
            poster: "/propuestas/skytours/skytours-comparacion-3-reservas.jpg",
            titulo: "Cómo reserva un cliente",
            texto: "Del tour al WhatsApp de Sky Tours: lo que el cliente llena y lo que ustedes reciben.",
        },
    ],

    whatsapp: "13238062448", // solo dígitos con código de país

    // La demo ya está hecha: semana 1 datos, semana 2 ajustes, semana 3 publicación.
    semanaAjustes: "2",
    rondasRevision: "2",
    semanasTotal: "3",

    precioDesarrollo: "$950 USD",
    precioMigracion: "Incluido",
    total: "$950 USD",
    formaPago: "50 % ($475) al aprobar la propuesta y 50 % ($475) al publicar el sitio.",
    // Mismo precio que Website Care del plan "Tour Website" en urawake.dev.
    mantenimientoMes: "$99",
    cambiosMes: "hasta 1 hora de",

    // El cliente es dueño de su marca y contenido; URAWAKE conserva la
    // estructura y el código para reutilizarlos en otros proyectos.
    propiedad:
        "Su dominio, su marca, sus textos, fotos y viajes son de Sky Tours. La estructura y el código " +
        "del sitio son de URAWAKE Stackhouse. Al completar el pago, Sky Tours recibe una licencia " +
        "permanente para usar el sitio en skytoursla.com; no se puede revender ni copiar para otro negocio. " +
        "Nosotros podemos usar la misma base técnica en otros proyectos, siempre con otro diseño y otro " +
        "contenido. Si algún día dejan el mantenimiento, la licencia sigue vigente: les entregamos su " +
        "contenido y les ayudamos a mover el sitio a otro alojamiento.",
    nuevoViaje:
        "Con el mantenimiento, nos envían el itinerario, el precio y las fotos, y lo publicamos en los " +
        "tres idiomas en un máximo de 2 días hábiles. Sin mantenimiento, cada viaje nuevo se cotiza aparte.",

    // Hallazgos adicionales vistos en el vídeo de comparación.
    hallazgosExtra: [
        "El menú está en inglés (Home, Gallery, Group Tours, Contact Us) en un sitio en español, y todos los tours están en una sola página de inicio muy larga: unas 47 pantallas en el celular.",
        "Muchas páginas de tours se ven sin diseño, con restos del blog de WordPress al lado: \"Hello world!\" y \"Recent Comments\".",
        "Los idiomas dependen de un plugin de traducción automática, con una barra de banderas fija que, junto al botón de WhatsApp, tapa el texto en el celular.",
        "Para pedir un tour hay que bajar casi hasta el final de la página, y por WhatsApp solo llega el nombre del tour: sin fecha, viajeros ni total.",
        "El pie de página dice \"Designed by Elegant Themes | Powered by WordPress\": la plantilla firma el sitio, no Sky Tours.",
    ],
};

function Fill({ children }) {
    return <span className="st-fill">[{children}]</span>;
}

const v = (value, label) => value ?? <Fill>{label}</Fill>;

function Video({ src, poster, titulo, texto, n }) {
    return (
        <figure className="st-video">
            <figcaption>
                <span className="st-video-label">{n}. {titulo}</span>
                {texto && <span className="st-video-text">{texto}</span>}
            </figcaption>
            {src ? (
                <video src={src} poster={poster} controls playsInline preload="none" className="st-video-el" />
            ) : (
                <div className="st-video-poster" role="img" aria-label={`${titulo}: vídeo próximamente`}>
                    <span>Vídeo próximamente</span>
                </div>
            )}
        </figure>
    );
}

// Sin URL de demo, el botón no se muestra: la página ya es visible para el cliente.
function DemoButton() {
    if (!DATOS.demoUrl) return null;
    return (
        <a href={DATOS.demoUrl} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--primary">
            Ver la demo en vivo →
        </a>
    );
}

function WhatsAppButton() {
    const text = encodeURIComponent("Hola, vimos la propuesta del nuevo sitio de Sky Tours y queremos conversar.");
    return DATOS.whatsapp ? (
        <a
            href={`https://wa.me/${DATOS.whatsapp}?text=${text}`}
            target="_blank"
            rel="noopener noreferrer"
            className="st-btn st-btn--whatsapp"
        >
            Escribir por WhatsApp
        </a>
    ) : (
        <span className="st-btn st-btn--whatsapp st-btn--pending">
            Escribir por WhatsApp <Fill>TU_NÚMERO</Fill>
        </span>
    );
}

const VISITA_WHATSAPP =
    `https://wa.me/${DATOS.whatsapp}?text=` +
    encodeURIComponent("Hola, nos gustaría agendar una visita en nuestra oficina para ver la propuesta del nuevo sitio. ¿Qué día les queda bien?");

const ACEPTAR_MAILTO =
    `mailto:${DATOS.correo}?subject=${encodeURIComponent("Aceptamos la propuesta — Sky Tours & Travel Inc.")}` +
    `&body=${encodeURIComponent("Hola,\n\nAceptamos la propuesta del nuevo sitio web. ¿Cuál es el siguiente paso?\n\nSky Tours & Travel Inc.")}`;

function SkyToursProposal() {
    return (
        <div className="st-page" lang="es">

            {/* 1. PORTADA */}
            <header className="st-hero">
                <div className="st-container">
                    <p className="st-kicker">Propuesta de sitio web</p>
                    <h1 className="st-hero-title">Sky Tours &amp; Travel Inc.</h1>
                    <p className="st-hero-lead">
                        Un sitio nuevo, rápido y en tres idiomas, pensado para que más visitantes pidan
                        cotización por WhatsApp.
                    </p>
                    <p className="st-hero-meta">
                        Preparado por: {DATOS.preparadoPor} · Fecha: {v(DATOS.fecha, "FECHA")} · Válida hasta:{" "}
                        {v(DATOS.validaHasta, "FECHA + 30 DÍAS")}
                    </p>
                    <div className="st-actions">
                        <DemoButton />
                    </div>
                </div>
            </header>

            {/* 2. DIAGNÓSTICO */}
            <section className="st-section">
                <div className="st-container">
                    <p className="st-num">01</p>
                    <h2 className="st-h2">Lo que vimos en el sitio actual</h2>
                    <ul className="st-list st-list--issues">
                        <li>El catálogo de viajes existe, pero cuesta encontrarlo y compararlo: no hay filtros por región, duración ni precio.</li>
                        <li>El visitante no tiene un camino claro para pedir cotización, y el contacto está repartido por varias páginas.</li>
                        <li>Los iconos de redes sociales del pie de página no llevan a ningún perfil.</li>
                        <li>El correo de contacto muestra un texto de ejemplo en lugar del correo real.</li>
                        {DATOS.hallazgosExtra.length > 0
                            ? DATOS.hallazgosExtra.map((h) => <li key={h}>{h}</li>)
                            : <li><Fill>AÑADIR LO QUE SE VEA EN EL VÍDEO DE COMPARACIÓN: velocidad, versión móvil, etc.</Fill></li>}
                    </ul>
                </div>
            </section>

            {/* 3. SOLUCIÓN */}
            <section className="st-section st-section--tint">
                <div className="st-container">
                    <p className="st-num">02</p>
                    <h2 className="st-h2">La solución: un sitio nuevo hecho a la medida de Sky Tours</h2>
                    <p className="st-lead">
                        Ya tenemos una demo funcional con su marca (logo, colores y tipografía del brand book que
                        preparamos para Sky Tours) y con <strong>sus 72 viajes reales</strong>, migrados desde el sitio actual.
                    </p>

                    <h3 className="st-h3">Qué incluye</h3>
                    <div className="st-grid">
                        <article className="st-card">
                            <h4>Brand book de Sky Tours</h4>
                            <ul className="st-list">
                                <li>Un brand book hecho por nosotros para Sky Tours: logo, paleta de colores y tipografía.</li>
                                <li>Es la base del diseño del sitio nuevo, y les sirve también para redes sociales, folletos y anuncios.</li>
                                <li>Se lo entregamos junto con el sitio.</li>
                            </ul>
                        </article>
                        <article className="st-card">
                            <h4>Catálogo de viajes</h4>
                            <ul className="st-list">
                                <li>Una página propia para cada uno de los 72 viajes: itinerario día por día, qué incluye y qué no, salidas, galería de fotos y precio.</li>
                                <li>Página de tours con filtros.</li>
                                <li>Destinos agrupados por región, cada uno con su página.</li>
                            </ul>
                        </article>
                        <article className="st-card">
                            <h4>Servicios</h4>
                            <ul className="st-list">
                                <li>Páginas de Vuelos, Cruceros, Tours y Paquetes, cada una con qué incluye, cómo funciona, viajes recomendados y un botón para cotizar.</li>
                            </ul>
                        </article>
                        <article className="st-card">
                            <h4>Más cotizaciones</h4>
                            <ul className="st-list">
                                <li>Cotizador paso a paso: el cliente elige destino, fechas de ida y vuelta y número de viajeros, ve un estimado al instante, y la solicitud les llega por WhatsApp ya completa.</li>
                                <li>Botón "Reservar este tour" visible desde el inicio de cada viaje: el cliente llena fecha, viajeros y contacto, y la reserva llega ordenada al WhatsApp de Sky Tours.</li>
                                <li>Botón de WhatsApp siempre visible.</li>
                                <li>Ventana emergente con ofertas cuando el visitante llega al final de la página de inicio.</li>
                                <li>Secciones de ofertas, viajes en grupo y paquetes combinados.</li>
                            </ul>
                        </article>
                        <article className="st-card">
                            <h4>Marca y confianza</h4>
                            <ul className="st-list">
                                <li>Vídeo a pantalla completa en la portada.</li>
                                <li>Reseñas de clientes, galería de fotos y página "Nosotros".</li>
                                <li>Página de contacto con foto de la oficina, dirección y teléfonos (llamada gratuita y WhatsApp).</li>
                                <li>Guías de viaje para atraer visitas desde Google.</li>
                            </ul>
                        </article>
                        <article className="st-card">
                            <h4>Técnico</h4>
                            <ul className="st-list">
                                <li>Tres idiomas: español, inglés y francés.</li>
                                <li>Diseño adaptado a móvil, tableta y escritorio.</li>
                                <li>Protección antispam en los formularios.</li>
                                <li>Seguimiento de agentes o afiliados por enlace (<code>?aff=código</code>).</li>
                                <li>Alojamiento en infraestructura moderna, con HTTPS.</li>
                            </ul>
                        </article>
                    </div>
                </div>
            </section>

            {/* 4. ANTES Y DESPUÉS */}
            <section className="st-section">
                <div className="st-container">
                    <p className="st-num">03</p>
                    <h2 className="st-h2">Antes y después</h2>
                    <p className="st-lead">
                        En cada vídeo, a la izquierda el sitio actual y a la derecha el sitio nuevo, con la misma página.
                    </p>
                    <div className="st-compare">
                        {DATOS.videos.map((vid, i) => (
                            <Video key={vid.src} n={i + 1} {...vid} />
                        ))}
                    </div>
                </div>
            </section>

            {/* PORTAFOLIO */}
            <section className="st-section st-section--tint">
                <div className="st-container">
                    <p className="st-num">04</p>
                    <h2 className="st-h2">Nuestro trabajo en turismo</h2>
                    <p className="st-lead">
                        Todos nuestros proyectos son para empresas de viajes y turismo. Estos son algunos sitios que ya
                        están funcionando:
                    </p>
                    <div className="st-folio">
                        {PORTAFOLIO.map((p) => (
                            <article key={p.nombre} className="st-folio-card">
                                <img src={p.img} alt={`Sitio web de ${p.nombre}`} loading="lazy" className="st-folio-img" />
                                <div className="st-folio-body">
                                    <h3 className="st-folio-name">{p.nombre}</h3>
                                    <p className="st-folio-place">{p.lugar}</p>
                                    <p className="st-folio-text">{p.texto}</p>
                                    <p className="st-folio-links">
                                        <a href={p.sitio} target="_blank" rel="noopener noreferrer">Ver el sitio ↗</a>
                                        <a href={p.caso} target="_blank" rel="noopener noreferrer">Ver el caso (en inglés) ↗</a>
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="st-pay">
                        <a href="/#projects" target="_blank" rel="noopener noreferrer" className="st-btn st-btn--outline">
                            Ver todo el portafolio ↗
                        </a>
                    </div>
                </div>
            </section>

            {/* 5. PROCESO */}
            <section className="st-section">
                <div className="st-container">
                    <p className="st-num">05</p>
                    <h2 className="st-h2">Cómo trabajaremos</h2>
                    <ol className="st-steps">
                        <li><strong>Aprobación</strong> de la propuesta y pago inicial.</li>
                        <li>
                            <strong>Datos reales</strong> (semana 1): nos envían correo, horario, redes sociales, fotos de
                            sus viajeros, condiciones para grupos y descuentos, y el texto de "Nosotros". La demo usa
                            textos y fotos de ejemplo en esas secciones.
                        </li>
                        <li>
                            <strong>Ajustes</strong> (semana {v(DATOS.semanaAjustes, "X")}): revisamos el sitio juntos y
                            aplicamos sus cambios ({v(DATOS.rondasRevision, "N")} rondas de revisión incluidas).
                        </li>
                        <li><strong>Publicación</strong> en <code>skytoursla.com</code>, conservando su dominio.</li>
                        <li><strong>Capacitación</strong> breve para que sepan cómo pedir cambios o añadir viajes.</li>
                    </ol>
                    <p className="st-note">
                        Tiempo estimado: <strong>{v(DATOS.semanasTotal, "X")} semanas</strong> desde que recibimos los datos.
                    </p>
                </div>
            </section>

            {/* 6. INVERSIÓN */}
            <section className="st-section st-section--tint">
                <div className="st-container">
                    <p className="st-num">06</p>
                    <h2 className="st-h2">Inversión</h2>
                    <div className="st-table-wrap">
                        <table className="st-table">
                            <thead>
                                <tr><th scope="col">Concepto</th><th scope="col">Precio</th></tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Diseño y desarrollo del sitio (todo lo de la sección 02)</td>
                                    <td>{v(DATOS.precioDesarrollo, "PRECIO")}</td>
                                </tr>
                                <tr>
                                    <td>Migración de los 72 viajes y traducción al inglés y al francés</td>
                                    <td>{v(DATOS.precioMigracion, 'PRECIO o "incluido"')}</td>
                                </tr>
                            </tbody>
                            <tfoot>
                                <tr><th scope="row">Total</th><td>{v(DATOS.total, "TOTAL")}</td></tr>
                            </tfoot>
                        </table>
                    </div>
                    <p className="st-note"><strong>Forma de pago:</strong> {v(DATOS.formaPago, "p. ej., 50 % al aprobar y 50 % al publicar")}</p>
                    <div className="st-pay">
                        <a href={DATOS.pagoInicialUrl} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--primary">
                            Pagar el 50 % inicial →
                        </a>
                        <p className="st-pay-note">
                            Pago seguro con Stripe. Con tarjeta se cobran {DATOS.pagoInicialConTarjeta}: los $475 más la
                            comisión de procesamiento de la tarjeta.
                        </p>
                    </div>
                    <p className="st-note">
                        <strong>Mantenimiento mensual (opcional):</strong> {v(DATOS.mantenimientoMes, "PRECIO")}/mes.
                        Incluye alojamiento, copias de seguridad, actualizaciones y {v(DATOS.cambiosMes, "N")} cambios
                        de contenido al mes.
                    </p>
                    <div className="st-pay">
                        <a href={DATOS.mantenimientoUrl} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--outline">
                            Suscribirse al mantenimiento ({DATOS.mantenimientoMes}/mes)
                        </a>
                    </div>
                </div>
            </section>

            {/* 7. QUÉ NECESITAMOS */}
            <section className="st-section">
                <div className="st-container">
                    <p className="st-num">07</p>
                    <h2 className="st-h2">Qué necesitamos de ustedes</h2>
                    <ul className="st-list st-list--check">
                        <li>Correo de contacto y horario de atención.</li>
                        <li>Enlaces reales a Facebook, Instagram y X (y a TikTok o YouTube, si los tienen).</li>
                        <li>Enlace a su perfil de Google, para mostrar sus reseñas.</li>
                        <li>Fotos reales de viajeros y de viajes.</li>
                        <li>Condiciones para grupos, descuentos y políticas de cancelación.</li>
                        <li>Acceso al dominio <code>skytoursla.com</code> para publicar el sitio.</li>
                    </ul>
                </div>
            </section>

            {/* 8. FAQ */}
            <section className="st-section st-section--tint">
                <div className="st-container">
                    <p className="st-num">08</p>
                    <h2 className="st-h2">Preguntas frecuentes</h2>
                    <dl className="st-faq">
                        <div>
                            <dt>¿Pierdo mi dominio?</dt>
                            <dd>No. El sitio nuevo se publica en <code>skytoursla.com</code>.</dd>
                        </div>
                        <div>
                            <dt>¿Puedo seguir vendiendo como hoy?</dt>
                            <dd>Sí. Las solicitudes siguen llegando por WhatsApp. Más adelante se pueden añadir reservas y pagos en línea.</dd>
                        </div>
                        <div>
                            <dt>¿De quién es el sitio?</dt>
                            <dd>{v(DATOS.propiedad, "DEFINIR: de ustedes / licencia de uso")}</dd>
                        </div>
                        <div>
                            <dt>¿Cómo añado un viaje nuevo?</dt>
                            <dd>{v(DATOS.nuevoViaje, "DEFINIR: incluido en el mantenimiento / nos lo envían y lo publicamos en X días")}</dd>
                        </div>
                        <div>
                            <dt>¿Podemos reunirnos en persona?</dt>
                            <dd>
                                Sí. Nuestro equipo está en Los Ángeles: podemos visitarlos en su oficina, mostrarles la demo y
                                responder todas sus preguntas. <a href={VISITA_WHATSAPP} target="_blank" rel="noopener noreferrer">Agenden una cita por WhatsApp</a>.
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            {/* 9. SIGUIENTE PASO */}
            <section className="st-cta">
                <div className="st-container">
                    <p className="st-num st-num--light">09</p>
                    <h2 className="st-h2 st-h2--light">¿Empezamos?</h2>
                    <p className="st-cta-text">Escríbanos y lo ponemos en marcha esta misma semana.</p>
                    <div className="st-actions">
                        <a href={DATOS.pagoInicialUrl} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--primary">
                            Aceptar y pagar el 50 % →
                        </a>
                        <WhatsAppButton />
                    </div>
                    <p className="st-cta-alt">
                        ¿Prefieren aceptar por correo? <a href={ACEPTAR_MAILTO}>Escríbanos aquí</a>.
                    </p>
                    <div className="st-visit">
                        <h3 className="st-visit-title">¿Prefieren conversarlo en persona?</h3>
                        <p className="st-visit-text">
                            Estamos en Los Ángeles. Podemos visitarlos en su oficina, mostrarles la demo en vivo y
                            responder todas sus preguntas antes de decidir.
                        </p>
                        <a href={VISITA_WHATSAPP} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--whatsapp">
                            Agendar una visita →
                        </a>
                    </div>
                    <p className="st-signoff">
                        {DATOS.preparadoPor} ·{" "}
                        <a href={`mailto:${DATOS.correo}`}>{DATOS.correo}</a> ·{" "}
                        <a href={DATOS.portafolio}>{DATOS.portafolio.replace(/^https?:\/\//, "")}</a>
                    </p>
                    <button type="button" className="st-print no-print" onClick={() => window.print()}>
                        Descargar como PDF ↓
                    </button>
                </div>
            </section>
        </div>
    );
}

export default SkyToursProposal;
