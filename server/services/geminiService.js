const getGeminiClient = async()=>{
    const {GoogleGenAI} = await import('@google/genai');


    const ai = new GoogleGenAI({
        apiKey : process.env.GEMINI_API_KEY
    });

    return ai;
};


const generateWithGroq = async (prompt) => {
    const response = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'openai/gpt-oss-120b',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                response_format: {
                    type: 'json_object'
                }
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error?.message || 'Groq API request failed.');
    }

    return JSON.parse(data.choices[0].message.content);
};



const generateRecipes = async (ingredients) => {
    const prompt = `
You are SmartChef, an intelligent AI cooking assistant.

Generate exactly 3 unique and practical recipes using the following available ingredients:

${ingredients.join(', ')}

IMPORTANT INGREDIENT RULES:
1. Use the provided ingredients as the main ingredients.
2. You may include common kitchen staples such as salt, pepper, oil and water.
3. Do not require expensive, unusual or hard-to-find ingredients.
4. Do not suggest ingredients that completely change the nature of the dish.
5. Make each recipe different from the others.
6. Keep all recipes suitable for home cooking.

DIFFICULTY VARIETY:
1. Each recipe can have Easy, Medium or Hard difficulty.
2. Randomly vary the difficulty levels across generations.
3. Do not follow a fixed difficulty distribution.
4. Possible combinations include:
   - 3 Easy recipes
   - 2 Easy and 1 Medium
   - 2 Medium and 1 Hard
   - 1 Easy, 1 Medium and 1 Hard
   - 1 Easy and 2 Hard
   - Other valid combinations.
5. Assign difficulty based on actual cooking complexity,
   preparation effort and cooking skills required.
6. Do not unnecessarily label recipes as Hard.
7. Avoid generating the same difficulty combination every time.

COOKING TIME VARIETY:
1. Randomly vary cooking times across the 3 recipes.
2. Cooking times can be:
   - Under 30 minutes
   - 30 to 60 minutes
   - Over 60 minutes
3. Do not follow a fixed cooking-time distribution.
4. Include a natural variety of quick, moderate and longer recipes
   whenever the ingredients and cooking methods allow.
5. Provide realistic total preparation and cooking time in minutes.
6. Never artificially increase cooking time just to create variety.
7. Avoid generating all 3 recipes with similar cooking times
   when other realistic options are possible.

RECIPE QUALITY:
1. Make each recipe genuinely different.
2. Use practical cooking methods.
3. Provide clear, beginner-friendly instructions.
4. Ensure cooking times are realistic for the actual recipe.
5. Include appropriate ingredient quantities.

For each recipe, provide:
- recipe_name
- description (short and appealing)
- cooking_time_minutes (number)
- difficulty (Easy, Medium or Hard)
- servings (number)
- ingredients (array of strings with quantities)
- instructions (array of step-by-step strings)
- cooking_tip (useful cooking tip)

Return exactly 3 recipes in valid JSON format.

Use this JSON structure:

{
    "recipes": [
        {
            "recipe_name": "Recipe name",
            "description": "Short description",
            "cooking_time_minutes": 25,
            "difficulty": "Easy",
            "servings": 2,
            "ingredients": [
                "1 cup ingredient",
                "1 teaspoon ingredient"
            ],
            "instructions": [
                "Step 1",
                "Step 2"
            ],
            "cooking_tip": "Useful cooking tip"
        }
    ]
}

IMPORTANT:
- Return exactly 3 recipes.
- Return valid JSON only.
- Do not include Markdown or explanations outside the JSON.
- Vary difficulty and cooking times naturally across generations.
`;

    try {
        const ai = await getGeminiClient();

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
    console.log('Gemini failed. Trying Groq...', error.message);

    try {
        return await generateWithGroq(prompt);
    } catch (groqError) {
        console.error('Groq generation failed:', groqError.message);
        throw groqError;
    }
}
};


const generateIngredientAlternatives = async (
    recipeName,
    selectedIngredient,
    ingredients,
    instructions
) => {
    const prompt = `
You are SmartChef, an intelligent cooking assistant.

The user is preparing: ${recipeName}

Original recipe ingredients:
${ingredients.join(', ')}

Original cooking instructions:
${instructions.join('\n')}

The user wants to replace:
${selectedIngredient}

Suggest exactly 3 suitable ingredient alternatives.

For each alternative, provide:
- Ingredient name
- Short explanation of why it is a good substitute
- Updated cooking instructions using that alternative instead of the original ingredient

Keep the original recipe's cooking method and other ingredients unchanged wherever possible.
Make sure the updated instructions do not mention the original ingredient being replaced.

Return JSON in this format:
{
    "alternatives": [
        {
            "name": "Alternative name",
            "reason": "Reason for choosing it",
            "instructions": [
                "Step 1",
                "Step 2",
                "Step 3"
            ]
        }
    ]
}
`;

    try {
        const ai = await getGeminiClient();

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
        console.log(
            'Gemini failed for alternatives. Trying Groq...',
            error.message
        );

        return await generateWithGroq(prompt);
    }
};




const generateExploreRecipes = async (
    count = 6,
    type = 'home'
) => {

    const isExplore = type === 'explore';

    const recipeFields = isExplore
        ? `
- recipe_name
- description (maximum 15 words)
- category (Breakfast, Lunch, Dinner, Snacks, or Desserts)
- cooking_time_minutes (number)
- difficulty (Easy, Medium, or Hard)
`
        : `
- recipe_name
- description
- category (Breakfast, Lunch, Dinner, Snacks, or Desserts)
- cooking_time_minutes (number)
- difficulty (Easy, Medium, or Hard)
- servings (number)
- ingredients_list (array of objects with item and quantity)
- instructions (array of steps)
- cooking_tip
`;

    const prompt = `
You are SmartChef, an AI cooking assistant.

Generate exactly ${count} unique and delicious recipes.

RECIPE VARIETY:
- Include a variety of Breakfast, Lunch, Dinner, Snacks, and Desserts.
- Include recipes from different cuisines such as Indian, Italian, Chinese, Mexican, and other popular cuisines.
- Include both traditional and modern dishes.
- Avoid repeating recipes.
- Ensure the recipes are diverse and not limited to one cuisine.

RECIPE QUALITY:
- Keep recipes practical and suitable for home cooking.
- Use commonly available ingredients wherever possible.
- Provide realistic cooking times.
- Make every recipe distinct.

For each recipe, provide:
${recipeFields}

Return valid JSON in this format:
{
    "recipes": []
}

Return exactly ${count} recipes.
Return valid JSON only.
Do not include Markdown or explanations.
`;

    try {
        const ai = await getGeminiClient();

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
        console.log(
            'Gemini failed for Explore Recipes. Trying Groq...',
            error.message
        );

        return await generateWithGroq(prompt);
    }
};

const generateExploreRecipeDetails = async (recipeSummary) => {

    const prompt = `
You are SmartChef, an AI cooking assistant.

Generate a complete and practical recipe using the following recipe summary:

Recipe Name: ${recipeSummary.recipe_name}
Description: ${recipeSummary.description}
Category: ${recipeSummary.category}
Cooking Time: ${recipeSummary.cooking_time_minutes} minutes
Difficulty: ${recipeSummary.difficulty}

Generate the following details:
- servings (number)
- ingredients_list (array of objects containing item and quantity)
- instructions (array of clear step-by-step cooking instructions)
- cooking_tip (one useful cooking tip)

Important:
- Keep the original recipe name, description, category, cooking time, and difficulty.
- Make sure the ingredients and instructions match the selected recipe.
- Use realistic ingredient quantities.
- Keep the instructions clear and suitable for home cooking.

Return valid JSON in this format:
{
    "servings": 2,
    "ingredients_list": [
        {
            "item": "Rice",
            "quantity": "1 cup"
        }
    ],
    "instructions": [
        "Wash and prepare the ingredients.",
        "Cook the recipe until ready."
    ],
    "cooking_tip": "Add spices according to your taste."
}
`;

    try {
        const ai = await getGeminiClient();

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
        console.log(
            'Gemini failed for full recipe details. Trying Groq...',
            error.message
        );

        return await generateWithGroq(prompt);
    }
};

const generateExploreSearchRecipes = async (searchTerm) => {

    
const prompt = `
You are SmartChef, an AI cooking assistant.

Analyze this search term: "${searchTerm}".

First determine whether the search term is related to food, cooking, recipes, ingredients, or a recognizable dish.

Rules:
- If the search term is meaningless, random text, or unrelated to food and cooking, return an empty recipes array.
- Do not invent recipes for meaningless search terms.
- If the search term is a valid food-related query, generate up to 6 unique relevant recipes.
- Every generated recipe must genuinely match the search term.
- Include different variations where appropriate.
- Use practical recipes suitable for home cooking.
- Do not generate unrelated recipes.

For each recipe, provide:
- recipe_name
- description (maximum 15 words)
- category (Breakfast, Lunch, Dinner, Snacks, or Desserts)
- cooking_time_minutes (number)
- difficulty (Easy, Medium, or Hard)

Return valid JSON in this format:
{
    "recipes": []
}

Return between 0 and 6 recipes.
Return valid JSON only.
Do not include Markdown or explanations.
`;

    try {
        const ai = await getGeminiClient();

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
        console.log(
            'Gemini failed for Explore Search. Trying Groq...',
            error.message
        );

        return await generateWithGroq(prompt);
    }
};



module.exports = {getGeminiClient,generateRecipes,generateIngredientAlternatives,generateExploreRecipes,generateExploreRecipeDetails,generateExploreSearchRecipes};