import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import baseUrl from "../constant/baseUrl";
import Toastify from 'toastify-js'

export default function Register() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    async function handleRegister(e) {
        e.preventDefault()
        try {
            const { data } = await axios.post(`${baseUrl}/api/auth/register`, { username, email, password })
            Toastify({
                text: "Register Successful",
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
            navigate("/login")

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

    return (
        <>
            <div className="bg-[#F5F6EA] min-h-screen flex flex-col justify-center items-center w-full p-5">
                {/* register form */}
                <div className=" bg-[#FCE6C5] gap-5 p-5 rounded-xs border-2 border-[#89573A] w-[40%]">
                    <h1 className="text-4xl font-bold text-center text-[#89573A]">Register</h1>
                    <form onSubmit={handleRegister}>
                        {/* username */}
                        <div className="mt-4">
                            <label>Username</label>
                            <input
                                className="w-full bg-white py-2 p-2 rounded-xs border-2 border-[#89573A]"
                                placeholder="Enter your username"
                                type="text"
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        {/* email */}
                        <div className="mt-4">
                            <label>Email</label>
                            <input
                                className="w-full bg-white py-2 p-2 rounded-xs border-2 border-[#89573A]"
                                placeholder="Enter your email"
                                type="email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        {/* password */}
                        <div className="mt-4">
                            <label>Password</label>
                            <input
                                className="w-full bg-white py-2 p-2 rounded-xs border-2 border-[#89573A]"
                                placeholder="Enter your password"
                                type="password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {/* login button*/}
                        <div className="flex justify-center items-center mt-8">
                            <button className="bg-[#F5F6EA] px-[15%] py-2 rounded-xs text-[#89573A] font-bold  border-2 border-[#89573A] hover:bg-[#FFBE5C]">
                                Register
                            </button>
                        </div>
                        <br />
                        <hr />

                        <br></br>
                        <div className="flex justify-center items-center">
                            <span>Already have an account? <Link to="/login" className="text-[#89573A] font-bold underline">Login Here</Link></span>
                        </div>
                    </form>
                </div>
            </div>

        </>
    )
}