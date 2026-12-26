import { useState, useEffect, useCallback, useRef} from 'react';
import RecipeCard from '../components/RecipeCard';
import { normalizeRecipeResponse } from '../utils/normalizeRecipe';
import { ClipLoader } from 'react-spinners';
import {Utensils} from 'lucide-react';



const ExploreRecipes = () => {
    
    const lastRequestedTerm = useRef('');

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchResults, setSearchResults] = useState(null);
    const [searchError,setSearchError] = useState('');
    const [exploreError, setExploreError] = useState('');
    const [searchApiError, setSearchApiError] = useState('');

    

    // 15 recipes for Explore recipe cards
useEffect(() => {
    const fetchExploreRecipes = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                'http://localhost:5000/api/recipes/explore',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                   
                }
            );

            const data = await response.json();
            console.log(data, '15 recipes');

            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch recipes.');
            }

            setRecipes(normalizeRecipeResponse(data));

        } catch (error) {
    console.error('Explore recipes error:', error);
    setExploreError('Unable to load recipes. Please try again later.');
} finally {
            setLoading(false);
        }
    };

    fetchExploreRecipes();

}, []);


//search box api call

const handleAISearch = useCallback(async (term) => {
    const searchValue = term.trim().toLowerCase();

    if (!searchValue) {
        setSearchError('Please enter a recipe name to search.');
        setSearchResults(null);
        return;
    }

    setSearchError('');
    setSearchApiError('');

    if (lastRequestedTerm.current === searchValue) return;

    const matchingRecipes = recipes.filter((recipe) =>
        (recipe.recipe_name || '')
            .toLowerCase()
            .includes(searchValue)
    );

    if (matchingRecipes.length > 0) {
        setSearchResults(null);
        lastRequestedTerm.current = searchValue;
        return;
    }

    lastRequestedTerm.current = searchValue;

    try {
        setSearchLoading(true);

        const response = await fetch(
            'http://localhost:5000/api/recipes/explore/search',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    searchTerm: term.trim()
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to search recipes.');
        }

        const normalizedRecipes = normalizeRecipeResponse(data);

        setSearchResults(normalizedRecipes);

    } catch (error) {
        console.error('AI search error:', error);

        lastRequestedTerm.current = '';
        setSearchResults(null);

        if (error instanceof TypeError) {
            setSearchApiError(
                'Unable to connect to the server. Please try again later.'
            );
        } else {
            setSearchApiError(
                'Unable to search recipes. Please try again later.'
            );
        }

    } finally {
        setSearchLoading(false);
    }

}, [recipes]);


useEffect(() => {
    const term = (searchTerm || '').trim();

    if (!term) return;
    

    const timer = setTimeout(() => {
        handleAISearch(term);
    }, 700);

    return () => clearTimeout(timer);

}, [searchTerm, handleAISearch]);


const filteredRecipes = recipes.filter((recipe) =>
    (recipe.recipe_name || '')
        ?.toLowerCase()
        .includes((searchTerm || '').toLowerCase())
);

    
return (
    <div className="w-[calc(100%-48px)] max-w-[1120px] my-[60px] mx-auto min-h-[70vh] max-[600px]:w-[calc(100%-32px)] max-[600px]:my-10">

        <h1 className="flex items-center justify-center gap-3 font-['Playfair_Display'] text-4xl max-[600px]:text-[28px] text-[#F5F7FA] text-center mb-3">
            <Utensils
                size={30}
                strokeWidth={2}
                className="shrink-0 text-[#F28C28] max-[600px]:h-6 max-[600px]:w-6"
            />
            Explore Recipes
        </h1>

        <p className="font-['Inter'] text-[15px] text-[#AAB6C6] text-center mb-10">
            Discover delicious recipes and find your next favorite meal.
        </p>

        <div className="w-full max-w-[700px] mx-auto mb-10">

            <div className="flex justify-between items-center gap-3 w-full">

                <input
                    className="flex-1 min-w-0 w-auto box-border px-[18px] py-[15px] bg-[#101F33] border border-[#35445A] rounded-[10px] text-[#F5F7FA] font-['Inter'] text-sm outline-none transition-[border-color] duration-300 ease-[ease] focus:border-[#F28C28] placeholder:text-[#AAB6C6]"
                    type="text"
                    placeholder="Search recipes..."
                    value={searchTerm || ''}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setSearchResults(null);
                        setSearchError('');
                        lastRequestedTerm.current = '';
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleAISearch(searchTerm || '');
                        }
                    }}
                />

                <button
                    className="w-auto min-h-[48px] px-6 mt-0 shrink-0 bg-[#F28C28] text-[#071323] border border-[#F28C28] rounded-lg font-['Inter'] text-base font-semibold cursor-pointer whitespace-nowrap transition-all duration-300 ease-[ease] hover:bg-[#FFAA4C] hover:border-[#FFAA4C] hover:-translate-y-[2px] hover:shadow-[0_5px_14px_rgba(242,140,40,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
                    onClick={() => handleAISearch(searchTerm || '')}
                    disabled={searchLoading}
                >
                    {searchLoading ? 'Searching...' : 'Search'}
                </button>

            </div>

            {searchError && (
                <p className="text-left text-red-400 text-sm mt-2">
                    {searchError}
                </p>
            )}

        </div>

        <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-5">

            
{loading ? (

    <div className="col-span-full flex flex-col items-center justify-center gap-[14px] min-h-[250px] text-center">
        <p className="text-[#F5F7FA] font-['Inter'] text-lg font-bold m-0">
            Loading recipes...
        </p>

        <ClipLoader
            color="#F28C28"
            size={45}
            speedMultiplier={0.8}
        />
    </div>

) : exploreError ? (

    <div className="col-span-full flex flex-col items-center justify-center min-h-[250px] text-center">
        <p className="text-[#AAB6C6] font-['Inter'] text-base">
            {exploreError}
        </p>
    </div>

) : searchApiError ? (

    <div className="col-span-full flex flex-col items-center justify-center min-h-[250px] text-center">
        <p className="text-[#AAB6C6] font-['Inter'] text-base">
            {searchApiError}
        </p>
    </div>

) : searchLoading ? (

    <div className="col-span-full flex flex-col items-center justify-center gap-[14px] min-h-[250px] text-center">
        <p className="text-[#F5F7FA] font-['Inter'] text-lg font-bold m-0">
            No matching recipes found.
        </p>

        <span className="text-[#AAB6C6] font-['Inter'] text-[15px] text-center">
            Generating recipe suggestions...
        </span>

        <ClipLoader
            color="#F28C28"
            size={45}
            speedMultiplier={0.8}
        />
    </div>

) : (searchResults ?? filteredRecipes).length > 0 ? (

    (searchResults ?? filteredRecipes).map((recipe, index) => (
        <RecipeCard
            key={`${recipe.recipe_name}-${index}`}
            title={recipe.recipe_name}
            description={recipe.description}
            time={`${recipe.cooking_time_minutes}`}
            difficulty={recipe.difficulty}
            recipe={recipe}
            requiresDetails={true}
        />
    ))

) : (

    <div className="col-span-full text-center text-[#AAB6C6]">
        <p>No recipes found.</p>
    </div>

)}


        </div>
    </div>
);
}

export default ExploreRecipes
