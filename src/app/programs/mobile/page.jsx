'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import PageHeader from '@/app/components/PageHeader';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import WhatAppsLogo from '@/app/components/WhatAppsLogo';
import Head from 'next/head';   
import React from 'react';



const MobileDevelopment = () => {
    return (
        <>
        
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Mobile App Development Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description="Mobile development focuses on creating applications for smartphones and tablets, using technologies such as Swift and Kotlin for native platforms, and frameworks like 
                      React Native or Flutter for cross-platform apps. Developers work to ensure apps are fast, intuitive, and optimized for device features like GPS, cameras, and sensors.
                      The field requires a deep understanding of platform-specific design guidelines, responsive UI, and challenges like screen size limitations and battery efficiency. It also includes the development of Progressive Web Apps (PWAs), which merge web and mobile app features.
                      To gain real-world experience and build job-ready skills, Mobile App Development Industrial Training in Noida offers hands-on learning with expert guidance. This training program prepares learners to build high-quality mobile apps and succeed in the ever-evolving tech industry."
            />
            <CoreTechnologies />
            <ProgramsWeOffer />
        </div>
        </>
    );
};

export default MobileDevelopment;