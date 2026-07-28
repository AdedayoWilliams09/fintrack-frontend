// FILE: frontend/src/components/layout/Layout.jsx

import Header from './Header';
import Footer from './Footer';

/**
 *  Layout Component
 * 
 *  Child Explanation:
 * "This is like the frame of a picture. It holds everything together.
 * The Header goes on top, the content goes in the middle, and the Footer goes at the bottom."
 * 
 *  Technical Explanation:
 * "This layout component provides a consistent wrapper for all public pages.
 * It accepts children and renders them between the Header and Footer."
 */
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;