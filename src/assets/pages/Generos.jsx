import { Cabecera } from '../componentes/Cabecera'
import { Navegacion } from '../componentes/Navegacion'
import { Tarjetas } from '../componentes/Tarjetas'

export const Generos = () => {
    return (
        <>
            <section className='d-flex flex-column align-items-center gap-5'>
                <div className='d-flex justify-content-center align-items-center w-100 pt-3'><Cabecera /></div>
                <div className='d-flex justify-content-center align-items-center w-100'><Navegacion nombre="Bienvenido" info="Explora nuestro catálogo" descripcion="Descubre los mejores géneros" fondo="/electronica.jpg" /></div>

                <div className='h3' style={{width:'90%'}}><p>Bienvenido a nuestra tienda</p></div>

                <div className='d-flex justify-content-between' style={{width:'90%' }}>
                    <div> <Tarjetas titulo="Salsa" bloque="/playp3.png" imgbottom="/siembra.jpg" /></div>
                    <div> <Tarjetas titulo="Bossa Nova" bloque="/playp3.png" imgbottom="/getzgilberto.jpg" /></div>
                    <div> <Tarjetas titulo="Heavy Metal" bloque="/playp3.png" imgbottom="/paranoid.jpg" /></div>
                    <div> <Tarjetas titulo="Reggae" bloque="/playp3.png" imgbottom="/reggae.jpg" /></div>
                    <div> <Tarjetas titulo="Soul y Blues" bloque="/playp3.png" imgbottom="/thegeniussingstheblues.jpg" /></div>
                </div>
            </section>

        </>
    )
}
