import IngredientChip from '../components/IngredientChip';
import RecipeCard from '../components/RecipeCard';
import {  useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import About from '../components/About';
import { useSelector,useDispatch } from 'react-redux';
import { setIngredients,setRecipes,clearRecipeData,setHomeExploreRecipes } from '../redux/recipeSlice';
import { normalizeRecipeResponse } from '../utils/normalizeRecipe';
import { ClipLoader } from 'react-spinners';
import { ShoppingBasket,Utensils } from 'lucide-react';


 const EMPTY_RECIPES = [];
const Home = () => {
   
const navigate = useNavigate();
const dispatch = useDispatch();
const ingredients = useSelector((state)=>state.recipe.ingredients);
const homeExploreRecipes = useSelector((state)=>state.recipe?.homeExploreRecipes || EMPTY_RECIPES);







const [ingredient,setIngredient] = useState('');
const [ingredientError, setIngredientError] = useState('');
const [loading,setLoading] = useState(false);
const [exploreLoading, setExploreLoading] = useState(false);

useEffect(() => {
    if (homeExploreRecipes.length > 0) {
        return;
    }

    const fetchExploreRecipes = async () => {
        try {
            setExploreLoading(true);

            const response = await fetch(
                'http://localhost:5000/api/recipes/explore/home',{
                    method: 'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    
                }
            );

            const data = await response.json();
            console.log(data,'6 recipes');
            
            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch recipes.');
            }

            const recipes = normalizeRecipeResponse(data);
           


            dispatch(setHomeExploreRecipes(recipes));

        } catch (error) {
            console.error('Home recipes error:', error);

        } finally {
            setExploreLoading(false);
        }
    };

    fetchExploreRecipes();

}, [dispatch]);





const handleAddIngredient = () => {
    if (ingredient.trim() === '') {
        setIngredientError('Please enter an ingredient.');
        return;
    }

    const exists = ingredients.some(
        (item) => item.toLowerCase() === ingredient.trim().toLowerCase()
    );

    if (exists) {
        alert('This ingredient is already added.');
        setIngredient('');
        setIngredientError('');
        return;
    }

    dispatch(setIngredients([...ingredients, ingredient.trim()]));
    setIngredient('');
    setIngredientError('');
};


const handleRemoveIngredient =(name)=>{
    const updatedIngredients = ingredients.filter((item)=>item!==name);
    dispatch(setIngredients(updatedIngredients));
}

const handleGenerateRecipes =async()=>{
    if(ingredients.length === 0){
        alert('Please enter an ingredient.');
        return;
    }
   try{
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/recipes/generate',{
            method:'POST',
            headers:{
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                ingredients : ingredients
            })
        });
        const data = await response.json();
        console.log(data,"generate button")
       

        if(!response.ok){
            throw new Error(data.message || 'Failed to generate recipes.');
        }
        const normalizedRecipes = normalizeRecipeResponse(data);
        dispatch(clearRecipeData());
        dispatch(setIngredients(ingredients));
        dispatch(setRecipes(normalizedRecipes));
        navigate('/results');

   }catch (error) {
    console.error('Recipe generation error:', error);

    if (error instanceof TypeError) {
        alert('Unable to connect to the server. Please try again later.');
    } else {
        alert(error.message || 'Something went wrong. Please try again.');
    }
}finally{
    setLoading(false);
   }
    
}


  return (
    <div className="w-full text-center mt-[42px] px-5 text-[#F5F7FA] max-[600px]:mt-[30px] max-[600px]:px-4">
        <h1 className="font-['Playfair_Display'] text-[48px] font-bold leading-[58px] text-[#F5F7FA]  max-[600px]:text-[34px] max-[600px]:leading-[42px]">What can you cook today?</h1>
        <p className="font-['Inter'] text-base leading-6 text-[#AAB6C6] mt-3 max-[600px]:text-sm max-[600px]:leading-[22px]">Enter your ingredients and discover delicious recipes.</p>

       
<div className="flex flex-wrap justify-center items-center gap-[14px] mt-8 max-[600px]:gap-[10px]">
    <input 
    className="w-[500px] h-[60px] px-5 bg-[#101F33] border border-[#35445A] rounded-xl font-['Inter'] text-base text-[#F5F7FA] outline-none transition-all duration-300 ease-[ease]
    placeholder:text-[#AAB6C6] focus:border-[#F28C28] focus:shadow-[0_0_0_4px_rgba(242,140,40,0.15)]
    max-[600px]:w-full max-[600px]:min-w-0 max-[600px]:h-[52px] max-[600px]:text-sm motion-reduce:transition-none"
        type='text'
        placeholder="Enter an ingredient..."
        value={ingredient}
        onChange={(e) => {
            setIngredient(e.target.value);
            setIngredientError('');
        }}
        onKeyDown={(e)=>{
            if(e.key === 'Enter'){
                 e.preventDefault();
                handleAddIngredient()
            }
           
        }}
    />
    <button
    className="min-w-[100px] h-[50px] px-6 bg-[#F28C28] text-[#071323] border border-[#F28C28] rounded-xl font-['Inter'] text-base font-semibold cursor-pointer transition-all duration-300 ease-[ease]
    hover:bg-[#FFAA4C] hover:border-[#FFAA4C] hover:-translate-y-[3px] hover:shadow-[0_7px_16px_rgba(242,140,40,0.22)] active:translate-y-0 active:shadow-none focus-visible:outline-[3px] focus-visible:outline-solid 
    focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-4 max-[600px]:min-w-[85px] max-[600px]:h-[52px] max-[600px]:px-4 max-[600px]:text-sm motion-reduce:transition-none" 
    onClick={handleAddIngredient}>Add</button>
</div>

{ingredientError && (
    <p className="text-[#FF7B7B] font-['Inter'] text-[13px] leading-[18px] text-left w-[500px] mt-[6px] mx-auto max-[600px]:w-full">{ingredientError}</p>
)}

        <div className="w-full max-w-[956px] mt-12 mx-auto text-left max-[900px]:max-w-[700px] max-[600px]:mt-9">
            
            <div className="flex items-center justify-between gap-3 mb-5">
 <h3 className="flex items-center gap-2 font-['Inter'] text-[22px] font-semibold text-[#F5F7FA] m-0 max-[600px]:text-[19px]">
  <ShoppingBasket
    size={23}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Your Ingredients
</h3>

  {ingredients.length > 0 && (
    <button
      type="button"
      onClick={() => dispatch(setIngredients([]))}
      className="font-['Inter'] text-sm font-medium text-[#F28C28] bg-transparent border-none cursor-pointer transition-colors duration-300 hover:text-[#FFAA4C] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-4 max-[600px]:text-xs"
    >
      Clear All
    </button>
  )}
</div>

            <div className="flex items-center flex-wrap gap-[14px] py-1 max-[600px]:gap-[10px]">
                {ingredients.map((item,index)=>(
                    <IngredientChip key={index} name={item} onRemove={handleRemoveIngredient}/>
                ))}
            </div>
            <button className="block min-w-[230px] h-[58px] px-7 mt-12 mx-auto bg-[#F28C28] text-[#071323] border border-[#F28C28] rounded-xl font-['Inter'] text-[17px] font-semibold cursor-pointer transition-all duration-300 ease-[ease]
            enabled:hover:bg-[#FFAA4C] enabled:hover:border-[#FFAA4C] enabled:hover:-translate-y-[3px] enabled:hover:shadow-[0_9px_20px_rgba(242,140,40,0.25)] enabled:active:translate-y-0 enabled:active:shadow-none disabled:opacity-[0.65] disabled:cursor-not-allowed
            focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-4 max-[600px]:mt-9 max-[600px]:w-full max-[600px]:max-w-[280px] max-[600px]:h-[54px] max-[600px]:text-[15px] motion-reduce:transition-none"
            onClick={handleGenerateRecipes}
            disabled={loading}>
                {loading ? 'Generating...' : 'Generate Recipes'}
            </button>
            <p className="block w-full mt-8 mx-auto text-center font-['Inter'] text-sm font-normal leading-5 text-[#AAB6C6]">
                Add the ingredients you have available in your kitchen.
                </p>
        </div>
        <div className="w-[calc(100%-48px)] max-w-[1120px] mt-16 mx-auto text-left max-[600px]:w-full max-[600px]:mt-[52px]" id='explore'>
    <div className="flex justify-between items-center gap-5">
        <div>
            <h2 className="flex items-center gap-3 font-['Playfair_Display'] text-[32px] font-bold leading-[40px] text-[#F5F7FA] max-[600px]:text-[27px]">
  <Utensils
    size={29}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Explore Recipes
</h2>
            <p className="font-['Inter'] text-base leading-6 text-[#AAB6C6] mt-3">
                Discover delicious recipes to try.
                </p>
        </div>

        <button
            className="bg-transparent text-[#F28C28] border border-[#F28C28] py-[10px] px-[22px] rounded-lg font-['Inter'] text-sm font-semibold cursor-pointer transition-all duration-300 ease-[ease] hover:bg-[#F28C28] hover:text-[#071323]"
            onClick={() => navigate('/explore')}
        >
            View All
        </button>
    </div>
</div>
       
<div className="w-[calc(100%-48px)] max-w-[1120px] mt-8 mx-auto grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[25px] justify-center max-[900px]:grid-cols-2 max-[600px]:w-full max-[600px]:grid-cols-1 max-[600px]:gap-5">
    {exploreLoading ? (
        <div className="col-span-full w-full min-h-[250px] flex justify-center items-center">
        <ClipLoader
            color="#F28C28"
            size={45}
            speedMultiplier={0.8}
        />
    </div>
    ) : homeExploreRecipes.length > 0 ? (
        homeExploreRecipes.map((recipe, index) => (
            <RecipeCard
                key={index}
                title={recipe.recipe_name}
                description={recipe.description}
                time={`${recipe.cooking_time_minutes}`}
                difficulty={recipe.difficulty}
                recipe={recipe}
            />
        ))
    ) : (
       <p className="font-['Inter'] text-base leading-6 text-[#AAB6C6] mt-3">
  No recipes available right now.
</p>
    )}
</div>


    <About />


    </div>
  )
}


export default Home