import React from "react";
import styles from './RecipeCard.module.css'

export default function RecipeCard({recipes}) {
    const dinnerP2 = recipes.filter(recipe=> recipe.cat === 'dinnerP1');



    return (
        <div>
            <div>
                {  dinnerP2.map(recipe =>
                    <div className={styles.box} key={recipe.id}>
                        <div className={styles.boxImg}>
                            <img className={styles.img} src={recipe.img} alt={'k'}/>
                        </div>
                        <div>{recipe.name} ({recipe.cat})</div>
                    </div>
                )}

            </div>
{/*            <div>{
                recipes.filter(recipe => recipe.cat === 'dinnerP1').map(recipe =>
                <div key={recipe.id}>
                    <div>{recipe.name} ({recipe.cat})</div>
                    <div>{recipe.ingr.map((item, index) => {
                        <div key={index}> {item.ingredient} — {item.amount}</div>
                    })}</div>
                </div>
            )}

            </div>
            <div>{recipes.map(r => (
                <div key={r.id}>
                    <h3>{r.name} ({r.cat})</h3>
                    <h4>Ингредиенты:</h4>
                    <ul>
                        {r.ingr.map((item, index) => (
                            <li key={index}>
                                {item.ingredient} — {item.amount}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}</div>*/}


        </div>

    )

}


