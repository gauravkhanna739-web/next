import { useState } from 'react';
import { PageRoute, ServiceId } from './data/siteData';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { FaqPage } from './components/FaqPage';
import { BlogPage } from './components/BlogPage';
import { Footer } from './components/Footer';
import { MobileCallBar } from './components/MobileCallBar';
import { WhatsAppChatbot } from './components/WhatsAppChatbot';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedService, setSelectedService] = useState<ServiceId | undefined>(undefined);
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(undefined);
  const [chatOpen, setChatOpen] = useState(false);

  const handleNavigate = (page: PageRoute, serviceId?: ServiceId, articleId?: string) => {
    setActivePage(page);
    setSelectedService(serviceId);
    setSelectedArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMobileBookClick = () => {
    setChatOpen(false);
    if (activePage !== 'home' && activePage !== 'services') {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById('book-service')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById('book-service')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FB] text-[#0F1F33]">
      <Navbar activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      <div className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'services' && <ServicesPage initialService={selectedService} />}
        {activePage === 'faq' && <FaqPage />}
        {activePage === 'blog' && (
          <BlogPage initialArticleId={selectedArticleId} onNavigate={handleNavigate} />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppChatbot isOpen={chatOpen} onOpenChange={setChatOpen} />
      <MobileCallBar
        onBookClick={handleMobileBookClick}
        onChatClick={() => setChatOpen((prev) => !prev)}
      />
    </div>
  );
}
