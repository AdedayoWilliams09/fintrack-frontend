// FILE: frontend/src/components/layout/RootLayout.jsx

import { Outlet } from 'react-router-dom';
import ScrollToTop from '../common/ScrollToTop';

const RootLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Outlet /> {/* Renders the active child route page */}
    </>
  );
};

export default RootLayout;