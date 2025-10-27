import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileSidebar from './components/MobileSidebar';

function App() {
  return (
    <div className="drawer min-h-screen flex flex-col">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        <Header />
        <main className="flex-grow">
          <Outlet /> {/* Pages render here */}
        </main>
        <Footer />
      </div>
      <MobileSidebar /> {/* Mobile slide-out menu */}
    </div>
  );
}

export default App;