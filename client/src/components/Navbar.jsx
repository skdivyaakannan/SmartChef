import { useState,useEffect } from 'react';
import { Link,NavLink,useLocation } from 'react-router-dom';
import {Heart,Menu,X,House,Compass,Info} from 'lucide-react';

const Navbar = () => {

  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  };

  if (menuOpen) {
    window.addEventListener('keydown', handleKeyDown);
  }

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [menuOpen]);

useEffect(() => {
  document.body.style.overflow = menuOpen ? 'hidden' : '';

  return () => {
    document.body.style.overflow = '';
  };
}, [menuOpen]);

 const navLinkClass = ({ isActive }) =>
  `group relative flex flex-row items-center gap-2 pb-2 font-['Inter'] text-[14px] font-medium no-underline transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#F28C28] focus-visible:outline-offset-4 ${
    isActive
      ? 'text-[#F28C28]'
      : 'text-[#AAB6C6] hover:text-[#F28C28]'
  }`;

  const iconClass =
    "shrink-0 transition-colors duration-300 group-hover:text-[#F28C28]";

  const mobileLinkClass =
    "flex items-center gap-3 font-['Inter'] text-base font-medium text-[#AAB6C6] no-underline transition-colors duration-300 hover:text-[#F28C28]";

  return (
    <nav className="relative flex items-center justify-between w-[1120px] max-w-[calc(100%-40px)] min-h-[72px] bg-[#101F33] border border-[#26364B] rounded-[12px] px-6 my-8 mx-auto transition-[background-color] duration-300 ease-[ease] max-[768px]:w-[calc(100%-24px)] max-[768px]:max-w-[calc(100%-24px)] max-[768px]:px-4 max-[768px]:my-4 max-[520px]:flex-row max-[520px]:h-[72px] max-[520px]:p-4">

      
      <Link
        to="/"
        className="flex items-center shrink-0"
        onClick={closeMenu}
      >
        <img
          src="/images/smartchef.png"
          alt="SmartChef"
          className="w-[150px] h-[60px] object-contain max-[768px]:w-[125px]"
        />
      </Link>

     
      <div className="flex items-center gap-8 max-[768px]:gap-[14px] max-[520px]:hidden">

       <NavLink to="/" end className={navLinkClass}>
  {({ isActive }) => (
    <>
      <House size={18} strokeWidth={1.8} className={iconClass} />
      Home

      <span
        className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#F28C28] transition-transform duration-300 origin-left ${
          isActive ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </>
  )}
</NavLink>

      <NavLink to="/explore" className={navLinkClass}>
  {({ isActive }) => (
    <>
      <Compass size={18} strokeWidth={1.8} className={iconClass} />
      Explore Recipes

      <span
        className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#F28C28] transition-transform duration-300 origin-left ${
          isActive ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </>
  )}
</NavLink>

        <NavLink to="/favorites" className={navLinkClass}>
  {({ isActive }) => (
    <>
      <Heart size={18} strokeWidth={1.8} className={iconClass} />
      Favorites

      <span
        className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#F28C28] transition-transform duration-300 origin-left ${
          isActive ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </>
  )}
</NavLink>

        <Link
  to="/#about"
  className={`${navLinkClass({
    isActive: location.pathname === '/' && location.hash === '#about'
  })} relative`}
>
  <Info size={18} strokeWidth={1.8} className={iconClass} />
  About

  <span
    className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#F28C28] transition-transform duration-300 origin-left ${
      location.pathname === '/' && location.hash === '#about'
        ? 'scale-x-100'
        : 'scale-x-0'
    }`}
  />
</Link>

      </div>

      
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        className="hidden max-[520px]:flex items-center justify-center w-10 h-10 text-[#F5F7FA] bg-transparent border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28C28] rounded-md"
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>

      
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={closeMenu}
        className={`hidden max-[520px]:block fixed inset-0 z-[100] bg-black/60 border-none transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />

      
      <div
        aria-hidden={!menuOpen}
        className={`hidden max-[520px]:flex fixed top-0 right-0 z-[101] w-[280px] max-w-[85vw] h-dvh flex-col bg-[#101F33] border-l border-[#26364B] shadow-2xl p-6 transition-transform duration-300 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >

        
        <div className="flex items-center justify-between mb-10">
          <span className="font-['Playfair_Display'] text-xl font-bold text-[#F5F7FA]">
            Menu
          </span>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex items-center justify-center w-9 h-9 text-[#F5F7FA] bg-transparent border-none cursor-pointer hover:text-[#F28C28]"
          >
            <X size={25} />
          </button>
        </div>

        
        <div className="flex flex-col gap-7">

  <NavLink
  to="/"
  end
  onClick={closeMenu}
  className={({ isActive }) =>
    `${mobileLinkClass} ${
      isActive ? 'text-[#F28C28]' : ''
    }`
  }
>
  <House size={19} strokeWidth={1.8} />
  Home
</NavLink>

          <NavLink
  to="/explore"
  onClick={closeMenu}
  className={({ isActive }) =>
    `${mobileLinkClass} ${
      isActive ? 'text-[#F28C28]' : ''
    }`
  }
>
  <Compass size={19} strokeWidth={1.8} />
  Explore Recipes
</NavLink>

          <NavLink
  to="/favorites"
  onClick={closeMenu}
  className={({ isActive }) =>
    `${mobileLinkClass} ${
      isActive ? 'text-[#F28C28]' : ''
    }`
  }
>
  <Heart size={19} strokeWidth={1.8} />
  Favorites
</NavLink>

          <Link
  to="/#about"
  onClick={closeMenu}
  className={`${mobileLinkClass} ${
    location.pathname === '/' && location.hash === '#about'
      ? 'text-[#F28C28]'
      : ''
  }`}
>
  <Info size={19} strokeWidth={1.8} />
  About
</Link>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;
