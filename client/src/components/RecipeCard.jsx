import {  useNavigate } from 'react-router-dom'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedRecipe ,addFavorite,removeFavorite} from '../redux/recipeSlice';
import RecipeImage from './RecipeImage';
import {Heart} from 'lucide-react';


const RecipeCard = ({title,description,time,difficulty,recipe,requiresDetails=false}) => {

const navigate = useNavigate();
const dispatch = useDispatch();

const [loadingDetails,setLoadingDetails] = useState(false);

const favorites = useSelector((state)=>state.recipe?.favorites || []);

const isFavorite = favorites.some((item)=>item.recipe_name === recipe?.recipe_name);

const handleToggleFavorite=()=>{
  if(!recipe) return;

  if(isFavorite){
    dispatch(removeFavorite(recipe.recipe_name));
  }else{
    dispatch(addFavorite(recipe));
  }
}

const handleViewRecipe=async()=>{
  if(!recipe || loadingDetails) return;

  if(!requiresDetails){
     dispatch(setSelectedRecipe(recipe));
     navigate('/recipe-details');
     return;
  }
  try{
    setLoadingDetails(true);

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/explore/details`,{
      method: 'POST',
      headers:{
        'Content-type':'application/json'
      },
      body: JSON.stringify({recipe})
    });

    const data = await response.json();
    console.log(data,"recipe card full details..");
    if(!response.ok){
      throw new Error(data.message || 'Failed to generate recipe details.');
    }
    dispatch(setSelectedRecipe(data.recipe));
    navigate('/recipe-details');
  }catch(error){
    console.error('Full recipe generation error:',error);
     alert('Unable to generate recipe details. Please try again.');
  }finally{
    setLoadingDetails(false);
}

 
}



  return (
    <div className="group relative w-full h-full min-h-[400px] flex flex-col bg-[#101F33] border border-[#26364B] rounded-2xl overflow-hidden transition-[transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[5px] hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)] motion-reduce:transition-none motion-reduce:hover:transform-none">
      <button
       className={`absolute top-3 right-3 z-[2] w-[38px] h-[38px] flex items-center justify-center border border-[#35445A] bg-[#101F33] rounded-full cursor-pointer text-[#F5F7FA] transition-all duration-300 ease-in-out hover:bg-[#26364B] hover:scale-[1.08] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] motion-reduce:transition-none ${
        isFavorite ? 'text-[#FF5252]' : ''
    }`}
      onClick={handleToggleFavorite}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
    <Heart
    size={24}
    fill={isFavorite ? 'currentColor' : 'none'}
    strokeWidth={2}
  />
      </button>

        <RecipeImage
        recipeName={title}
        ingredients={recipe?.ingredients || recipe?.ingredients_list}
        className="w-full h-[180px] max-[600px]:h-[200px] shrink-0 overflow-hidden bg-[#26364B]"
        />
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-['Inter'] text-xl max-[600px]:text-[18px] font-semibold text-[#F5F7FA] m-0">{title}</h3>
                <p className="font-['Inter'] text-sm leading-5 text-[#AAB6C6] mt-2">{description}</p>
                <div className="flex justify-center items-center flex-nowrap gap-x-[18px] mt-auto pt-3 font-['Inter'] text-sm text-[#AAB6C6]">
                    <span className="whitespace-nowrap">{time} minutes</span>
                    <span className="whitespace-nowrap">
            {difficulty}
</span>
                </div>
                <button onClick={handleViewRecipe} disabled={loadingDetails}
                className="w-full min-h-[48px] mt-4 shrink-0 bg-[#F28C28] text-[#071323] border border-[#F28C28] rounded-lg font-['Inter'] text-base font-semibold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#FFAA4C] hover:border-[#FFAA4C] hover:-translate-y-[2px] hover:shadow-[0_5px_14px_rgba(242,140,40,0.2)] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] motion-reduce:transition-none">
                  {loadingDetails ? 'Generating' : 'View Recipe'}
                </button>
            </div>
    </div>
  )
}

export default RecipeCard