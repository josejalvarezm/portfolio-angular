import { Injectable } from '@angular/core';
import { CVData } from './cv.service';

/**
 * CV Template Service - HTML Template Generation
 * 
 * This service follows the Single Responsibility Principle by extracting
 * HTML/CSS template generation from CvService.
 * 
 * Responsibilities:
 * - HTML CV template generation
 * - CSS styles for CV rendering
 * - Print-optimized styling
 */
@Injectable({
    providedIn: 'root'
})
export class CvTemplateService {

    /**
     * Generate CSS styles for the CV
     */
    generateStyles(): string {
        return `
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

            .section {
                margin-bottom: 12px !important;
                page-break-inside: avoid;
            }

            .contact-info {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 10px !important;
                margin-bottom: 10px !important;
            }

            .contact-item {
                flex: 1 !important;
                min-width: 200px !important;
            }

            .skills-grid {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 10px !important;
                page-break-inside: avoid;
            }

            .skill-category {
                flex: 1 !important;
                min-width: 150px !important;
                margin-bottom: 5px !important;
            }

            ul { margin: 5px 0 !important; }
            li { margin-bottom: 2px !important; }

            .experience-item, .achievement-item {
                margin-bottom: 10px !important;
                page-break-inside: avoid;
            }

            .section-title, h3 {
                page-break-after: avoid;
                margin-bottom: 8px !important;
            }

            * {
                -webkit-user-select: text !important;
                user-select: text !important;
            }

            .contact-link {
                color: #007cbb !important;
                text-decoration: none !important;
                border-bottom: 1px dotted #007cbb !important;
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
            -webkit-user-select: text !important;
            user-select: text !important;
        }

        *, *::before, *::after {
            -webkit-user-select: text !important;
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
        }

        .header h2 {
            margin: 5px 0 0 0;
            font-size: 14pt;
            color: #333333;
            font-weight: normal;
        }

        .section {
            margin-bottom: 15px;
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
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 15px;
        }

        .contact-item {
            flex: 1;
            min-width: 250px;
            font-size: 10pt;
        }

        .contact-label {
            font-weight: bold;
            display: inline-block;
            width: 80px;
        }

        .contact-link {
            color: #007cbb;
            text-decoration: none;
            border-bottom: 1px dotted #007cbb;
        }

        .contact-link:hover {
            color: #005c8a;
            text-decoration: underline;
        }

        .experience-item, .achievement-item {
            margin-bottom: 12px;
            border-left: 3px solid #007cbb;
            padding-left: 15px;
        }

        .experience-header {
            font-weight: bold;
            color: #007cbb;
            font-size: 12pt;
        }

        .experience-period {
            font-style: italic;
            color: #666;
            margin-left: 8px;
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

        ul { margin: 8px 0; padding-left: 20px; }
        li { margin-bottom: 3px; }

        .skills-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: space-between;
        }

        .skill-category {
            flex: 1;
            min-width: 200px;
            margin-bottom: 8px;
        }

        .skill-category-title {
            font-weight: bold;
            color: #007cbb;
            margin-bottom: 3px;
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
        }

        .download-btn:hover {
            background: #005c8a;
        }
    `;
    }

    /**
     * Generate header section HTML
     */
    generateHeader(cv: CVData): string {
        return `
    <header class="header">
        <h1 role="heading" aria-level="1">${cv.personalInfo.name}</h1>
        <h2 role="heading" aria-level="2">${cv.personalInfo.title}</h2>
    </header>`;
    }

    /**
     * Generate contact section HTML
     */
    generateContactSection(cv: CVData): string {
        return `
    <section class="section" aria-labelledby="contact-heading">
        <h3 class="section-title" id="contact-heading">CONTACT INFORMATION</h3>
        <div class="contact-info">
            <div class="contact-item">
                <span class="contact-label">Email:</span> 
                <a href="mailto:${cv.personalInfo.email}" class="contact-link">${cv.personalInfo.email}</a>
            </div>
            <div class="contact-item">
                <span class="contact-label">Portfolio:</span> 
                <a href="https://{YOUR_DOMAIN}" target="_blank" rel="noopener noreferrer" class="contact-link">{YOUR_DOMAIN}</a>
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
                <span class="contact-label">LinkedIn:</span> 
                <a href="${cv.personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">
                    ${cv.personalInfo.linkedin.replace('https://www.linkedin.com/in/', '')}
                </a>
            </div>
        </div>
    </section>`;
    }

    /**
     * Generate summary section HTML
     */
    generateSummarySection(cv: CVData): string {
        return `
    <section class="section" aria-labelledby="summary-heading">
        <h3 class="section-title" id="summary-heading">PROFESSIONAL SUMMARY</h3>
        <p>${cv.summary}</p>
    </section>`;
    }

    /**
     * Generate achievements section HTML
     */
    generateAchievementsSection(cv: CVData): string {
        return `
    <section class="section" aria-labelledby="achievements-heading">
        <h3 class="section-title" id="achievements-heading">KEY ACHIEVEMENTS</h3>
        <ul>
            ${cv.keyAchievements.map(achievement => `<li>${achievement}</li>`).join('')}
        </ul>
    </section>`;
    }

    /**
     * Generate skills section HTML
     */
    generateSkillsSection(cv: CVData): string {
        return `
    <div class="section">
        <div class="section-title">CORE TECHNICAL SKILLS</div>
        <div class="skill-category-title">Primary Stack:</div>
        <ul>
            ${cv.coreSkills.primary.map(skill => `<li><strong>${skill.name}</strong> (${skill.experience})</li>`).join('')}
        </ul>

        <div class="skill-category-title">Modern Development Practices:</div>
        <ul>
            ${cv.coreSkills.modernPractices.map(skill => `<li>${skill}</li>`).join('')}
        </ul>

        <div class="skills-grid">
            <div class="skill-category">
                <div class="skill-category-title">Frontend:</div>
                <ul>${cv.coreSkills.frontend.map(skill => `<li>${skill}</li>`).join('')}</ul>
            </div>
            <div class="skill-category">
                <div class="skill-category-title">Backend:</div>
                <ul>${cv.coreSkills.backend.map(skill => `<li>${skill}</li>`).join('')}</ul>
            </div>
            <div class="skill-category">
                <div class="skill-category-title">Database & Performance:</div>
                <ul>${cv.coreSkills.databasePerformance.map(skill => `<li>${skill}</li>`).join('')}</ul>
            </div>
            <div class="skill-category">
                <div class="skill-category-title">Cloud & DevOps:</div>
                <ul>${cv.coreSkills.cloudDevOps.map(skill => `<li>${skill}</li>`).join('')}</ul>
            </div>
            <div class="skill-category">
                <div class="skill-category-title">Continuous Innovation:</div>
                <p>${cv.coreSkills.continuousInnovation.description}</p>
                <ul>${cv.coreSkills.continuousInnovation.technologies.map(skill => `<li>${skill}</li>`).join('')}</ul>
            </div>
        </div>
    </div>`;
    }

    /**
     * Generate experience section HTML
     */
    generateExperienceSection(cv: CVData): string {
        return `
    <div class="section">
        <div class="section-title">PROFESSIONAL EXPERIENCE</div>
        ${cv.experience.map(exp => `
            <div class="experience-item">
                <div class="experience-header">
                    <span>${exp.company} - ${exp.location} <span class="experience-period">${exp.period}</span></span>
                </div>
                <div class="experience-role">${exp.role}</div>
                ${exp.reporting ? `<div>${exp.reporting}</div>` : ''}
                <div class="experience-description">${exp.description}</div>
                <ul>${exp.highlights.map(highlight => `<li>${highlight}</li>`).join('')}</ul>
                <div class="technologies"><strong>Technologies:</strong> ${exp.technologies}</div>
            </div>
        `).join('')}
    </div>`;
    }

    /**
     * Generate education section HTML
     */
    generateEducationSection(cv: CVData): string {
        return `
    <div class="section">
        <div class="section-title">EDUCATION</div>
        <div class="experience-item">
            <div class="experience-header">
                <span>${cv.education.institution} - ${cv.education.location}</span>
            </div>
            <div class="experience-role">${cv.education.degree}</div>
            <div><strong>Focus Areas:</strong> ${cv.education.focusAreas.join(', ')}</div>
            <p>${cv.education.description}</p>
        </div>
    </div>`;
    }

    /**
     * Generate technical achievements section HTML
     */
    generateTechnicalAchievementsSection(cv: CVData): string {
        return `
    <div class="section">
        <div class="section-title">TECHNICAL ACHIEVEMENTS</div>
        ${cv.technicalAchievements.map(achievement => `
            <div class="achievement-item">
                <div class="experience-role">${achievement.title}</div>
                <div>${achievement.description}</div>
            </div>
        `).join('')}
    </div>`;
    }

    /**
     * Generate differentiators section HTML
     */
    generateDifferentiatorsSection(cv: CVData): string {
        return `
    <section class="section" aria-labelledby="differentiators-heading">
        <h3 class="section-title" id="differentiators-heading">PROFESSIONAL DIFFERENTIATORS</h3>
        <ul>
            ${cv.professionalDifferentiators.map(diff => `<li>${diff}</li>`).join('')}
        </ul>
    </section>`;
    }

    /**
     * Generate AI case study section HTML (optional)
     */
    generateAiCaseStudySection(cv: CVData): string {
        if (!cv.aiCaseStudy) {
            return '';
        }

        return `
    <section class="section" aria-labelledby="ai-case-study-heading">
        <h3 class="section-title" id="ai-case-study-heading">AI-AUGMENTED DEVELOPMENT CASE STUDY</h3>
        <div class="experience-item">
            <div class="experience-header">
                <span>${cv.aiCaseStudy.title} <span class="experience-period">${cv.aiCaseStudy.period}</span></span>
            </div>
            <div class="experience-role">Live Production: 
                <a href="https://${cv.aiCaseStudy.liveUrl.split(' ')[0]}" target="_blank" rel="noopener noreferrer" class="contact-link">
                    ${cv.aiCaseStudy.liveUrl}
                </a>
            </div>
            <div class="experience-description">${cv.aiCaseStudy.description}</div>

            <div class="skill-category-title">Measurable Results:</div>
            <ul>${cv.aiCaseStudy.results.map(result => `<li>${result}</li>`).join('')}</ul>

            <div class="skill-category-title">Technical Implementation:</div>
            <ul>${cv.aiCaseStudy.technicalImplementation.map(tech => `<li>${tech}</li>`).join('')}</ul>

            <div class="skill-category-title">Business Impact:</div>
            <ul>${cv.aiCaseStudy.businessImpact.map(impact => `<li>${impact}</li>`).join('')}</ul>

            <p><strong>${cv.aiCaseStudy.conclusion}</strong></p>
        </div>
    </section>`;
    }

    /**
     * Generate complete HTML CV document
     */
    generateFullHtml(cv: CVData, currentDate: string): string {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <meta name="format-detection" content="telephone=no">
    <title>Jose Joaquin Alvarez Muñoz - CV | {YOUR_DOMAIN}</title>
    <style>${this.generateStyles()}</style>
</head>
<body>
    <div class="download-buttons no-print">
        <button class="download-btn" onclick="window.print(); return false;">🖨️ Print CV</button>
    </div>

    ${this.generateHeader(cv)}
    ${this.generateContactSection(cv)}
    ${this.generateSummarySection(cv)}
    ${this.generateAchievementsSection(cv)}
    ${this.generateSkillsSection(cv)}
    ${this.generateExperienceSection(cv)}
    ${this.generateEducationSection(cv)}
    ${this.generateTechnicalAchievementsSection(cv)}
    ${this.generateDifferentiatorsSection(cv)}
    ${this.generateAiCaseStudySection(cv)}

    <div class="section">
        <div class="section-title">AVAILABILITY</div>
        <p>Immediately</p>
    </div>

    <div class="print-info">
        Generated from {YOUR_DOMAIN} - ${currentDate}
    </div>
</body>
</html>`;
    }
}
