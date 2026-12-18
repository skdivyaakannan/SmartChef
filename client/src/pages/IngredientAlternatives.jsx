import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { updateSelectedRecipe} from '../redux/recipeSlice';
import { ArrowLeftRight,RefreshCw,Sparkles,Lightbulb } from 'lucide-react';

const IngredientAlternatives=()=>{

    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    

    const recipe = useSelector((state)=>state.recipe.selectedRecipe);
    const recipeIngredients = recipe?.ingredients || recipe?.ingredients_list || [];
    const [selectedIngredient,setSelectedIngredient] = useState('');
    const [alternatives,setAlternatives] = useState([]);
    const [loading,setLoading] = useState(false);

    const handleGenerateAlternatives = async()=>{
        if(!selectedIngredient){
            alert('Please select an ingredient first.');
            return;
        }
        try{
            setLoading(true);

            const response = await fetch('http://localhost:5000/api/recipes/alternatives',{
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    recipeName : recipe?.recipe_name,
                    selectedIngredient,
                    ingredients: recipeIngredients.map((ingredient) =>
                    typeof ingredient === 'object' ? ingredient.item : ingredient
                    ),
                    instructions : Array.isArray(recipe?.instructions)
                    ?recipe.instructions
                    : [recipe?.instructions].filter(Boolean)
                })
            });

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || 'Failed to generate alternatives.');
            }
            console.log('Generated alternatives:', data.alternatives);
            setAlternatives(data.alternatives);
        }catch(error){
            alert(error.message || 'Something went wrong.');
        }finally{
            setLoading(false);
        }
    };

    return(
       <div className="w-[calc(100%-48px)] max-w-[1120px] mt-8 mx-auto mb-10 text-[#F5F7FA] max-[480px]:w-[calc(100%-32px)] max-[480px]:mt-7">
        <h1 className="flex items-center gap-[10px] font-['Playfair_Display'] text-[32px] font-bold leading-[40px] text-[#F5F7FA] max-[480px]:text-[27px] max-[480px]:leading-9">
  <ArrowLeftRight
    size={28}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Ingredient Alternatives
</h1>

        <p className="font-['Inter'] text-sm leading-5 text-[#AAB6C6] mt-2">
            Don't have an ingredient? No worries! Here are some alternatives you can use.
        </p>
        <section className="mt-14 max-[768px]:mt-10">
            <h2 className="flex items-center gap-2 font-['Playfair_Display'] text-[22px] font-bold leading-[30px] text-[#F5F7FA] mb-4">
  <RefreshCw
    size={23}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Replace Ingredient
</h2>

            <div className="w-full h-auto mt-6 p-0 bg-transparent border-0 rounded-none grid grid-cols-3 gap-4 max-[768px]:grid-cols-2 max-[768px]:gap-4 max-[480px]:grid-cols-1">
                {recipeIngredients.map((item, index) => {
    const ingredientName = typeof item === 'object' ? item.item : item;

    return (
       <div
  key={index}
  tabIndex={0}
  className={`p-5 border border-[#35445A] rounded-xl cursor-pointer bg-[linear-gradient(145deg,#14243A,#101F33)] transition-all duration-[250ms] ease-[ease] hover:border-[#F28C28]  hover:-translate-y-[3px] hover:shadow-[0_6px_18px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[480px]:p-[18px] motion-reduce:transition-none ${
    selectedIngredient === ingredientName
      ? 'border-2 border-[#F28C28] bg-[linear-gradient(145deg,#26364B,#14243A)] shadow-[0_0_0_2px_rgba(242,140,40,0.12)]'
      : ''
  }`}
  onClick={() => setSelectedIngredient(ingredientName)}
>
  <h3 className="font-['Inter'] text-base font-semibold text-[#F5F7FA] mb-[6px]">
    {ingredientName}
  </h3>

  <p
    className={`font-['Inter'] text-[13px] mt-2 ${
      selectedIngredient === ingredientName
        ? 'text-[#FFAA4C]'
        : 'text-[#AAB6C6]'
    }`}
  >
    {selectedIngredient === ingredientName
      ? 'Selected ingredient'
      : 'Click to replace'}
  </p>
</div>
    );
})}
            </div>
        </section>
        <section className='mt-12'>
            <h2 className="flex items-center gap-2 font-['Playfair_Display'] text-[22px] font-bold leading-[30px] text-[#F5F7FA] mb-4">
  <Sparkles
    size={23}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Suggested Alternatives
</h2>
            {selectedIngredient ?(
                <p className="font-['Inter'] text-sm leading-[22px] text-[#AAB6C6] mt-2">Showing alternatives for: 
                <strong className="text-[#FFAA4C]">{selectedIngredient}
                    </strong>
                    </p>
                ):(
                    <p className="font-['Inter'] text-sm leading-[22px] text-[#AAB6C6] mt-2">Please select an ingredient to see its alternatives.</p>
                )}
                <button
                className="mt-5 px-[26px] py-[13px] bg-[#F28C28] text-[#071323] border border-[#F28C28] rounded-lg font-['Inter'] text-sm font-semibold cursor-pointer transition-all duration-[250ms] ease-[ease] hover:enabled:bg-[#FFAA4C] hover:enabled:border-[#FFAA4C] hover:enabled:-translate-y-0.5 hover:enabled:shadow-[0_5px_14px_rgba(242,140,40,0.2)] disabled:bg-[#526071] disabled:border-[#526071] disabled:text-[#AAB6C6] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[480px]:w-full motion-reduce:transition-none"
                onClick={handleGenerateAlternatives}
                disabled={!selectedIngredient || loading}>
                    {loading ? 'Generating...' : 'Find Alternatives'}
                </button>
            <div className="grid grid-cols-3 gap-6 mt-7 max-[768px]:grid-cols-2 max-[768px]:gap-4 max-[480px]:grid-cols-1">
               {alternatives.map((item,index)=>(
                <div 
                tabIndex={0}
                className="min-h-[174px] px-5 py-[22px] bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] rounded-xl cursor-pointer transition-all duration-[250ms] ease-[ease] hover:border-[#F28C28] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.25)] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[480px]:min-h-[150px] motion-reduce:transition-none" 
                key={index}
                onClick={()=>{
                    const updatedIngredients = recipeIngredients.map((ingredient) => {
                    const ingredientName =
                    typeof ingredient === 'object' ? ingredient.item : ingredient;

                    if (ingredientName === selectedIngredient) {
                    return typeof ingredient === 'object'
                    ? { ...ingredient, item: item.name }
                    : item.name;
                    }

                    return ingredient;
                    });

                    dispatch(updateSelectedRecipe({
                        ingredients: updatedIngredients,
                        instructions : item.instructions
                    }));

                    setSelectedIngredient('');
                
                }}
                >
                    <h3 className="font-['Inter'] text-[17px] font-semibold text-[#F5F7FA]">{item.name}</h3>
                    <p className="font-['Inter'] text-[13px] leading-5 text-[#C4CEDB] mt-[10px]">{item.reason}</p>
                    <span className="inline-block font-['Inter'] text-[11px] font-semibold text-[#FFAA4C] mt-4">
                        {index === 0  ? 'Suggested Alternative' : 'Alternative'}
                    </span>
                </div>
               ))}
            </div>
        </section>
        <section className="mt-[52px] p-6 bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] border-l-4 border-l-[#F28C28] rounded-xl max-[480px]:p-5">
            <h2 className="flex items-center gap-2 font-['Playfair_Display'] text-[22px] font-bold leading-[30px] text-[#FFAA4C] mb-0">
  <Lightbulb
    size={23}
    strokeWidth={2}
    className="shrink-0 text-[#FFAA4C]"
  />
  Why These Alternatives?
</h2>
            <p className="max-w-[850px] font-['Inter'] text-sm leading-6 text-[#C4CEDB] mt-3">
                These ingredients offer similar flavor, texture, or cooking properties,
                helping you create a delicious recipe with what you have available.

            </p>
        </section>
        <button className="w-48 min-h-12 mt-8 mb-5 bg-transparent border border-[#F28C28] rounded-lg text-[#F28C28] font-['Inter'] text-sm font-semibold cursor-pointer transition-all duration-[250ms] ease-[ease] hover:bg-[#F28C28] hover:text-[#071323] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] max-[480px]:w-full motion-reduce:transition-none"
        onClick={()=>navigate('/recipe-details')}>
            Back to Recipe
        </button>
       </div>
    )

}

export default IngredientAlternatives;
