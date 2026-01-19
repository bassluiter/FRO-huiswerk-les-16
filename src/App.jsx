import './App.css'
import axios from 'axios'
import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard.jsx";
import logo from "./assets/logo.svg";
import pokeCard from "./assets/pokeCard.webp";

function App() {
    const [twentyPokemon, setTwentyPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [offset, setOffset] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);
    const [totalPokemon, setTotalPokemon] = useState(0);
    const limit = 20;



    useEffect(() => {
        async function fetchAllDetails() {
            setLoading(true);
            setError(false);
            try {
                const listRes = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
                setTotalPokemon(listRes.data.count);

                const detailed = await Promise.all(
                    listRes.data.results.map(p => axios.get(p.url).then(res => res.data))
                );

                setTwentyPokemon(detailed);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        void fetchAllDetails();
    }, [offset]);


    if (error) {
        return <p>Er ging iets mis</p>;
    }

    return (
        <body>
        <header>
            <div className="logo-wrapper">
                <img className="logo" src={logo} alt="Pokemon logo"/>
            </div>

            <p className="page-number">pagina: {pageNumber}</p>

            <div className="button-wrapper">
                <button
                    onClick={() => {
                        setOffset(prev => Math.max(prev - 100, 0));
                        setPageNumber(prev => Math.max(prev - 5, 1));
                    }}
                    disabled={offset <= 99 || loading}
                >-5</button>

                <button
                    onClick={() => {
                        setOffset(prev => Math.max(prev - 20, 0));
                        setPageNumber(prev => Math.max(prev - 1, 1));
                    }}
                    disabled={offset <= 19 || loading}
                >Previous</button>

                <button
                    onClick={() => {
                        setOffset(prev => prev + 20);
                        setPageNumber(prev => prev + 1);
                    }}
                    disabled={offset + 20 >= totalPokemon || loading}
                >Next</button>

                <button
                    onClick={() => {
                        setOffset(prev => prev + 100);
                        setPageNumber(prev => prev + 5);
                    }}
                    disabled={offset + 100 >= totalPokemon || loading}
                >+5</button>
            </div>
        </header>

        <div className="card-wrapper">
            {loading ? (
                Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="card-backside-wrapper">
                        <img
                            className="card-backside"
                            src={pokeCard}
                            alt="backside of a pokemon card"
                        />
                    </div>
                ))
            ) : (
                twentyPokemon.map(pokemon => (
                    <PokemonCard
                        key={pokemon.name}
                        name={pokemon.name}
                        image={pokemon.sprites.front_default}
                        moves={pokemon.moves.length}
                        weight={pokemon.weight}
                        abilities={pokemon.abilities}
                    />
                ))
            )}
        </div>
        </body>
    );
}

export default App;