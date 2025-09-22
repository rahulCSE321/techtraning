'use client';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import CourseDuration from '@/app/components/CourseDuration';
import FAQSection from '@/app/components/FAQSection';

import TrainingProgram from '@/app/components/TrainingProgram';
import WhoShouldAttend from '@/app/components/WhoShouldAttend';
import WhyLearn from '@/app/components/WhyLearn';
import React from 'react';
import CourseCurriculum from '@/app/components/CourseCurriculum';
import TechBenefits from '@/app/components/TechBenefits';
import Head from 'next/head';


const ReactProgram = () => {
    return (
        <>
       
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">React.js Industrial Training In Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                
                description="Want to start web development or enhance your existing skills? React.js is one of the most in-demand technologies today, known for building modern, responsive, and dynamic web applications. Our React.js Industrial Training in Noida is tailored for students, fresh graduates, and working professionals who are eager to master this powerful JavaScript library.Through React.js Industrial Training in Noida, you'll gain hands-on experience in building real-world applications, understanding component-based architecture, and working with state management and routing. This training helps you build a strong foundation in React and positions you competitively in the fast-paced tech industry.Whether you're beginning your journey in web development or aiming to upgrade your front-end skills, React.js Industrial Training in Noida provides the practical knowledge and mentorship needed to succeed."
            />
            <WhyLearn title="Why Learn React JS?" subtitle="React JS – Powering Modern Web Interfaces." description="React JS, a child of Facebook, is an extremely popular library to design an interactive user interface. With its flexibility, great performance, and community support, the skill is absolutely important to possess for web developers." />
            <TechBenefits />
            <CourseCurriculum />
            <TrainingProgram title="React JS" />
            <WhoShouldAttend />
            <CourseDuration title="React JS"
                description="React JS is a must-have skill for web developers, and our training program provides the perfect platform to master it. With expert guidance and practical experience, you’ll be well-prepared to work in the tech industry or pursue freelance opportunities." />
            <FAQSection title="React JS" />
        </div>
        </>
    );
};

export default ReactProgram;