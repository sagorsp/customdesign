import React from 'react';
import { Link } from 'react-router-dom';

// Helper function to close the drawer
const closeDrawer = () => {
  const checkbox = document.getElementById('my-drawer-3');
  if (checkbox) {
    checkbox.checked = false;
  }
};

function MobileSidebar() {
  return (
    <div className="drawer-side z-50">
      <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
      <ul className="menu p-4 w-80 min-h-full bg-base-200 font-medium">
        {/* Sidebar content here */}
        <li className="mb-2 text-lg font-bold font-heading px-4">Menu</li>
        <li><Link to="/" onClick={closeDrawer}>Home</Link></li>
        <li><Link to="/about" onClick={closeDrawer}>About</Link></li>
        <li><Link to="/projects" onClick={closeDrawer}>Projects</Link></li>
        <li><Link to="/contact" onClick={closeDrawer}>Contact</Link></li>
      </ul>
    </div>
  );
}

export default MobileSidebar;