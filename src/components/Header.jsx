import React from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation

function Header() {
  const location = useLocation(); 
  const isHomePage = location.pathname === '/';

  // Define navbar classes based on page
  const navClasses = isHomePage
    ? "navbar sticky top-0 z-50 text-white bg-transparent absolute" 
    : "navbar sticky top-0 z-50 bg-base-100 shadow-sm";

  return (
    <div className={navClasses}>
      <div className="container mx-auto px-4">
        <div className="flex-none lg:hidden">
          <label htmlFor="my-drawer-3" aria-label="open sidebar" className="btn btn-square btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </label>
        </div>

            <div className="navbar bg-base-300 rounded-box">
                    <div className="flex-1 px-2 lg:flex-none">
                        <Link to="/"className="btn btn-glass">Ahamed Sagor </Link>
                         </div>
                    <div className="flex flex-1 justify-end px-2">
                    <div className="flex items-stretch">
      <li><Link to="/about" className="btn btn-glass">About Me</Link></li>
      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-glass">See More</div>
        
        <div className="flex-none hidden lg:block">
        <ul
          tabIndex={0}
          className="menu dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-52 p-2 shadow">
          <li><Link to="/" className="text-inherit hover:text-opacity-80">Home</Link></li>
            <li><Link to="/about" className="text-inherit hover:text-opacity-80">About</Link></li>
            <li><Link to="/projects" className="text-inherit hover:text-opacity-80">Projects</Link></li>
            <li><Link to="/contact" className="text-inherit hover:text-opacity-80">Contact</Link></li>
        </ul>
        </div>
      </div>
    </div>
  </div>
</div>
</div>
</div>
  );
}

export default Header;