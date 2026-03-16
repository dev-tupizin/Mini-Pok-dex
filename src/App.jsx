import Card from "./components/Card"
import fotoPikachu from "./assets/pikachu.jpg"
import fotoGengar from "./assets/gengar.jpg"
import fotoGreninja from "./assets/greninja.jpg"


function App(){

  const pokemons = [
    {
      id: 1,
      nome: "Pikachu",
      tipo: "Elétrico",
      fotoPikachu
    },
    {
      id: 2,
      nome: "Gengar",
      tipo: "Fantasma",
      fotoGengar
    },
    {
      id: 3,
      nome: "Greninja",
      tipo: "Água",
      fotoGreninja
    },
    
  ]

  return (
    <>
    <div>
       {pokemons.map((pokemons) => (
        <Card 
          key = {pokemons.id}
          nome = {pokemons.nome}
          tipo = {pokemons.tipo}
          imagem = {pokemons.imagem}
          />
       ))}
    </div>
    </>
  )
}

export default App