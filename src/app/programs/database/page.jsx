'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import React from 'react';

const DatabaseManagement = () => {
    const descriptionHTML = `
        Database Management involves designing, implementing, and maintaining structured systems for efficient data storage, retrieval, and manipulation. It encompasses both relational (SQL) and non-relational (NoSQL) database systems that form the foundation of modern applications. Database professionals work with technologies like 
        <a href="https://www.mysql.com" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">MySQL</a>, 
        <a href="https://www.postgresql.org" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">PostgreSQL</a>, 
        <a href="https://www.mongodb.com" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">MongoDB</a>, 
        <a href="https://www.oracle.com/database" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">Oracle</a>, and 
        <a href="https://www.microsoft.com/sql-server" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">SQL Server</a> 
        to ensure data integrity, security, and optimal performance. They design schemas, optimize queries, implement backup strategies, and ensure ACID compliance for transactional systems. Effective database management combines knowledge of data modeling, query optimization, and system administration to create robust data storage solutions that support business operations and analytics needs.
    `;

    return (
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">DBMS Industrial Training in Noida | SQL & NoSQL</h1>
            </ProgramBanner>
            <ProgramOverview
                description={<div dangerouslySetInnerHTML={{ __html: descriptionHTML }} />}
            />
            <CoreTechnologies />
            <ProgramsWeOffer />
        </div>
    );
};

export default DatabaseManagement;
