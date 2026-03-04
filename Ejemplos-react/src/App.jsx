import Saludo from "./Components/Saludo"
import MatematicasMagicas from "./Components/MatematicasMagicas"
import TarjetaUsuario from "./Components/TarjetaUsuario"
import BotonLike from "./Components/BotonLike"
import PostConEfecto from "./Components/PostConEfecto"

const App = () => {
    return (
      <>
      <Saludo /> <br/>
      <MatematicasMagicas /> <br/>
      <div>
        <h1>Lista de Jugadores</h1>
        <TarjetaUsuario nombre="Lucia" juegoFavorito="Valorant" />
        <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft" />
        <TarjetaUsuario nombre="Sofia" juegoFavorito="Elden Ring" />
      </div> <br/>
      <BotonLike /> <br/>
      <PostConEfecto /> 
      </>
    )
  }

export default App