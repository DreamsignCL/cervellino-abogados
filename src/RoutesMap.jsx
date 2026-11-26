import { Routes, Route, useLocation } from 'react-router-dom';
import useGtagConversion from './hooks/useGtagConversion';
import Seo from './seo/Seo';
import seoPages from './seo/pages';

import HomePage from './pages/HomePage';
import LegalCounselPage from './pages/LegalCounselPage';
import PracticeAreasPage from './pages/PracticeAreasPage';
import LegalSolutionsPage from './pages/LegalSolutionsPage';
import ContactPage from './pages/ContactPage';
import InternationalLawPage from './pages/InternationalLawPage';
import InternationalCommercePage from './pages/InternationalCommercePage';
import MineAdvisoryPage from './pages/MineAdvisoryPage';
import RealEstatePage from './pages/RealEstatePage';

import InternationalPrivateLawPage from './pages/InternationalPrivateLawPage';
import InheritanceProceduresPage from './pages/InheritanceProceduresPage';
import DementiaInterdictionPage from './pages/DementiaInterdictionPage';
import RealEstateOwnershipPage from './pages/RealEstateOwnershipPage';
import CompliancePage from './pages/CompliancePage';
import SpainConsultingPage from './pages/SpainConsultingPage';
import UsaConsultingPage from './pages/UsaConsultingPage';
import ItalianCitizenshipPage from './pages/ItalianCitizenshipPage';
import AdvisoryInBrasilPortugalPage from './pages/AdvisoryInBrasilPortugalPage';
//import DubaiConsultingPage from './pages/DubaiConsultingPage';
import LegalAdviceElderyPage from './pages/LegalAdviceElderyPage';
import RedirectWhatsappPage from './pages/RedirectWhatsappPage';
import CorporateAdvisoryPage from './pages/CorporateAdvisoryPage';
import AdvisoryInItalyPage from './pages/AdvisoryInItalyPage';
import PersonalDataProtectionPage from './pages/PersonalDataProtectionPage';
import LaborLawConsultancyPage from './pages/LaborLawConsultancyPage';
import ChileAndItalyBusiness from './pages/ChileAndItalyBusiness';

function RoutesMap() {
  useGtagConversion();
  const location = useLocation();
  const page = seoPages[location.pathname] || seoPages['/'];
  
  return (
    <>
      <Seo page={page} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quienes-somos" element={<LegalCounselPage />} />
        <Route path="/areas-de-practica" element={<PracticeAreasPage />} />
        <Route path="/soluciones-legales" element={<LegalSolutionsPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/derecho-internacional-privado-y-litigio-internacional" element={<InternationalLawPage />} />
        <Route path="/comercio-internacional-internacionalizacion-contratos-internacionales-y-busqueda-de-inversiones" element={<InternationalCommercePage />} />
        <Route path="/asesoria-corporativa" element={<CorporateAdvisoryPage />} />
        <Route path="/asesoria-legal-en-derecho-inmobiliario-y-urbanistico" element={<RealEstatePage />} />
        <Route path="/derecho-internacional-privado-negocios-y-litigio-internacional" element={<InternationalPrivateLawPage />} />
        <Route path="/tramites-por-herencia-sucesiones-testamentos-y-particiones" element={<InheritanceProceduresPage />} />
        <Route path="/interdiccion-por-demencias" element={<DementiaInterdictionPage />} />
        <Route path="/copropiedad-inmobiliaria" element={<RealEstateOwnershipPage />} />
        <Route path="/compliance-3" element={<CompliancePage />} />
        <Route path="/asesoria-en-espana" element={<SpainConsultingPage />} />
        <Route path="/asesoria-en-estados-unidos" element={<UsaConsultingPage />} />
        <Route path="/reconocimiento-de-ciudadania-italiana" element={<ItalianCitizenshipPage />} />
        <Route path="/asesoria-legal-en-brasil-y-portugal" element={<AdvisoryInBrasilPortugalPage />} />
        {/*<Route path="/asesoria-en-dubai" element={<DubaiConsultingPage />} />*/}
        <Route path="/asesoria-legal-a-personas-mayores-y-familias" element={<LegalAdviceElderyPage />} />
        {/* <Route path="/asesoria-en-italia" element={<AdvisoryInItalyPage />} /> */}
        <Route path="/ciudadania-italiana" element={<AdvisoryInItalyPage />} />
        <Route path="/compliance-ley-proteccion-de-datos-personales" element={<PersonalDataProtectionPage />} />
        <Route path="/asesoria-laboral" element={<LaborLawConsultancyPage />} />
        <Route path="/asesoria-derecho-minero" element={<MineAdvisoryPage />} />
        <Route path="/asuntos-legales-entre-chile-italia" element={<ChileAndItalyBusiness />} />
        <Route path="/redirect" element={<RedirectWhatsappPage />} />
      </Routes>
    </>
  );
}

export default RoutesMap;
