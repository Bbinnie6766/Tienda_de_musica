import React from 'react'

export const Navegacion = ({ nombre, info, descripcion, fondo }) => {
    return (
        <>
            <div className='colorch d-flex justify-content-center align-items-center position-relative position-relative overflow-hidden rounded-3' style={{ width: '90%', height: '60vh' }}>


                <div className='position-absolute top-50 start-50 translate-middle w-75 h-75 d-flex justify-content-center align-items-center' >
                    <div className=' d-flex justify-content-center align-items-start flex-column gap-3 w-100 h-100'>
                        <p className='display-1 fw-bold'>{nombre}</p>
                        <p className='h2'>{info}</p>
                        <p>{descripcion}</p>

                        <div className='d-flex gap-3'>
                            {/* este es el boton de play  */}
                            <button className='btn btn-primary rounded-pill px-4 py-2'>Play</button>
                            <button className='btn btn-secondary rounded-pill px-4 py-2'>Add to library</button>
                        </div>
                    </div>
                </div>

                <img className='object-fit-cover w-100 h-100' src={fondo} />

            </div>
        </>
    )
}
