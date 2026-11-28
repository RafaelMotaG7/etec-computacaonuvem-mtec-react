import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listPokemon } from '../api.js';

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [busca, setBusca] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    listPokemon(60)
      .then(setPokemons)
      .catch((e) => setErro(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtrados = pokemons.filter((p) =>
    p.name.includes(busca.toLowerCase().trim())
  );

  if (loading) return <p>Carregando...</p>;
  if (erro) return <p className="erro">{erro}</p>;

  return (
    <>
      <h1>Pokédex</h1>
      <input
        className="busca"
        placeholder="Buscar pokémon..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <div className="grid">
        {filtrados.map((p) => {
          const id = p.url.split('/').filter(Boolean).pop();
          return (
            <Link key={p.name} to={`/pokemon/${p.name}`} className="card">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={p.name}
              />
              <span>#{id} {p.name}</span>
            </Link>
          );
        })}
      </div>
      {filtrados.length === 0 && <p>Nenhum resultado.</p>}
    </>
  );
}