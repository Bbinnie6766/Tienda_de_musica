import { Link } from 'react-router-dom'

export const Cabecera = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{width:'90%' }}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Home</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/artistas">Artistas</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/canciones">Canciones</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/albunes">Albunes</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/generos">Generos</Link>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <nav className="d-flex justify-content-between align-items-center " style={{ width: '450px' }}>
            <div className="d-flex align-items-center">
              <div className="bg-secondary rounded-pill p-2"  >
                <img style={{ width: '2rem', height: '2rem' }} src="/lupa.png" alt="" />
                <span className="fw-bold pe-2" >Search</span>
              </div>

            </div>
            <div className="d-flex align-items-center">
              <div className="bg-secondary rounded-circle p-2" >
                <img style={{ width: '2rem', height: '2rem' }} src="/notificacion.png" alt="" />
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="bg-secondary rounded-circle p-2" >
                <img style={{ width: '2rem', height: '2rem' }} src="/user.png" />
              </div>
              <div className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Action</a></li>
                  <li><a className="dropdown-item" href="#">Another action</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </nav>
    </>
  )
}
