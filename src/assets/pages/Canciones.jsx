import { Cabecera } from '../componentes/Cabecera'
import { Navegacion } from '../componentes/Navegacion'
import { Tarjetas } from '../componentes/Tarjetas'

export const Canciones = () => {
    return (
        <>
            <section className='d-flex flex-column align-items-center gap-5'>
                <div className='d-flex justify-content-center align-items-center w-100 pt-3'><Cabecera /></div>
                <div className='d-flex justify-content-center align-items-center w-100'><Navegacion nombre="Bienvenido" info="Explora nuestro catálogo" descripcion="Descubre las mejores canciones" fondo="/bound2.jpg" /></div>

                <div className='h3' style={{width:'90%'}}><p>Bienvenido a nuestra tienda</p></div>

                <div className='d-flex justify-content-between' style={{width:'90%' }}>
                    <div> <Tarjetas titulo="The Ghost of You" bloque="/playp3.png" imgbottom="/theghostofyoumcr.jpg" /></div>
                    <div> <Tarjetas titulo="Once More to See You" bloque="/playp3.png" imgbottom="/oncemoretoseeyou.jpg" /></div>
                    <div> <Tarjetas titulo="Aah W Noss" bloque="/playp3.png" imgbottom="/aahwnoss.jpg" /></div>
                    <div> <Tarjetas titulo="Birds in the Trap Sing McKnight" bloque="/playp3.png" imgbottom="/birdsinthetrapsingmcknight.jpg" /></div>
                    <div> <Tarjetas titulo="I Have Nothing" bloque="/playp3.png" imgbottom="/ihavenothing.jpg" /></div>
                </div>
            </section>

        </>
    )
}
