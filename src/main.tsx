import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { Pokemon } from './types';

// 1. Fetch raw JSON from PokéAPI
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then(response => response.json())
  .then(data => {
    // 2. Shape messy JSON into a clean interface
    const cleanPokemon: Pokemon = {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      imageUrl: data.sprites.front_default,
    };

    // 3. Render only after data is ready
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App pokemonData={cleanPokemon} />
      </StrictMode>
    );
  });
