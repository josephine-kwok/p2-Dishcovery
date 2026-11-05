import { BrowserRouter, Routes, Route } from "react-router";
import BaseLayout from "./views/BaseLayout";
import HomeRecipes from "./views/HomeRecipes";
import Favorite from "./views/Favorite";
import Register from "./views/Register";
import LoginPage from "./views/LoginPage";
import HomeRecipeDetails from "./views/HomeRecipeDetails";
import FavoriteRecipeDetails from "./views/FavoriteRecipeDetails";
import EditFavoriteRecipe from "./views/EditFavoriteRecipe";

function App() {
    return (
        <div className="bg-[#F5F6EA]">
            <BrowserRouter>
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route element={<BaseLayout />}>
                        <Route path="/" element={<HomeRecipes />} />
                        <Route path="/favorite" element={<Favorite />} />
                        <Route path="/favorite/edit/:id" element={<EditFavoriteRecipe />} />
                        <Route path="/favorite/:id" element={<FavoriteRecipeDetails />} />
                        <Route path="/recipes/:id" element={<HomeRecipeDetails />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
