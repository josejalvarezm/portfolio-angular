import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

/**
 * Cached response with expiry timestamp
 */
export interface CachedItem<T> {
    data: T;
    timestamp: number;
    expiresAt: number;
}

/**
 * Cache configuration for different section types
 */
export interface CacheConfig {
    defaultTtl: number;
    sectionTtl: Record<string, number>;
}

/**
 * Cache Service - Centralized Caching Logic
 * 
 * This service follows the Single Responsibility Principle by extracting
 * caching logic from CvApiService. It provides:
 * - Instance-based caching (no static properties)
 * - TTL management
 * - Cache invalidation
 * - Memory-efficient storage
 * 
 * Previously this was a static Map in CvApiService (anti-pattern).
 */
@Injectable({
    providedIn: 'root'
})
export class CacheService {
    private cache = new Map<string, CachedItem<unknown>>();

    private readonly config: CacheConfig = {
        defaultTtl: environment.cache?.defaultTtl || 15 * 60 * 1000, // 15 minutes
        sectionTtl: environment.cache?.sectionSpecificTtl || {
            profile: 30 * 60 * 1000,      // 30 minutes
            technologies: 20 * 60 * 1000, // 20 minutes
            experience: 25 * 60 * 1000,   // 25 minutes
            education: 60 * 60 * 1000,    // 1 hour
            contact: 45 * 60 * 1000,      // 45 minutes
            achievements: 20 * 60 * 1000, // 20 minutes
            home: 10 * 60 * 1000          // 10 minutes
        }
    };

    constructor() {
        // Set up periodic cache cleanup
        this.startCleanupTimer();
    }

    /**
     * Get cached value if valid, otherwise return null
     */
    get<T>(key: string): T | null {
        const cached = this.cache.get(key) as CachedItem<T> | undefined;

        if (!cached) {
            return null;
        }

        if (this.isExpired(cached)) {
            this.cache.delete(key);
            if (environment.debug?.enableCacheLogging) {
                console.log(`🗑️ Cache expired: ${key}`);
            }
            return null;
        }

        if (environment.debug?.enableCacheLogging) {
            const remainingMs = cached.expiresAt - Date.now();
            console.log(`✅ Cache hit: ${key} (expires in ${Math.round(remainingMs / 1000)}s)`);
        }

        return cached.data;
    }

    /**
     * Store value in cache with TTL
     */
    set<T>(key: string, value: T, ttlMs?: number): void {
        const ttl = ttlMs ?? this.config.defaultTtl;
        const now = Date.now();

        const item: CachedItem<T> = {
            data: value,
            timestamp: now,
            expiresAt: now + ttl
        };

        this.cache.set(key, item);

        if (environment.debug?.enableCacheLogging) {
            console.log(`💾 Cache set: ${key} (TTL: ${Math.round(ttl / 1000)}s)`);
        }
    }

    /**
     * Get TTL for a specific section type
     */
    getTtl(section: string): number {
        return this.config.sectionTtl[section] ?? this.config.defaultTtl;
    }

    /**
     * Check if a cached item exists and is valid
     */
    has(key: string): boolean {
        const cached = this.cache.get(key);
        return cached !== undefined && !this.isExpired(cached as CachedItem<unknown>);
    }

    /**
     * Remove specific item from cache
     */
    delete(key: string): boolean {
        const deleted = this.cache.delete(key);
        if (deleted && environment.debug?.enableCacheLogging) {
            console.log(`🗑️ Cache deleted: ${key}`);
        }
        return deleted;
    }

    /**
     * Clear all cached items
     */
    clear(): void {
        const count = this.cache.size;
        this.cache.clear();
        if (environment.debug?.enableCacheLogging) {
            console.log(`🧹 Cache cleared: ${count} items removed`);
        }
    }

    /**
     * Remove all expired entries
     */
    clearExpired(): number {
        let cleared = 0;

        this.cache.forEach((item, key) => {
            if (this.isExpired(item as CachedItem<unknown>)) {
                this.cache.delete(key);
                cleared++;
            }
        });

        if (cleared > 0 && environment.debug?.enableCacheLogging) {
            console.log(`🧹 Cleared ${cleared} expired cache entries`);
        }

        return cleared;
    }

    /**
     * Get cache statistics
     */
    getStats(): { size: number; keys: string[] } {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }

    /**
     * Check if a cached item is expired
     */
    private isExpired(item: CachedItem<unknown>): boolean {
        return Date.now() > item.expiresAt;
    }

    /**
     * Start periodic cleanup timer
     */
    private startCleanupTimer(): void {
        // Clean up every 10 minutes
        setInterval(() => {
            this.clearExpired();
        }, 10 * 60 * 1000);
    }
}
