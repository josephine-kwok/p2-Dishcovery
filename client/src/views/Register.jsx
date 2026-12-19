
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    function showToast(message, success = false) {
        Toastify({
            text: message,
            duration: 3000,
            close: true,
            gravity: "bottom",
            position: "right",
            stopOnFocus: true,
            style: {
                background: success
                    ? "linear-gradient(to right, #89573A, #FFBE5C)"
                    : "linear-gradient(to right, #6C0808, #FF6B6B)",
            },
        }).showToast();
    }

    async function handleRegister(e) {
        e.preventDefault();

        try {
            setLoading(true);

            await axios.post(`${baseUrl}/api/auth/register`, {
                username,
                email,
                password,
            });

            showToast("Register Successful", true);
            navigate("/login");

        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F8F5F0] p-4 sm:p-8">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left: Branding Section */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#89573A] p-8 text-white sm:p-12">

                    <div>
                        <Link to="/" className="inline-flex items-center gap-2">
                            <span className="text-3xl">🍳</span>

                            <span className="text-2xl font-bold">
                                Dish<span className="text-[#FFBE5C]">covery</span>
                            </span>
                        </Link>
                    </div>

                    <div className="relative z-10 my-10">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#FFBE5C]">
                            Join Dishcovery
                        </p>

                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                            Start discovering delicious recipes.
                        </h1>

                        <p className="mt-5 max-w-sm leading-relaxed text-[#FCE6C5]">
                            Create your account and explore new recipes,
                            discover ingredients, and save your favorite meals.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <p className="text-sm text-[#FCE6C5]">
                            Your next favorite meal starts here. ❤️
                        </p>
                    </div>

                    {/* Decorative Circles */}
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FFBE5C]/15"></div>
                    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFBE5C]/10"></div>

                </div>

                {/* Right: Register Form */}
                <div className="flex flex-col justify-center p-6 sm:p-12">

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-[#4A3428]">
                            Create Account
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Fill in your details to get started.
                        </p>
                    </div>

                    <form onSubmit={handleRegister}>

                        {/* Username */}
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold text-[#4A3428]">
                                Username
                            </label>

                            <input
                                className="w-full rounded-xl border border-[#E5D5C5] bg-[#F8F5F0] px-4 py-3 text-[#4A3428] outline-none transition-all placeholder:text-gray-400 focus:border-[#89573A] focus:ring-2 focus:ring-[#89573A]/20"
                                placeholder="Enter your username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold text-[#4A3428]">
                                Email Address
                            </label>

                            <input
                                className="w-full rounded-xl border border-[#E5D5C5] bg-[#F8F5F0] px-4 py-3 text-[#4A3428] outline-none transition-all placeholder:text-gray-400 focus:border-[#89573A] focus:ring-2 focus:ring-[#89573A]/20"
                                placeholder="Enter your email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label className="mb-2 block text-sm font-semibold text-[#4A3428]">
                                Password
                            </label>

                            <input
                                className="w-full rounded-xl border border-[#E5D5C5] bg-[#F8F5F0] px-4 py-3 text-[#4A3428] outline-none transition-all placeholder:text-gray-400 focus:border-[#89573A] focus:ring-2 focus:ring-[#89573A]/20"
                                placeholder="Enter your password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-[#89573A] py-3 font-bold text-white transition-all duration-200 hover:bg-[#70452F] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Login Link */}
                    <p className="mt-8 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-bold text-[#89573A] underline decoration-[#FFBE5C] decoration-2 underline-offset-4 hover:text-[#70452F]"
                        >
                            Login Here
                        </Link>
                    </p>

                </div>

            </div>
        </div>
    );
}
