import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface MarkdownCVResponse {
  id: number;
  cv_id: number;
  cv_name: string;
  file_name: string;
  content: string;
  file_size: number;
  created_at: string;
  updated_at: string;
  mime_type: string;
}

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
    primary: { name: string; experience: string; level: string }[];
    modernPractices: string[];
    frontend: string[];
    backend: string[];
    databasePerformance: string[];
    cloudDevOps: string[];
    continuousInnovation: {
      description: string;
      technologies: string[];
    };
  };
  experience: {
    company: string;
    location: string;
    period: string;
    role: string;
    reporting?: string;
    description: string;
    highlights: string[];
    technologies: string;
  }[];
  education: {
    institution: string;
    degree: string;
    location: string;
    focusAreas: string[];
    description: string;
  };
  technicalAchievements: {
    title: string;
    description: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private cvDataUrl = 'assets/data/cv-data.json';
  
  // Markdown CV management
  private markdownContentSubject = new BehaviorSubject<MarkdownCVResponse | null>(null);
  public markdownContent$ = this.markdownContentSubject.asObservable();

  // Environment-based configuration following contact.service.ts pattern
  private readonly apiUrl = environment.apiUrl;
  private readonly enableFallback = environment.enableApiFallback;

  constructor(
    private http: HttpClient
  ) {}

  getCVData(): Observable<CVData> {
    return this.http.get<CVData>(this.cvDataUrl);
  }

  generateTextCV(): Observable<string> {
    return this.getCVData().pipe(
      map(cv => {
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

CORE TECHNICAL SKILLS
----------------------
Primary Stack:
${cv.coreSkills.primary.map(skill => `• ${skill.name} (${skill.experience})`).join('\n')}

Modern Development Practices:
${cv.coreSkills.modernPractices.map(skill => `• ${skill}`).join(', ')}

Frontend Development:
${cv.coreSkills.frontend.map(skill => `• ${skill}`).join(', ')}

Backend Development:
${cv.coreSkills.backend.map(skill => `• ${skill}`).join(', ')}

Database & Performance:
${cv.coreSkills.databasePerformance.map(skill => `• ${skill}`).join(', ')}

Cloud & DevOps:
${cv.coreSkills.cloudDevOps.map(skill => `• ${skill}`).join(', ')}

Continuous Innovation:
${cv.coreSkills.continuousInnovation.description}
${cv.coreSkills.continuousInnovation.technologies.map(skill => `• ${skill}`).join('\n')}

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

PROFESSIONAL DIFFERENTIATORS
-----------------------------
${cv.professionalDifferentiators.map(diff => `• ${diff}`).join('\n')}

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

AVAILABILITY
============
Immediately

===============================================================================
                           Generated from CV Website Project
                                  ${currentDate}
===============================================================================`;
      })
    );
  }

  downloadTextCV(): void {
    this.generateTextCV().subscribe(cvText => {
      const blob = new Blob([cvText], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_Compact.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    });
  }

  generateHtmlCV(): Observable<string> {
    return this.getCVData().pipe(
      map(cv => {
        const currentDate = new Date().toLocaleDateString('en-GB', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        return `<!DOCTYPE html>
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

            /* Reduce gaps between sections */
            .section {
                margin-bottom: 12px !important;
                page-break-inside: avoid;
            }

            /* Optimize contact info for print */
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

            /* Fix skills grid for print */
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

            /* Tighter spacing for print */
            ul {
                margin: 5px 0 !important;
            }

            li {
                margin-bottom: 2px !important;
            }

            .experience-item, .achievement-item {
                margin-bottom: 10px !important;
                page-break-inside: avoid;
            }

            /* Prevent section titles from being orphaned */
            .section-title, h3 {
                page-break-after: avoid;
                margin-bottom: 8px !important;
            }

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
            margin-bottom: 12px;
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
        }        .primary-skills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 15px;
        }

        .primary-skill {
            flex: 1;
            min-width: 120px;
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

    <div class="section">
        <div class="section-title">CORE TECHNICAL SKILLS</div>
          <div class="skill-category-title">Primary Stack:</div>        <ul>
            ${cv.coreSkills.primary.map(skill => `<li><strong>${skill.name}</strong> (${skill.experience})</li>`).join('')}
        </ul>

        <div class="skill-category-title">Modern Development Practices:</div>
        <ul>
            ${cv.coreSkills.modernPractices.map(skill => `<li>${skill}</li>`).join('')}
        </ul>

<div class="skills-grid">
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
                <div class="skill-category-title">Database & Performance:</div>
                <ul>
                    ${cv.coreSkills.databasePerformance.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Cloud & DevOps:</div>
                <ul>
                    ${cv.coreSkills.cloudDevOps.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>

            <div class="skill-category">
                <div class="skill-category-title">Continuous Innovation:</div>
                <p>${cv.coreSkills.continuousInnovation.description}</p>
                <ul>
                    ${cv.coreSkills.continuousInnovation.technologies.map(skill => `<li>${skill}</li>`).join('')}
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

    <section class="section" aria-labelledby="differentiators-heading">
        <h3 class="section-title" id="differentiators-heading">PROFESSIONAL DIFFERENTIATORS</h3>
        <ul>
            ${cv.professionalDifferentiators.map(diff => `<li>${diff}</li>`).join('')}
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

    <div class="section">
        <div class="section-title">AVAILABILITY</div>
        <p>Immediately</p>
    </div>    <div class="print-info">
        Generated from {YOUR_DOMAIN} - ${currentDate}
    </div><script>
        function downloadTextVersion() {
            const textContent = \`===============================================================================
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
${cv.keyAchievements.map(achievement => `• ${achievement}`).join('\\n')}

CORE TECHNICAL SKILLS
----------------------
Primary Stack:
${cv.coreSkills.primary.map(skill => `• ${skill.name} (${skill.experience})`).join('\\n')}

Modern Development Practices:
${cv.coreSkills.modernPractices.map(skill => `• ${skill}`).join(', ')}

Frontend Development:
${cv.coreSkills.frontend.map(skill => `• ${skill}`).join(', ')}

Backend Development:
${cv.coreSkills.backend.map(skill => `• ${skill}`).join(', ')}

Database & Performance:
${cv.coreSkills.databasePerformance.map(skill => `• ${skill}`).join(', ')}

Cloud & DevOps:
${cv.coreSkills.cloudDevOps.map(skill => `• ${skill}`).join(', ')}

Continuous Innovation:
${cv.coreSkills.continuousInnovation.description}
${cv.coreSkills.continuousInnovation.technologies.map(skill => `• ${skill}`).join('\\n')}

PROFESSIONAL EXPERIENCE
========================

${cv.experience.map(exp => `
${exp.company.toUpperCase()} - ${exp.location}                     ${exp.period}
${exp.role}
${exp.reporting ? exp.reporting + '\\n' : ''}
${exp.description}

${exp.highlights.map(highlight => `• ${highlight}`).join('\\n')}

Technologies: ${exp.technologies}
`).join('\\n')}

EDUCATION
=========
${cv.education.institution} - ${cv.education.location}
${cv.education.degree}
Focus Areas: ${cv.education.focusAreas.join(', ')}

${cv.education.description}

TECHNICAL ACHIEVEMENTS
======================
${cv.technicalAchievements.map(achievement => `• ${achievement.title}: ${achievement.description}`).join('\\n')}

PROFESSIONAL DIFFERENTIATORS
-----------------------------
${cv.professionalDifferentiators.map(diff => `• ${diff}`).join('\\n')}

AI-AUGMENTED DEVELOPMENT CASE STUDY
-----------------------------------
${cv.aiCaseStudy?.title || 'AI-Augmented Development Case Study'}
${cv.aiCaseStudy?.period || ''} | Live Production: ${cv.aiCaseStudy?.liveUrl || ''}

${cv.aiCaseStudy?.description || ''}

Measurable Results:
${cv.aiCaseStudy?.results.map(result => `• ${result}`).join('\\n') || ''}

Technical Implementation:
${cv.aiCaseStudy?.technicalImplementation.map(tech => `• ${tech}`).join('\\n') || ''}

Business Impact:
${cv.aiCaseStudy?.businessImpact.map(impact => `• ${impact}`).join('\\n') || ''}

${cv.aiCaseStudy?.conclusion || ''}

AVAILABILITY
============
Immediately

===============================================================================
                           Generated from CV Website Project
                                  ${currentDate}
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
      })
    );
  }

  downloadHtmlCV(): void {
    this.generateHtmlCV().subscribe(htmlContent => {
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV_Jose_Joaquin_Alvarez_Munoz.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    });
  }
  openPrintableCV(): void {
    this.generateHtmlCV().subscribe(htmlContent => {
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

        });
      }
    });
  }

  generatePDFOptimizedCV(): void {
    this.generateHtmlCV().subscribe(baseHtmlContent => {
      const htmlContent = baseHtmlContent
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
    });
  }

  // Method to download full CV PDFs
  downloadFullCV(type: 'executive' | 'extended'): void {
    const fileName = type === 'executive'
      ? 'Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    const filePath = type === 'executive'
      ? 'assets/docs/ExecutiveCV/Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'assets/docs/ExtendedCV/Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.click();
  }

  /**
   * Load markdown CV content for the specified CV ID with proper fallback chain
   * @param cvId The ID of the CV to fetch
   */
  loadMarkdownCV(cvId: number): void {
    if (environment.debug?.enableApiLogging) {
      console.log(`📋 CvService: Starting markdown CV load for ID: ${cvId}`);
    }
    
    // Try API first, then fallback to local file, then fallback content
    this.loadMarkdownFromApi(cvId).pipe(
      switchMap(apiContent => {
        if (apiContent) {
          if (environment.debug?.enableApiLogging) {
            console.log('✅ CvService: Successfully loaded markdown from API');
          }
          return of(apiContent);
        }
        console.warn('⚠️ CvService: API loading failed, falling back to local file');
        return this.loadMarkdownFromFile();
      }),
      switchMap(fileContent => {
        if (fileContent) {
          if (environment.debug?.enableApiLogging) {
            console.log('✅ CvService: Successfully loaded markdown from file');
          }
          return of(fileContent);
        }
        console.warn('⚠️ CvService: File loading failed, using fallback content');
        return of(this.createFallbackMarkdownContent());
      }),
      catchError(error => {
        console.error('🚨 CvService: All markdown loading methods failed:', error);
        return of(this.createFallbackMarkdownContent());
      })
    ).subscribe({
      next: (content) => {
        this.markdownContentSubject.next(content);
        if (environment.debug?.enableApiLogging) {
          console.log('✅ CvService: Markdown content loaded successfully:', content.cv_name);
        }
      },
      error: (error) => {
        console.error('🚨 CvService: Critical error in loadMarkdownCV:', error);
        this.markdownContentSubject.next(this.createFallbackMarkdownContent());
      }
    });
  }

  private loadMarkdownFromApi(cvId: number): Observable<MarkdownCVResponse | null> {
    const apiUrl = `${this.apiUrl}/api/cvs/${cvId}/markdown`;
    
    if (environment.debug?.enableApiLogging) {
      console.log(`🔄 CvService: Loading markdown CV ${cvId} from API:`, apiUrl);
    }
    
    return this.http.get<MarkdownCVResponse>(apiUrl).pipe(
      catchError(error => {
        console.warn('❌ CvService: API markdown loading failed:', error);
        if (!this.enableFallback) {
          console.error('🚨 CvService: Fallback disabled, API failure is critical');
        }
        return of(null);
      })
    );
  }

  private loadMarkdownFromFile(): Observable<MarkdownCVResponse | null> {
    const filePath = 'assets/docs/Jose Joaquin Alvarez Munoz - Extended CV.md';
    
    if (environment.debug?.enableApiLogging) {
      console.log('📄 CvService: Falling back to local markdown file:', filePath);
    }
    
    return this.http.get(filePath, { responseType: 'text' }).pipe(
      map(content => ({
        id: 0,
        cv_id: 1,
        cv_name: 'Jose Joaquín Álvarez Muñoz - Extended CV (Offline)',
        file_name: 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.md',
        content: content,
        file_size: content.length,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        mime_type: 'text/markdown'
      } as MarkdownCVResponse)),
      catchError(error => {
        console.warn('❌ CvService: File markdown loading failed:', error);
        return of(null);
      })
    );
  }

  private createFallbackMarkdownContent(): MarkdownCVResponse {
    return {
      id: 0,
      cv_id: 1,
      cv_name: 'CV Content Unavailable',
      file_name: 'cv_unavailable.md',
      content: '# CV Content Unavailable\n\nSorry, the CV content could not be loaded at this time. Please try again later or contact the administrator.',
      file_size: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      mime_type: 'text/markdown'
    };
  }

  /**
   * Get the current markdown CV content
   * @returns Observable containing the current markdown CV response
   */
  getMarkdownCV(): Observable<MarkdownCVResponse | null> {
    return this.markdownContent$;
  }

  /**
   * Convenience method to get just the markdown content as a string
   * @returns Observable containing only the markdown content string
   */
  getMarkdownContent(): Observable<string> {
    return this.markdownContent$.pipe(
      map(response => response?.content || 'CV not available')
    );
  }

  /**
   * Manually refresh markdown CV data (useful for retry scenarios)
   * @param cvId The ID of the CV to refresh
   */
  refreshMarkdownCV(cvId: number): void {
    this.loadMarkdownCV(cvId);
  }

  /**
   * Check if data is loaded from API or fallback content
   */
  isMarkdownFromApi(): Observable<boolean> {
    return this.markdownContent$.pipe(
      map(content => {
        if (!content) return false;
        // API content will have proper ID and timestamps, fallback will have id: 0
        return content.id > 0;
      })
    );
  }

  /**
   * Get data source information for debugging
   */
  getMarkdownDataSource(): Observable<'api' | 'file' | 'fallback' | 'unknown'> {
    return this.markdownContent$.pipe(
      map(content => {
        if (!content) return 'unknown';
        if (content.id > 0) return 'api';
        if (content.cv_name.includes('(Offline)')) return 'file';
        return 'fallback';
      })
    );
  }

  /**
   * Download CV as PDF from Cloudflare Workers API
   * Follows established service pattern with fallback to local assets
   */
  downloadPdfCV(type: 'executive' | 'extended' = 'executive'): void {
    const cvId = 1; // CV ID in the database
    const template = type === 'executive' ? 'executive' : 'default';
    
    const fileName = type === 'executive'
      ? 'Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    // Try API first, then fallback to local assets
    if (this.apiUrl && this.enableFallback) {
      this.downloadPdfFromApi(cvId, template, fileName, type);
    } else {
      this.downloadPdfFromAssets(type, fileName);
    }
  }

  /**
   * Download PDF from Cloudflare Workers API
   */
  private downloadPdfFromApi(cvId: number, template: string, fileName: string, type: 'executive' | 'extended'): void {
    const apiUrl = `${this.apiUrl}/api/cvs/${cvId}/pdf?template=${template}`;
    
    console.log('🚀 CvService: Attempting PDF download from API:', apiUrl);
    
    // Create download link that calls the API
    const link = document.createElement('a');
    link.href = apiUrl;
    link.download = fileName;
    link.target = '_blank'; // Opens in new tab if download fails
    
    // Handle fallback if API fails
    link.onerror = () => {
      console.warn('⚠️ CvService: API download failed, falling back to local assets');
      this.downloadPdfFromAssets(type, fileName);
    };
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Fallback: Download PDF from local assets
   */
  private downloadPdfFromAssets(type: 'executive' | 'extended', fileName: string): void {
    const filePath = type === 'executive'
      ? 'assets/docs/ExecutiveCV/Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'assets/docs/ExtendedCV/Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    console.log('📂 CvService: Downloading PDF from local assets:', filePath);
    
    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
