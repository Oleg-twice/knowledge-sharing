interface ISorage {
    save(key: string, value: string): void;
    get(key: string): string
}

class LocalStorage implements ISorage {
    save(key: string, value: string) {
        window.localStorage.setItem(key, value);
    }
    get(key: string) {
        return window.localStorage.get(key);
    }
}

class MemoStorage implements ISorage {
    private store: Record<string, string> = {};

    save(key: string, value: string): void {
        this.store[key] = value;
    }

    get(key: string) {
        return this.store[key];
    }
}

class SettingsManger {
    private storage: ISorage;

    constructor(storage: ISorage) {
        this.storage = storage;
    }

    setTheme(theme: string) {
        this.storage.save('theme', theme);
    }

    setCurrency(currency: string) {
        this.storage.save('currency', currency);
    }

    setLocation(location: string) {
        this.storage.save('location', location);
    }


    getSettingFromStorage(key: string) {
        return this.storage.get(key);
    }
}

const settingsWithLocalStorage = new SettingsManger(new LocalStorage());
const settingsWithMemo = new SettingsManger(new MemoStorage());