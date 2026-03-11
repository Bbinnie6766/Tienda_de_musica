import '../../stylesheets/Header.css'
/* ── Componente: Navbar ── */
const Navbar = (props) => {
  return (
    <nav className="d-flex align-items-center gap-5 px-4 py-3">
      <div className="d-flex align-items-center gap-2">
        <div className="login-logo-circle"></div>
        <span className="text-white fw-bold">{props.marca}</span>
      </div>
      <div className="d-flex gap-4">
        {props.links.map((link, index) => (
          <a key={index} href="#" className="login-nav-link">{link}</a>
        ))}
      </div>
    </nav>
  )
}

/* ── Componente: Encabezado ── */
const Encabezado = (props) => {
  return (
    <div className="mb-4">
      <p className="login-subtitulo mb-1">{props.etiqueta}</p>
      <h1 className="text-white fw-bold mb-2">
        {props.titulo}<span className="login-punto">.</span>
      </h1>
      <p className="login-miembro">
        {props.pregunta} <a href="#" className="login-link">{props.enlace}</a>
      </p>
    </div>
  )
}

/* ── Componente: Campo de input ── */
const Campo = (props) => {
  return (
    <div className={`login-input-group ${props.activo ? 'login-input-group--active' : ''}`}>
      <label className="login-label">{props.etiqueta}</label>
      <div className="d-flex align-items-center">
        <input
          type={props.tipo}
          className="login-input flex-grow-1"
          defaultValue={props.valor}
        />
        <span className="login-icon">{props.icono}</span>
      </div>
    </div>
  )
}

/* ── Página principal ── */
export const Login = () => {
  return (
    <div className="login-page min-vh-100 position-relative">

      <Navbar
        marca="Anywhere app."
        links={["Home", "Join"]}
      />

      <div className="px-4 mt-5" style={{ maxWidth: "500px" }}>

        <Encabezado
          etiqueta="START FOR FREE"
          titulo="Create new account"
          pregunta="Already A Member?"
          enlace="Log In"
        />

        {/* Nombre y Apellido */}
        <div className="row g-3 mb-3">
          <div className="col-6">
            <Campo etiqueta="First name" tipo="text" valor="Michal" icono="⊞" />
          </div>
          <div className="col-6">
            <Campo etiqueta="Last name" tipo="text" valor="Masiak" icono="⊞" />
          </div>
        </div>

        {/* Email */}
        <div className="mb-3">
          <Campo etiqueta="Email" tipo="email" valor="michal.masiak@anywhere.co" icono="✉" />
        </div>

        {/* Password */}
        <div className="mb-4">
          <Campo etiqueta="Password" tipo="password" valor="12345678" icono="👁" activo={true} />
        </div>

        {/* Botones */}
        <div className="d-flex gap-3">
          <button className="btn login-btn-secondary px-4 py-2 fw-semibold">Change method</button>
          <button className="btn login-btn-primary px-4 py-2 fw-semibold text-white">Create account</button>
        </div>

      </div>

      {/* Logo abajo derecha */}
      <div className="position-absolute bottom-0 end-0 p-4">
        <span className="text-white fw-bold fs-2">.W</span>
      </div>

    </div>
  )
}