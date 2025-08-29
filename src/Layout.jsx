import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const Layout = () => {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-theme(spacing.24))]"> {/* Ensures main content takes up remaining height */}
        <Outlet />
      </main>
  <Footer />
  <BackToTop />
    </>
  );
};
export default Layout;