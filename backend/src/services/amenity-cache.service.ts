import { createClient } from 'redis';

export class AmenityCache {
    private client: any;
    private isConnected: boolean = false;
    private memoryCache: Map<string, { data: any, expires: number }> = new Map();
    private connectionAttempted = false;

    constructor() {
        // Don't immediately try to connect - wait for first use
    }

    private async ensureInitialized() {
        if (this.connectionAttempted) return;
        
        this.connectionAttempted = true;
        try {
            this.client = createClient();
            
            // Set up error handler before trying to connect
            this.client.on('error', (err: any) => {
                if (this.isConnected) {
                    console.error('Redis Client Error after connection:', err);
                    this.isConnected = false;
                }
                // Don't log subsequent errors - we already know Redis is unavailable
            });
            
            try {
                await this.client.connect();
                this.isConnected = true;
                console.log('Redis client connected successfully');
            } catch (connError) {
                console.log('Redis not available, using in-memory cache instead');
                this.isConnected = false;
            }
        } catch (error) {
            console.log('Using in-memory cache as fallback');
            this.isConnected = false;
        }
    }

    async get(propertyId: string, amenityType: string): Promise<any> {
        await this.ensureInitialized();
        
        const key = `property:${propertyId}:amenity:${amenityType}`;
        
        if (this.isConnected) {
            try {
                const data = await this.client.get(key);
                return data ? JSON.parse(data) : null;
            } catch (error) {
                // Fallback to memory cache
                return this.getFromMemory(key);
            }
        } else {
            // Use memory cache
            return this.getFromMemory(key);
        }
    }

    private getFromMemory(key: string): any {
        const now = Date.now();
        const item = this.memoryCache.get(key);
        
        if (!item) return null;
        
        if (item.expires < now) {
            this.memoryCache.delete(key);
            return null;
        }
        
        return item.data;
    }

    async set(propertyId: string, amenityType: string, data: any, ttl: number): Promise<boolean> {
        await this.ensureInitialized();
        
        const key = `property:${propertyId}:amenity:${amenityType}`;
        
        // Store in memory cache regardless of Redis status
        this.setInMemory(key, data, ttl);
        
        if (this.isConnected) {
            try {
                await this.client.set(key, JSON.stringify(data), { EX: ttl });
                return true;
            } catch (error) {
                return true; // Still return true as we saved in memory
            }
        }
        
        return true; // Saved in memory
    }
    
    private setInMemory(key: string, data: any, ttl: number): void {
        const expires = Date.now() + (ttl * 1000);
        this.memoryCache.set(key, { data, expires });
    }
}
