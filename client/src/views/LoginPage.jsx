import { useState } from "react";
import axios from 'axios'
import baseUrl from "../constant/baseUrl";
import { Link, Navigate, useNavigate } from "react-router";
import Toastify from 'toastify-js'
import { GoogleLogin } from '@react-oauth/google';

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        try {
            const { data } = await axios.post(`${baseUrl}/api/auth/login`, { email, password })
            localStorage.setItem("token", data.access_token)

            Toastify({
                text: "Login Successful",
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

            navigate("/")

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

    // login using google
    async function handleGoogleLogin(credentialResponse) {
        
        try {
            const { data } = await axios.post(`${baseUrl}/api/auth/google-login`, { }, {
                headers: {
                    token: credentialResponse.credential
                }
            })
            localStorage.setItem("token", data.access_token)

            Toastify({
                text: "Login Successful",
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

            navigate("/")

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

    // if the user already logged in (prevent them to go back to login page)
    if (localStorage.getItem("token")) {
        Toastify({
            text: "You already logged in",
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
        return <Navigate to="/" />
    }

    return (
        <>
            <div className="bg-[#F5F6EA] min-h-screen flex flex-col justify-center items-center w-full p-5">
                {/* Login form */}
                <div className=" bg-[#FCE6C5] gap-5 p-5 rounded-xs border-2 border-[#89573A] w-[40%]">
                    <h1 className="text-4xl font-bold text-center text-[#89573A]">Login</h1>
                    <form onSubmit={handleLogin}>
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
                        <div className="mt-8">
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
                            <button className="bg-[#F5F6EA] px-[15%] py-2 rounded-xs text-[#89573A] font-bold  border-2 border-[#89573A] hover:bg-[#FFBE5C]" type="submit">
                                Login
                            </button>
                        </div>

                        <div className="flex items-center my-2">
                            <div className="flex-grow border-t border-[#89573A]"></div>
                            <span className="mx-4 flex-shrink text-m font-medium text-[#89573A]">OR</span>
                            <div className="flex-grow border-t border-[#89573A]"></div>
                        </div>

                        <div className="flex justify-center items-center">
                            <GoogleLogin
                                onSuccess={handleGoogleLogin}
                            />
                        </div>

                        <br></br>
                        <div className="flex justify-center items-center">
                            <span>Don't have an account? <Link to="/register" className="text-[#89573A] font-bold underline">Register Here</Link></span>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}