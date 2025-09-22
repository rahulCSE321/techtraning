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
import styled from 'styled-components';
import Head from 'next/head';

// Styled Components for Why T3 Section
const WhyT3Section = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const WhyT3Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WhyT3Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  text-align: center;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
`;

const ContentCard = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(48, 26, 82, 0.1);
  border-left: 4px solid #f24080;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 1.5rem;
`;

const CardDescription = styled.p`
  color: #555;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FeatureItem = styled.li`
  padding: 0.8rem 0;
  border-bottom: 1px solid #e9ecef;
  color: #555;
  position: relative;
  padding-left: 2rem;
  
  &:before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #f24080;
    font-weight: bold;
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  strong {
    color: #301a52;
  }
`;

const ProgramHighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const HighlightCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
`;

const HighlightTitle = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const HighlightValue = styled.p`
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
`;

const ContactInfo = styled.div`
  background: linear-gradient(135deg, #301a52 0%, #4a2c69 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  margin-top: 2rem;
`;

const ContactTitle = styled.h4`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const ContactText = styled.p`
  margin: 0.5rem 0;
  opacity: 0.9;
`;

const JavaProgram = () => {
    const javaFAQs = [
        {
            question: "Who can join the Java training program?",
            answer: "Anyone with a passion for learning programming can join! This course is ideal for: Freshers and students looking for hands-on industrial training, Working professionals aiming to upgrade their skills, Developers transitioning to Java-based technologies."
        },
        {
            question: "What is the duration of the course?",
            answer: "The Java training program spans 6 months, including theoretical learning, live projects, and practical assignments."
        },
        {
            question: "Will I get a certificate after completing the course?",
            answer: "Yes, we provide an industry-recognized certificate upon successful completion of the training program."
        },
        {
            question: "Does the program include job assistance?",
            answer: "Absolutely! Our program includes personalized job assistance, including resume preparation, interview training, and placement opportunities."
        },
        {
            question: "Do I need prior coding knowledge to join this course?",
            answer: "No prior experience is required. Our trainers ensure that even beginners can learn Java programming effectively, starting with the basics."
        },
        {
            question: "What topics will be covered in the course?",
            answer: "The Java training course covers: Core Java Fundamentals, Object-Oriented Programming (OOPs), Advanced Java (JSP, Servlets), Spring Framework, Hibernate ORM, RESTful APIs and more."
        },
        {
            question: "Can I take the course online?",
            answer: "Yes, we offer both online and offline training options to cater to your learning preferences."
        },
        {
            question: "Are there any live projects included?",
            answer: "Yes, you'll work on live projects that simulate real-world challenges, providing you with hands-on experience."
        },
        {
            question: "What support will I receive during the course?",
            answer: "Our trainers provide dedicated mentorship, answering your queries and offering support throughout the course. You also get access to our modern learning tools and resources."
        },
        {
            question: "How do I enroll in the program?",
            answer: "You can enroll by: Calling us at [Insert Contact Number], Visiting [Insert Website Link], Emailing us at [Insert Email Address]."
        }
    ];

     

    return (
        <>
        <Head>
            <title>Java Industrial Training in Noida | Backend Development</title>
            <meta name="description" content="Join Java Industrial Training in Noida at T3 The Tech Training. Learn backend development with hands-on projects, expert mentors & industry-ready skills." />
            <link rel="canonical" href="https://thetechtraining.in/programs/backend/java" />
        </Head>
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Java Industrial Training In Noida</h1>
            </ProgramBanner>

            <ProgramOverview
                description="At T3 The Tech Training (powered by Scriza), we offer the Best Java Industrial Training  in Noida, designed to help you master Java programming from scratch. Our 6-month industrial training program combines theoretical concepts with hands-on practice, ensuring you gain the skills needed to thrive in the tech industry."
            />

            <WhyLearn
                title="Why Learn Java?"
                subtitle="Java – The Enterprise Backbone"
                description="Java remains the dominant language for enterprise systems with its strong typing, JVM optimization, and vast ecosystem. With Spring Framework and Hibernate, it provides a complete solution for building secure, high-performance backend systems."
            />

            <WhyT3Section>
                <WhyT3Container>
                    <WhyT3Title>Why Choose T3 The Tech Training (powered by Scriza) Java Industrial Training in Noida?</WhyT3Title>
                    
                    <ContentGrid>
                        <ContentCard>
                            <CardTitle>Industry-Relevant Curriculum</CardTitle>
                            <CardDescription>
                                Our Java course covers core concepts, advanced techniques, and the latest industry practices, ensuring you stay ahead. Topics include:
                            </CardDescription>
                            <FeatureList>
                                <FeatureItem>Core Java</FeatureItem>
                                <FeatureItem>Advanced Java</FeatureItem>
                                <FeatureItem>Spring Framework</FeatureItem>
                                <FeatureItem>Hibernate ORM</FeatureItem>
                                <FeatureItem>RESTful APIs</FeatureItem>
                            </FeatureList>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Hands-On Experience</CardTitle>
                            <CardDescription>
                                Gain practical experience through live projects, real-world case studies, and interactive assignments.
                            </CardDescription>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Expert Trainers</CardTitle>
                            <CardDescription>
                                Learn from certified Java professionals with extensive industry experience who guide you through every step.
                            </CardDescription>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Job Assistance</CardTitle>
                            <CardDescription>
                                Our training includes job-oriented skills and personalized guidance to prepare you for interviews and placements.
                            </CardDescription>
                        </ContentCard>
                    </ContentGrid>

                    <ContentCard>
                        <CardTitle>Program Highlights</CardTitle>
                        <ProgramHighlightsGrid>
                            <HighlightCard>
                                <HighlightTitle>Duration</HighlightTitle>
                                <HighlightValue>6 Months</HighlightValue>
                            </HighlightCard>
                            <HighlightCard>
                                <HighlightTitle>Mode</HighlightTitle>
                                <HighlightValue>Online/Offline</HighlightValue>
                            </HighlightCard>
                            <HighlightCard>
                                <HighlightTitle>Eligibility</HighlightTitle>
                                <HighlightValue>All Levels</HighlightValue>
                            </HighlightCard>
                            <HighlightCard>
                                <HighlightTitle>Certification</HighlightTitle>
                                <HighlightValue>Industry-recognized</HighlightValue>
                            </HighlightCard>
                        </ProgramHighlightsGrid>
                    </ContentCard>

                    <ContentCard>
                        <CardTitle>Who Can Join?</CardTitle>
                        <CardDescription>Our Java industrial training in Noida is perfect for:</CardDescription>
                        <FeatureList>
                            <FeatureItem>Beginners looking to start a career in software development.</FeatureItem>
                            <FeatureItem>Professionals aiming to upgrade their skills.</FeatureItem>
                            <FeatureItem>Students seeking internship opportunities and hands-on experience.</FeatureItem>
                        </FeatureList>
                    </ContentCard>

                    <ContactInfo>
                        <ContactTitle>How to Enroll</ContactTitle>
                        <ContactText>Call us at [Insert Contact Number]</ContactText>
                        <ContactText>Visit [Insert Website Link]</ContactText>
                        <ContactText>Email us at [Insert Email Address]</ContactText>
                        <CardDescription style={{color: 'white', marginTop: '1rem', marginBottom: 0}}>
                            Don't miss the chance to join the best Java training in Noida and unlock new career opportunities!
                        </CardDescription>
                    </ContactInfo>
                </WhyT3Container>
            </WhyT3Section>

            <TechBenefits />
            <CourseCurriculum />

            <TrainingProgram
                title="Java Backend"
                highlights={[
                    'Spring Framework (Core, Boot, MVC)',
                    'Hibernate & JPA for database integration',
                    'RESTful API development',
                    'Microservices architecture',
                    'Spring Security implementation',
                    'Cloud deployment strategies'
                ]}
            />

            <WhoShouldAttend
                profiles={[
                    'Computer Science graduates',
                    'Backend developers transitioning to Java',
                    'Engineers working with enterprise systems',
                    'Full-stack developers expanding backend skills',
                    'Tech leads architecting Java solutions'
                ]}
            />

            <CourseDuration
                title="Java Backend"
                description="Our Java Industrial Training spans 3 months of intensive learning, covering everything from core Java concepts to advanced Spring framework patterns. Through real-world projects simulating enterprise environments, you'll gain hands-on experience with production-grade application development."
                duration="3 Months Intensive Program"
                features={[
                    'Daily coding exercises',
                    'Weekly project milestones',
                    'Enterprise case studies',
                    'Code reviews by Java experts',
                    'Interview preparation sessions'
                ]}
            />

            <FAQSection
                title="Java Industrial Training FAQs"
                faqs={javaFAQs}
            />
        </div>
        </>
    );
};

export default JavaProgram;