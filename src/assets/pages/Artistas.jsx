import { Cabecera } from '../componentes/Cabecera'
import { Navegacion } from '../componentes/Navegacion'
import { Tarjetas } from '../componentes/Tarjetas'

export const Artistas = () => {
    return (
        <>
            <section className='d-flex flex-column align-items-center gap-5'>
                <div className='d-flex justify-content-center align-items-center w-100 pt-3'><Cabecera /></div>
                <div className='d-flex justify-content-center align-items-center w-100'><Navegacion nombre="Bienvenide" info="Artistas principales" descripcion="Descubre los mejores artistas" fondo="/losbiruls.jpg" /></div>

                <div className='h3' style={{width:'90%'}}><p>Bienvenido a nuestros artistas</p></div>

                <div className='d-flex justify-content-between' style={{width:'90%' }}>
                    <div> <Tarjetas titulo="IC3PEAK" bloque="/playp3.png" imgbottom="/padreymadre.jpg" /></div>
                    <div> <Tarjetas titulo="Maria Callas" bloque="/playp3.png" imgbottom="/mariacallas.jpg" /></div>
                    <div> <Tarjetas titulo="2NE1" bloque="/playp3.png" imgbottom="/2ne1.jpg" /></div>
                    <div> <Tarjetas titulo="Limp Bizkit" bloque="/playp3.png" imgbottom="/limpbizkit.jpg" /></div>
                    <div> <Tarjetas titulo="Lana Del Rey" bloque="/playp3.png" imgbottom="/lanadelrey.jpg" /></div>
                </div>
            </section>

        </>
    )
}
