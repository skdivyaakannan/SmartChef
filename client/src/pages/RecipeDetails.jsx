import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import RecipeImage from '../components/RecipeImage';
import { Lightbulb,Clock,Users,Gauge,Carrot,BookOpen } from 'lucide-react';


const RecipeDetails = () => {
    const navigate = useNavigate();
    const recipe = useSelector((state) => state.recipe.selectedRecipe);
    

    return (

        <div className="w-[calc(100%-48px)] max-w-[1120px] mt-9 mx-auto text-[#F5F7FA] max-[600px]:w-[calc(100%-32px)] max-[600px]:mt-7">

            <div className="flex items-start gap-7 max-[600px]:flex-col max-[600px]:gap-5">
                <RecipeImage
                    recipeName={recipe?.recipe_name}
                    ingredients={recipe?.ingredients}
                    className="w-[252px] h-[170px] shrink-0 bg-[#26364B] rounded-xl overflow-hidden max-[600px]:w-full max-[600px]:h-[220px]"
                />

                <div className="flex-1">
                    <h1 className="font-['Playfair_Display'] text-[32px] font-bold text-[#F5F7FA] m-0 max-[600px]:text-[27px] max-[600px]:leading-9">{recipe?.recipe_name}</h1>
                    <p className="font-['Inter'] text-sm leading-[22px] text-[#AAB6C6] mt-2">{recipe?.description || recipe?.short_description}</p>

                    <div className='flex flex-wrap gap-10 mt-6 max-[900px]:gap-6 max-[600px]:gap-5 max-[600px]:mt-5'>
                        <span className="flex flex-col gap-2 text-[#AAB6C6] text-[15px] font-['Inter']">
                            <strong className="flex items-center gap-2 text-[#F5F7FA] text-sm font-semibold">
                    <Clock size={17} strokeWidth={2} className="text-[#F28C28]" />
                    Cooking Time:
                    </strong>
                    {recipe?.cooking_time_minutes ?? recipe?.cooking_time} minutes
                        </span>

                        <span className="flex flex-col gap-2 text-[#AAB6C6] text-[15px] font-['Inter']">
                           <strong className="flex items-center gap-2 text-[#F5F7FA] text-sm font-semibold">
                            <Users size={17} strokeWidth={2} className="text-[#F28C28]" />
                            Servings:
                            </strong>
                            {recipe?.servings}
                        </span>

                        <span className="flex flex-col gap-2 text-[#AAB6C6] text-[15px] font-['Inter']">
                           <strong className="flex items-center gap-2 text-[#F5F7FA] text-sm font-semibold">
                            <Gauge size={17} strokeWidth={2} className="text-[#F28C28]" />
                            Difficulty:
                            </strong>
                        {recipe?.difficulty}
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 mt-12 gap-8 items-start max-[900px]:gap-5 max-[600px]:grid-cols-1 max-[600px]:gap-5 max-[600px]:mt-8">

                
                <div className="flex flex-col gap-5 min-w-0 max-[600px]:gap-5">

                   
    <div className="w-full m-0 p-6 text-left bg-[#101F33] border border-[#26364B] rounded-[14px] max-[600px]:p-5">
   <h2 className="flex items-center gap-2 font-['Playfair_Display'] text-xl font-bold text-[#F5F7FA] m-0 mb-6">
  <Carrot
    size={22}
    strokeWidth={2}
    className="text-[#F28C28]"
  />
  Ingredients
</h2>

    <div className="flex flex-col gap-3">

        {(recipe?.ingredients || recipe?.ingredients_list)?.map((ingredient, index) => (
            <div
                key={index}
                className="flex items-center gap-3 bg-[#292929] rounded-xl px-3 py-2 min-h-[58px]"
            >
                <div className="w-[28px] h-[28px] shrink-0 rounded-full bg-[#F28C28] flex items-center justify-center">
                    <span className="text-[#17200A] text-sm font-bold">
                        {index + 1}
                    </span>
                </div>

                <p className="font-['Inter'] text-sm leading-5 text-[#F5F5F5]">
                    {typeof ingredient === 'object'
                        ? `${ingredient.quantity} ${ingredient.item}`
                        : ingredient}
                </p>
            </div>
        ))}

    </div>
</div>

                    
                    <div className="w-full">
                        <button
                            className="w-full min-h-[48px] px-3 bg-[#F28C28] border border-[#F28C28] rounded-lg text-[#071323] font-['Inter'] text-sm font-semibold cursor-pointer transition-all duration-300 ease-[ease] 
                            hover:bg-[#FFAA4C] hover:border-[#FFAA4C] hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(242,140,40,0.2)] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px]
                            motion-reduce:transition-none"
                            onClick={() => navigate('/recipe-alternatives')}
                        >
                            Find Ingredient Alternatives
                        </button>
                    </div>

                </div>

                
                
   <div className="p-6 bg-[#101F33] border border-[#26364B] rounded-[14px] max-[600px]:p-5">

    <h2 className="flex items-center gap-2 font-['Playfair_Display'] text-xl font-bold text-[#F5F7FA] m-0 mb-6">
  <BookOpen
    size={22}
    strokeWidth={2}
    className="text-[#F28C28]"
  />
  Cooking Instructions
</h2>

    <div className="flex flex-col gap-4">

        {Array.isArray(recipe?.instructions) ? (
            recipe.instructions.map((step, index) => (
                <div
                    key={index}
                    className="flex flex-col gap-2 bg-[#292929] rounded-xl px-4 py-3"
                >
                    <p className="font-['Inter'] text-sm font-semibold text-[#FFAA4C]">
                        Step {index + 1}
                    </p>

                    <p className="font-['Inter'] text-sm leading-6 text-[#C4CEDB]">
                        {step}
                    </p>
                </div>
            ))
        ) : recipe?.instructions ? (
            <div className="bg-[#292929] rounded-xl p-4">
                <p className="font-['Inter'] text-sm leading-6 text-[#F5F5F5]">
                    {recipe.instructions}
                </p>
            </div>
        ) : (
            <p className="text-sm text-[#AAB6C6]">
                No instructions available.
            </p>
        )}

    </div>
</div>

                
                <div className="col-span-full mt-[100px] p-6 bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] border-l-4 border-l-[#F28C28] rounded-[10px] text-[#C4CEDB] 
                font-['Inter'] text-sm leading-6 max-[600px]:col-span-1 max-[600px]:p-5">
                    <div className="flex items-center gap-2 mb-[10px]">
  <Lightbulb
    size={22}
    strokeWidth={2}
    className="shrink-0 text-[#FFAA4C]"
  />

  <h3 className="font-['Playfair_Display'] text-xl text-[#FFAA4C] m-0">
    Chef's Tip
  </h3>
</div>
                    <p className="text-sm leading-6 text-[#C4CEDB] m-0">
                    {recipe?.cooking_tip || recipe?.tips || 'No cooking tip available.'}
                    </p>
                </div>

            </div>

            <button
                className="w-[200px] min-h-[48px] mt-8 mb-10 bg-transparent border border-[#F28C28] rounded-lg text-[#F28C28] font-['Inter'] 
                text-base font-semibold cursor-pointer transition-all duration-300 ease-[ease] hover:bg-[#F28C28] hover:text-[#071323] hover:-translate-y-0.5
                focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[600px]:w-full max-[600px]:mt-7 motion-reduce:transition-none"
                onClick={() => navigate('/results')}
            >
                Back to Recipes
            </button>

        </div>
    );
};

export default RecipeDetails;

