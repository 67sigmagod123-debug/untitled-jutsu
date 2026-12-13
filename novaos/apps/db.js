const DB_NAME = 'novaOSWorkspace';
const DB_VERSION = 1;
const STORES = ['photos', 'recordings', 'documents'];
const memoryStores = new Map(STORES.map(name => [name, new Map()]));
let opening;
let memoryOnly = false;
export function openNovaDB() {
  if (memoryOnly) return Promise.resolve(null);
  if (!('indexedDB' in window)) { memoryOnly = true; return Promise.resolve(null); }
  if (!opening) opening = new Promise((resolve, reject) => {
    let request;
    try { request = indexedDB.open(DB_NAME, DB_VERSION); }
    catch (error) { memoryOnly=true; resolve(null); return; }
    request.onupgradeneeded = () => {
      const db = request.result;
      STORES.forEach(name => { if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: 'id' }); });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => { memoryOnly=true; resolve(null); };
    request.onblocked = () => { memoryOnly=true; resolve(null); };
  });
  return opening;
}
export async function dbList(store) {
  const db = await openNovaDB();
  if (!db) return [...(memoryStores.get(store)?.values() || [])];
  return new Promise(resolve => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result || [...(memoryStores.get(store)?.values() || [])]);
    req.onerror = () => { memoryOnly=true; resolve([...memoryStores.get(store).values()]); };
  });
}
export async function dbPut(store, value) {
  const db = await openNovaDB();
  if (!db) { memoryStores.get(store)?.set(value.id, value); return value; }
  return new Promise(resolve => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).put(value);
    tx.oncomplete = () => resolve(value);
    tx.onerror = () => { memoryOnly=true; memoryStores.get(store)?.set(value.id,value); resolve(value); };
    tx.onabort = () => { memoryOnly=true; memoryStores.get(store)?.set(value.id,value); resolve(value); };
  });
}
export async function dbDelete(store, id) {
  const db = await openNovaDB();
  memoryStores.get(store)?.delete(id);
  if (!db) return true;
  return new Promise(resolve => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => { memoryOnly=true; resolve(true); };
  });
}
