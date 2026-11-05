import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router"
import baseUrl from "../constant/baseUrl";
import Toastify from 'toastify-js'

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
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
                onClick: function () { } // Callback after click

            }).showToast();

        }
    }

    async function handleDelete(id) {
        try {
            const { data } = await axios.delete(`${baseUrl}/api/favorites/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            Toastify({
                text: "Succeed delete movie",
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #00b09b, #96c93d)",
                },
                onClick: function () { } // Callback after click

            }).showToast();
            fetchFavList()

        } catch (error) {
            console.log(error);
            Toastify({
                text: error.reponse.data.message,
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
                onClick: function () { } // Callback after click

            }).showToast();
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