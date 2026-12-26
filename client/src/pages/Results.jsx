import {  useNavigate } from "react-router-dom";
import IngredientChip from "../components/IngredientChip";
import RecipeCard from "../components/RecipeCard";
import { useState } from "react";
import { useSelector } from "react-redux";
import {Gauge , Clock , ShoppingBasket , SearchCheck , BookOpen} from 'lucide-react';




const Results = () => {
    const navigate = useNavigate();
    
    
     const ingredients = useSelector((state)=>state.recipe.ingredients);
     const recipesData = useSelector((state) => state.recipe.recipes);

    const recipes = recipesData?.recipes || recipesData || [];


     

     const [selectedDifficulty,setSelectedDifficulty] = useState('Difficulty');
     const [selectedTime,setSelectedTime] = useState('Cooking Time');

     
const getCookingTime = (recipe) => {
    return Number(recipe.cooking_time_minutes ?? recipe.cooking_time);
};

const filteredRecipes = recipes.filter((recipe) => {
    const matchesDifficulty =
        selectedDifficulty === 'Difficulty' ||
        recipe.difficulty === selectedDifficulty;

    const cookingTime = getCookingTime(recipe);

    const matchesTime =
        selectedTime === 'Cooking Time' ||
        (selectedTime === 'Under 30 min' && cookingTime < 30) ||
        (selectedTime === '30-60 min' && cookingTime >= 30 && cookingTime <= 60) ||
        (selectedTime === 'Over 60 min' && cookingTime > 60);

    return matchesDifficulty && matchesTime;
});


 return (
  <div className="w-[calc(100%-48px)] max-w-[1120px] mt-14 mx-auto text-[#F5F7FA] max-[600px]:w-[calc(100%-32px)] max-[600px]:mt-[35px]">

    <h1 className="flex items-center gap-3 font-['Playfair_Display'] text-5xl font-bold leading-[58px] text-[#F5F7FA] max-[600px]:text-[32px] max-[600px]:leading-[40px]">
  <BookOpen
    size={34}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28] max-[600px]:h-6 max-[600px]:w-6"
  />
  Recipes For You
</h1>

    <p className="font-['Inter'] text-base leading-6 text-[#AAB6C6] mt-3 max-[600px]:text-sm max-[600px]:leading-[22px]">
      Here are the recipes you can make with your ingredients.
    </p>

    <div className="mt-16 max-[600px]:mt-10">
<h3 className="flex items-center gap-2 font-['Inter'] text-xl font-semibold text-[#F5F7FA] mb-4">
  <ShoppingBasket
    size={23}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Your Ingredients
</h3>

      <div className="flex items-center gap-3 flex-wrap">
        {(ingredients || []).map((item, index) => (
          <IngredientChip key={index} name={item} showRemove={false} />
        ))}
      </div>
    </div>
    <div className="flex items-center justify-between mt-16 gap-5 max-[900px]:mt-12 max-[600px]:flex-col max-[600px]:items-start max-[600px]:mt-10">
        <h3 className="flex items-center gap-2 font-['Inter'] text-xl font-semibold text-[#F5F7FA] max-[600px]:text-lg">
  <SearchCheck
    size={21}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  {filteredRecipes.length} Recipes Found
</h3>
        <div className="flex items-center gap-4 max-[600px]:w-full max-[600px]:gap-[10px]">

  
  <div className="relative w-[160px] max-[600px]:w-1/2">
    <Gauge
      size={17}
      strokeWidth={2}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#F28C28] pointer-events-none"
    />

    <select
      className="w-full h-[42px] pl-9 pr-3 bg-[#101F33] border border-[#35445A] rounded-lg font-['Inter'] text-sm text-[#F5F7FA] cursor-pointer transition-[border-color] duration-300 ease-[ease] hover:border-[#F28C28] focus:border-[#F28C28] focus:outline-none [&>option]:bg-[#101F33] [&>option]:text-[#F5F7FA] max-[600px]:text-xs"
      value={selectedDifficulty}
      onChange={(e) => setSelectedDifficulty(e.target.value)}
    >
      <option value="Difficulty">Difficulty</option>
      <option value="Easy">Easy</option>
      <option value="Medium">Medium</option>
      <option value="Hard">Hard</option>
    </select>
  </div>

  
  <div className="relative w-[160px] max-[600px]:w-1/2">
    <Clock
      size={17}
      strokeWidth={2}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#F28C28] pointer-events-none"
    />

    <select
      className="w-full h-[42px] pl-9 pr-3 bg-[#101F33] border border-[#35445A] rounded-lg font-['Inter'] text-sm text-[#F5F7FA] cursor-pointer transition-[border-color] duration-300 ease-[ease] hover:border-[#F28C28] focus:border-[#F28C28] focus:outline-none [&>option]:bg-[#101F33] [&>option]:text-[#F5F7FA] max-[600px]:text-xs"
      value={selectedTime}
      onChange={(e) => setSelectedTime(e.target.value)}
    >
      <option value="Cooking Time">Cooking Time</option>
      <option value="Under 30 min">Under 30 min</option>
      <option value="30-60 min">30-60 min</option>
      <option value="Over 60 min">Over 60 min</option>
    </select>
  </div>

</div>
    </div>
    <div className="w-full mt-8 grid grid-cols-3 gap-6 items-stretch max-[900px]:grid-cols-2 max-[900px]:gap-5 max-[600px]:grid-cols-1 max-[600px]:gap-5 max-[600px]:mt-6">
{filteredRecipes.length === 0 ? (
  <p className="col-span-full px-5 py-[30px] bg-[#101F33] border border-[#35445A] rounded-xl font-['Inter'] text-[15px] text-[#AAB6C6] text-center">No recipes found. Try changing your filters.</p>
) : (
  filteredRecipes.map((recipe, index) => (
    <RecipeCard
    key={index}
    title={recipe.recipe_name}
    description={recipe.description || recipe.short_description || recipe.shortDescription}
    time={`${getCookingTime(recipe)}`}
    difficulty={recipe.difficulty}
    recipe={recipe}
    />
  ))
)}
    </div>
    <button 
    className="w-[200px] h-12 mt-12 mb-10 bg-transparent border border-[#F28C28] rounded-lg text-[#F28C28] font-['Inter'] text-base font-semibold cursor-pointer transition-all duration-300 ease-[ease] hover:bg-[#F28C28] hover:text-[#071323] hover:-translate-y-[2px] hover:shadow-[0_5px_14px_rgba(242,140,40,0.2)] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[600px]:w-full max-[600px]:mt-8"
    onClick={()=>navigate('/')}>
        Back to Home
    </button>

  </div>
);
};

export default Results;