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



const CSharpProgram = () => {
    return (
        <>
        
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">C# Industrial Training In Noida</h1>
            </ProgramBanner>

            <ProgramOverview
                title="C# Training In Noida:"
                description="At T3 The Tech Training (Powered by Scriza), we offer the most in-depth C# Industrial Training in Noida, tailored to help you build modern desktop, web, and enterprise applications using C# and the .NET framework. Our 6-month training program combines solid theoretical foundations with hands-on coding experience to help you master C# from scratch.Whether you aim to work as a software developer, backend engineer, or application architect, this course gives you the practical experience and confidence needed to thrive in the .NET ecosystem."
            />

            <WhyLearn
                title="Why Learn C#?"
                subtitle="The Language of Enterprise Development"
                description="C# powers mission-critical systems in banking, healthcare, and government sectors. With .NET's cross-platform capabilities and Unity's game development features, C# skills open doors to diverse career paths in enterprise and gaming industries."
            />

            <TechBenefits />
            <CourseCurriculum />

            <TrainingProgram
                title="C# & .NET"
                highlights={[
                    'C# language fundamentals and OOP',
                    '.NET Core framework',
                    'ASP.NET MVC and Web API development',
                    'Entity Framework Core for database access',
                    'Windows Presentation Foundation (WPF)',
                    'Azure cloud integration',
                    'Microservices architecture',
                    'Unit testing with xUnit'
                ]}
            />

            <WhoShouldAttend
                profiles={[
                    'Computer Science graduates',
                    'Windows application developers',
                    'Backend engineers transitioning to .NET',
                    'Enterprise software developers',
                    'Game developers using Unity'
                ]}
            />

            <CourseDuration
                title="C# & .NET"
                description="Our C# Industrial Training is a 3-month intensive program covering everything from core language concepts to advanced architectural patterns. Through real-world projects simulating enterprise environments, you'll gain hands-on experience with production-grade application development."
                duration="3 Months Intensive Program"
                features={[
                    'Daily coding challenges',
                    'Weekly enterprise application projects',
                    'Microsoft certification preparation',
                    'Code reviews by .NET experts',
                    'Interview preparation sessions',
                    'Azure deployment labs'
                ]}
            />

            <FAQSection
                title="C# & .NET"

            />
        </div>
        </>
    );
};

export default CSharpProgram;