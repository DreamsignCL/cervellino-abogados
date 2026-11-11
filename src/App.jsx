import { useLocation } from 'react-router-dom';
import Header from './assets/components/Header';
import HeaderAdvisoryInItaly from './assets/components/HeaderAdvisoryInItaly';
import RoutesMap from "./RoutesMap";
import Footer from './assets/components/Footer';
import FooterAdvisoryInItaly from './assets/components/FooterAdvisoryInItaly';
import WhatsAppFloatButton from './assets/components/WhatsAppFloatButton';

function App() {
  const location = useLocation();

  const isAdmin = location.pathname === '/ciudadania-italiana';

  return (
    <>
      {isAdmin ? <HeaderAdvisoryInItaly /> : <Header />}

      <RoutesMap />

      {isAdmin ? <FooterAdvisoryInItaly /> : <Footer />}

      <WhatsAppFloatButton />
    </>
  );
}

export default App
