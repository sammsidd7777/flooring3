import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CarpetAssistant } from '../components/CarpetAssistant';
import { FloatingContact } from '../components/FloatingContact';
import { FloatingLocation } from '../components/FloatingLocation';

export function RootLayout() {
  return (
    <div className="app-shell editorial-site">
      <Navbar />
      <Outlet />
      <Footer />
      <CarpetAssistant />
      <FloatingContact />
      <FloatingLocation />
    </div>
  );
}
