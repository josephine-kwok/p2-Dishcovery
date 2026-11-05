import { NavLink, useNavigate } from "react-router"

export default function Navbar() {
    const navigate = useNavigate()

    function handleLogout(){
        localStorage.clear()
        navigate("/login")
    }

    return (
        <>
            <nav className="sticky top-0 z-10 p-3 bg-[#FFBE5C]">
                <div className="flex justify-between">
                    <div>
                        <NavLink to="/" className="text-2xl font-bold px-6 cursor-pointer text-white">
                            <span>Home</span>
                        </NavLink>
                        <NavLink to="/favorite" className="text-2xl font-bold px-6 cursor-pointer text-white">
                            <span>Favorite</span>
                        </NavLink>
                    </div>
                    <a onClick={handleLogout} className="text-2xl font-bold px-6 cursor-pointer text-white">
                        <span>Logout</span>
                    </a>
                </div>
            </nav>

        </>
    )
}