import React from 'react'

const MatematicasMagicas = () => {
    const nombre = "Alex"
    const edad = 17
    const anioNacimiento =  edad - 2024
    
  return (
    <div className='tarjeta'>
      <h2> Perfil de: {nombre}</h2>
      <p>Si tienes {edad} años, naciste aproximadamente en{anioNacimiento}</p>
      <p>¿Cuanto es 5 por 5? ¡Es {5*5}!</p>
    </div>
  )
}

export default MatematicasMagicas
