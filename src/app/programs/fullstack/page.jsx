import CoreTechnologies from '@/app/components/CoreTechnologies';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import React from 'react'
import Head from 'next/head';


    
const FullStackDevelopment = () => {
    return (
        <>
        
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Full Stack Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description="Frontend Development focuses on building the parts of a website that users interact with everything from layout to functionality. It uses HTML for structure, CSS for styling, and JavaScript for interactivity. Developers create responsive, fast, and user-friendly designs that work across all devices and browsers. Tools like React, Angular, and Vue help speed up the process and improve performance. As part of the Full Stack Industrial Training in Noida, participants work on real-world frontend projects, gaining hands-on experience in creating smooth, modern user interfaces and seaml"
            />
            <CoreTechnologies />
            <ProgramsWeOffer />
        </div>
        </>
    )
}

export default FullStackDevelopment;