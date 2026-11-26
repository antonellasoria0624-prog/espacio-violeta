import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Quiénes somos' },
  { id: 'problematica', label: 'Problemática' },
  { id: 'propuesta', label: 'Propuesta' },
  { id: 'ayuda', label: 'Ayuda' },
  { id: 'escuchamos', label: 'Te Escuchamos' },
  { id: 'historias', label: 'Historias' },
  { id: 'juego', label: 'Juego' },
]

const DIRECTORY_CARDS = [
  {
    tag: 'Bienestar Universitario',
    title: 'Oficina de Bienestar Universitario — UNAP',
    headerClass: '',
    address: 'Calle Nanay N° 363, Iquitos, Maynas, Loreto.',
    phoneLabel: 'Teléfono:',
    phoneText: '(065) 232186',
    attention: 'Orientación psicopedagógica, servicio social y apoyo al estudiante universitario.',
    callHref: 'tel:065232186',
    callLabel: '📞 Llamar (065) 232186',
    callBtnClass: '',
    mapHref: 'https://maps.google.com/?q=Nanay+363+Iquitos',
    mapLabel: '📍 Ver Ubicación',
  },
  {
    tag: 'Defensa de Derechos',
    title: 'Oficina Defensorial de Loreto — Defensoría del Pueblo',
    headerClass: '',
    address: 'Calle Loreto N° 469, Iquitos, Maynas, Loreto.',
    phoneLabel: 'Teléfono:',
    phoneText: '(065) 224185 | Línea gratuita: 0800-15170',
    attention: 'Supervisión de derechos fundamentales, igualdad y atención ante vulneraciones institucionales.',
    callHref: 'tel:065224185',
    callLabel: '📞 Llamar (065) 224185',
    callBtnClass: '',
    mapHref: 'https://maps.google.com/?q=Calle+Loreto+469+Iquitos',
    mapLabel: '📍 Ver Ubicación',
  },
  {
    tag: 'Atención Especializada',
    title: 'Centro Emergencia Mujer (CEM) & Línea 100',
    headerClass: 'dir-top-pink',
    address: 'Sedes CEM en comisarías y locales del MIMP en Iquitos / Punchana / Belén / San Juan.',
    phoneLabel: 'Línea 100:',
    phoneText: 'Gratuita, confidencial y disponible las 24 horas desde cualquier teléfono.',
    note: 'La dirección exacta de cada sede distrital en Iquitos está pendiente de verificación presencial; llama al 100 para derivación inmediata a la sede más cercana.',
    callHref: 'tel:100',
    callLabel: '🆘 Línea 100',
    callBtnClass: 'btn-dir-call-red',
    mapHref: 'https://www.gob.pe/mimp',
    mapLabel: '🌐 Canal MIMP',
  },
  {
    tag: 'Apoyo Psicológico y Universitario',
    title: 'Defensoría Universitaria y Centros de Salud Mental',
    headerClass: 'dir-top-indigo',
    address: 'Sedes de universidades públicas/privadas de Iquitos y Centros de Salud Mental Comunitario (DIRESA Loreto).',
    phoneLabel: 'Línea 113 (Opción 5):',
    phoneText: 'Orientación gratuita en salud mental del MINSA las 24 horas.',
    note: 'Los anexos internos de cada Defensoría Universitaria privada están pendientes de verificación oficial. Consulta directamente en mesa de partes de tu facultad.',
    callHref: 'tel:113',
    callLabel: '📞 Línea 113',
    callBtnClass: 'btn-dir-call-blue',
    mapHref: 'https://www.gob.pe/minsa',
    mapLabel: '🌐 Canal MINSA',
  },
]

const VIDEO_CAPSULES = [
  {
    id: 1,
    title: '1. Estereotipos de Género en Carreras Universitarias',
    desc: 'Analiza cómo las ideas preconcebidas sobre qué carreras son "para hombres" o "para mujeres" limitan el talento estudiantil en la universidad.',
    reflection: 'El talento académico no tiene género; todas y todos merecemos desarrollar nuestra vocación sin prejuicios.',
    question: '¿Alguna vez escuchaste en tu facultad que una especialidad no es adecuada para alguien por su género?',
    previewText: '"El talento académico no tiene género. Cada estudiante merece desarrollar su vocación sin barreras ni estereotipos."',
  },
  {
    id: 2,
    title: '2. Reconociendo el Acoso y la Discriminación en el Campus',
    desc: 'Explica la diferencia entre una interacción respetuosa y conductas de hostigamiento verbal, digital o académico que vulneran la dignidad.',
    reflection: 'Minimizar una falta de respeto como "simple broma" perpetúa el silencio y daña la convivencia universitaria.',
    question: 'Si un compañero/a te cuenta que sufre hostigamiento, ¿qué canal de ayuda le recomendarías primero?',
    previewText: '"Una broma que incomoda no es una broma. Aprende a identificar el hostigamiento y rompe el silencio."',
  },
  {
    id: 3,
    title: '3. Cultura del Respeto y Espacios Seguros en Loreto',
    desc: 'Presenta buenas prácticas de empatía, escucha activa y corresponsabilidad estudiantil para construir comunidades universitarias seguras.',
    reflection: 'La seguridad universitaria se construye cada día con acciones concretas de respeto, solidaridad y diálogo.',
    question: '¿Qué acuerdo de convivencia propondrías en tu grupo de estudio para que todos se sientan respetados?',
    previewText: '"Los espacios seguros se construyen día a día, con empatía, respeto y solidaridad en cada aula de Loreto."',
  },
]

const GAME_LEVELS = [
  {
    pill: 'Nivel 1: Estereotipos',
    sub: 'Nivel 1 de 4 • Reconocer los estereotipos de género',
    q: 'En un grupo de ingeniería en Iquitos, un compañero dice que las mujeres deberían encargarse solo de redactar el informe porque "tienen mejor letra" y los varones del trabajo técnico. ¿Qué representa esta situación?',
    opts: [
      {
        t: 'Una distribución natural basada en habilidades biológicas.',
        ok: false,
        fb: 'Incorrecto. Asignar tareas técnicas o administrativas según el género es un estereotipo cultural, no una capacidad biológica.',
      },
      {
        t: 'Un estereotipo de género que limita el desarrollo equitativo de todos los integrantes.',
        ok: true,
        fb: '¡Exacto! Reconocer estos estereotipos permite repartir responsabilidades académicas según los intereses y aprendizajes de cada estudiante.',
      },
      {
        t: 'Una forma práctica de terminar más rápido el proyecto sin discutir.',
        ok: false,
        fb: 'Incorrecto. Evitar el diálogo aceptando prejuicios refuerza la desigualdad dentro de la formación universitaria.',
      },
    ],
  },
  {
    pill: 'Nivel 2: Discriminación',
    sub: 'Nivel 2 de 4 • Identificar situaciones de discriminación',
    q: 'Durante una exposición, algunos estudiantes se burlan del acento amazónico y de la forma de vestir de una compañera recién llegada de una comunidad de Loreto. ¿Cómo debe entenderse este hecho?',
    opts: [
      {
        t: 'Como una broma universitaria inofensiva a la que debe acostumbrarse.',
        ok: false,
        fb: 'Incorrecto. Normalizar las burlas por origen o identidad es una forma de violencia simbólica y discriminación.',
      },
      {
        t: 'Como un acto de discriminación que vulnera su dignidad y el derecho a un aula inclusiva.',
        ok: true,
        fb: '¡Muy bien! Identificar la discriminación es el primer paso para frenarla y exigir respeto hacia la diversidad cultural de Loreto.',
      },
      {
        t: 'Como un problema privado en el que nadie más debe intervenir.',
        ok: false,
        fb: 'Incorrecto. La convivencia respetuosa es responsabilidad de toda la comunidad universitaria.',
      },
    ],
  },
  {
    pill: 'Nivel 3: Ante el Acoso',
    sub: 'Nivel 3 de 4 • Aprender cómo actuar ante situaciones de acoso',
    q: 'Un estudiante recibe mensajes insistentes y comentarios incómodos de connotación sexual de alguien de su facultad, a pesar de haber pedido que se detenga. ¿Cuál es la acción más segura y efectiva?',
    opts: [
      {
        t: 'Guardar evidencias (capturas), no culparse y acudir a Bienestar Universitario, Defensoría o Línea 100.',
        ok: true,
        fb: '¡Correcto! Conservar pruebas y buscar respaldo en canales institucionales especializados protege a la persona afectada y activa protocolos formales.',
      },
      {
        t: 'Borrar todos los mensajes y abandonar sus cursos para evitar problemas.',
        ok: false,
        fb: 'Incorrecto. La persona afectada nunca debe renunciar a su derecho a estudiar; existen canales confidenciales para apoyarla.',
      },
      {
        t: 'Guardar silencio absoluto esperando que la situación cambie sola con el tiempo.',
        ok: false,
        fb: 'Incorrecto. Romper el silencio con apoyo institucional es fundamental para detener el hostigamiento.',
      },
    ],
  },
  {
    pill: 'Nivel 4: Espacios Seguros',
    sub: 'Nivel 4 de 4 • Promover espacios universitarios seguros',
    q: '¿Qué iniciativa estudiantil contribuye de manera más sostenible a construir espacios universitarios seguros en Iquitos?',
    opts: [
      {
        t: 'Dejar que solo las autoridades se preocupen por la convivencia sin participación estudiantil.',
        ok: false,
        fb: 'Incorrecto. Las normas funcionan mejor cuando los propios estudiantes las conocen, las practican y las promueven.',
      },
      {
        t: 'Promover el respeto mutuo, difundir los canales de ayuda verificados y apoyar solidariamente a quien lo necesite.',
        ok: true,
        fb: '¡Excelente! La empatía activa, la información verificada y el respeto cotidiano transforman las universidades en espacios seguros.',
      },
      {
        t: 'Restringir la participación de nuevos estudiantes en actividades culturales y académicas.',
        ok: false,
        fb: 'Incorrecto. Un espacio seguro se caracteriza por la inclusión, la participación y la igualdad de oportunidades.',
      },
    ],
  },
]

function analyzeMessage(raw) {
  const text = raw.toLowerCase()
  if (!raw.trim()) {
    return {
      title: '💬 Escribe unas líneas para orientarte',
      content: 'Por favor, escribe en el cuadro de texto lo que deseas expresar. Recuerda que tu mensaje es completamente anónimo y no se guarda en ningún servidor.',
    }
  }
  if (/(acos|hostig|tocam|chantaj|amenaz|persigu|incomod)/.test(text)) {
    return {
      title: '🛡️ Orientación Urgente frente a Situaciones de Acoso',
      content: 'Lo que describes es importante y no tienes por qué afrontarlo en silencio. El acoso o hostigamiento vulnera tus derechos. Te recomendamos comunicarte de inmediato con la Línea 100 (gratuita 24h), acudir al Centro Emergencia Mujer (CEM) o solicitar respaldo en la Oficina de Bienestar Universitario de tu institución en Iquitos.',
    }
  }
  if (/(discrimin|burl|ofens|insult|exclui|racis|machis|desigual)/.test(text)) {
    return {
      title: '⚖️ Apoyo frente a Discriminación y Falta de Respeto',
      content: 'Nadie merece recibir tratos desiguales, burlas ni comentarios ofensivos en la universidad. Tu dignidad debe ser respetada. Puedes orientarte sobre tus derechos en la Oficina Defensorial de Loreto (Calle Loreto 469, Iquitos - Tel. (065) 224185) o en las instancias de tutoría y bienestar de tu facultad.',
    }
  }
  if (/(trist|llor|depres|sol[oa]|vac[ií]o|desanim|angusti)/.test(text)) {
    return {
      title: '💜 Acompañamiento Emocional: No Estás Solo/a',
      content: 'Sentirse triste o abrumado en la etapa universitaria es más común de lo que parece, pero hablarlo es un primer paso valioso. Te animamos a conversar con un especialista en la Oficina de Bienestar Universitario (UNAP - Tel. (065) 232186) o llamar gratis a la Línea 113 (opción 5) para recibir escucha psicológica profesional.',
    }
  }
  if (/(preocup|mied|temor|ansied|estres|nervi|examen)/.test(text)) {
    return {
      title: '🌿 Orientación ante Preocupación y Temor',
      content: 'Es natural sentir preocupación o temor cuando enfrentamos incertidumbre académica o personal. Respira con calma, organiza tus prioridades paso a paso y apóyate en las redes de orientación estudiantil de nuestra región disponibles en la sección "Ayuda Cerca de Ti".',
    }
  }
  return {
    title: '💜 Gracias por Compartir tu Voz en Espacio Violeta',
    content: 'Valoramos mucho tu confianza al expresarte aquí. Recuerda que mereces estudiar en un entorno seguro, libre de violencia y lleno de respeto. Si deseas conversar con un especialista o conocer tus derechos en Iquitos, revisa los canales oficiales en la sección "Ayuda Cerca de Ti".',
  }
}

export function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  // Te Escuchamos state
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState(null)

  // Historias state
  const [videoInputs, setVideoInputs] = useState({ 1: '', 2: '', 3: '' })
  const [videoState, setVideoState] = useState({})

  // Juego state
  const [curLvl, setCurLvl] = useState(0)
  const [unlockedLvl, setUnlockedLvl] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [showVictory, setShowVictory] = useState(false)
  const victoryTimerRef = useRef(null)

  // Burbujas generadas una sola vez en paleta pastel (morado, beige, azul y lila)
  const bubbles = useMemo(() => {
    const variants = ['bubble--purple', 'bubble--beige', 'bubble--blue', 'bubble--lilac']
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      variant: variants[i % 4],
      size: Math.floor(((i * 37) % 110) + 40),
      left: ((i * 19 + 5) % 94),
      dur: (14 + ((i * 7) % 15)).toFixed(1),
      del: (-1 * ((i * 5) % 24)).toFixed(1),
      dx: (((i * 13) % 70) - 35) + 'px',
    }))
  }, [])

  const confettiPieces = useMemo(() => {
    const colors = ['#a68be8', '#4a8fe7', '#ede4ff', '#f7efe2', '#dbeeff', '#7b5cd6', '#ffd54f']
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${(i * 23) % 100}%`,
      color: colors[i % colors.length],
      delay: `${((i * 0.11) % 1.5).toFixed(2)}s`,
      rot: `${(i * 47) % 360}deg`,
    }))
  }, [])

  // Scroll header + active section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sp = window.scrollY + 160
      const secs = document.querySelectorAll('section[id]')
      secs.forEach((s) => {
        if (sp >= s.offsetTop && sp < s.offsetTop + s.offsetHeight) {
          setActiveSection(s.getAttribute('id'))
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver para reveal
  useEffect(() => {
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    if (noMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((r) => r.classList.add('vis'))
      return
    }
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.11 }
    )
    reveals.forEach((r) => obs.observe(r))
    return () => obs.disconnect()
  }, [])

  const handleSendMessage = () => {
    setReply(analyzeMessage(message))
  }

  const handleClearMessage = () => {
    setMessage('')
    setReply(null)
  }

  const handleActivatePreview = (id) => {
    setVideoState((prev) => ({ ...prev, [id]: { mode: 'preview' } }))
  }

  const handleLoadVideo = (id) => {
    const url = (videoInputs[id] || '').trim()
    if (!url || !/^https?:\/\//i.test(url)) return
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
      setVideoState((prev) => ({ ...prev, [id]: { mode: 'html', src: url } }))
    } else {
      const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
      const embed = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` : url
      setVideoState((prev) => ({ ...prev, [id]: { mode: 'embed', src: embed } }))
    }
  }

  const handleResetVideo = (id) => {
    setVideoState((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  useEffect(() => {
    return () => {
      if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current)
    }
  }, [])

  const handleSelectOption = (idx, opt) => {
    if (selectedOpt !== null) return
    setSelectedOpt(idx)
    if (opt.ok) setScore((s) => s + 25)
    if (curLvl === 3) {
      if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current)
      victoryTimerRef.current = setTimeout(() => {
        setShowVictory(true)
      }, 1300)
    }
  }

  const handleNextLevel = () => {
    const next = curLvl + 1
    setCurLvl(next)
    setUnlockedLvl((u) => Math.max(u, next))
    setSelectedOpt(null)
  }

  const handleRestartGame = () => {
    if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current)
    setCurLvl(0)
    setUnlockedLvl(0)
    setScore(0)
    setSelectedOpt(null)
    setShowVictory(false)
  }

  const currentLevelData = GAME_LEVELS[curLvl]

  return (
    <>
      {/* FONDO ANIMADO */}
      <div className="bg-canvas" aria-hidden="true">
        <div className="amb-sphere amb-tl" />
        <div className="amb-sphere amb-mr" />
        <div className="amb-sphere amb-bl" />
        {bubbles.map((b) => (
          <span
            key={b.id}
            className={`bubble ${b.variant}`}
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.del}s`,
              '--dx': b.dx,
            }}
          />
        ))}
      </div>

      {/* BOTONES FLOTANTES DE EMERGENCIA */}
      <div className="emergency-fab" aria-label="Líneas de emergencia">
        <a href="tel:100" className="fab-btn fab-100">
          <div className="fab-label"><span /></div>
          📞 Línea 100
        </a>
        <a href="tel:105" className="fab-btn fab-105">
          <div className="fab-label"><span style={{ background: '#1565c0' }} /></div>
          🚔 PNP 105
        </a>
      </div>

      {/* NAVBAR */}
      <header id="mainHeader" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-wrap">
          <a href="#inicio" className="brand">
            <div className="brand-logo">
              <img src="/logo_espacio_violeta.png" alt="Logo Espacio Violeta" />
            </div>
            <div className="brand-text">
              💜 ESPACIO VIOLETA
              <span>Iquitos · Loreto · Perú</span>
            </div>
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            aria-label="Menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <div className="hamburger-wrap">
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </div>
          </button>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contacto"
                className="nav-cta"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.1 1.1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero-bg-shapes">
          <div className="hero-shape hero-shape-1" />
          <div className="hero-shape hero-shape-2" />
        </div>
        <div className="container hero-grid">
          <div className="reveal-left">
            <div className="hero-pretitle">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Iquitos • Loreto • Perú
            </div>
            <h1 className="hero-title">
              Universidades
              <br />
              <span className="grad">Seguras e Igualitarias</span>
              <br />
              en Nuestra Región
            </h1>
            <p className="hero-desc">
              Una iniciativa estudiantil que promueve el respeto, la equidad y el bienestar en los campus universitarios de Iquitos, Loreto. Porque tu voz importa y no estás solo/a.
            </p>
            <blockquote className="hero-quote">
              «Una universidad segura comienza cuando aprendemos a respetarnos. Tu voz importa, no estás solo».
            </blockquote>
            <div className="hero-cta">
              <a href="#ayuda" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.1 1.1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Ayuda Cerca de Ti
              </a>
              <a href="#escuchamos" className="btn btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Te Escuchamos
              </a>
              <a href="#juego" className="btn btn-pink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Jugar Ahora
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-num">4<span className="unit">+</span></span>
                <span className="hero-stat-label">Funciones Interactivas</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">24<span className="unit">h</span></span>
                <span className="hero-stat-label">Línea 100 Disponible</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">0<span className="unit">$</span></span>
                <span className="hero-stat-label">Totalmente Gratuito</span>
              </div>
            </div>
            <div className="hero-scroll-hint">
              <svg className="scroll-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
              Desplázate para explorar
            </div>
          </div>

          <div className="hero-visual reveal-right">
            <div className="ilu-wrap">
              <div className="ilu-frame">
                <svg className="ilu-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="200" cy="200" r="180" fill="rgba(142,36,170,0.07)" />
                  <rect x="90" y="200" width="220" height="130" rx="8" fill="rgba(106,27,154,0.12)" stroke="rgba(142,36,170,0.4)" strokeWidth="2" />
                  <rect x="130" y="175" width="140" height="30" rx="4" fill="rgba(142,36,170,0.18)" stroke="rgba(142,36,170,0.4)" strokeWidth="2" />
                  <rect x="160" y="155" width="80" height="22" rx="3" fill="rgba(186,104,200,0.25)" stroke="rgba(142,36,170,0.35)" strokeWidth="1.5" />
                  <rect x="120" y="200" width="18" height="130" rx="4" fill="rgba(142,36,170,0.14)" />
                  <rect x="160" y="200" width="18" height="130" rx="4" fill="rgba(142,36,170,0.14)" />
                  <rect x="222" y="200" width="18" height="130" rx="4" fill="rgba(142,36,170,0.14)" />
                  <rect x="262" y="200" width="18" height="130" rx="4" fill="rgba(142,36,170,0.14)" />
                  <rect x="175" y="258" width="50" height="72" rx="6" fill="rgba(142,36,170,0.22)" stroke="rgba(106,27,154,0.5)" strokeWidth="2" />
                  <path d="M200 165 L215 170 L215 185 C215 192 208 198 200 200 C192 198 185 192 185 185 L185 170 Z" fill="rgba(233,30,140,0.25)" stroke="rgba(233,30,140,0.6)" strokeWidth="1.5" />
                  <path d="M200 183 C200 183 193 177 193 173 C193 170 196 168 200 172 C204 168 207 170 207 173 C207 177 200 183 200 183Z" fill="rgba(233,30,140,0.70)" />
                  <circle cx="155" cy="258" r="16" fill="rgba(233,30,140,0.25)" stroke="rgba(233,30,140,0.55)" strokeWidth="2" />
                  <rect x="143" y="276" width="24" height="30" rx="8" fill="rgba(233,30,140,0.22)" stroke="rgba(233,30,140,0.45)" strokeWidth="1.5" />
                  <circle cx="245" cy="258" r="16" fill="rgba(142,36,170,0.25)" stroke="rgba(142,36,170,0.55)" strokeWidth="2" />
                  <rect x="233" y="276" width="24" height="30" rx="8" fill="rgba(142,36,170,0.22)" stroke="rgba(142,36,170,0.45)" strokeWidth="1.5" />
                  <line x1="171" y1="270" x2="230" y2="270" stroke="rgba(186,104,200,0.5)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 4" />
                  <circle cx="80" cy="120" r="6" fill="rgba(233,30,140,0.4)" />
                  <circle cx="320" cy="130" r="8" fill="rgba(142,36,170,0.4)" />
                  <circle cx="340" cy="280" r="5" fill="rgba(248,187,208,0.6)" />
                  <circle cx="65" cy="300" r="7" fill="rgba(206,147,216,0.5)" />
                  <text x="200" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="rgba(74,20,140,0.65)" fontFamily="system-ui, sans-serif">CAMPUS UNIVERSITARIO</text>
                  <ellipse cx="200" cy="100" rx="20" ry="10" fill="rgba(248,187,208,0.6)" stroke="rgba(233,30,140,0.4)" strokeWidth="1.5" />
                  <path d="M200 100 L220 95 L215 105Z" fill="rgba(248,187,208,0.8)" />
                  <circle cx="208" cy="96" r="3" fill="rgba(142,36,170,0.5)" />
                </svg>
              </div>
            </div>

            <div className="hero-card">
              <div className="hcard-row">
                <div className="hcard-icon hcard-icon-p">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <div className="hcard-title">Comunidad Estudiantil Unida</div>
                  <div className="hcard-sub">Información clara y canales institucionales verificados en Iquitos.</div>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hcard-row">
                <div className="hcard-icon hcard-icon-r">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div>
                  <div className="hcard-title">Privacidad y Respeto Total</div>
                  <div className="hcard-sub">No guardamos mensajes. Un espacio 100% seguro para reflexionar.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAVE */}
      <div className="wave" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" height="56">
          <path fill="rgba(255,255,255,0.55)" d="M0,28L80,32C160,36,320,44,480,42C640,40,800,28,960,20C1120,12,1280,18,1360,22L1440,26L1440,56L0,56Z" />
        </svg>
      </div>

      {/* BANDA DE ESTADÍSTICAS */}
      <section className="stats-band" aria-label="Datos clave">
        <div className="container stats-grid">
          <div className="stat-box reveal">
            <span className="num">4+</span>
            <div className="stat-divider" />
            <span className="lbl">Instituciones de Apoyo en Iquitos</span>
          </div>
          <div className="stat-box reveal">
            <span className="num">24h</span>
            <div className="stat-divider" />
            <span className="lbl">Línea 100 Disponible</span>
          </div>
          <div className="stat-box reveal">
            <span className="num">100%</span>
            <div className="stat-divider" />
            <span className="lbl">Anónimo y Gratuito</span>
          </div>
          <div className="stat-box reveal">
            <span className="num">4</span>
            <div className="stat-divider" />
            <span className="lbl">Niveles de Juego Educativo</span>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section id="nosotros" className="section-block section-glass">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Identidad Universitaria
            </span>
            <h2>¿<span className="grad">Quiénes</span> Somos?</h2>
            <p>Una iniciativa académica y ciudadana impulsada para promover el respeto, la equidad y la convivencia pacífica entre los estudiantes universitarios de Iquitos, Loreto.</p>
          </div>
          <div className="grid-3">
            <div className="glass-card who-card reveal">
              <div className="who-img who-img-1">
                <svg width="110" height="110" viewBox="0 0 120 120">
                  <circle cx="60" cy="45" r="22" fill="rgba(142,36,170,0.25)" stroke="rgba(142,36,170,0.5)" strokeWidth="2" />
                  <rect x="30" y="72" width="60" height="35" rx="12" fill="rgba(142,36,170,0.18)" stroke="rgba(142,36,170,0.4)" strokeWidth="2" />
                  <circle cx="38" cy="58" r="8" fill="rgba(233,30,140,0.22)" stroke="rgba(233,30,140,0.45)" strokeWidth="1.5" />
                  <circle cx="82" cy="58" r="8" fill="rgba(233,30,140,0.22)" stroke="rgba(233,30,140,0.45)" strokeWidth="1.5" />
                  <line x1="46" y1="58" x2="74" y2="58" stroke="rgba(186,104,200,0.5)" strokeWidth="2.5" strokeLinecap="round" />
                  <text x="60" y="20" textAnchor="middle" fontSize="9" fill="rgba(74,20,140,0.7)" fontWeight="700">COMPROMISO</text>
                </svg>
              </div>
              <div className="icon-box icon-box-purple">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.12rem' }}>Compromiso Estudiantil</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Nacemos de la necesidad de contar con una guía amigable y accesible que oriente a los jóvenes universitarios frente a situaciones de desigualdad o vulneración.
              </p>
            </div>

            <div className="glass-card who-card reveal" style={{ transitionDelay: '0.12s' }}>
              <div className="who-img who-img-2">
                <svg width="110" height="110" viewBox="0 0 120 120">
                  <ellipse cx="60" cy="58" rx="40" ry="30" fill="rgba(233,30,140,0.12)" stroke="rgba(233,30,140,0.35)" strokeWidth="2" />
                  <path d="M60 28 Q80 48 60 88 Q40 48 60 28Z" fill="rgba(142,36,170,0.22)" stroke="rgba(142,36,170,0.4)" strokeWidth="1.5" />
                  <path d="M20 96 Q35 89 50 96 Q65 103 80 96 Q95 89 100 96" fill="none" stroke="rgba(42,0,69,0.35)" strokeWidth="2.5" strokeLinecap="round" />
                  <text x="60" y="114" textAnchor="middle" fontSize="9" fill="rgba(142,36,170,0.75)" fontWeight="700">LORETO</text>
                </svg>
              </div>
              <div className="icon-box icon-box-purple">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.12rem' }}>Enfoque Amazónico</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Reconocemos la diversidad cultural de Loreto y trabajamos para que cada aula, laboratorio y patio universitario sea un lugar libre de prejuicios.
              </p>
            </div>

            <div className="glass-card who-card reveal" style={{ transitionDelay: '0.24s' }}>
              <div className="who-img who-img-3">
                <svg width="110" height="110" viewBox="0 0 120 120">
                  <path d="M60 92 C60 92 22 68 22 44 C22 32 33 24 45 30 C52 33 60 42 60 42 C60 42 68 33 75 30 C87 24 98 32 98 44 C98 68 60 92 60 92Z" fill="rgba(233,30,140,0.22)" stroke="rgba(233,30,140,0.55)" strokeWidth="2.5" />
                  <circle cx="38" cy="80" r="9" fill="rgba(142,36,170,0.22)" stroke="rgba(142,36,170,0.45)" strokeWidth="1.5" />
                  <circle cx="82" cy="80" r="9" fill="rgba(142,36,170,0.22)" stroke="rgba(142,36,170,0.45)" strokeWidth="1.5" />
                  <text x="60" y="114" textAnchor="middle" fontSize="9" fill="rgba(142,36,170,0.75)" fontWeight="700">EMPATÍA</text>
                </svg>
              </div>
              <div className="icon-box icon-box-pink">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.12rem' }}>Acompañamiento Empático</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Acercamos información verificada de instituciones locales y recursos educativos interactivos para fortalecer la cultura de prevención.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMÁTICA */}
      <section id="problematica" className="section-block">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">⚠️ Diagnóstico Regional</span>
            <h2>Nuestra <span className="grad">Problemática</span></h2>
            <p>En los entornos universitarios de nuestra región persisten conductas que afectan el bienestar emocional y el desempeño académico de los estudiantes.</p>
          </div>
          <div className="grid-3">
            <div className="glass-card reveal">
              <div className="icon-box icon-box-pink">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', marginBottom: '0.6rem', fontSize: '1.1rem' }}>Acoso y Comentarios Ofensivos</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Las bromas sexistas, insinuaciones no deseadas y el hostigamiento normalizado generan ambientes hostiles que vulneran la tranquilidad estudiantil.
              </p>
            </div>
            <div className="glass-card reveal" style={{ transitionDelay: '0.12s' }}>
              <div className="icon-box icon-box-pink">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', marginBottom: '0.6rem', fontSize: '1.1rem' }}>Discriminación y Estereotipos</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                La desigualdad de género, los prejuicios sobre capacidades profesionales y el trato excluyente limitan el desarrollo pleno en igualdad de condiciones.
              </p>
            </div>
            <div className="glass-card reveal" style={{ transitionDelay: '0.24s' }}>
              <div className="icon-box icon-box-pink">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', marginBottom: '0.6rem', fontSize: '1.1rem' }}>Silencio y Desinformación</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Muchos estudiantes sienten temor de hablar o desconocen qué oficinas universitarias e instituciones en Iquitos brindan orientación gratuita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROPUESTA */}
      <section id="propuesta" className="section-block section-glass">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">🎯 Estrategia Integral</span>
            <h2>Nuestra <span className="grad">Propuesta</span> y Objetivos</h2>
            <p>Articulamos información oficial, sensibilización audiovisual y aprendizaje interactivo en una sola plataforma accesible desde cualquier dispositivo.</p>
          </div>
          <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
            <div className="glass-card reveal">
              <div className="icon-box icon-box-purple" style={{ marginBottom: '1rem' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.2rem', marginBottom: '0.8rem' }}>🎯 Objetivo General</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Crear una plataforma digital de orientación, acompañamiento inicial y prevención que permita a los estudiantes universitarios de Iquitos informarse, expresarse de manera segura y conocer canales reales de ayuda.
              </p>
            </div>
            <div className="glass-card reveal" style={{ transitionDelay: '0.12s' }}>
              <div className="icon-box icon-box-purple" style={{ marginBottom: '1rem' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.2rem', marginBottom: '0.8rem' }}>📌 Objetivos Específicos</h3>
              <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>Centralizar contactos verificados de apoyo psicológico y defensa de derechos en Iquitos.</li>
                <li>Ofrecer un espacio de expresión confidencial que brinde mensajes de orientación inmediata.</li>
                <li>Sensibilizar mediante historias reflexivas y dinámicas lúdicas sobre prevención del acoso.</li>
              </ul>
            </div>
          </div>

          <div
            className="glass-card reveal"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(225,240,255,0.45), rgba(247,239,226,0.45))',
              borderColor: 'rgba(123,92,214,0.28)',
              textAlign: 'center',
              padding: '3rem 2rem',
            }}
          >
            <span className="pill-badge">💜 Reflexión Fundamental</span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', margin: '0.8rem 0 1.1rem', color: 'var(--purple-deep)' }}>
              ¿Por qué es importante la igualdad de género en la universidad?
            </h2>
            <p style={{ color: 'var(--text-dark)', maxWidth: '860px', margin: '0 auto', fontSize: '1.03rem', lineHeight: 1.75 }}>
              Porque la educación superior es el motor de transformación de Loreto. Cuando mujeres y hombres estudian, investigan y lideran en igualdad de respeto, derechos y oportunidades, se erradica la violencia, se fortalece la democracia universitaria y se forman profesionales íntegros capaces de construir una sociedad amazónica más justa y humana.
            </p>
          </div>
        </div>
      </section>

      {/* DIRECTORIO: AYUDA CERCA DE TI */}
      <section id="ayuda" className="section-block">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">🏥 Función 1 · Directorio Verificado</span>
            <h2>Ayuda <span className="grad">Cerca de Ti</span></h2>
            <p>Canales institucionales y servicios de orientación en Iquitos, Loreto. Si estás atravesando una situación difícil, acude a profesionales capacitados.</p>
          </div>
          <div className="grid-2">
            {DIRECTORY_CARDS.map((card, i) => (
              <article key={card.title} className="glass-card dir-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className={`dir-top ${card.headerClass}`}>
                  <span className="dir-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                </div>
                <div className="dir-body">
                  <div className="dir-row">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    <span><strong>Ubicación:</strong> {card.address}</span>
                  </div>
                  <div className="dir-row">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.1 1.1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span><strong>{card.phoneLabel}</strong> {card.phoneText}</span>
                  </div>
                  {card.attention && (
                    <div className="dir-row">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
                      </svg>
                      <span><strong>Atención:</strong> {card.attention}</span>
                    </div>
                  )}
                  {card.note && (
                    <div className="dir-note">
                      <strong>Nota transparente:</strong> {card.note}
                    </div>
                  )}
                </div>
                <div className="dir-actions">
                  <a href={card.callHref} className={`btn-dir btn-dir-call ${card.callBtnClass}`}>
                    {card.callLabel}
                  </a>
                  <a href={card.mapHref} target="_blank" rel="noopener noreferrer" className="btn-dir btn-dir-map">
                    {card.mapLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TE ESCUCHAMOS */}
      <section id="escuchamos" className="section-block section-glass">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">💬 Función 2 · Expresión Confidencial</span>
            <h2>Te <span className="grad">Escuchamos</span></h2>
            <p>Comparte de forma anónima lo que sientes o estás atravesando en tu vida universitaria. Recibirás una respuesta automática de comprensión y orientación.</p>
          </div>
          <div className="glass-card listen-wrap reveal">
            <div className="listen-banner" role="alert">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c2185b" strokeWidth="2.2" style={{ flexShrink: 0, marginTop: '2px' }}>
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div>
                <strong>Aviso Importante de Privacidad y Alcance:</strong> Este espacio funciona mediante un sistema automatizado de palabras clave y <strong>no sustituye la atención psicológica profesional ni constituye un servicio de emergencia</strong>. <strong>No almacenamos, registramos ni publicamos ningún mensaje</strong>; todo ocurre únicamente en tu navegador. Si estás en peligro inmediato, llama al <strong>105</strong> (Policía) o al <strong>100</strong>.
              </div>
            </div>
            <div className="listen-body">
              <label htmlFor="msgInput" style={{ display: 'block', fontWeight: 700, color: 'var(--purple-deep)', marginBottom: '0.65rem' }}>
                ✍️ Escribe aquí tu mensaje, experiencia o preocupación:
              </label>
              <textarea
                id="msgInput"
                className="listen-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ejemplo: Me siento preocupado/a porque en mi facultad hacen comentarios discriminatorios y no sé a quién acudir..."
              />
              <div className="listen-toolbar">
                <span className="privacy-pill">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  100% Anónimo · Sin historial guardado
                </span>
                <div className="listen-btns">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleClearMessage}>
                    🗑 Borrar
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleSendMessage}>
                    💜 Enviar mensaje
                  </button>
                </div>
              </div>
              {reply && (
                <div className="reply-card" aria-live="polite">
                  <h4>{reply.title}</h4>
                  <p>{reply.content}</p>
                  <div className="reply-footer">
                    Recordatorio: Esta respuesta es una guía automática de acompañamiento inicial y no reemplaza la consulta con un profesional de la salud mental o asesor legal.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* HISTORIAS QUE ENSEÑAN */}
      <section id="historias" className="section-block">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">🎥 Función 3 · Aprendizaje Audiovisual</span>
            <h2>Historias que <span className="grad">Enseñan</span></h2>
            <p>Cápsulas educativas sobre igualdad, prevención del acoso y respeto universitario. Puedes cargar un enlace de video educativo válido o activar la presentación reflexiva interactiva.</p>
          </div>
          <div className="grid-3">
            {VIDEO_CAPSULES.map((vid, idx) => {
              const vs = videoState[vid.id]
              return (
                <article key={vid.id} className="glass-card video-card reveal" style={{ transitionDelay: `${idx * 0.12}s` }}>
                  <div className="video-stage">
                    {vs?.mode === 'html' && <video src={vs.src} controls playsInline autoPlay />}
                    {vs?.mode === 'embed' && <iframe src={vs.src} title={vid.title} allowFullScreen />}
                    {(!vs || vs.mode === 'preview') && (
                      <div className="video-ph">
                        {vs?.mode === 'preview' ? (
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>🎓</div>
                            <p style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.4rem' }}>Reflexión animada activa</p>
                            <p style={{ fontSize: '0.78rem', opacity: 0.9, lineHeight: 1.5 }}>{vid.previewText}</p>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="video-play"
                              onClick={() => handleActivatePreview(vid.id)}
                              aria-label={`Reproducir cápsula ${vid.id}`}
                            >
                              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="6 4 20 12 6 20 6 4" />
                              </svg>
                            </button>
                            <p style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: '0.4rem' }}>Cápsula Educativa {vid.id}</p>
                            <p style={{ fontSize: '0.74rem', opacity: 0.85 }}>Pulsa ▶ para ver la reflexión animada o pega una URL</p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="video-body">
                    <div className="video-url-row">
                      <input
                        type="url"
                        value={videoInputs[vid.id]}
                        onChange={(e) => setVideoInputs((prev) => ({ ...prev, [vid.id]: e.target.value }))}
                        placeholder="URL .mp4 o YouTube..."
                        aria-label={`URL video ${vid.id}`}
                      />
                      <button type="button" onClick={() => handleLoadVideo(vid.id)}>Cargar</button>
                      {vs && (
                        <button type="button" onClick={() => handleResetVideo(vid.id)} title="Restablecer cápsula">
                          ↺
                        </button>
                      )}
                    </div>
                    <h3>{vid.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.90rem' }}>
                      <strong>Explicación:</strong> {vid.desc}
                    </p>
                    <div className="reflex-pill">
                      <strong>Reflexión:</strong> {vid.reflection}
                    </div>
                    <div className="question-box">
                      🤔 <strong>{vid.question}</strong>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* JUEGO ROMPE EL SILENCIO */}
      <section id="juego" className="section-block section-glass">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">🎮 Función 4 · Reto de 4 Niveles</span>
            <h2>Rompe el <span className="grad">Silencio</span></h2>
            <p>Supera los 4 niveles educativos desbloqueables, suma puntos con cada decisión acertada y obtén tu medalla digital.</p>
          </div>
          <div className="glass-card game-shell reveal">
            {showVictory && (
              <div className="confetti-layer" aria-hidden="true">
                {confettiPieces.map((p) => (
                  <div
                    key={p.id}
                    className="confetti-piece"
                    style={{
                      left: p.left,
                      backgroundColor: p.color,
                      animationDelay: p.delay,
                      transform: `rotate(${p.rot})`,
                    }}
                  />
                ))}
              </div>
            )}

            <div className="level-bar">
              {GAME_LEVELS.map((lv, i) => (
                <div
                  key={lv.pill}
                  className={`lvl-pill ${i === curLvl && !showVictory ? 'active' : ''} ${i <= unlockedLvl ? 'unlocked' : ''}`}
                >
                  {i > unlockedLvl ? `🔒 ${lv.pill}` : lv.pill}
                </div>
              ))}
            </div>

            <div className="game-hud">
              <span>{currentLevelData.sub}</span>
              <span>
                Puntaje: <strong style={{ color: 'var(--pink-accent)' }}>{score}</strong> pts
              </span>
            </div>

            <div className="prog-track">
              <div
                className="prog-fill"
                style={{ width: showVictory ? '100%' : `${((curLvl + (selectedOpt !== null ? 1 : 0)) / 4) * 100}%` }}
              />
            </div>

            {!showVictory ? (
              <div>
                <h3 className="game-q">{currentLevelData.q}</h3>
                <div className="game-opts">
                  {currentLevelData.opts.map((opt, idx) => {
                    const isPicked = selectedOpt === idx
                    let cls = ''
                    if (selectedOpt !== null) {
                      if (opt.ok) cls = 'correct'
                      else if (isPicked) cls = 'wrong'
                    }
                    return (
                      <button
                        key={opt.t}
                        type="button"
                        disabled={selectedOpt !== null}
                        className={`game-btn ${cls}`}
                        onClick={() => handleSelectOption(idx, opt)}
                      >
                        {opt.t}
                      </button>
                    )
                  })}
                </div>
                {selectedOpt !== null && (
                  <div className="game-feedback">{currentLevelData.opts[selectedOpt].fb}</div>
                )}
                {selectedOpt !== null && curLvl < 3 && (
                  <div className="game-next">
                    <button type="button" className="btn btn-primary" onClick={handleNextLevel}>
                      Continuar al siguiente nivel →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="victory">
                <div className="medal-float" aria-hidden="true">
                  <svg width="118" height="118" viewBox="0 0 120 120">
                    <defs>
                      <linearGradient id="mg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ffd54f" />
                        <stop offset="50%" stopColor="#ffb300" />
                        <stop offset="100%" stopColor="#ff6f00" />
                      </linearGradient>
                      <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6a1b9a" />
                        <stop offset="100%" stopColor="#ec407a" />
                      </linearGradient>
                    </defs>
                    <polygon points="38,8 56,8 64,46 46,46" fill="url(#rg)" />
                    <polygon points="82,8 64,8 56,46 74,46" fill="url(#rg)" />
                    <circle cx="60" cy="72" r="36" fill="url(#mg)" stroke="#fff8e1" strokeWidth="4" />
                    <circle cx="60" cy="72" r="27" fill="none" stroke="#fff3e0" strokeWidth="2" strokeDasharray="4 3" />
                    <polygon points="60,52 65,64 78,65 68,74 71,87 60,80 49,87 52,74 42,65 55,64" fill="#fff" />
                  </svg>
                </div>
                <span className="pill-badge">🏅 Medalla Digital Desbloqueada</span>
                <h3 style={{ fontSize: '1.75rem', color: 'var(--purple-deep)', margin: '0.6rem 0' }}>
                  ¡Felicitaciones, Embajador/a de Espacios Seguros!
                </h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 1.3rem' }}>
                  Has completado los 4 niveles de <strong>Rompe el Silencio</strong> con un puntaje final de{' '}
                  <strong style={{ color: 'var(--purple-main)' }}>{score}</strong> puntos. Tu compromiso fortalece el respeto y la igualdad en las universidades de Iquitos.
                </p>
                <button type="button" className="btn btn-primary" onClick={handleRestartGame}>
                  🔄 Volver a jugar los 4 niveles
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="section-block">
        <div className="container">
          <div className="section-header reveal">
            <span className="pill-badge">🌐 Red Universitaria Loreto</span>
            <h2>Contacto y <span className="grad">Orientación</span></h2>
            <p>¿Deseas compartir sugerencias educativas o sumar tu facultad a campañas de sensibilización en Iquitos? Escríbenos con total confianza.</p>
          </div>
          <div className="grid-3">
            <div className="glass-card contact-card reveal">
              <div className="icon-box icon-box-purple icon-big">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>📍 Cobertura Regional</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Iniciativa enfocada en estudiantes universitarios de la ciudad de Iquitos, provincia de Maynas, departamento de Loreto, Perú.
              </p>
            </div>
            <div className="glass-card contact-card reveal" style={{ transitionDelay: '0.12s' }}>
              <div className="icon-box icon-box-pink icon-big">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>✉️ Canal Informativo</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Para actividades académicas y talleres de prevención: <strong>orientacion@espaciovioleta-iquitos.pe</strong>
              </p>
            </div>
            <div className="glass-card contact-card reveal" style={{ transitionDelay: '0.24s' }}>
              <div className="icon-box icon-box-pink icon-big" style={{ borderColor: 'rgba(198,40,40,0.25)' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c62828" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.1 1.1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3 style={{ color: 'var(--purple-deep)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>🚨 Emergencias 24/7</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                Ante cualquier situación de riesgo o violencia, comunícate gratis con la <strong>Línea 100</strong> (MIMP) o al <strong>105</strong> (PNP).
              </p>
              <div style={{ display: 'flex', gap: '0.7rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
                <a href="tel:100" className="btn btn-sm" style={{ background: 'linear-gradient(135deg,#c62828,#e53935)', color: '#fff' }}>📞 Línea 100</a>
                <a href="tel:105" className="btn btn-sm" style={{ background: 'linear-gradient(135deg,#1565c0,#1976d2)', color: '#fff' }}>🚔 PNP 105</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>💜 ESPACIO VIOLETA</h4>
              <p>«Una universidad segura comienza cuando aprendemos a respetarnos. Tu voz importa, no estás solo».</p>
              <p style={{ fontSize: '0.82rem', opacity: 0.80, marginTop: '0.5rem' }}>
                Plataforma educativa y preventiva para universitarios de Iquitos, Loreto, Perú.
              </p>
            </div>
            <div className="footer-col">
              <h4>Herramientas</h4>
              <a href="#ayuda">🏥 Ayuda Cerca de Ti</a>
              <a href="#escuchamos">💬 Te Escuchamos</a>
              <a href="#historias">🎥 Historias que Enseñan</a>
              <a href="#juego">🎮 Rompe el Silencio</a>
            </div>
            <div className="footer-col">
              <h4>Compromisos</h4>
              <p>• Cero almacenamiento de mensajes privados.</p>
              <p>• Datos institucionales transparentes y verificables.</p>
              <p>• Promoción activa de la igualdad de género.</p>
              <p>• Respeto a la diversidad cultural amazónica.</p>
            </div>
            <div className="footer-col">
              <h4>Emergencias</h4>
              <p>🆘 <strong>Línea 100</strong> — MIMP (24h)</p>
              <p>🚔 <strong>PNP 105</strong> — Policía</p>
              <p>🧠 <strong>Línea 113</strong> — Salud Mental</p>
              <p>⚖️ <strong>0800-15170</strong> — Defensoría</p>
            </div>
          </div>
          <div className="footer-copy">
            © 2026 💜 ESPACIO VIOLETA — Proyecto Universitario de Igualdad de Género y Espacios Seguros · Iquitos, Loreto, Perú.
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
