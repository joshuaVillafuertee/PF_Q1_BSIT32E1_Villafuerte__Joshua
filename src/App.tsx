import PokemonCard from './components/PokemonCard';
import { Pokemon } from './types';

interface AppProps {
  pokemonData: Pokemon;
}

export default function App({ pokemonData }: AppProps) {
  return (
    <div
      style={{
        marginTop: '20px',
        marginLeft: '20px',
      }}
    >
      <h1>PokéAPI</h1>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: '20px',
        }}
      >
        <PokemonCard pokemon={pokemonData} />
      </div>
    </div>
  );
}
