const API_URL = import.meta.env.VITE_API_URL;

export async function listPokemon(limit = 24) {
  const res = await fetch(`${API_URL}/pokemon?limit=${limit}`);
  if (!res.ok) throw new Error('Falha ao buscar a lista.');
  const data = await res.json();
  return data.results;
}

export async function getPokemon(name) {
  const res = await fetch(`${API_URL}/pokemon/${name}`);
  if (!res.ok) throw new Error('Pokémon não encontrado.');
  return res.json();
}