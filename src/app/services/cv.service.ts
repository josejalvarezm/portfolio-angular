import { Injectable } from '@angular/core';

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    portfolio?: string; // Add portfolio field
    phone: string;
    location: string;
    linkedin: string;
    workAuth: string;
    preference: string;
    address: string;
    availability: string;
  };
  summary: string;
  keyAchievements: string[];
  aiCaseStudy?: {
    title: string;
    period: string;
    liveUrl: string;
    description: string;
    results: string[];
    technicalImplementation: string[];
    businessImpact: string[];
    conclusion: string;
  };
  professionalDifferentiators: string[];
  coreSkills: {
    primary: Array<{ name: string; experience: string; level: string }>;
    frontend: string[];
    backend: string[];
    database: string[];
    cloudDevOps: string[];
    currentlyLearning: string[];
  };
  experience: Array<{
    company: string;
    location: string;
    period: string;
    role: string;
    reporting?: string;
    description: string;
    highlights: string[];
    technologies: string;
  }>;
  education: {
    institution: string;
    degree: string;
    location: string;
    focusAreas: string[];
    description: string;
  };
  technicalAchievements: Array<{
    title: string;
    description: string;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class CvService {

  getCVData(): CVData {
    return {
      personalInfo: {
        name: 'Jose Joaquín Álvarez Muñoz',
        title: 'Senior Full-Stack Software Developer',
        email: '{YOUR_EMAIL}',
        portfolio: '{YOUR_DOMAIN} (AI-built interactive CV - see metrics below)',
        phone: '+44 07498 316052',
        location: 'Merstham, UK',
        linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
        workAuth: 'UK Indefinite Leave to Remain',
        preference: 'Full Remote',
        address: '8 Bletchingley Road, Merstham, RH1 3PH',
        availability: 'Immediately'
      },
      summary: 'Senior Full-Stack Developer with 24+ years of experience delivering mission-critical systems for political organizations and enterprise clients. Expert in C#/.NET ecosystem, Angular, and SQL Server with demonstrated success in modernizing legacy systems, implementing microservices architecture, and architecting scalable solutions. Recently proven expertise in AI-augmented development with 3.5x productivity gains while maintaining enterprise-quality standards. Proven adaptability through multiple technology evolution cycles, from VB6 to modern web technologies, with a track record of successful system migrations and performance improvements in high-stakes environments.',      keyAchievements: [
        'Enterprise Delivery: Delivered 30+ applications for Spanish Government ministries',
        'Technology Evolution Leadership: Successfully navigated 4 major platform migrations (Silverlight → WebForms/MVC → AngularJS → Angular)',
        'Performance Optimization: Modernized 3 major CRM applications, reducing page load times by 40%',
        'Database Excellence: Optimized 50+ stored procedures, achieving up to 300% performance improvements',
        'Architecture Modernization: Migrated monolithic .NET Framework systems to modular .NET Core architecture',
        'AI-Augmented Development Expert: Achieved 3.5x productivity multiplier building production systems with AI collaboration (May-June 2025)'
      ],
      aiCaseStudy: {
        title: 'AI-Augmented Development Case Study',
        period: 'May 26 - June 27, 2025',
        liveUrl: '{YOUR_DOMAIN} (launched to production in just 8 days - June 3, 2025)',
        description: 'Demonstrated next-generation development capabilities by building a full-featured Angular 19 application using AI collaboration',
        results: [
          '3.5x Productivity: Delivered 10,000+ lines of production code in 32 days (vs 3-4 months traditional)',
          '$28K Cost Savings: 280 development hours saved through AI collaboration',
          '92% Quality Score: Maintained enterprise standards with 100% accessibility compliance',
          'Zero Infrastructure Cost: Architected using Azure Static Web Apps free tier + Cloudflare',
          '75% Faster to Market: From concept to production in 32 days'
        ],
        technicalImplementation: [
          'Built with Angular 19, TypeScript, and Clarity Design System',
          'Deployed via Azure Static Web Apps with custom Cloudflare domain',
          '336 commits across 89 files with consistent daily progress',
          'Component-based architecture with 9 reusable components'
        ],
        businessImpact: [
          'Proven ability to deliver enterprise-quality solutions 75% faster than traditional teams',
          'Demonstrated cost-effective architecture decisions saving 100% on infrastructure',
          'Validated approach for future AI-augmented development initiatives'
        ],
        conclusion: 'This project validates the future of software development: experienced developers leveraging AI to deliver exceptional results at unprecedented speed.'
      },
      professionalDifferentiators: [
        'Technology Evolution Specialist: Proven adaptability through 4 major platform transitions over 24 years',
        'Government & Enterprise Security: Deep experience with secure, compliant systems for sensitive environments',
        'Performance Optimization Expert: Database tuning and system scalability specialist',
        'Remote Collaboration Veteran: 5+ years successful remote work with distributed teams',
        'Microservices Architecture Expert: Extensive experience with microservices and scalable design patterns, with active research in modern message queuing systems'
      ],
      coreSkills: {
        primary: [
          { name: 'C#', experience: '20+ years', level: 'Expert' },
          { name: 'ASP.NET Core', experience: '5+ years', level: 'Expert' },
          { name: 'SQL Server & T-SQL', experience: '15+ years', level: 'Expert' },
          { name: 'Angular', experience: '3+ years', level: 'Advanced' },
          { name: 'TypeScript', experience: '6+ years', level: 'Advanced' },
          { name: 'Azure DevOps', experience: '5+ years', level: 'Advanced' }
        ],
        frontend: [
          'Angular (3+ years)', 'AngularJS (10 years)', 'TypeScript', 'JavaScript (20+ years)',
          'Bootstrap (8+ years)', 'Clarity Design'
        ],
        backend: [
          'ASP.NET Core', '.NET 6+', 'RESTful APIs (10+ years)', 'Microservices Architecture (5+ years, CCHQ)',
          'Windows Services (8+ years)', 'WCF (5 years)', '.NET Framework (10+ years)'
        ],
        database: [
          'SQL Server (15+ years)', 'T-SQL Performance Tuning', 'DAAB/Enterprise Library (11+ years)',
          'Entity Framework (3 years)', 'Oracle (5+ years)'
        ],
        cloudDevOps: [
          'Azure DevOps (5+ years)', 'Azure Static Web Apps', 'Azure CDN (3+ years)', 'Git (8+ years)',
          'CI/CD Pipelines', 'AppDynamics (9+ years)', 'Cloudflare DNS/CDN', 'Zero-Infrastructure Architecture'
        ],
        currentlyLearning: [
          'Container Orchestration: Docker containerization for .NET applications',
          'Event-Driven Architecture: RabbitMQ with Akka.NET for distributed systems',
          'Modern State Management: NgRx implementation for complex Angular applications',
          'Performance Optimization: Redis caching strategies and Dapper micro-ORM'
        ]
      },
      experience: [
        {
          company: 'Conservative Party (CCHQ)',
          location: 'London, UK',
          period: 'July 2013 - Present (11+ years)',
          role: 'Senior Full-Stack Developer',
          reporting: 'Reporting to Head of Applications',
          description: 'Senior developer on mission-critical CRM platform serving political campaigns and voter engagement, handling high-volume concurrent users during peak campaign periods.',
          highlights: [
            'Contributed to technical evolution through 4 major technology transitions over 11+ years, adapting from legacy Silverlight/WebForms to modern web frameworks + .NET Core architecture',
            'Spearheaded migration of 3 major CRM applications from AngularJS to Angular, establishing component-based architecture and reusable libraries',
            'Transitioned monolithic .NET Framework applications to modular .NET Core services, enabling independent deployments and improved maintainability',
            'Designed optimized schemas and performance-tuned 50+ stored procedures using execution plan analysis, achieving significant performance improvements in critical query paths',
            'Resolved critical resource contention through parallel processing implementation in Windows services, significantly improving system throughput',
            'Built secure RESTful APIs and custom webhooks, automating manual approval processes while maintaining strict confidentiality protocols',
            'Maintained and integrated payment systems (Braintree, GoCardless), captcha services, and Azure Cognitive Services',
            'Developed 3 campaign monitoring applications with 2-year migration cycle to .NET Core',
            'Collaborated with management to evaluate C# developer candidates',
            'Guided junior developers on ASP.NET Core, frontend frameworks, and SQL Server optimization'
          ],
          technologies: 'C#, ASP.NET Core, ASP.NET MVC, ASP.NET WebForms, Microservices Architecture, Angular, AngularJS (2015-2025), TypeScript, JavaScript, SQL Server, DAAB/Microsoft Enterprise Library, WCF (2014-2019), Azure DevOps, WPF, Windows Services, Silverlight, AppDynamics, REST APIs, Azure Cognitive Services'
        },
        {
          company: 'Wairbut S.A',
          location: 'Madrid, Spain',
          period: 'Sept 2000 - February 2013 (12+ years)',
          role: 'Programmer Analyst',
          description: 'IT consulting company serving Spanish government ministries, including Tragsatec, Indra, SETSI (Secretariat of Telecommunications and Digital Infrastructure), National Statistics Institute (INE), and the Public Health Department of the Community of Madrid, as well as enterprise clients.',
          highlights: [
            'Animal Health Inspection System (2011) - Team lead for cattle traceability system (Government of Aragon) using WPF 3.5, C#, NHibernate with MVVM, IoC patterns',
            'Einfosagex Platform (2008-2013) - Architect for dual-system solution (Government of Extremadura) combining tablet-based WPF tools with web management portal',
            'Enterprise Portfolio - Led development of multiple .NET projects across Spanish Government ministries following Métrica 3 methodology and EC compliance'
          ],
          technologies: 'C#, VB.NET, WPF, ASP.NET, SQL Server, Oracle, Entity Framework, NHibernate, WebServices'
        }
      ],
      education: {
        institution: 'University of Oviedo',
        degree: 'Engineering Studies - Merchant Fleet Chief Engineer',
        location: 'Oviedo, Spain',
        focusAreas: ['Software Methodology', 'Mathematical Analysis', 'Algebra', 'Electronics'],
        description: 'Engineering education providing strong foundation in software methodology, mathematical analysis, algebra, and electronics. This academic background established the analytical thinking and problem-solving skills essential throughout my 24+ year software development career.'
      },
      technicalAchievements: [
        {          title: 'Legacy System Modernization',
          description: 'Successfully migrated 3 major CRM applications from AngularJS (2015-2025) to Angular, improving performance by 300%'
        },
        {
          title: 'Database Performance Optimization',
          description: 'Achieved 300% performance improvements through advanced T-SQL optimization and index restructuring'
        },
        {
          title: 'Modern CI/CD Implementation',
          description: 'Implemented comprehensive CI/CD pipelines with Azure DevOps, reducing deployment time by 80%'
        },
        {
          title: 'Enterprise Architecture Design',
          description: 'Designed and implemented scalable microservices architecture at CCHQ serving 10,000+ concurrent users'
        }
      ]
    };
  }

  generateTextCV(): string {
    const cv = this.getCVData();
    const currentDate = new Date().toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `===============================================================================
                            ${cv.personalInfo.name.toUpperCase()}
                         ${cv.personalInfo.title}
===============================================================================

CONTACT INFORMATION
-------------------
Email:      ${cv.personalInfo.email}
Portfolio:  ${cv.personalInfo.portfolio}
Location:   ${cv.personalInfo.location}
LinkedIn:   ${cv.personalInfo.linkedin}
Work Auth:  ${cv.personalInfo.workAuth}
Preference: ${cv.personalInfo.preference}

PROFESSIONAL SUMMARY
--------------------
${cv.summary}

KEY ACHIEVEMENTS
----------------
${cv.keyAchievements.map(achievement => `• ${achievement}`).join('\n')}

AI-AUGMENTED DEVELOPMENT CASE STUDY
-----------------------------------
${cv.aiCaseStudy?.title || 'AI-Augmented Development Case Study'}
${cv.aiCaseStudy?.period || ''} | Live Production: ${cv.aiCaseStudy?.liveUrl || ''}

${cv.aiCaseStudy?.description || ''}

Measurable Results:
${cv.aiCaseStudy?.results.map(result => `• ${result}`).join('\n') || ''}

Technical Implementation:
${cv.aiCaseStudy?.technicalImplementation.map(tech => `• ${tech}`).join('\n') || ''}

Business Impact:
${cv.aiCaseStudy?.businessImpact.map(impact => `• ${impact}`).join('\n') || ''}

${cv.aiCaseStudy?.conclusion || ''}

PROFESSIONAL DIFFERENTIATORS
-----------------------------
${cv.professionalDifferentiators.map(diff => `• ${diff}`).join('\n')}

CORE TECHNICAL SKILLS
----------------------
Primary Stack:
${cv.coreSkills.primary.map(skill => `• ${skill.name} (${skill.experience})`).join('\n')}

Frontend Development:
${cv.coreSkills.frontend.map(skill => `• ${skill}`).join(', ')}

Backend Development:
${cv.coreSkills.backend.map(skill => `• ${skill}`).join(', ')}

Database & Data:
${cv.coreSkills.database.map(skill => `• ${skill}`).join(', ')}

Cloud & DevOps:
${cv.coreSkills.cloudDevOps.map(skill => `• ${skill}`).join(', ')}

Currently Learning:
${cv.coreSkills.currentlyLearning.map(skill => `• ${skill}`).join(', ')}

PROFESSIONAL EXPERIENCE
========================

${cv.experience.map(exp => `
${exp.company.toUpperCase()} - ${exp.location}                     ${exp.period}
${exp.role}
${exp.reporting ? exp.reporting + '\n' : ''}
${exp.description}

${exp.highlights.map(highlight => `• ${highlight}`).join('\n')}

Technologies: ${exp.technologies}
`).join('\n')}

EDUCATION
=========
${cv.education.institution} - ${cv.education.location}
${cv.education.degree}
Focus Areas: ${cv.education.focusAreas.join(', ')}

${cv.education.description}

TECHNICAL ACHIEVEMENTS
======================
${cv.technicalAchievements.map(achievement => `• ${achievement.title}: ${achievement.description}`).join('\n')}

AVAILABILITY
============
Immediately

===============================================================================
                           Generated from CV Website Project
                                  ${currentDate}
===============================================================================`;
  }

  downloadTextCV(): void {
    const cvText = this.generateTextCV();
    const blob = new Blob([cvText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_Compact.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  generateHtmlCV(): string {
    const cv = this.getCVData();
    const currentDate = new Date().toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <meta name="format-detection" content="telephone=no">
    <title>Jose Joaquin Alvarez Muñoz - CV | {YOUR_DOMAIN}</title>
    <style>
        @page {
            size: A4;
            margin: 0.5in;
        }
        
        @media print {
            body { 
                margin: 0; 
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            .no-print { display: none; }
            .page-break { page-break-before: always; }
            
            /* Ensure text is selectable in PDF */
            * {
                -webkit-user-select: text !important;
                -moz-user-select: text !important;
                -ms-user-select: text !important;
                user-select: text !important;
                -webkit-touch-callout: text !important;
            }
        }
        
        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            line-height: 1.5;
            margin: 20px;
            background: white;
            color: #000000;
            font-size: 11pt;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            
            /* Ensure text is always selectable */
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }
        
        /* Global text selection for all elements */
        *, *::before, *::after {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }

        .header {
            text-align: center;
            border-bottom: 2px solid #000000;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        
        .header h1 {
            margin: 0;
            font-size: 18pt;
            color: #000000;
            font-weight: bold;
            text-align: center;
        }

        .header h2 {
            margin: 5px 0 0 0;
            font-size: 14pt;
            color: #333333;
            font-weight: normal;
            text-align: center;
        }

        .section {
            margin-bottom: 20px;
            page-break-inside: avoid;
        }
        
        .section-title, h3 {
            font-size: 12pt;
            font-weight: bold;
            color: #000000;
            border-bottom: 1px solid #000000;
            padding-bottom: 5px;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .contact-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 15px;
        }

        .contact-item {
            font-size: 10pt;
        }

        .contact-label {
            font-weight: bold;
            display: inline-block;
            width: 80px;
        }

        /* Clickable contact links */
        .contact-link {
            color: #007cbb;
            text-decoration: none;
            border-bottom: 1px dotted #007cbb;
        }

        .contact-link:hover {
            color: #005c8a;
            text-decoration: underline;
        }

        @media print {
            .contact-link {
                color: #007cbb !important;
                text-decoration: none !important;
                border-bottom: 1px dotted #007cbb !important;
            }
        }

        .experience-item, .achievement-item {
            margin-bottom: 15px;
            border-left: 3px solid #007cbb;
            padding-left: 15px;
        }        .experience-header {
            font-weight: bold;
            color: #007cbb;
            font-size: 12pt;
        }

        .experience-period {
            font-style: italic;
            color: #666;
            margin-left: 8px;
            white-space: nowrap;
            font-weight: normal;
        }

        .experience-role {
            font-weight: bold;
            margin: 2px 0;
        }

        .experience-description {
            margin: 8px 0;
            font-style: italic;
        }

        ul {
            margin: 8px 0;
            padding-left: 20px;
        }

        li {
            margin-bottom: 3px;
        }
          .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 10px;
        }

        .skill-category {
            margin-bottom: 8px;
        }
          .skill-category-title {
            font-weight: bold;
            color: #007cbb;
            margin-bottom: 3px;
        }.primary-skills {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
            gap: 8px;
            margin-bottom: 15px;
        }

        .primary-skill {
            border: 1px solid #ddd;
            padding: 6px;
            text-align: center;
            border-radius: 4px;
        }

        .skill-name {
            font-weight: bold;
            color: #007cbb;
        }

        .skill-experience {
            font-size: 9pt;
            color: #666;
        }

        .technologies {
            font-size: 10pt;
            color: #666;
            font-style: italic;
            margin-top: 5px;
        }

        .print-info {
            font-size: 9pt;
            color: #999;
            text-align: center;
            margin-top: 30px;
            border-top: 1px solid #ddd;
            padding-top: 10px;
        }

        .download-buttons {
            text-align: center;
            margin: 20px 0;
        }

        .download-btn {
            background: #007cbb;
            color: white;
            padding: 10px 20px;
            margin: 0 10px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
        }

        .download-btn:hover {
            background: #005c8a;
        }
    </style>
</head>
<body>    <div class="download-buttons no-print">
        <button class="download-btn" onclick="window.print(); return false;">🖨️ Print CV</button>
        <button class="download-btn" onclick="downloadTextVersion()">📄 Download Text Version</button>
    </div>

    <header class="header">
        <h1 role="heading" aria-level="1">${cv.personalInfo.name}</h1>
        <h2 role="heading" aria-level="2">${cv.personalInfo.title}</h2>
    </header>

    <section class="section" aria-labelledby="contact-heading">
        <h3 class="section-title" id="contact-heading">CONTACT INFORMATION</h3>
        <div class="contact-info">
            <div class="contact-item">
                <span class="contact-label">Email:</span> <a href="mailto:${cv.personalInfo.email}" class="contact-link">${cv.personalInfo.email}</a>
            </div>
            <div class="contact-item">
                <span class="contact-label">Portfolio:</span> <a href="https://{YOUR_DOMAIN}" target="_blank" rel="noopener noreferrer" class="contact-link">{YOUR_DOMAIN}</a> (AI-built interactive CV - see metrics below)
            </div>
            <div class="contact-item">
                <span class="contact-label">Location:</span> <span>${cv.personalInfo.location}</span>
            </div>
            <div class="contact-item">
                <span class="contact-label">Work Auth:</span> <span>${cv.personalInfo.workAuth}</span>
            </div>
            <div class="contact-item">
                <span class="contact-label">Preference:</span> <span>${cv.personalInfo.preference}</span>
            </div>
            <div class="contact-item">
                <span class="contact-label">LinkedIn:</span> <a href="${cv.personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">${cv.personalInfo.linkedin.replace('https://www.linkedin.com/in/', '')}</a>
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="summary-heading">
        <h3 class="section-title" id="summary-heading">PROFESSIONAL SUMMARY</h3>
        <p>${cv.summary}</p>
    </section>

    <section class="section" aria-labelledby="achievements-heading">
        <h3 class="section-title" id="achievements-heading">KEY ACHIEVEMENTS</h3>
        <ul>
            ${cv.keyAchievements.map(achievement => `<li>${achievement}</li>`).join('')}
        </ul>
    </section>

    ${cv.aiCaseStudy ? `
    <section class="section" aria-labelledby="ai-case-study-heading">
        <h3 class="section-title" id="ai-case-study-heading">AI-AUGMENTED DEVELOPMENT CASE STUDY</h3>
        <div class="experience-item">
            <div class="experience-header">
                <span>${cv.aiCaseStudy.title} <span class="experience-period">${cv.aiCaseStudy.period}</span></span>
            </div>
            <div class="experience-role">Live Production: <a href="https://${cv.aiCaseStudy.liveUrl.split(' ')[0]}" target="_blank" rel="noopener noreferrer" class="contact-link">${cv.aiCaseStudy.liveUrl}</a></div>
            <div class="experience-description">${cv.aiCaseStudy.description}</div>
            
            <div class="skill-category-title">Measurable Results:</div>
            <ul>
                ${cv.aiCaseStudy.results.map(result => `<li>${result}</li>`).join('')}
            </ul>
            
            <div class="skill-category-title">Technical Implementation:</div>
            <ul>
                ${cv.aiCaseStudy.technicalImplementation.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
            
            <div class="skill-category-title">Business Impact:</div>
            <ul>
                ${cv.aiCaseStudy.businessImpact.map(impact => `<li>${impact}</li>`).join('')}
            </ul>
            
            <p><strong>${cv.aiCaseStudy.conclusion}</strong></p>
        </div>
    </section>
    ` : ''}

    <section class="section" aria-labelledby="differentiators-heading">
        <h3 class="section-title" id="differentiators-heading">PROFESSIONAL DIFFERENTIATORS</h3>
        <ul>
            ${cv.professionalDifferentiators.map(diff => `<li>${diff}</li>`).join('')}
        </ul>
    </section>    <div class="section">
        <div class="section-title">CORE TECHNICAL SKILLS</div>
          <div class="skill-category-title">Primary Stack:</div>        <ul>
            ${cv.coreSkills.primary.map(skill => `<li><strong>${skill.name}</strong> (${skill.experience})</li>`).join('')}
        </ul><div class="skills-grid">
            <div class="skill-category">
                <div class="skill-category-title">Frontend:</div>
                <ul>
                    ${cv.coreSkills.frontend.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Backend:</div>
                <ul>
                    ${cv.coreSkills.backend.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Database:</div>
                <ul>
                    ${cv.coreSkills.database.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Cloud & DevOps:</div>
                <ul>
                    ${cv.coreSkills.cloudDevOps.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Currently Learning:</div>
                <ul>
                    ${cv.coreSkills.currentlyLearning.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>
        </div>    </div>

    <div class="section">
        <div class="section-title">PROFESSIONAL EXPERIENCE</div>
        ${cv.experience.map(exp => `
            <div class="experience-item">                <div class="experience-header">
                    <span>${exp.company} - ${exp.location} <span class="experience-period">${exp.period}</span></span>
                </div>
                <div class="experience-role">${exp.role}</div>
                ${exp.reporting ? `<div>${exp.reporting}</div>` : ''}
                <div class="experience-description">${exp.description}</div>
                <ul>
                    ${exp.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>
                <div class="technologies"><strong>Technologies:</strong> ${exp.technologies}</div>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <div class="section-title">EDUCATION</div>
        <div class="experience-item">            <div class="experience-header">
                <span>${cv.education.institution} - ${cv.education.location}</span>
            </div>
            <div class="experience-role">${cv.education.degree}</div>
            <div><strong>Focus Areas:</strong> ${cv.education.focusAreas.join(', ')}</div>
            <p>${cv.education.description}</p>
        </div>
    </div>

    <div class="section">
        <div class="section-title">TECHNICAL ACHIEVEMENTS</div>
        ${cv.technicalAchievements.map(achievement => `
            <div class="achievement-item">
                <div class="experience-role">${achievement.title}</div>
                <div>${achievement.description}</div>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <div class="section-title">AVAILABILITY</div>
        <p>Immediately</p>
    </div>    <div class="print-info">
        Generated from {YOUR_DOMAIN} - ${currentDate}
    </div><script>
        function downloadTextVersion() {
            const textContent = \`===============================================================================
                            JOSE JOAQUÍN ÁLVAREZ MUÑOZ
                         Senior Full-Stack Software Developer
===============================================================================

CONTACT INFORMATION
-------------------
Email:      {YOUR_EMAIL}
Portfolio:  {YOUR_DOMAIN} (AI-built interactive CV - see metrics below)
Location:   Merstham, UK
LinkedIn:   https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a
Work Auth:  UK Indefinite Leave to Remain
Preference: Full Remote

PROFESSIONAL SUMMARY
--------------------
Senior Full-Stack Developer with 24+ years of experience delivering mission-critical
systems for political organizations and enterprise clients. Expert in C#/.NET ecosystem,
Angular, and SQL Server with demonstrated success in modernizing legacy systems,
implementing microservices architecture, and architecting scalable solutions.
RECENTLY PROVEN EXPERTISE IN AI-AUGMENTED DEVELOPMENT with 3.5x productivity gains
while maintaining enterprise-quality standards.

Proven adaptability through multiple technology evolution cycles, from VB6 to modern web 
technologies, with a track record of successful system migrations and performance improvements 
in high-stakes environments.

KEY ACHIEVEMENTS
----------------
• Enterprise Delivery: Delivered 30+ applications for Spanish Government ministries
• Technology Evolution Leadership: Successfully navigated 4 major platform migrations (Silverlight → WebForms/MVC → AngularJS → Angular)
• Performance Optimization: Modernized 3 major CRM applications, reducing page load times by 40%
• Database Excellence: Optimized 50+ stored procedures, achieving up to 300% performance improvements
• Architecture Modernization: Migrated monolithic .NET Framework systems to modular .NET Core architecture
• AI-Augmented Development Expert: Achieved 3.5x productivity multiplier building production systems with AI collaboration (May-June 2025)

AI-AUGMENTED DEVELOPMENT CASE STUDY
-----------------------------------
Interactive Portfolio Project | May 26 - June 27, 2025
Live Production: {YOUR_DOMAIN} (launched to production in just 8 days - June 3, 2025)

Demonstrated next-generation development capabilities by building a full-featured Angular 19 application using AI collaboration:

Measurable Results:
• 3.5x Productivity: Delivered 10,000+ lines of production code in 32 days (vs 3-4 months traditional)
• $28K Cost Savings: 280 development hours saved through AI collaboration
• 92% Quality Score: Maintained enterprise standards with 100% accessibility compliance
• Zero Infrastructure Cost: Architected using Azure Static Web Apps free tier + Cloudflare
• 75% Faster to Market: From concept to production in 32 days

Technical Implementation:
• Built with Angular 19, TypeScript, and Clarity Design System
• Deployed via Azure Static Web Apps with custom Cloudflare domain
• 336 commits across 89 files with consistent daily progress
• Component-based architecture with 9 reusable components

Business Impact:
• Proven ability to deliver enterprise-quality solutions 75% faster than traditional teams
• Demonstrated cost-effective architecture decisions saving 100% on infrastructure
• Validated approach for future AI-augmented development initiatives

This project validates the future of software development: experienced developers leveraging AI to deliver exceptional results at unprecedented speed.

PROFESSIONAL DIFFERENTIATORS
-----------------------------
• Technology Evolution Specialist: Proven adaptability through 4 major platform transitions over 24 years
• Government & Enterprise Security: Deep experience with secure, compliant systems for sensitive environments
• Performance Optimization Expert: Database tuning and system scalability specialist
• Remote Collaboration Veteran: 5+ years successful remote work with distributed teams
• Microservices Architecture Expert: Extensive experience with microservices and scalable design patterns, with active research in modern message queuing systems

Generated from {YOUR_DOMAIN} - ${currentDate}
===============================================================================\`;
            const blob = new Blob([textContent], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_Compact.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        }
    </script>
</body>
</html>`;
  }

  downloadHtmlCV(): void {
    const htmlContent = this.generateHtmlCV();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Jose_Joaquin_Alvarez_Munoz.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
  openPrintableCV(): void {
    const htmlContent = this.generateHtmlCV();
    const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes,toolbar=yes,menubar=yes');
    
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.title = 'Jose Joaquin Alvarez Muñoz - CV (PDF Optimized)';
      printWindow.document.close();
      
      // Wait for content to fully load before focusing
      printWindow.addEventListener('load', () => {
        // Set document properties for better PDF generation
        printWindow.document.documentElement.setAttribute('lang', 'en');
        
        // Inject additional PDF optimization styles
        const style = printWindow.document.createElement('style');
        style.textContent = `
          /* Enhanced PDF text preservation */
          * {
            -webkit-transform: translateZ(0) !important;
            transform: translateZ(0) !important;
            will-change: auto !important;
            font-display: block !important;
            text-rendering: optimizeLegibility !important;
            -webkit-font-feature-settings: "kern" 1 !important;
            font-feature-settings: "kern" 1 !important;
          }
          
          body {
            -webkit-font-smoothing: subpixel-antialiased !important;
            -moz-osx-font-smoothing: auto !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
        `;
        printWindow.document.head.appendChild(style);
        
        // Ensure text selection is enabled for all content
        const allElements = printWindow.document.querySelectorAll('*');
        allElements.forEach(element => {
          (element as HTMLElement).style.userSelect = 'text';
          (element as HTMLElement).style.webkitUserSelect = 'text';
        });
        
        // Focus the window for user interaction
        printWindow.focus();
        
        // Show PDF generation instructions
        setTimeout(() => {
          const shouldShowTip = confirm('💡 For searchable PDF with clickable links:\n\n✅ Press Ctrl+P\n✅ Choose "Save as PDF" (Chrome/Edge)\n✅ Set Graphics to "Normal"\n✅ Uncheck "Headers and footers"\n\n❌ AVOID "Microsoft Print to PDF"\n\nShow detailed instructions?');
          if (shouldShowTip) {
            alert('Perfect! Chrome/Edge "Save as PDF" preserves text selectability and clickable links.\n\n⚠️ NEVER use "Microsoft Print to PDF" - it converts text to images!\n\n🔥 Chrome/Edge "Save as PDF" is the best option for your CV.');
          }
        }, 1000);
      });
    }
  }

  generatePDFOptimizedCV(): void {
    const htmlContent = this.generateHtmlCV()
      // Enhance existing font smoothing for better PDF text rendering
      .replace(
        '-webkit-font-smoothing: antialiased;',
        `-webkit-font-smoothing: subpixel-antialiased !important;
         text-rendering: optimizeLegibility !important;
         -webkit-font-feature-settings: "kern", "liga" !important;
         font-feature-settings: "kern", "liga" !important;`
      )
      .replace(
        '-moz-osx-font-smoothing: grayscale;',
        `-moz-osx-font-smoothing: auto !important;
         font-synthesis: weight style !important;
         font-display: block !important;`
      )
      // Add critical PDF text preservation CSS
      .replace(
        '/* Global text selection for all elements */',
        `/* Enhanced PDF text preservation */
        * {
            /* Prevent text-to-image conversion in PDF */
            -webkit-transform: translateZ(0) !important;
            transform: translateZ(0) !important;
            will-change: auto !important;
            /* Force proper text layer rendering */
            text-rendering: optimizeLegibility !important;
            -webkit-font-feature-settings: "kern" 1 !important;
            font-feature-settings: "kern" 1 !important;
        }
        
        /* Ensure body uses optimal PDF settings */
        body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
        }
        
        /* Global text selection for all elements */`
      )
      // Make contact links clickable in PDF
      .replace(
        '<span class="contact-label">Email:</span> <span>${cv.personalInfo.email}</span>',
        '<span class="contact-label">Email:</span> <a href="mailto:${cv.personalInfo.email}" class="contact-link">${cv.personalInfo.email}</a>'
      )
      .replace(
        '<span class="contact-label">Portfolio:</span> <span>${cv.personalInfo.portfolio || \'{YOUR_DOMAIN}\'}</span>',
        '<span class="contact-label">Portfolio:</span> <a href="https://{YOUR_DOMAIN}" target="_blank" rel="noopener noreferrer" class="contact-link">{YOUR_DOMAIN}</a> (interactive CV website)'
      )
      .replace(
        '<span class="contact-label">LinkedIn:</span> <span>${cv.personalInfo.linkedin.replace(\'https://www.linkedin.com/in/\', \'\')}</span>',
        '<span class="contact-label">LinkedIn:</span> <a href="${cv.personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">${cv.personalInfo.linkedin.replace(\'https://www.linkedin.com/in/\', \'\')}</a>'
      );

    // Download PDF-optimized HTML
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_PDF_Optimized.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Show comprehensive PDF generation instructions
    const instructions = `✅ PDF-Optimized HTML Downloaded!

🎯 BEST METHODS FOR SEARCHABLE PDF WITH CLICKABLE LINKS:

🔥 RECOMMENDED - Chrome/Edge "Save as PDF" (Best Results):
1. Open the downloaded HTML file in Chrome or Edge
2. Press Ctrl+P (Print)
3. Destination: "Save as PDF" ✅ (Chrome/Edge built-in)
4. Click "More settings"
5. Set Graphics: "Normal" (NOT "High quality")
6. Ensure "Headers and footers" is unchecked
7. Click Save
   → This preserves text selectability AND clickable links!

🛠️ PROFESSIONAL - wkhtmltopdf (Highest Quality):
For the absolute best PDF quality:
1. Install from: https://wkhtmltopdf.org/downloads.html
2. Open Command Prompt in Downloads folder
3. Run: wkhtmltopdf --page-size A4 --margin-top 0.5in --margin-bottom 0.5in --margin-left 0.5in --margin-right 0.5in --enable-local-file-access --print-media-type CV_Jose_Joaquin_Alvarez_Munoz_PDF_Optimized.html CV_Professional.pdf

⚠️ AVOID THESE (Convert text to images):
❌ "Microsoft Print to PDF" - Converts text to images!
❌ Firefox built-in PDF generator - Poor text preservation
❌ Any "Print to PDF" that's NOT Chrome/Edge's "Save as PDF"

💡 Your PDF will have selectable text AND clickable email/LinkedIn/portfolio links!`;

    alert(instructions);
    console.log('PDF-optimized HTML generated for Angular static web app');
  }
}
