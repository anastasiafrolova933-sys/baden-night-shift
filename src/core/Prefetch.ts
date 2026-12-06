// Ранняя загрузка моделей (с 06.12.2026). main.ts запускает её ДО сборки уровня, а качает
// фоновый поток (Worker): сборка уровня держит главный поток телефона ~3–4 с, и закачка
// из главного потока в это время стояла — байты из сети забирает он же (замер: запрос героя
// ушёл на 1,2 с, а файл пришёл к 9,9 с). ModelLoader забирает готовое через takeEarly;
// не вышло (нет Worker, сбой сети) — грузит обычным путём.

/** Ход загрузки: получено байт, всего (0 — размер неизвестен). */
export type Progress = (loaded: number, total: number) => void;

interface Early {
  bytes: Promise<ArrayBuffer | null>;
  resolve: (b: ArrayBuffer | null) => void;
  loaded: number;
  total: number;
  listeners: Progress[];
}

const early = new Map<string, Early>();

// Ссылка на поток до конца закачки — чтобы сборщик мусора не унёс объект Worker посреди
// загрузки (на него больше никто не ссылается).
const alive = new Set<Worker>();

// Код потока: группы — по очереди (герой, потом зомби), файлы группы — параллельно.
// «started» — запросы первой группы ушли в сеть; ход — не чаще раза на 256 КБ.
const WORKER = `
const load = async ({ i, url }) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const total = Number(res.headers.get('Content-Length')) || 0;
    let bytes;
    if (res.body) {
      const reader = res.body.getReader();
      const parts = [];
      let loaded = 0, told = 0;
      for (;;) {
        const r = await reader.read();
        if (r.done) break;
        parts.push(r.value);
        loaded += r.value.byteLength;
        if (loaded - told >= 262144) { told = loaded; postMessage({ i, loaded, total }); }
      }
      const out = new Uint8Array(loaded);
      let at = 0;
      for (const p of parts) { out.set(p, at); at += p.byteLength; }
      bytes = out.buffer;
    } else bytes = await res.arrayBuffer();
    postMessage({ i, loaded: bytes.byteLength, total, bytes }, [bytes]);
  } catch (e) {
    postMessage({ i, bytes: null });
  }
};
onmessage = async (ev) => {
  let first = true;
  for (const group of ev.data) {
    const jobs = group.map(load);
    if (first) { first = false; postMessage({ started: true }); }
    await Promise.all(jobs);
  }
};
`;

interface Msg {
  started?: true;
  i?: number;
  loaded?: number;
  total?: number;
  bytes?: ArrayBuffer | null;
}

/**
 * Качать группы файлов по очереди (файлы группы — вместе) в фоновом потоке.
 * Промис — запросы ушли в сеть: после этого главный поток можно занимать надолго.
 */
export function prefetch(groups: readonly (readonly string[])[]): Promise<void> {
  const urls = groups.flat();
  const entries = urls.map((url) => {
    const known = early.get(url);
    if (known) return known;
    let resolve: (b: ArrayBuffer | null) => void = () => {};
    const bytes = new Promise<ArrayBuffer | null>((r) => (resolve = r));
    const e: Early = { bytes, resolve, loaded: 0, total: 0, listeners: [] };
    early.set(url, e);
    return e;
  });
  const giveUp = () => { for (const e of entries) e.resolve(null); };
  let worker: Worker;
  let src = '';
  try {
    src = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
    worker = new Worker(src);
  } catch {
    giveUp();
    return Promise.resolve();
  }
  alive.add(worker);
  const finish = () => {
    worker.terminate();
    alive.delete(worker);
  };
  const t0 = performance.now();
  let left = urls.length;
  return new Promise<void>((started) => {
    // поток долго не стартует — не держим игру, он докачает, когда сможет
    const timer = setTimeout(started, 1000);
    worker.onmessage = (ev: MessageEvent<Msg>) => {
      const m = ev.data;
      if (m.started) {
        clearTimeout(timer);
        URL.revokeObjectURL(src);
        console.log(`[prefetch] поток запущен за ${Math.round(performance.now() - t0)} мс`);
        started();
        return;
      }
      // по номеру, а не через early: загрузчик забирает оттуда запись, пока файл ещё качается
      // (так и было: зомби застывал на «18 %» — дальнейшие сообщения не находили файла)
      const e = entries[m.i ?? -1];
      if (!e) return;
      if (m.loaded !== undefined) {
        e.loaded = m.loaded;
        e.total = m.total ?? 0;
        for (const l of e.listeners) l(e.loaded, e.total);
      }
      if (m.bytes !== undefined) {
        e.resolve(m.bytes);
        if (--left === 0) finish();
      }
    };
    worker.onerror = () => {
      clearTimeout(timer);
      giveUp();
      finish();
      started();
    };
    worker.postMessage(groups.map((g) => g.map((url) => ({ i: urls.indexOf(url), url: new URL(url, location.href).href }))));
  });
}

/**
 * Байты файла, если его качали заранее (null — не вышло); undefined — не качали.
 * Запись забирается: повторная загрузка того же файла пойдёт обычным путём.
 */
export function takeEarly(url: string, onProgress?: Progress): Promise<ArrayBuffer | null> | undefined {
  const e = early.get(url);
  if (!e) return undefined;
  early.delete(url);
  if (onProgress) {
    e.listeners.push(onProgress);
    if (e.loaded) onProgress(e.loaded, e.total);
  }
  return e.bytes;
}
