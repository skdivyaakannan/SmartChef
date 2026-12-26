
const express = require('express');

const {
    generateRecipes,
    generateIngredientAlternatives,
    generateHomeRecipes,
    generateExploreRecipes,
    generateExploreRecipeDetails,
    generateExploreSearchRecipes
} = require('../controllers/recipeController');

const router = express.Router();

router.post('/generate', generateRecipes);


router.post('/explore/home', generateHomeRecipes);


router.post('/explore', generateExploreRecipes);


router.post('/explore/details', generateExploreRecipeDetails);


router.post('/explore/search', generateExploreSearchRecipes);


router.post('/alternatives', generateIngredientAlternatives);

module.exports = router;
