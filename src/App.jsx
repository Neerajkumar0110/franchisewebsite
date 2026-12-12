import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

// Home loads with the first paint; every other page is its own chunk.
const About = lazy(() => import('./pages/About'));
const ClcOne = lazy(() => import('./pages/ClcOne'));
const FranchiseX = lazy(() => import('./pages/FranchiseX'));
const Features = lazy(() => import('./pages/Features'));
const Screenshots = lazy(() => import('./pages/Screenshots'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="clc-one" element={<ClcOne />} />
        <Route path="franchisex" element={<FranchiseX />} />
        <Route path="features" element={<Features />} />
        <Route path="screenshots" element={<Screenshots />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-and-conditions" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
