'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import PageHeader from '@/app/components/PageHeader';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import WhatAppsLogo from '@/app/components/WhatAppsLogo';
import React from 'react';
import styled from 'styled-components';
import FAQSection from '@/app/components/FAQSection';
import Head from 'next/head';

const CurriculumContainer = styled.div`
  padding: 4rem 2rem;
  background-color: #f8f9fa;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 3rem;
`;

const CurriculumGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const CurriculumItem = styled.div`
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  h4 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #F24080;
    margin-bottom: 1rem;
  }
  p {
    font-size: 1rem;
    line-height: 1.6;
    color: #555;
  }
`;

const softwareTestingFaqs = [
    {
        question: "To whom is this course open?",
        answer: "This program is for anyone interested in software testing, whether you’re a fresher, student, or working professional looking for a career shift."
    },
    {
        question: "How long is the class?",
        answer: "It is a 6-month program with mixed learning and direct real practice."
    },
    {
        question: "Will I get a certificate?",
        answer: "Yes! You will earn an industry-recognized certificate upon successful completion of this program."
    },
    {
        question: "Can I get the job assistance?",
        answer: "Sure! Our job assistance program connects you with the best recruiters and companies."
    },
    {
        question: "Where is your institute located?",
        answer: "We’re located in Noida, easily accessible from across the city."
    }
];




const SoftwareTesting = () => {
    return (
        <>
        <ProgramBanner>
                <h1 className="text-white text-center">Software Testing Industrial Training in Noida</h1>
            </ProgramBanner>
        <div>
            <WhatAppsLogo />
            <ProgramBanner>
                <h1 className="text-white text-center">Software Testing Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview 
                description="Is the student ready for a rewarding software testing career?T3 The Tech Training (powered by Scriza) has for you a 6-month Software Testing Industrial Training Program in Noida that will equip you with the skills and confidence to succeed. Our training center is based in Noida, and here is where we will help you make a difference in the IT world."
            />
            <CurriculumContainer>
                <SectionTitle>Complete Curriculum</SectionTitle>
                <CurriculumGrid>
                    <CurriculumItem><h4>Advanced Manual Testing</h4><p>Learn how to design test cases, execute them, and identify bugs.</p></CurriculumItem>
                    <CurriculumItem><h4>Tools for automation testing</h4><p>Master advanced tools like Selenium and TestNG for smooth testing.</p></CurriculumItem>
                    <CurriculumItem><h4>Performance Testing Skills</h4><p>Measure and optimize the performance of an application using JMeter.</p></CurriculumItem>
                    <CurriculumItem><h4>Investigations on Mobile Application Testing</h4><p>Examining how to test apps on devices and differing platforms.</p></CurriculumItem>
                    <CurriculumItem><h4>API Testing Tutorial</h4><p>Learn how APIs work and test them well using tools like Postman.</p></CurriculumItem>
                    <CurriculumItem><h4>Agile Testing</h4><p>Get ahead of the curve knowing how testing fits into agile workflows.</p></CurriculumItem>
                    <CurriculumItem><h4>Test Management Tools</h4><p>Take a hands-on approach with tools such as JIRA and Bugzilla to structure and manage your testing projects.</p></CurriculumItem>
                    <CurriculumItem><h4>Database Testing</h4><p>Learn how to test databases for correctness and reliability so that applications run as expected.</p></CurriculumItem>
                </CurriculumGrid>
            </CurriculumContainer>
            <CoreTechnologies />
            <ProgramsWeOffer />
            <FAQSection faqs={softwareTestingFaqs} title="Software Testing" />
        </div>
        </>
    );
};

export default SoftwareTesting;
