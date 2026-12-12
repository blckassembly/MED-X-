import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductFamilySection from './components/ProductFamilySection';
import ProblemContrastSection from './components/ProblemContrastSection';
import TechnologySection from './components/TechnologySection';
import DesignSection from './components/DesignSection';
import ApplicationsSection from './components/ApplicationsSection';
import RequestInfoSection from './components/RequestInfoSection';
import Footer from './components/Footer';
import HardwareDetailDrawer from './components/HardwareDetailDrawer';
import RequestInfoModal from './components/RequestInfoModal';
import type { HardwareModel } from './data/medxData';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<HardwareModel | null>(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [preselectedModel, setPreselectedModel] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (modelName?: string) => {
    setSelectedModel(null);
    setPreselectedModel(modelName);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0C0C0C]">
      <Header onOpenInquiry={handleOpenInquiry} />

      <main>
        <HeroSection />
        <ProductFamilySection onSelectModel={setSelectedModel} />
        <ProblemContrastSection />
        <TechnologySection />
        <DesignSection />
        <ApplicationsSection onSelectModel={setSelectedModel} />
        <RequestInfoSection />
      </main>

      <Footer />

      <HardwareDetailDrawer
        model={selectedModel}
        onClose={() => setSelectedModel(null)}
        onRequestDossier={(modelName) => handleOpenInquiry(modelName)}
      />

      <RequestInfoModal
        isOpen={inquiryModalOpen}
        preselectedModel={preselectedModel}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
