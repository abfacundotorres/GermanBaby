"use client";

// «Mi voz»: una grabación por mes, guardada solo en este dispositivo (IndexedDB). No se sube a ningún lado.

export type Recording = { id: string; at: number; seconds: number; blob: Blob };

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("dankedonkey-voz", 1);
    req.onupgradeneeded = () => { req.result.createObjectStore("voz", { keyPath: "id" }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction("voz", mode);
      const req = fn(tx.objectStore("voz"));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally { db.close(); }
}
export const listRecordings = () => run<Recording[]>("readonly", (s) => s.getAll()).then((r) => r.sort((a, b) => a.at - b.at));
export const saveRecording = (r: Recording) => run("readwrite", (s) => s.put(r));
export const deleteRecording = (id: string) => run("readwrite", (s) => s.delete(id));
