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



const PythonProgram = () => {
    return (
        <>  
        <div>

            <ProgramBanner>
                <h1 className="text-white text-center">Python Industrial Training In Noida</h1>
            </ProgramBanner>

            <ProgramOverview
                title="Python Training In Noida:"
                description="Get the Best Python Programming Training in Noida that trains you from scratch at T3 The Tech Training, powered by Scriza. Our Python Industrial Training In Noida is a 6-month program that blends theoretical study with hands-on practice, preparing you for real-world challenges.Whether you're aiming to enter software development or the world of data science, our training ensures you gain the essential skills and confidence to succeed. With expert guidance and industry-relevant projects, this Python Industrial Training In Noida is your gateway to a future-ready tech career."
            />

            <WhyLearn
                title="Why Learn Python?"
                subtitle="Python - The Versatile Programming Language"
                description="Python is one of the world's most popular programming languages because it is easy to learn, flexible, and can be applied in many tasks. From websites and apps to data analytics and machine learning models, python is used in many industries. Learning Python really opens up endless career opportunities - whether you want to work in software development, data science, or in AI."
            />

            <TechBenefits />
            <CourseCurriculum />

            <TrainingProgram
                title="Python"
                highlights={[
                    'Django/Flask for web development',
                    'Pandas & NumPy for data analysis',
                    'Python scripting for automation',
                    'REST API development',
                    'Database integration (SQL & NoSQL)',
                    'Deployment to cloud platforms'
                ]}
            />

            <WhoShouldAttend
                profiles={[
                    'Beginners in programming',
                    'Web developers expanding their skillset',
                    'Data analysts and scientists',
                    'IT professionals automating tasks',
                    'Career changers entering tech'
                ]}
            />

            <CourseDuration
                title="Python"
                description="Our Python Industrial Training is a 2-month intensive program covering both fundamentals and specialized tracks (web development/data science). Through real-world projects, you'll build portfolio pieces demonstrating your Python expertise."
                duration="2 Months Intensive Program"
                features={[
                    'Daily coding exercises',
                    'Weekly mini-projects',
                    'Industry-relevant case studies',
                    'Git version control practice',
                    'Career guidance sessions'
                ]}
            />

            <FAQSection
                title="Python"

            />
        </div>
        </>
    );
};

export default PythonProgram;