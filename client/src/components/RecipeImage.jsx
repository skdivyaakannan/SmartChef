import { useEffect, useState } from 'react';

const imageCache = new Map();
const pendingRequests = new Map();

const PLACEHOLDER_IMAGE = '/images/recipe-placeholder.png';

let rateLimitUntil = 0;

const fetchRecipeImage = async (recipeName) => {
    const query = recipeName.trim().toLowerCase();

    
    if (imageCache.has(query)) {
        return imageCache.get(query);
    }

    
    if (pendingRequests.has(query)) {
        return pendingRequests.get(query);
    }

    
    if (Date.now() < rateLimitUntil) {
        imageCache.set(query, PLACEHOLDER_IMAGE);
        return PLACEHOLDER_IMAGE;
    }

    const request = (async () => {
        try {
            const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

            if (!accessKey) {
                throw new Error('Unsplash access key is missing.');
            }

            const response = await fetch(
                `https://api.unsplash.com/search/photos?query=${encodeURIComponent(recipeName + ' food')}&per_page=1`,
                {
                    headers: {
                        Authorization: `Client-ID ${accessKey}`
                    }
                }
            );

            if (!response.ok) {
                const errorText = await response.text();

                
                if (
                    response.status === 429 ||
                    (response.status === 403 &&
                        errorText.toLowerCase().includes('rate limit'))
                ) {
                    rateLimitUntil = Date.now() + 60 * 60 * 1000;

                    console.warn(
                        'Unsplash hourly limit exceeded. Using placeholder images for now.'
                    );
                }

                throw new Error(
                    `Unsplash error: ${response.status} - ${errorText}`
                );
            }

            const data = await response.json();

            const imageUrl =
                data.results?.[0]?.urls?.small || PLACEHOLDER_IMAGE;

            
            imageCache.set(query, imageUrl);

            return imageUrl;

        } catch (error) {
            console.error('Recipe image error:', error);

            
            imageCache.set(query, PLACEHOLDER_IMAGE);

            return PLACEHOLDER_IMAGE;

        } finally {
            pendingRequests.delete(query);
        }
    })();

    pendingRequests.set(query, request);

    return request;
};

const RecipeImage = ({ recipeName, className }) => {
    const [imageUrl, setImageUrl] = useState(
        () =>
            imageCache.get(recipeName?.trim().toLowerCase()) || ''
    );

    useEffect(() => {
        let cancelled = false;

        const loadImage = async () => {
            if (!recipeName?.trim()) {
                setImageUrl('');
                return;
            }

            const query = recipeName.trim().toLowerCase();

            const cachedUrl = imageCache.get(query);

            if (cachedUrl) {
                setImageUrl(cachedUrl);
                return;
            }

            setImageUrl('');

            const url = await fetchRecipeImage(recipeName);

            if (!cancelled) {
                setImageUrl(url);
            }
        };

        loadImage();

        return () => {
            cancelled = true;
        };
    }, [recipeName]);

    return (
        <div className={className}>
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={recipeName}
                    loading="lazy"
                    className="w-full h-full object-cover block rounded-xl transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
            )}
        </div>
    );
};

export default RecipeImage;

