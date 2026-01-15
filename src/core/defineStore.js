import { signal, computed, effect } from '@preact/signals-core';

const sotores = new Map();


export default function defineStore(name, storeFactory = () => {}) {
    if (sotores.has(name)) {
        throw new Error(`Store with name "${name}" already exists. Returning existing store.`);
    }
    const storeInstance = storeFactory({ signal, computed, effect });
    sotores.set(name, storeInstance);    
    return sotores.get(name);
}

export function useStore(name) {
    if (sotores.has(name)) {
        return sotores.get(name);
    }
    throw new Error(`Убедитесь, что хранилище ${name} инициализирован.`)
}

export function resetStore(name) {
    if (sotores.has(name)) {
        const store = sotores.get(name);
        if (typeof store.reset === 'function') {
            store.reset();
        }
    }
}