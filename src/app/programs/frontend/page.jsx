'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import React from 'react';

const FrontendDevelopment = () => {
    const descriptionHTML = `
        Frontend Development Training in Noida involves creating the visual and interactive parts of a website that users see in their browsers. It focuses on building responsive, user-friendly interfaces using technologies like HTML for structure, CSS for design, and JavaScript for functionality. Through Frontend Development Training in Noida, learners gain the skills to ensure websites work smoothly across devices and browsers, providing a seamless user experience (UX) and an attractive user interface (UI). Trainees are also introduced to popular frameworks like 
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">React</a>, 
        <a href="https://vuejs.org" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Vue</a>, or 
        <a href="https://angular.dev" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Angular</a>, 
        which help speed up development. Good frontend development combines design and coding skills to bring digital experiences to life, making websites not only look good but also perform efficiently and intuitively. If you're looking to start or advance your career in web development, enrolling in Frontend Development Industrial Training in Noida is a practical and career-focused choice.
    `;

    return (
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Frontend Development Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                title="Frontend Development Overview"
                description={<div dangerouslySetInnerHTML={{ __html: descriptionHTML }} />}
            />
            <CoreTechnologies />
            <ProgramsWeOffer />
        </div>
    );
};

export default FrontendDevelopment;
