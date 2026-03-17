import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Albunes } from './assets/pages/Albunes'
import { Artistas } from './assets/pages/Artistas'
import { Canciones } from './assets/pages/Canciones'
import { Generos } from './assets/pages/Generos'
import { Home } from './assets/pages/Home'

import './stylesheets/Header.css'

export const App = () => {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/artistas' element={<Artistas />} />
          <Route path='/canciones' element={<Canciones />} />
          <Route path='/albunes' element={<Albunes />} />
          <Route path='/generos' element={<Generos />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

