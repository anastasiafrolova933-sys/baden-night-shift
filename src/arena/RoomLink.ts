import type { Update } from './Arena';

const primary = 'baden-night-shift-arena-933.anastasiafrolova933-072.workers.dev';
const secondary = 'baden-arena-933.pages.dev';
const routes = [
  { host: primary, ws: true, label: 'основной адрес' },
  { host: secondary, ws: true, label: 'резервный адрес' },
  { host: secondary, ws: false, label: 'HTTPS · резервный адрес' },
  { host: primary, ws: false, label: 'HTTPS · основной адрес' },
];
type Command = Record<string, unknown>;
type Options = {
  code: string;
  create: boolean;
  route: number;
  packet: (m: Update) => void;
  progress: (s: string) => void;
  fail: (s: string) => void;
  position: () => Command;
};
const nonce = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join('');

// All paths lead to one room. A new attempt supersedes older callbacks and cannot take up a second slot.
export class RoomLink {
  private readonly key = nonce();
  private ws?: WebSocket;
  private post?: AbortController;
  private timer = 0;
  private timeout = 0;
  private attempt = 0;
  private index: number;
  private failed = 0;
  private started = 0;
  private lastSeen = 0;
  private lastSent = 0;
  private lastPosition = '';
  private queue: Command[] = [];
  private stopped = false;
  private playing = false;
  private busy = false;
  private admitted = false;
  private stable = false;
  private protocol = '';
  private url = '';
  private overload = false;
  connected = false;
  get channel() {
    return routes[this.index].label;
  }
  constructor(private options: Options) {
    this.index = options.route;
  }

  private clear() {
    clearTimeout(this.timer);
    clearTimeout(this.timeout);
    this.post?.abort();
    this.post = undefined;
    this.ws?.close();
    this.ws = undefined;
    this.busy = false;
    this.queue = [];
    this.connected = false;
  }
  close() {
    if (this.stopped) return;
    this.stopped = true;
    if (this.connected) {
      if (this.ws?.readyState === WebSocket.OPEN) this.ws.send('{"leave":true}');
      else if (!routes[this.index].ws) {
        void fetch(this.url, {
          method: 'POST',
          keepalive: true,
          credentials: 'omit',
          body: JSON.stringify({ protocol: this.protocol, input: [], leave: true }),
        }).catch(() => {});
      }
    }
    this.clear();
  }

  start() {
    if (this.stopped) return;
    const run = ++this.attempt;
    this.clear();
    const route = routes[this.index];
    const why = this.admitted
      ? 'Восстанавливаем связь'
      : this.failed
        ? 'Повторяем подключение'
        : 'Подключение';
    this.options.progress(why + ' · ' + route.label + '…');
    this.protocol = 'bn2-' + this.key + '-' + run;
    this.url = (route.ws ? 'wss://' : 'https://') + route.host + '/v1/' + this.options.code;
    const action = this.admitted ? '?resume' : this.options.create ? '?create' : '?join';
    this.started = this.lastSeen = performance.now();
    this.stable = false;
    this.timeout = window.setTimeout(() => this.retry(run), 5000);
    if (!route.ws) {
      void this.poll(run, action);
      return;
    }
    let s: WebSocket;
    try {
      s = this.ws = new WebSocket(this.url + action, this.protocol);
    } catch {
      this.retry(run);
      return;
    }
    s.onmessage = (e) => {
      if (!this.valid(run)) return;
      let m: Update;
      try {
        m = JSON.parse(e.data);
      } catch {
        this.retry(run);
        return;
      }
      this.deliver(m, run);
    };
    s.onerror = () => this.retry(run);
    s.onclose = (e) => {
      if (!this.valid(run)) return;
      if (e.reason === 'expired') this.options.packet({ err: 'expired' });
      else this.retry(run);
    };
  }
  private valid(run: number) {
    return run === this.attempt && !this.stopped;
  }
  private retry(run: number) {
    if (!this.valid(run)) return;
    ++this.attempt;
    this.clear();
    if (++this.failed >= routes.length) {
      this.options.fail(
        !navigator.onLine
          ? 'Устройство без сети. Проверьте подключение к интернету.'
          : this.overload
            ? 'Сервис комнат временно перегружен. Повторите попытку чуть позже.'
            : 'Нет связи с обоими адресами сервера. Попробуйте другую сеть, например мобильную вместо Wi-Fi. Код сети N4.'
      );
      return;
    }
    this.index = (this.index + 1) % routes.length;
    this.timer = window.setTimeout(() => this.start(), 180);
  }

  private deliver(m: Update, run: number) {
    if (!this.valid(run)) return;
    this.lastSeen = performance.now();
    if (m.err === 'unavailable' || m.err === 'overload') {
      if (m.err === 'overload') this.overload = true;
      this.retry(run);
      return;
    }
    if (m.hello !== undefined && !this.connected) {
      if (!this.admitted) this.failed = 0;
      this.connected = this.admitted = true;
      clearTimeout(this.timeout);
      this.options.progress('');
      this.lastSent = 0;
      this.lastPosition = '';
      if (this.playing) {
        if (this.ws) this.send({ ready: true });
        else this.queue.unshift({ ready: true });
      }
      if (this.ws) this.timer = window.setTimeout(() => this.pulse(run), 60);
    }
    if (!this.stable && this.lastSeen - this.started > 10000) {
      this.stable = true;
      this.failed = 0;
      this.overload = false;
    }
    this.options.packet(m);
  }
  private pulse(run: number) {
    if (!this.valid(run)) return;
    const now = performance.now();
    if (now - this.lastSeen > 8500) {
      this.retry(run);
      return;
    }
    if (this.playing) {
      const current = this.options.position(),
        hash = JSON.stringify(current);
      if (hash !== this.lastPosition || now - this.lastSent > 1300) {
        this.lastPosition = hash;
        this.lastSent = now;
        this.send(current);
      }
    } else if (now - this.lastSent > 3200) {
      this.send({ ping: true });
      this.lastSent = now;
    }
    this.timer = window.setTimeout(() => this.pulse(run), this.playing ? 80 : 420);
  }

  // Bounded, sequential HTTPS batches support networks that refuse WebSocket upgrades.
  private async poll(run: number, action = '') {
    if (!this.valid(run) || this.busy) return;
    this.busy = true;
    const controller = (this.post = new AbortController());
    const limit = window.setTimeout(() => controller.abort(), 4500);
    const input = this.queue.splice(0, 19);
    if (!action && this.playing) input.unshift(this.options.position());
    const start = performance.now();
    let data: { packets?: Update[]; err?: string };
    try {
      const response = await fetch(this.url + action, {
        method: 'POST',
        signal: controller.signal,
        cache: 'no-store',
        credentials: 'omit',
        body: JSON.stringify({ open: !!action, protocol: this.protocol, input }),
      });
      if (!this.valid(run)) return;
      if (response.status === 429 || response.status === 503) this.overload = true;
      data = await response.json();
      if (!Array.isArray(data.packets) && !data.err) throw Error();
    } catch {
      this.retry(run);
      return;
    } finally {
      clearTimeout(limit);
    }
    if (!this.valid(run)) return;
    this.busy = false;
    if (data.err) {
      this.deliver({ err: data.err }, run);
      return;
    }
    for (const m of data.packets!) this.deliver(m, run);
    if (!this.valid(run)) return;
    this.lastSeen = performance.now();
    const delay = this.playing ? Math.max(20, 180 - (this.lastSeen - start)) : 2800;
    this.timer = window.setTimeout(() => void this.poll(run), delay);
  }
  send(m: Command) {
    if (!this.connected || this.stopped) return;
    if (m.ready) this.playing = true;
    if (this.ws) {
      if (this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(m));
    } else {
      if (this.queue.length < 40) this.queue.push(m);
      if (m.ready && !this.busy) {
        clearTimeout(this.timer);
        this.timer = window.setTimeout(() => void this.poll(this.attempt), 0);
      }
    }
  }
}
