import React from 'react'

export const Tarjetas = ({ titulo, bloque, imgbottom }) => {
    return (
        <>
            <div className="colorch position-relative overflow-hidden rounded-2" style={{ width: '280px', height: '200px' }}>
                <img className="object-fit-cover w-100 h-100" src={imgbottom} />
                <div className='d-flex gap-3 position-absolute bottom-0 start-0 p-4 align-items-center ' >

                    <div className="bg-secondary rounded-circle p-2" >
                        <img style={{ width: '2rem', height: '2rem' }} src={bloque} alt="" />
                    </div>
                    <p className='m-0'>{titulo}</p>

                </div>
            </div>
        </>
    )
}
