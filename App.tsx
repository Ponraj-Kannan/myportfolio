import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
// Fix: Import SectionType to properly type the state and handlers.
import { Section, SectionType } from './types.js';
import Welcome from './components/sections/Welcome.jsx';
import About from './components/sections/About.jsx';
import Experience from './components/sections/Experience.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Education from './components/sections/Education.jsx';

const App = () => {
    // Fix: Explicitly type state with SectionType to allow any valid section, resolving comparison errors.
    const [activeSection, setActiveSection] = useState<SectionType>(Section.WELCOME);
    const [openSections, setOpenSections] = useState<SectionType[]>([Section.WELCOME]);

    // Fix: Add SectionType to handler parameter for type safety.
    const handleSectionSelect = (section: SectionType) => {
        setActiveSection(section);
        if (!openSections.includes(section)) {
            setOpenSections([...openSections, section]);
        }
    };
    
    // Fix: Add SectionType to handler parameter for type safety.
    const handleCloseSection = (sectionToClose: SectionType) => {
        const newOpenSections = openSections.filter(sec => sec !== sectionToClose);
        setOpenSections(newOpenSections);

        if (activeSection === sectionToClose) {
            if (newOpenSections.length > 0) {
                setActiveSection(newOpenSections[newOpenSections.length - 1]);
            } else {
                setActiveSection(Section.WELCOME); // Fallback to welcome or another default
            }
        }
    }

    const renderSection = () => {
        if (!openSections.includes(activeSection) && openSections.length > 0) {
           // This case should ideally not be hit with proper state management
           // but as a fallback, set active to the last open one.
           setActiveSection(openSections[openSections.length-1]);
           return null;
        }

        switch (activeSection) {
            case Section.WELCOME:
                return <Welcome />;
            case Section.ABOUT:
                return <About />;
            case Section.EXPERIENCE:
                return <Experience />;
            case Section.SKILLS:
                return <Skills />;
            case Section.PROJECTS:
                return <Projects />;
            case Section.EDUCATION:
                return <Education />;
            default:
                 if(openSections.length === 0) return <Welcome />
                 return null;
        }
    };

    return (
        <div className="flex flex-col h-screen font-mono bg-[#1e1e1e] text-gray-300">
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} onSelect={handleSectionSelect} />
                <main className="flex-1 flex flex-col">
                    <Header 
                        openSections={openSections} 
                        activeSection={activeSection}
                        onSelect={handleSectionSelect}
                        onClose={handleCloseSection}
                    />
                    <div className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto bg-[#1e1e1e]">
                        {renderSection()}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default App;