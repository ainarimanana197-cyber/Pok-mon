import { useState, useEffect } from 'react';
import PokémonCard from './PokémonCard';
import './App.css';


function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemons() {
      const promises = [];

      for (let id = 1; id <= 100; id++) {
        promises.push(
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json())
        );
      }

      const results = await Promise.all(promises);
      setPokemons(results);
      setLoading(false);
    }

    fetchPokemons();
  }, []);

  if (loading) {
    return <p>Loading Pokédex...</p>;
  }

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokémonCard
            key={pokemon.id}
            name={pokemon.name}
            image={pokemon.sprites.front_default}
            number={pokemon.id}
            types={pokemon.types.map((t) => t.type.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
