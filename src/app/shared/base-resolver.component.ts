import { ActivatedRoute } from '@angular/router';
import { ResolvedData } from '../resolvers/data.resolver';

/**
 * Base class for components that use route resolvers
 * Provides common functionality for handling resolved data
 */
export abstract class BaseResolverComponent {
  
  constructor(protected route: ActivatedRoute) {}

  /**
   * Get resolved data from route snapshot
   * @param key - The key to extract from resolved data
   * @returns The resolved data for the specified key
   */
  protected getResolvedData<T>(key: string): T | null {
    const resolvedData: ResolvedData = this.route.snapshot.data['data'];
    return resolvedData ? (resolvedData[key] as T) : null;
  }

  /**
   * Get all resolved data from route snapshot
   * @returns All resolved data
   */
  protected getAllResolvedData(): ResolvedData | null {
    return this.route.snapshot.data['data'] || null;
  }
}