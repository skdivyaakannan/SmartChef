const getFirstValue = (...values) => {
    return values.find(
        value => value !== undefined && value !== null && value !== ''
    );
};

const normalizeTime = (value) => {
    if (typeof value === 'number') return value;

    if (typeof value === 'string') {
        const match = value.match(/\d+/);
        return match ? Number(match[0]) : null;
    }

    return null;
};

export const normalizeRecipe = (recipe) => {
    const ingredients = getFirstValue(
        recipe.ingredients,
        recipe.ingredients_list,
        recipe.ingredientsList,
        recipe.ingredient_list,
        recipe.ingredientList,
        []
    );

    const instructions = getFirstValue(
        recipe.instructions,
        recipe.steps,
        recipe.directions,
        []
    );

    return {
        ...recipe,

        
        recipe_name: getFirstValue(
            recipe.recipe_name,
            recipe.recipeName,
            recipe.name,
            recipe.title,
            'Untitled Recipe'
        ),

       
        description: getFirstValue(
            recipe.description,
            recipe.short_description,
            recipe.shortDescription,
            recipe.summary,
            ''
        ),

        
        cooking_time_minutes: normalizeTime(
            getFirstValue(
                recipe.cooking_time_minutes,
                recipe.cooking_time,
                recipe.cookingTime,
                recipe.cookingTimeMinutes,
                recipe.time
            )
        ),

        
        ingredients: Array.isArray(ingredients) ? ingredients : [],

        
        instructions: Array.isArray(instructions) ? instructions : [],

        
        cooking_tip: getFirstValue(
            recipe.cooking_tip,
            recipe.cookingTips,
            recipe.cooking_tips,
            recipe.cookingTip,
            recipe.tips,
            ''
        ),

        
        difficulty: getFirstValue(recipe.difficulty, 'Easy'),

        servings: getFirstValue(
            recipe.servings,
            recipe.serving,
            1
        )
    };
};

export const normalizeRecipeResponse = (response) => {
    const recipes = Array.isArray(response)
        ? response
        : Array.isArray(response?.recipes)
            ? response.recipes
            : Array.isArray(response?.data?.recipes)
                ? response.data.recipes
                : [];

    return recipes.map(normalizeRecipe);
};