import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SeoHead from '../components/SeoHead';

export default function MainLayout() {
  return (
    <>
      <SeoHead />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}