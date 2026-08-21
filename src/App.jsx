import { useState, useEffect } from 'react';
import PokémonCard from './PokémonCard';
import './App.css';

const listAPI = 'https://pokeapi.co/api/v2/pokemon?limit=10';

function getPokemonList() {
  return fetch(listAPI)
    .then((response) => response.json())
    .then((data) => data.results);
    .catch((error) => cosonle.error(error));
}

async function getPokemonListAsync() {
  try {
    const response = await fetch(listAPI);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
  }
}

function App() {
  getPokemonList();
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    getPokemonListAsync().then((data) => setPokemonList(data));
  }, []);

  return (
    <div className="App">
      <h1>Pokémon List</h1>
      <div className="pokemon-list">
        {pokemonList.map((pokemon) => (
          <PokémonCard
            key={pokemon.name}
            name={pokemon.name}
            image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split('/')[6]}.png`}
            number={pokemon.url.split('/')[6]}
            types={['normal']} // Placeholder for types, as the API doesn't provide them in this endpoint
          />
        ))}
      </div>
    </div>
  );
}

export default App; 