# CV Design Proposal Using Clarity Components

## Overview
This document outlines a comprehensive design approach for presenting Jose Joaquín Álvarez Muñoz's CV using VMware Clarity Design System components. The proposal leverages Clarity's modern, clean aesthetic and component library to create an engaging, professional, and responsive CV presentation.

## Layout Structure

### Main Container Structure
We'll use Clarity's main container layout pattern with:
- Header (for name and navigation)
- Vertical navigation (for section navigation)
- Content area (for displaying CV content)

```html
<div class="main-container">
  <header class="header header-6">
    <!-- Header content -->
  </header>
  <div class="content-container">
    <div class="content-area">
      <!-- CV content sections -->
    </div>
    <clr-vertical-nav>
      <!-- Section navigation -->
    </clr-vertical-nav>
  </div>
</div>
```

## Section-by-Section Component Recommendations

### 1. Header
**Components:** Clarity Header, Branding
- Use `header-6` (slim header) with branding section
- Include name and professional title
- Optional: Add theme toggle button for light/dark mode switching

### 2. Navigation
**Components:** Clarity Vertical Navigation
- Create navigation links for each major CV section:
  - Profile
  - Key Technologies
  - Experience
  - Education
  - Contact
- Use `clrVerticalNavLink` with appropriate icons for each section

### 3. Profile Section
**Components:** Card, Typography
- Use a `clr-card` with profile photo (if available)
- Implement card sections for personal details and professional summary
- Use Clarity typography classes for proper text hierarchy

```html
<div class="clr-row">
  <div class="clr-col-12">
    <div class="card">
      <div class="card-header">
        Profile
      </div>
      <div class="card-block">
        <div class="card-media-block">
          <!-- Optional profile image -->
          <div class="card-media-description">
            <span class="card-media-title">Jose Joaquín Álvarez Muñoz</span>
            <span class="card-media-text">Senior Full-Stack Software Developer</span>
          </div>
        </div>
        <div class="card-text">
          <!-- Profile text -->
        </div>
      </div>
    </div>
  </div>
</div>
```

### 4. Contact Information
**Components:** Card, List, Badge
- Present contact details in a compact card
- Use Clarity icons for each contact method (phone, email, etc.)
- Add LinkedIn as a badge with link

### 5. Key Technologies
**Components:** Tabs, Badge, Progress
- Use `clr-tabs` to separate Core Projects and Side Projects
- Present technologies as badges with appropriate colors
- Consider using progress bars to indicate proficiency levels

```html
<clr-tabs>
  <clr-tab>
    <button clrTabLink>Core Projects</button>
    <clr-tab-content>
      <div class="clr-row">
        <div class="clr-col-12">
          <h4>Frontend</h4>
          <span class="badge badge-info">Angular 17/18</span>
          <span class="badge badge-info">TypeScript</span>
          <!-- More technology badges -->
        </div>
        <!-- More technology categories -->
      </div>
    </clr-tab-content>
  </clr-tab>
  <clr-tab>
    <button clrTabLink>Side Projects</button>
    <clr-tab-content>
      <!-- Side project technologies -->
    </clr-tab-content>
  </clr-tab>
</clr-tabs>
```

### 6. Career History
**Components:** Timeline, Card, Accordion
- Implement a vertical timeline using Clarity cards and custom CSS
- Use `clr-accordion` for expandable job details
- Group achievements under each position with Clarity lists

```html
<div class="timeline">
  <div class="timeline-item">
    <div class="timeline-item-connector"></div>
    <div class="timeline-item-content">
      <div class="clr-accordion">
        <clr-accordion-panel>
          <clr-accordion-title>The Conservative Party – CCHQ (2013 - Present)</clr-accordion-title>
          <clr-accordion-content>
            <p>Developed and maintained a mission-critical CRM platform...</p>
            <h5>Key Contributions:</h5>
            <ul class="list">
              <li>Front-End Evolution and Modernization: Spearheaded the evolution...</li>
              <!-- More achievements -->
            </ul>
          </clr-accordion-content>
        </clr-accordion-panel>
      </div>
    </div>
  </div>
  <!-- More timeline items for previous positions -->
</div>
```

### 7. Education
**Components:** Card, List
- Simple card layout for education details
- Use Clarity typography for degree and institution

## Interactive Elements

### 1. Theme Switching
- Implement a toggle for light/dark theme using Clarity's built-in theming
- Use the `cds-theme` attribute on the body element

### 2. Responsive Considerations
- Use Clarity's grid system (`clr-row` and `clr-col-*`) for responsive layouts
- Implement collapsible navigation for mobile views
- Ensure proper stacking of cards on smaller screens

### 3. Print Version
- Add a print button that formats the CV for printing
- Use CSS media queries to optimize the print layout

### 4. Search Functionality
- Implement the search box in the header to allow filtering CV content
- Use Angular filtering to show/hide sections based on search terms

### 5. Skill Visualization
- Use Clarity's progress bars or custom data visualization for skills
- Consider radar charts or horizontal bar charts for technology proficiency

## Component Implementation Examples

### Header with Navigation
```html
<!--<header class="header header-6">-->
<!--  <div class="branding">-->
<!--    <a href="javascript:void(0)">-->
<!--      <cds-icon shape="user"></cds-icon>-->
<!--      <span class="title">Jose Joaquín Álvarez Muñoz</span>-->
<!--    </a>-->
<!--  </div>-->
<!--  <div class="header-actions">-->
<!--    <a href="javascript:void(0)" class="nav-link nav-icon" aria-label="settings" (click)="toggleTheme()">-->
<!--      <cds-icon shape="sun" *ngIf="isDarkTheme"></cds-icon>-->
<!--      <cds-icon shape="moon" *ngIf="!isDarkTheme"></cds-icon>-->
<!--    </a>-->
<!--    <a href="javascript:void(0)" class="nav-link nav-icon" aria-label="print" (click)="printCV()">-->
<!--      <cds-icon shape="printer"></cds-icon>-->
<!--    </a>-->
<!--  </div>-->
<!--</header>-->
```

### Vertical Navigation
```html
<clr-vertical-nav [clrVerticalNavCollapsible]="true">
  <a clrVerticalNavLink routerLink="./profile" routerLinkActive="active">
    <cds-icon clrVerticalNavIcon shape="user"></cds-icon>
    Profile
  </a>
  <a clrVerticalNavLink routerLink="./technologies" routerLinkActive="active">
    <cds-icon clrVerticalNavIcon shape="code"></cds-icon>
    Technologies
  </a>
  <a clrVerticalNavLink routerLink="./experience" routerLinkActive="active">
    <cds-icon clrVerticalNavIcon shape="briefcase"></cds-icon>
    Experience
  </a>
  <a clrVerticalNavLink routerLink="./education" routerLinkActive="active">
    <cds-icon clrVerticalNavIcon shape="book"></cds-icon>
    Education
  </a>
  <a clrVerticalNavLink routerLink="./contact" routerLinkActive="active">
    <cds-icon clrVerticalNavIcon shape="envelope"></cds-icon>
    Contact
  </a>
</clr-vertical-nav>
```

## Responsive Design Approach

The design will follow these responsive principles:
1. Desktop: Full layout with visible vertical navigation
2. Tablet: Collapsible navigation with hamburger toggle
3. Mobile: Stacked cards with full-width layout and hidden navigation accessible via menu

## Implementation Phases

### Phase 1: Basic Structure
- Set up main container layout
- Implement header and navigation
- Create basic content area structure

### Phase 2: Content Components
- Implement each section with appropriate Clarity components
- Style typography and spacing
- Add basic interactivity

### Phase 3: Enhanced Features
- Add theme switching
- Implement responsive behaviors
- Add print functionality
- Optimize for accessibility

## Conclusion

This design approach leverages Clarity's component library to create a modern, professional CV presentation. The use of cards, accordions, and tabs helps organize the extensive information in Jose's CV while maintaining readability and visual appeal. The responsive design ensures the CV is accessible across all devices, and the interactive elements enhance user engagement.
