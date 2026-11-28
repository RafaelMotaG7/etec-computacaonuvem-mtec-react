import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemon } from '../api.js';

export default function Detail() {
  const { name } = useParams();
  const [p, setP] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setP(null);
    setErro('');
    getPokemon(name).then(setP).catch((e) => setErro(e.message));
  }, [name]);

  if (erro) return <p className="erro">{erro} <Link to="/">Voltar</Link></p>;
  if (!p) return <p>Carregando...</p>;

  return (
    <div className="detalhe">
      <Link to="/">← Voltar</Link>
      <h1>{p.name}</h1>
      <img
        src={p.sprites.other['official-artwork'].front_default}
        alt={p.name}
      />
      <p><b>Tipos:</b> {p.types.map((t) => t.type.name).join(', ')}</p>
      <p><b>Altura:</b> {p.height / 10} m &nbsp; <b>Peso:</b> {p.weight / 10} kg</p>
      <h3>Atributos</h3>
      <ul>
        {p.stats.map((s) => (
          <li key={s.stat.name}>{s.stat.name}: {s.base_stat}</li>
        ))}
      </ul>
    </div>
  );
}