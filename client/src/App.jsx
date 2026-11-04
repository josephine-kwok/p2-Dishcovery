import { BrowserRouter, Routes, Route } from "react-router";
import BaseLayout from "./views/BaseLayout";
import HomeRecipes from "./views/HomeRecipes";
import Favorite from "./views/Favorite";
import Register from "./views/Register";
import LoginPage from "./views/LoginPage";

function App() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route element={<BaseLayout />}>
                        <Route path="/" element={<HomeRecipes />} />
                        <Route path="/favorite" element={<Favorite />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
