"use client";

import { useEffect, useState } from "react";

export default function PokemonDetails({ name }) {
    const [info, setInfo] = useState(null);
    const [currentTab, setCurrentTab] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);

                const res = await fetch(
                    `https://pokeapi.co/api/v2/pokemon/${name}`
                );

                const data = await res.json();
                setInfo(data);
            } catch {
                console.log("error fetching details");
            } finally {
                setLoading(false);
            }
        };

        if (name) getData();
    }, [name]);

    if (loading) return <p>Loading Details...</p>;
    if (!info) return null;

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">
                Pokémon Types ({name})
            </h2>

            <div className="flex border-b mb-4">
                {info.types.map((t, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentTab(idx)}
                        className={`px-4 py-2 ${currentTab === idx
                                ? "border-b-2 border-black"
                                : "text-gray-500"
                            }`}
                    >
                        {t.type.name}
                    </button>
                ))}
            </div>

            <div>
                <p>Game Indices: {info.game_indices.length}</p>
                <p>Moves: {info.moves.length}</p>
            </div>
        </div>
    );
}