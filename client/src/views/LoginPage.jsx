
import { useState } from "react";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import { Link, Navigate, useNavigate } from "react-router";
import Toastify from "toastify-js";
import { GoogleLogin } from "@react-oauth/google";

export default function LoginPage() {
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

    async function handleLogin(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const { data } = await axios.post(
                `${baseUrl}/api/auth/login`,
                { email, password }
            );

            localStorage.setItem("token", data.access_token);

            showToast("Login Successful", true);
            navigate("/");
        } catch (error) {
            console.log(error);
            showToast(error.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    // Login using Google
    async function handleGoogleLogin(credentialResponse) {
        try {
            const { data } = await axios.post(
                `${baseUrl}/api/auth/google-login`,
                {},
                {
                    headers: {
                        token: credentialResponse.credential,
                    },
                }
            );

            localStorage.setItem("token", data.access_token);

            showToast("Login Successful", true);
            navigate("/");
        } catch (error) {
            console.log(error);
            showToast(error.response?.data?.message || "Google login failed.");
        }
    }

    // Prevent logged-in users from accessing login page
    if (localStorage.getItem("token")) {
        return <Navigate to="/" replace />;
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
                            Welcome Back
                        </p>

                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                            Discover your next favorite recipe.
                        </h1>

                        <p className="mt-5 max-w-sm leading-relaxed text-[#FCE6C5]">
                            Explore delicious recipes, discover new ingredients,
                            and keep all your favorite meals in one place.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <p className="text-sm text-[#FCE6C5]">
                            Good food brings people together. ❤️
                        </p>
                    </div>

                    {/* Decorative Circles */}
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FFBE5C]/15"></div>
                    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFBE5C]/10"></div>

                </div>

                {/* Right: Login Form */}
                <div className="flex flex-col justify-center p-6 sm:p-12">

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-[#4A3428]">
                            Login
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>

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

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-[#89573A] py-3 font-bold text-white transition-all duration-200 hover:bg-[#70452F] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                        {/* Divider */}
                        <div className="my-6 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#E5D5C5]"></div>
                            <span className="text-sm font-medium text-gray-400">
                                OR
                            </span>
                            <div className="h-px flex-1 bg-[#E5D5C5]"></div>
                        </div>

                        {/* Google Login */}
                        <div className="flex justify-center">
                            <GoogleLogin
                                onSuccess={handleGoogleLogin}
                                onError={() => showToast("Google login failed.")}
                                width="300"
                            />
                        </div>

                    </form>

                    {/* Register Link */}
                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-bold text-[#89573A] underline decoration-[#FFBE5C] decoration-2 underline-offset-4 hover:text-[#70452F]"
                        >
                            Register Here
                        </Link>
                    </p>

                </div>

            </div>
        </div>
    );
}
