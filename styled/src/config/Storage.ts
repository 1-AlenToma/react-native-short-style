import { globalData } from "../theme/ThemeContext";
import { CSSStorage } from "../Typse";

const getKey = (key: string) => {
    return `CSSStyled_${key.replace(/[ ]/g, "")}_${globalData.themeIndex}`;
}

class TempStorage implements CSSStorage {
    private data: Map<string, { value: any; timestamp: number }> = new Map();
    private maxCacheSize: number = 20000;
    private ttlMs: number = 3600 * 1000; // 1 hour in milliseconds
    private checkTime?: boolean;
    constructor(checkTime?: boolean) {
        globalData.tStorage = this;
        this.checkTime = checkTime ?? false;
    }

    getKey(key: string) {
        return getKey(key);
    }

    set(key: string, item: any) {
        const k = this.getKey(key);

        // Refresh position if it already exists
        if (this.data.has(k)) {
            this.data.delete(k);
        }
        // Evict only the oldest item if full
        else if (this.data.size >= this.maxCacheSize) {
            const oldestKey = this.data.keys().next().value;
            if (oldestKey !== undefined) {
                this.data.delete(oldestKey);
            }
        }

        this.data.set(k, { value: item, timestamp: Date.now() });
    }

    get(key: string) {
        const k = this.getKey(key);
        const entry = this.data.get(k);

        if (!entry) return undefined;

        // Check if this specific item expired
        if (this.checkTime && Date.now() - entry.timestamp > this.ttlMs) {
            this.data.delete(k);
            return undefined;
        }

        // Move to end to mark as recently used
        this.data.delete(k);
        this.data.set(k, entry);

        return entry.value;
    }

    delete(key: string) {
        this.data.delete(this.getKey(key));
    }

    has(key: string) {
        return this.get(key) !== undefined;
    }

    clear() {
        console.warn("Storage Cleared")
        this.data.clear();
    }
}


class LocalStorage implements CSSStorage {
    getKey(key: string) {
        return getKey(key);
    }
    set(key: string, item: any) {
        globalData.storage.set(this.getKey(key), item);
    }

    delete(key: string) {
        globalData.storage.delete(this.getKey(key));
    }

    get(key: string) {
        let value = globalData.storage.get(this.getKey(key));
        if (value && typeof value === "string" && (value.startsWith("[") || value.startsWith("{")))
            return JSON.parse(value);
        return value;
    }

    has(key: string) {
        return globalData.storage.has(this.getKey(key));
    }

    clear() {
        globalData.storage.clear();
    }
}

export const Storage = new LocalStorage();
export const TStorage = new TempStorage();