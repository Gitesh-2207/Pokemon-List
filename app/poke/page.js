"use client";

import { useEffect, useState } from "react";
import PokemonDetails from "./PokemonDetails";

export default function PokePager() {
    const [list, setList] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [activeName, setActiveName] = useState("ivysaur");

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const limit = 10;

    const loadPokemon = async () => {
        try {
            setLoading(true);
            setErrorMsg("");

            const offset = (page - 1) * limit;

            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`
            );

            if (!response.ok) {
                throw new Error("api failed");
            }

            const json = await response.json();

            setList(json.results);
            setTotal(json.count);
        } catch (err) {
            setErrorMsg("unable to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPokemon();
    }, [page]);

    const totalPages = Math.ceil(total / limit);

    const getNumber = (index) => {
        return (page - 1) * limit + index + 1;
    };

    return (
        <div className="p-6 grid grid-cols-2 gap-6">
            <div className="border rounded-lg p-4">
                <h1 className="text-xl font-semibold mb-4">
                    Pokémon Table
                </h1>

                {loading && <p>Loading...</p>}
                {errorMsg && <p className="text-red-500">{errorMsg}</p>}

                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2 border">Sr. No.</th>
                            <th className="p-2 border">Poke Name</th>
                        </tr>
                    </thead>

                    <tbody>
                        {list.map((item, i) => (
                            <tr key={item.name}>
                                <td className="p-2 border">{getNumber(i)}</td>

                                <td
                                    className="p-2 border cursor-pointer"
                                    onClick={() => setActiveName(item.name)}
                                >
                                    {item.name}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="flex justify-between mt-4">
                    <span>Total: {total}</span>

                    <div className="flex gap-4">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                        >
                            Prev
                        </button>

                        <span>{page}</span>

                        <button
                            disabled={page === totalPages}
                            onClick={() => setPage(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <div className="border-l pl-6">
                <PokemonDetails name={activeName} />
            </div>
        </div>
    );
}