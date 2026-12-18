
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

router.post('/alternatives', generateIngredientAlternatives);


router.get('/explore/home', generateHomeRecipes);


router.get('/explore', generateExploreRecipes);


router.post('/explore/details', generateExploreRecipeDetails);


router.post('/explore/search', generateExploreSearchRecipes);

module.exports = router;
