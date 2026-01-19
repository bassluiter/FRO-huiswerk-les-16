import React from "react";
import "./PokemonCard.css";

function PokemonCard({ name, image, moves, weight, abilities }) {
    return (
        <article className="pokemonCard">
            <h3>{name}</h3>
            <img src={image} alt={name} />
            <p><strong>Moves:</strong> {moves}</p>
            <p><strong>Weight:</strong> {weight}</p>
            <strong>Abilities:</strong>
            <ul>
                {abilities.map(a => (
                    <li key={a.ability.name}>{a.ability.name}</li>
                ))}
            </ul>
        </article>
    );
}

export default PokemonCard;