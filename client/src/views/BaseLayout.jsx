import { Navigate, Outlet } from 'react-router';
import Toastify from 'toastify-js'
import Navbar from '../components/Navbar';

export default function BaseLayout() {
    if (!localStorage.getItem("token")) {
        Toastify({
            text: "Please login first",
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

        return (<Navigate to="/login" />)
    }

    return (
        <>
            <div className="flex flex-col h-screen">
                <Navbar />
                <Outlet />
            </div>
        </>
    )
}