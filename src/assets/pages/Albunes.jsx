import { Cabecera } from '../componentes/Cabecera'
import { Navegacion } from '../componentes/Navegacion'
import { Tarjetas } from '../componentes/Tarjetas'

export const Albunes = () => {
    return (
        <>
            <section className='d-flex flex-column align-items-center gap-5'>
                <div className='d-flex justify-content-center align-items-center w-100 pt-3'><Cabecera /></div>
                <div className='d-flex justify-content-center align-items-center w-100'><Navegacion nombre="Bienvenido" info="Explora nuestro catálogo" descripcion="Descubre los mejores álbumes" fondo="/innuendo.jpg" /></div>

                <div className='h3' style={{width:'90%'}}><p>Bienvenido a nuestra tienda</p></div>

                <div className='d-flex justify-content-between' style={{width:'90%' }}>
                    <div> <Tarjetas titulo="Lamp Genso" bloque="/playp3.png" imgbottom="/lampgenso.jpg" /></div>
                    <div> <Tarjetas titulo="My Favorite Things" bloque="/playp3.png" imgbottom="/myfavoritethings.jpg" /></div>
                    <div> <Tarjetas titulo="Ready to Die" bloque="/playp3.png" imgbottom="/readytodie.jpg" /></div>
                    <div> <Tarjetas titulo="Older" bloque="/playp3.png" imgbottom="/older.jpg" /></div>
                    <div> <Tarjetas titulo="Babb bum bum" bloque="/playp3.png" imgbottom="/babbbumbum.jpg" /></div>
                </div>
            </section>

        </>
    )
}
