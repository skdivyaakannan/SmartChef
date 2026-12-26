import {createSlice} from '@reduxjs/toolkit';


const initialState ={
    ingredients : ['Rice', 'Tomato', 'Onion', 'Potato'],
    recipes: [],
    selectedRecipe :null,
    homeExploreRecipes:[],
    favorites:[],
    
}

const recipeSlice = createSlice({
    name: 'recipe',
    initialState,
    reducers:{
        setIngredients:(state,action)=>{
            state.ingredients =  action.payload;
        },
        clearIngredients:(state)=>{
            state.ingredients = [];
        },
        setRecipes:(state,action)=>{
            state.recipes = action.payload;
        },
        clearRecipes:(state)=>{
            state.recipes = [];
        },
        setSelectedRecipe :(state,action)=>{
            state.selectedRecipe = action.payload;
        },
        updateSelectedRecipe:(state,action)=>{
            state.selectedRecipe.ingredients = action.payload.ingredients;
            state.selectedRecipe.instructions = action.payload.instructions;
        },
        clearRecipeData:(state)=>{
            state.ingredients = [];
            state.recipes = [];
            state.selectedRecipe =null;
        },
        addFavorite:(state,action)=>{
            if (!state.favorites) {
                state.favorites = [];
            }
            const exists = state.favorites.some((recipe)=>recipe.recipe_name === action.payload.recipe_name);
            if(!exists){
                state.favorites.push(action.payload);
            }
        },
        removeFavorite:(state,action)=>{
            state.favorites = state.favorites.filter((recipe)=>recipe.recipe_name !== action.payload);
        },
        setHomeExploreRecipes:(state,action)=>{
            state.homeExploreRecipes = action.payload;        
        },
        
    }
});

export const {setIngredients,clearIngredients,setRecipes,clearRecipes,setSelectedRecipe,updateSelectedRecipe,clearRecipeData,addFavorite,removeFavorite,setHomeExploreRecipes} = recipeSlice.actions;

export default recipeSlice.reducer;