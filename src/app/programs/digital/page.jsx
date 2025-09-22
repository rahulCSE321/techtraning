'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import React from 'react';
import styled from 'styled-components';
import FAQSection from '@/app/components/FAQSection';
import Head from 'next/head';

const CourseOutlineContainer = styled.div`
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

const OutlineGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const OutlineItem = styled.div`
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

const WhyT3Container = styled.div`
  padding: 4rem 2rem;
`;

const digitalMarketingFaqs = [
    {
      question: "Who can enroll in this course?",
      answer: "Students, working people as well as businessmen, all can indulge in digital marketing and hence this course. There is no need for any prior experience."
    },
    {
      question: "What is the course duration?",
      answer: "The duration of 6 months with relevant modules and practice as well as training in classrooms is what the training program encompasses."
    },
    {
      question: "Will I get a certification?",
      answer: "Yes, an industry recognized certificate from<h3> T3 The Tech Training</h3> will be awarded to those who complete this training successfully."
    },
    {
        question: "Is there any assistance in job finding after the program?",
        answer: "Definitely! We help people get job opportunities so that they’re ready to start employment in digital marketing."
    },
    {
        question: "Where is the location of the institute?",
        answer: "We are located in Noida so that students and professionals can easily visit us."
    }
];



const DigitalMarketing = () => {
    return (
      <>
      
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Digital Marketing Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description={
                    <>
                        Would you like to work in the field of digital marketing? T3 The Tech Training (managed by Scriza) offers a Specialized <h6><strong>6 month Industrial Digital Training Program in Noida</strong></h6> designed to become an expert in the job world. Based in Noida, T3 is the place to go for people looking to gain a foothold in the digital marketing realm.
                    </>
                }
            />
            <CourseOutlineContainer>
                <SectionTitle>Course Outline</SectionTitle>
                <OutlineGrid>
                    <OutlineItem><h4>Search Engine Optimization (SEO)</h4><p>Learn the methods and strategies that can improve the ranking of websites on search engines.</p></OutlineItem>
                    <OutlineItem><h4>Social Media Marketing (SMM)</h4><p>Learn how to advertise effectively on social media like Facebook, Instagram, and LinkedIn.</p></OutlineItem>
                    <OutlineItem><h4>Pay-Per-Click (PPC) Advertising</h4><p>Learn how to advertise on Google Ads and various other platforms that utilize paid advertisements.</p></OutlineItem>
                    <OutlineItem><h4>Content Marketing</h4><p>Learn how to develop relevant, interesting, and appealing content to elicit more website traffic and purchases.</p></OutlineItem>
                    <OutlineItem><h4>Email Marketing</h4><p>Learn how to define a customer and target them with a properly constructed email campaign.</p></OutlineItem>
                    <OutlineItem><h4>Web Analytics</h4><p>Get to know how to plan and monitor analytics with respect to any campaign and its effectiveness.</p></OutlineItem>
                    <OutlineItem><h4>Affiliate Marketing</h4><p>Discover what affiliate marketing is and how it can earn you a commission through affiliates.</p></OutlineItem>
                    <OutlineItem><h4>E-commerce Marketing</h4><p>Learn how to promote goods and services over the Internet in the right way.</p></OutlineItem>
                </OutlineGrid>
            </CourseOutlineContainer>
            <WhyT3Container>
                <SectionTitle as="h2">Why Choose T3 The Tech Training for Digital Marketing Training?</SectionTitle>
                <OutlineGrid>
                    <OutlineItem><h4>Industry-Expert Trainers</h4><p>Get trained by professionals who have experience 7+ years in the field of digital marketing.</p></OutlineItem>
                    <OutlineItem><h4>Hands-On Training</h4><p>As we deliver instruction this way, you are likely to execute the knowledge you gained in real tasks.</p></OutlineItem>
                    <OutlineItem><h4>Job Assistance</h4><p>We offer strong job assistance services to enable you to obtain a position in well-established companies.</p></OutlineItem>
                    <OutlineItem><h4>Flexible Learning Options</h4><p>Weekday or weekend classes can be selected based on your schedule.</p></OutlineItem>
                    <OutlineItem><h4>Affordable Fees</h4><p>Competitive rates charged for such quality training.</p></OutlineItem>
                    <OutlineItem><h4>State-of-the-Art Infrastructure</h4><p>All standard classrooms and other facilities are available for better learning experience.</p></OutlineItem>
                </OutlineGrid>
            </WhyT3Container>
            <CoreTechnologies />
            <ProgramsWeOffer />
            <FAQSection faqs={digitalMarketingFaqs} />
        </div>
        </>
    );
};

export default DigitalMarketing;