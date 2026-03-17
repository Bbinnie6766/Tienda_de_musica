import { Cabecera } from '../componentes/Cabecera'
import { Navegacion } from '../componentes/Navegacion'
import { Tarjetas } from '../componentes/Tarjetas'

export const Home = () => {
    return (
        <>
            <section className='d-flex flex-column align-items-center gap-5'>
                <div className='d-flex justify-content-center align-items-center w-100 pt-3'><Cabecera /></div>
                <div className='d-flex justify-content-center align-items-center w-100'><Navegacion nombre="Bienvenido" info="Explora nuestro catálogo" descripcion="Descubre la mejor tienda de música" fondo="/tiendamusica.jpg" /></div>

                <div className='h3' style={{width:'90%'}}><p>Bienvenido a nuestra tienda</p></div>

                <div className='d-flex justify-content-between' style={{width:'90%' }}>
                    <div> <Tarjetas titulo="Discos de vinilo" bloque="/playp3.png" imgbottom="/discos.jpg" /></div>
                    <div> <Tarjetas titulo="Cds" bloque="/playp3.png" imgbottom="/cds.jpg" /></div>
                    <div> <Tarjetas titulo="Cassettes" bloque="/playp3.png" imgbottom="/cassets.jpg" /></div>
                    <div> <Tarjetas titulo="walkman" bloque="/playp3.png" imgbottom="/walkman.jpg" /></div>
                    <div> <Tarjetas titulo="Tocadiscos" bloque="/playp3.png" imgbottom="/reproductordis.jpg" /></div>
                </div>
            </section>

        </>
    )
}
