import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import Results from './pages/Results';
import RecipeDetails from './pages/RecipeDetails';
import IngredientAlternatives from './pages/IngredientAlternatives';
import Favorites from './pages/Favorites';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ExploreRecipes from './pages/ExploreRecipes';


const ScrollToSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace('#', '');

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    }
  }, [location]);

  return null;
};


const App = () => {
  return (
    <BrowserRouter>
    <ScrollToSection/>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/results' element={<Results/>}/>
      <Route path='/recipe-details' element={<RecipeDetails/>}/>
      <Route path='/recipe-alternatives' element={<IngredientAlternatives/>}/>
      <Route path='/favorites' element={<Favorites/>}/>
      <Route path='/explore' element={<ExploreRecipes/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App