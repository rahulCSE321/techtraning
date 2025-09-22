'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import React from 'react';
import Head from 'next/head';

const BackendDevelopment = () => {
    const descriptionHTML = `
        Backend Development involves building and maintaining the server-side logic, databases, and application infrastructure that power websites and web applications. It focuses on creating robust APIs, managing data storage, and ensuring secure communication between the server and frontend. Backend developers work with technologies like 
        <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Node.js</a>, 
        Python (<a href="https://www.djangoproject.com" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Django</a>/<a href="https://flask.palletsprojects.com" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Flask</a>), 
        <a href="https://spring.io" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Java (Spring)</a>, and 
        <a href="https://rubyonrails.org" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Ruby on Rails</a> 
        to handle business logic, database operations, and server configuration. They ensure applications are scalable, performant, and secure, while implementing features like user authentication, data processing, and server optimization. Good backend development combines strong programming skills with system architecture knowledge to create efficient, reliable systems that support seamless frontend experiences. If you're looking to master these skills, Backend Development Industrial Training in Noida offers practical, industry-focused learning to help you become a job-ready backend developer.
    `;

    return (
        <>
            <div>
                <ProgramBanner>
                    <h1 className="text-white text-center">Backend Development Industrial Training in Noida</h1>
                </ProgramBanner>
                <ProgramOverview
                    description={<div dangerouslySetInnerHTML={{ __html: descriptionHTML }} />}
                />
                <CoreTechnologies />
                <ProgramsWeOffer />
            </div>
        </>
    );
};

export default BackendDevelopment;
