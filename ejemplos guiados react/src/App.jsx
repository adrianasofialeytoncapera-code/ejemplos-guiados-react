
import Saludo from './Components/Saludo'
import MatematicasMagicas from './Components/MatematicasMagicas'
import TarjetaUsuario from './Components/TarjetaUsuario'
import BotonLike from './Components/BotonLike'
import PostConEfecto from './Components/PostConEfecto'
const App = () => {
  return (
    <div>
      <Saludo />
      <MatematicasMagicas />
      <h1>Lista de Jugadores</h1>
      <TarjetaUsuario nombre="Lucia" juegoFavorito="Valorant"/>
      <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft"/>
      <TarjetaUsuario nombre="Sofia" juegoFavorito="Elden Ring"/>
      <BotonLike />
      <PostConEfecto />
    </div>
  )
}

export default App
