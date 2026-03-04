import { useState } from 'react';
import PokemonSelector from './components/PokemonSelector';
import PokemonCard from './components/PokemonCard';
import type { Pokemon } from './types';

export default function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  // This function gets passed DOWN
  // The child calls it with selected name
  function handleSelect(name: string) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => {
        const clean: Pokemon = {
          id: data.id,
          name: data.name,
          height: data.height,
          weight: data.weight,
          imageUrl: data.sprites.front_default,
        };

        setPokemon(clean);
      });
  }

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundImage: "url('/pokemon.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '2rem'
    }}>
      <div style={{ backgroundColor: 'transparent', padding: '2rem' }}>
        <h1 style={{ textAlign: 'center' }}>Pokémon Explorer</h1>

        {/* Pass function as prop */}
        <PokemonSelector onSelect={handleSelect} />

        {/* Conditionally render */}
        {pokemon && <PokemonCard pokemon={pokemon} />}
      </div>
    </div>
  );
}
