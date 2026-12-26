import {ChefHat , Sparkles, ListChecks, ArrowLeftRight} from 'lucide-react';

const About = () => {
  
return (
  <section
    className="w-[calc(100%-48px)] max-w-[1120px] mx-auto mt-20 mb-16 text-center max-[600px]:mt-[55px] max-[600px]:mb-[45px]"
    id="about"
  >
  <h2 className="flex items-center justify-center gap-3 font-['Playfair_Display'] text-[32px] font-bold leading-[40px] text-[#F5F7FA] max-[600px]:text-[28px]">
  <ChefHat
    size={30}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  About SmartChef
</h2>

    <p className="max-w-[850px] mt-4 mx-auto font-['Inter'] text-[16px] leading-6 text-[#AAB6C6] max-[600px]:text-[14px] max-[600px]:leading-[23px]">
      SmartChef helps you turn everyday ingredients into delicious recipes.
      Simply enter what you have in your kitchen and let AI suggest meals
      you can prepare.
    </p>

    <div className="grid grid-cols-3 gap-6 mt-10 max-[900px]:grid-cols-2 max-[900px]:gap-5 max-[600px]:grid-cols-1 max-[600px]:gap-[18px] max-[600px]:mt-[30px]">

      <div className="group relative min-h-[180px] px-7 py-8 bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] rounded-2xl text-left overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-[350ms] ease-in-out before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-1 before:bg-[#F28C28] before:transition-[width] before:duration-[350ms] before:ease-in-out hover:-translate-y-2 hover:border-[#F28C28] hover:bg-[linear-gradient(145deg,#1A304A,#15263C)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:before:w-full max-[600px]:min-h-0 max-[600px]:px-[22px] max-[600px]:py-[26px] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:before:transition-none">
        <h3 className="flex items-center gap-2 font-['Inter'] text-[18px] font-semibold text-[#F5F7FA] m-0 transition-colors duration-300 ease-in-out group-hover:text-[#FFAA4C] max-[600px]:text-[17px] motion-reduce:transition-none">
  <Sparkles
    size={22}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  AI-Powered Recipes
</h3>
        <p className="mt-3 font-['Inter'] text-[14px] leading-[22px] text-[#AAB6C6] transition-colors duration-300 ease-in-out group-hover:text-[#D3DCE8] motion-reduce:transition-none">
          Discover delicious recipes based on the ingredients you already have.
        </p>
      </div>

      <div className="group relative min-h-[180px] px-7 py-8 bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] rounded-2xl text-left overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-[350ms] ease-in-out before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-1 before:bg-[#F28C28] before:transition-[width] before:duration-[350ms] before:ease-in-out hover:-translate-y-2 hover:border-[#F28C28] hover:bg-[linear-gradient(145deg,#1A304A,#15263C)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:before:w-full max-[600px]:min-h-0 max-[600px]:px-[22px] max-[600px]:py-[26px] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:before:transition-none">
       <h3 className="flex items-center gap-2 font-['Inter'] text-[18px] font-semibold text-[#F5F7FA] m-0 transition-colors duration-300 ease-in-out group-hover:text-[#FFAA4C] max-[600px]:text-[17px] motion-reduce:transition-none">
      <ListChecks
      size={22}
      strokeWidth={2}
      className="shrink-0 text-[#F28C28]"
  />
  Simple Cooking Steps
</h3>
        <p className="mt-3 font-['Inter'] text-[14px] leading-[22px] text-[#AAB6C6] transition-colors duration-300 ease-in-out group-hover:text-[#D3DCE8] motion-reduce:transition-none">
          Follow easy instructions to prepare your favorite meals.
        </p>
      </div>

      <div className="group relative min-h-[180px] px-7 py-8 bg-[linear-gradient(145deg,#14243A,#101F33)] border border-[#35445A] rounded-2xl text-left overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-[350ms] ease-in-out before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-1 before:bg-[#F28C28] before:transition-[width] before:duration-[350ms] before:ease-in-out hover:-translate-y-2 hover:border-[#F28C28] hover:bg-[linear-gradient(145deg,#1A304A,#15263C)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:before:w-full max-[600px]:min-h-0 max-[600px]:px-[22px] max-[600px]:py-[26px] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:before:transition-none">
       <h3 className="flex items-center gap-2 font-['Inter'] text-[18px] font-semibold text-[#F5F7FA] m-0 transition-colors duration-300 ease-in-out group-hover:text-[#FFAA4C] max-[600px]:text-[17px] motion-reduce:transition-none">
  <ArrowLeftRight
    size={22}
    strokeWidth={2}
    className="shrink-0 text-[#F28C28]"
  />
  Smart Ingredient Swaps
</h3>
        <p className="mt-3 font-['Inter'] text-[14px] leading-[22px] text-[#AAB6C6] transition-colors duration-300 ease-in-out group-hover:text-[#D3DCE8] motion-reduce:transition-none">
          Find suitable alternatives when you are missing an ingredient.
        </p>
      </div>

    </div>
  </section>
);

};

export default About;