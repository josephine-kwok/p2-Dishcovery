
import { NavLink, useNavigate } from "react-router";

export default function Navbar() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.clear();
        navigate("/login");
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-[#E9DED1] bg-[#89573A] shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <NavLink
                    to="/"
                    className="flex items-center gap-2"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFBE5C]">
                        <span className="text-2xl">🍳</span>
                    </div>

                    <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                        Dish<span className="text-[#FFBE5C]">covery</span>
                    </span>
                </NavLink>

                {/* Navigation Links */}
                <div className="flex items-center gap-2 sm:gap-6">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 sm:px-4 ${
                                isActive
                                    ? "bg-white/15 text-[#FFBE5C]"
                                    : "text-white hover:bg-white/10 hover:text-[#FFBE5C]"
                            }`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/favorite"
                        className={({ isActive }) =>
                            `rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 sm:px-4 ${
                                isActive
                                    ? "bg-white/15 text-[#FFBE5C]"
                                    : "text-white hover:bg-white/10 hover:text-[#FFBE5C]"
                            }`
                        }
                    >
                        Favorite
                    </NavLink>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-[#FFBE5C] px-4 py-2 text-sm font-bold text-[#89573A] transition-all duration-200 hover:bg-[#FFD18A] sm:px-5"
                    >
                        Logout
                    </button>

                </div>

            </div>
        </nav>
    );
}