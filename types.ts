export const Section = Object.freeze({
    WELCOME: 'welcome.md',
    ABOUT: 'about.html',
    EXPERIENCE: 'experience.jsx',
    SKILLS: 'skills.js',
    PROJECTS: 'projects.json',
    EDUCATION: 'education.c'
});

// Fix: Define a union type for all possible section values to be used for typing state and props.
export type SectionType = typeof Section[keyof typeof Section];
