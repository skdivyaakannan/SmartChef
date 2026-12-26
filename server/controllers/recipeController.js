const {
    generateRecipes: generateRecipesFromAI,
    generateIngredientAlternatives: generateAlternativesFromAI,
    generateExploreRecipes: generateExploreRecipesFromAI,
    generateExploreRecipeDetails: generateExploreRecipeDetailsFromAI,
    generateExploreSearchRecipes: generateExploreSearchRecipesFromAI
} = require('../services/geminiService');





//generate button in home page
const generateRecipes = async (req, res) => {
    try {
        const { ingredients } = req.body;

        if (
            !Array.isArray(ingredients) ||
            ingredients.length === 0 ||
            ingredients.some(item => typeof item !== 'string' || !item.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid list of ingredients.'
            });
        }

        const result = await generateRecipesFromAI(ingredients);

        res.json({
            success: true,
            recipes: result.recipes
        });

    } catch (error) {
        console.error('Recipe generation error:', error.stack || error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate recipes.'
        });
    }
};


const generateIngredientAlternatives = async (req, res) => {
    try {
        const {
            recipeName,
            selectedIngredient,
            ingredients,
            instructions
        } = req.body;

        if (
            !recipeName ||
            !selectedIngredient ||
            !Array.isArray(ingredients) ||
            !Array.isArray(instructions)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid recipe and ingredient details.'
            });
        }

        const result = await generateAlternativesFromAI(
            recipeName,
            selectedIngredient,
            ingredients,
            instructions
        );

        res.json({
            success: true,
            alternatives: result.alternatives
        });

    } catch (error) {
        console.error('Ingredient alternatives error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate ingredient alternatives.'
        });
    }
};



const generateHomeRecipes = async (req, res) => {
    try {
        const result = await generateExploreRecipesFromAI(6, 'home');
        

        if (
            !Array.isArray(result?.recipes) ||
            result.recipes.length !== 6
        ) {
            throw new Error('AI did not return exactly 6 recipes.');
        }

        res.json({
            success: true,
            recipes: result.recipes
        });

    } catch (error) {
        console.error('Home recipes error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate Home recipes.'
        });
    }
};



const generateExploreRecipes = async (req, res) => {
    try {
        

        const result = await generateExploreRecipesFromAI(15,'explore');

        if (
            !Array.isArray(result?.recipes) ||
            result.recipes.length !== 15
        ) {
            throw new Error('AI did not return exactly 15 recipes.');
        }

        res.json({
            success: true,
            recipes: result.recipes
        });

    } catch (error) {
        console.error('Explore recipes error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate Explore Recipes.'
        });
    }
};

const generateExploreRecipeDetails = async (req, res) => {
    try {
        const { recipe } = req.body;

        if (
            !recipe ||
            typeof recipe.recipe_name !== 'string' ||
            !recipe.recipe_name.trim() ||
            typeof recipe.description !== 'string' ||
            typeof recipe.category !== 'string' ||
            typeof recipe.cooking_time_minutes !== 'number' ||
            typeof recipe.difficulty !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid recipe details.'
            });
        }

        const result = await generateExploreRecipeDetailsFromAI(recipe);

        const fullRecipe = {
            ...recipe,
            servings: result.servings,
            ingredients: result.ingredients_list,
            instructions: result.instructions,
            cooking_tip: result.cooking_tip
        };

        res.json({
            success: true,
            recipe: fullRecipe
        });

    } catch (error) {
        console.error('Explore recipe details error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate full recipe details.'
        });
    }
};
const generateExploreSearchRecipes = async (req, res) => {
    try {
        const { searchTerm } = req.body;

        if (
            typeof searchTerm !== 'string' ||
            !searchTerm.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid search term.'
            });
        }

        const result = await generateExploreSearchRecipesFromAI(
            searchTerm.trim()
        );

        if (
            !Array.isArray(result?.recipes) ||
            result.recipes.length > 6
        ) {
            throw new Error('AI did not return exactly 6 recipes.');
        }

        res.json({
            success: true,
            recipes: result.recipes
        });

    } catch (error) {
        console.error('Explore search error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to generate matching recipes.'
        });
    }
};






module.exports = {
    generateRecipes,
    generateIngredientAlternatives,
    generateHomeRecipes,
    generateExploreRecipes,
    generateExploreRecipeDetails,
    generateExploreSearchRecipes
};
