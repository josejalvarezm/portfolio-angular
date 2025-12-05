/**
 * Icon Registry - Centralized Clarity Icon Registration
 * 
 * This file follows the Single Responsibility Principle by extracting
 * icon registration logic from app.component.ts.
 * 
 * Usage: Import and call registerIcons() once in app initialization
 */
import {
    ClarityIcons,
    // Core navigation icons
    userIcon,
    cogIcon,
    homeIcon,
    vmBugIcon,
    sunIcon,
    moonIcon,
    barsIcon,
    // Content icons
    codeIcon,
    briefcaseIcon,
    bookIcon,
    envelopeIcon,
    printerIcon,
    phoneHandsetIcon,
    networkGlobeIcon,
    clockIcon,
    mapMarkerIcon,
    downloadIcon,
    infoCircleIcon,
    // Development story icons
    calendarIcon,
    applicationIcon,
    boltIcon,
    successStandardIcon,
    barChartIcon,
    warningStandardIcon,
    dashboardIcon,
    // CV dropdown icons
    fileGroupIcon,
    angleIcon,
    chatBubbleIcon
} from '@cds/core/icon';

/**
 * All icons used in the application, grouped by category
 */
export const APP_ICONS = {
    navigation: [
        userIcon,
        cogIcon,
        homeIcon,
        vmBugIcon,
        sunIcon,
        moonIcon,
        barsIcon
    ],
    content: [
        codeIcon,
        briefcaseIcon,
        bookIcon,
        envelopeIcon,
        printerIcon,
        phoneHandsetIcon,
        networkGlobeIcon,
        clockIcon,
        mapMarkerIcon,
        downloadIcon,
        infoCircleIcon
    ],
    developmentStory: [
        calendarIcon,
        applicationIcon,
        boltIcon,
        successStandardIcon,
        barChartIcon,
        warningStandardIcon,
        dashboardIcon
    ],
    cvDropdown: [
        fileGroupIcon,
        angleIcon,
        chatBubbleIcon
    ]
} as const;

/**
 * Register all application icons with Clarity
 * Call this once during app initialization
 */
export function registerAppIcons(): void {
    ClarityIcons.addIcons(
        ...APP_ICONS.navigation,
        ...APP_ICONS.content,
        ...APP_ICONS.developmentStory,
        ...APP_ICONS.cvDropdown
    );
}

/**
 * Get all icon names for reference
 */
export function getRegisteredIconNames(): string[] {
    return [
        ...APP_ICONS.navigation,
        ...APP_ICONS.content,
        ...APP_ICONS.developmentStory,
        ...APP_ICONS.cvDropdown
    ].map(icon => icon[0] as string);
}
