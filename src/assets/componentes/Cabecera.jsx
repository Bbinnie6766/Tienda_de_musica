import React from "react";

export const Header = () => {
  return (
    <header className="container-fluid">
      <div className="card">
        <div className="card-header">
          <ul className="nav nav-tabs card-header-tabs">
            
            <li className="nav-item">
              <a className="nav-link active" aria-current="true" href="#">
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Sección
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Galería
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link disabled" aria-disabled="true">
                Contacto
              </a>
            </li>

          </ul>
        </div>
      </div>
    </header>
  );
}