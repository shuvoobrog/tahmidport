
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import SpecialMoments from './components/SpecialMoments';
import Research from './components/Research';
import Achievements from './components/Achievements';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import AIAssistant from './components/AIAssistant';
import { fetchPortfolioData } from './services/firebaseService';

const defaultData = {
  settings: {
    showAI: true
  },
  adminSettings: {
    password: "Shuvoo@329"
  },
  hero: { 
    greeting: "Hello, I'm", 
    name: "Shuvo Khan", 
    role: "CSE Graduate | Passionate Developer", 
    availabilityText: "Available for Freelance & Full-time",
    profileImage: "https://i.ibb.co.com/TMBx543K/481060102-2738135893062261-846240914324668483-n.jpg",
    profileImageSize: 128,
    textColor: "#ffffff",
    accentColor: "#3b82f6",
    fontEffectEnabled: true,
    fontShadowEnabled: true
  },
  navbar: { brandName: "Shuvoo Khan", resumeLink: "#" },
  about: { 
    heading: "Crafting Digital Solutions from EUB.",
    bio1: "Computer Science and Engineering graduate from European University of Bangladesh.", 
    bio2: "Passionate about building modern web applications with cutting-edge technologies.", 
    stats: [
      {label: "Graduation", value: "2025", size: "large"}, 
      {label: "Field", value: "CSE", size: "medium"},
      {label: "Experience", value: "Graduate", size: "medium"}
    ]
  },
  projects: [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A high-performance personal portfolio built with React and Tailwind CSS.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      category: "Web App",
      link: "#",
      frameStyle: "browser"
    }
  ],
  projectsWidth: 320,
  projectsHeight: 150,
  skills: [
    { name: "React", iconType: "svg", icon: "M12 2L2 7l10 5 10-5-10-5z" }
  ],
  skillsCardWidth: 160,
  skillsCardHeight: 160,
  skillsIconSize: 48,
  achievements: [
    {
      id: 1,
      title: "B.Sc in CSE",
      description: "European University of Bangladesh",
      image: "https://images.unsplash.com/photo-1523050335102-c22ad47bb184?q=80&w=2070&auto=format&fit=crop"
    }
  ],
  achievementsWidth: 280,
  achievementsHeight: 210,
  moments: [
    {
      id: 1,
      title: "Campus Life",
      description: "Memories from EUB",
      image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop"
    }
  ],
  momentsWidth: 280,
  momentsHeight: 210,
  research: {
    subtitle: "Scientific Work",
    items: [
      {
        id: 1,
        title: "Optimizing Web Performance in Modern Frameworks",
        imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=1974&auto=format&fit=crop",
        paperLink: "https://scholar.google.com"
      }
    ],
    imageWidth: 700,
    imageHeight: 450
  },
  theme: { primary: "#3b82f6", mode: "dark" },
  footer: { 
    heading: "Let's build something extraordinary together.", 
    subtext: "Whether you have a project in mind or just want to say hi, my inbox is always open!", 
    email: "shuvookhan24@gmail.com", 
    whatsapp: "+880 1540-594034", 
    whatsappLink: "https://wa.me/8801540594034",
    copyright: "© 2024 Shuvo Khan. All Rights Reserved.",
    socials: { github: "#", linkedin: "#", facebook: "https://www.facebook.com/Mrsk0" },
    textColor: "#ffffff",
    accentColor: "#3b82f6",
    bottomLine: "Engineering Excellence • EUB 2025"
  }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [siteData, setSiteData] = useState<any>(defaultData);

  const loadData = useCallback(async () => {
    try {
      const data = await fetchPortfolioData();
      if (data) {
        setSiteData((prev: any) => ({
          ...defaultData,
          ...data,
          settings: { ...defaultData.settings, ...(data.settings || {}) },
          adminSettings: { ...defaultData.adminSettings, ...(data.adminSettings || {}) },
          navbar: { ...defaultData.navbar, ...data.navbar },
          hero: { ...defaultData.hero, ...data.hero },
          about: { ...defaultData.about, ...data.about },
          theme: { ...defaultData.theme, ...data.theme },
          footer: { ...defaultData.footer, ...data.footer },
          achievements: data.achievements || defaultData.achievements,
          moments: data.moments || defaultData.moments,
          research: { 
            ...defaultData.research, 
            ...(data.research || {}),
            items: data.research?.items || defaultData.research.items,
            subtitle: data.research?.subtitle || defaultData.research.subtitle
          }
        }));
      }
    } catch (err) {
      console.error("Data Load Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleRouting = () => {
      const hash = window.location.hash;
      if (hash.includes('/admin')) {
        setCurrentView('admin');
      } else {
        setCurrentView('public');
      }
    };

    handleRouting();
    loadData();
    window.addEventListener('hashchange', handleRouting);
    return () => window.removeEventListener('hashchange', handleRouting);
  }, [loadData]);

  useEffect(() => {
    if (siteData?.theme?.primary) {
      document.documentElement.style.setProperty('--primary-accent', siteData.theme.primary);
    }
    if (siteData?.theme?.mode === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [siteData]);

  const renderPublicView = () => (
    <div className="min-h-screen selection:bg-accent selection:text-white transition-colors duration-500">
      <Navbar content={siteData?.navbar} />
      <main>
        <Hero content={siteData?.hero} />
        <About content={siteData?.about} />
        <Skills 
          skills={siteData?.skills || []} 
          cardWidth={siteData?.skillsCardWidth}
          cardHeight={siteData?.skillsCardHeight}
          iconSize={siteData?.skillsIconSize}
          colors={siteData?.skillsColors} 
        />
        <Projects 
          projects={siteData?.projects || []} 
          cardWidth={siteData?.projectsWidth}
          cardHeight={siteData?.projectsHeight}
          colors={siteData?.projectsColors} 
        />
        <SpecialMoments 
          moments={siteData?.moments || []} 
          cardWidth={siteData?.momentsWidth}
          cardHeight={siteData?.momentsHeight}
          colors={siteData?.momentsColors} 
        />
        <Research content={siteData?.research} />
        <Achievements 
          achievements={siteData?.achievements || []} 
          cardWidth={siteData?.achievementsWidth}
          cardHeight={siteData?.achievementsHeight}
          colors={siteData?.achievementsColors} 
        />
      </main>
      <Footer 
        content={siteData?.footer} 
        onAdminClick={() => {
          window.location.hash = '#/admin';
          setCurrentView('admin');
        }} 
      />
      {siteData?.settings?.showAI !== false && <AIAssistant />}
    </div>
  );

  if (currentView === 'admin') {
    if (!isLoggedIn) {
      return (
        <AdminLogin 
          onLogin={() => setIsLoggedIn(true)} 
          onCancel={() => { 
            window.location.hash = ''; 
            setCurrentView('public'); 
          }} 
          storedPassword={siteData.adminSettings?.password}
        />
      );
    }
    return (
      <AdminDashboard 
        siteData={siteData} 
        setSiteData={setSiteData} 
        onLogout={() => { 
          setIsLoggedIn(false); 
          window.location.hash = ''; 
          setCurrentView('public'); 
        }} 
      />
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-black text-[10px] uppercase tracking-widest">Waking up Servers...</p>
        </div>
      </div>
    );
  }

  return renderPublicView();
};

export default App;
