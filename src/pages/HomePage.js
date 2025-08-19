import React, {useEffect, useState} from "react";
import {supabase} from "../Api/supabaseClient";
import RecipeCard from "../components/RecipeCard/RecipeCard";

export default function HomePage () {

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRecipes() {
            const { data, error } = await supabase.from('recipes').select('*');

            if (error) {
                console.error('Ошибка загрузки:', error.message);
            } else {
                setRecipes(data);
            }

            setLoading(false);
        }

        fetchRecipes();
    }, []);



    return (
    <div>HomePage
        <RecipeCard recipes = {recipes}/>
    </div>
)
}
