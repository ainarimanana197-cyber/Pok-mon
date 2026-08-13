const typeColors = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#c56ec5',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#9986b8',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

function PokemonCard({ name, image, number, types }) {
  return (
    <div className="pokemon-card">
      <span className="pokemon-number">#{number}</span>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <div className="pokemon-types">
        {types.map((type) => (
          <span
            key={type}
            className="type-badge"
            style={{ backgroundColor: typeColors[type] }}
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard;