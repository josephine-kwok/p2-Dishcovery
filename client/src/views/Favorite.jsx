import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router"
import baseUrl from "../constant/baseUrl";

export default function Favorite() {
    const [favList, setFavList] = useState([])

    async function fetchFavList() {
        try {
            const { data } = await axios.get(`${baseUrl}/api/favorites/`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setFavList(data.data)

        } catch (error) {
            console.log(error);
        }
    }

    async function handleDelete(id) {
        try {
            const { data } = await axios.delete(`${baseUrl}/api/favorites/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            fetchFavList()
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        fetchFavList()
    }, [])

    return (
        <>
            <div className="grid grid-cols-6 gap-5 h-full p-5">
                {favList.map((fav) => {
                    return (
                        <div key={fav.id} className="flex flex-col bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-[45%]">
                            <img
                                src={fav.imgUrl}
                                className="w-full h-32 object-cover rounded"
                            />
                            <h3 className="font-bold text-m mt-2 text-center">{fav.title}</h3>

                            <p className="text-sm mt-1 text-center">
                                Source: {fav.Source?.name}
                            </p>

                            {/* <p className="text-sm mt-2">⏱ 15 mins</p> */}
                            <div className="flex flex-col gap-2 mt-auto">
                                <Link to={`/favorite/${fav.id}`} className="bg-[#89573A] text-white w-full py-1  rounded hover:bg-[#70452F] text-center" >
                                    View Recipe
                                </Link>

                                {fav.Source?.name === "geminiAI" && (
                                    <Link
                                        to={`/favorite/edit/${fav.id}`}
                                        className="bg-[#89573A] text-white w-full py-1 rounded hover:bg-[#70452F] text-center"
                                    >
                                        Edit
                                    </Link>
                                )}

                                <button onClick={() => handleDelete(fav.id)} className="bg-[#89573A] text-white w-full py-1  rounded hover:bg-[#70452F] text-center" >
                                    Delete
                                </button>

                            </div>
                        </div>
                    )
                })}

            </div>
        </>
    )
}