import { useSelector } from 'react-redux';
import RecipeCard from '../components/RecipeCard';
import { Bookmark } from 'lucide-react';


const Favorites = () => {
 
  const favorites = useSelector((state) => state.recipe.favorites || []);
  console.log(favorites,"favvv");

  return (
    <div className="w-full min-h-[80vh] px-[30px] py-10 text-center bg-[#071323] max-[600px]:px-4 max-[600px]:py-[30px]">
     <h1 className="flex items-center justify-center gap-3 font-['Playfair_Display'] text-4xl max-[600px]:text-[28px] font-bold text-[#F5F7FA] m-0">
  <Bookmark
  size={30}
  strokeWidth={2}
  className="shrink-0 text-[#F28C28]"
/>
  My Favorite Recipes
</h1>
      <p className="font-['Inter'] text-[15px] max-[600px]:text-sm text-[#AAB6C6] mt-[10px]">
        Your saved recipes, all in one place.
        </p>

      {favorites.length > 0 ? (
        <div className="w-[calc(100%-48px)] max-w-[1120px] mt-8 mx-auto grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[25px] justify-center max-[900px]:grid-cols-2 max-[600px]:w-full max-[600px]:grid-cols-1 max-[600px]:gap-5">
          {favorites.map((recipe, index) => (
            <RecipeCard
              key={`${recipe.recipe_name}-${index}`}
              title={recipe.recipe_name}
              description={recipe.description}
              time={recipe.cooking_time_minutes ?? recipe.cooking_time} 
              difficulty={recipe.difficulty}
              recipe={recipe}
            />
          ))}
        </div>
      ) : (
        <p className="max-w-[500px] mt-[60px] mx-auto px-6 py-7 max-[600px]:mt-10 max-[600px]:px-4 max-[600px]:py-[22px] bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] rounded-[14px] text-[#AAB6C6] font-['Inter'] text-[15px] max-[600px]:text-sm leading-6">
          You haven't saved any favorite recipes yet.
        </p>
      )}
    </div>
  );
};

export default Favorites;