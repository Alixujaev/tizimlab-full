import { randomUUID } from 'node:crypto';
import type { Express, RequestHandler } from 'express';
import express from 'express';
import { guardInfoOf } from '../../src/middleware/authenticate.js';
import { ROLES, type Role } from '../../src/modules/auth/auth.types.js';

/**
 * Express 5 (router 2.x) mount yo'lini satr sifatida saqlamaydi. Shu sababli `Router.prototype.use`
 * chaqiruvlarida sub-router'ga mount yo'li yozib qo'yiladi — `createApp()` DAN OLDIN chaqirilishi kerak.
 */
const MOUNT = Symbol('mountPath');
let installed = false;
export function recordMountPaths(): void {
  if (installed) return;
  installed = true;
  const proto = (express.Router as unknown as { prototype: { use: (...a: unknown[]) => unknown } })
    .prototype;
  const orig = proto.use;
  proto.use = function (this: unknown, ...args: unknown[]) {
    if (typeof args[0] === 'string') {
      for (const fn of args.slice(1).flat()) {
        if (typeof fn === 'function') (fn as unknown as Record<symbol, string>)[MOUNT] = args[0];
      }
    }
    return orig.apply(this, args);
  };
}

export interface RouteInfo {
  method: string;
  /** To'liq yo'l, masalan `/api/v1/samples/:id` */
  path: string;
  /** Route'dagi barcha middleware/handler'lar tartibda (guard'lar ham shu yerda). */
  handlers: RequestHandler[];
}

interface Layer {
  handle: RequestHandler & { stack?: Layer[] } & Record<symbol, string | undefined>;
  route?: { path: string | string[]; stack: { method?: string; handle: RequestHandler }[] };
}

function walk(stack: Layer[], prefix: string, out: RouteInfo[]): void {
  for (const layer of stack) {
    if (layer.route) {
      const paths = Array.isArray(layer.route.path) ? layer.route.path : [layer.route.path];
      const byMethod = new Map<string, RequestHandler[]>();
      for (const s of layer.route.stack) {
        if (!s.method) continue;
        const m = s.method.toUpperCase();
        if (!byMethod.has(m)) byMethod.set(m, []);
        byMethod.get(m)!.push(s.handle);
      }
      for (const p of paths) {
        for (const [method, handlers] of byMethod) {
          const full = (prefix + (p === '/' ? '' : p)) || '/';
          out.push({ method, path: full, handlers });
        }
      }
    } else if (layer.handle.stack) {
      const mount = layer.handle[MOUNT];
      if (mount === undefined) {
        throw new Error('Sub-router mount yo‘li noma’lum: recordMountPaths() createApp() dan oldin chaqirilsin');
      }
      walk(layer.handle.stack, prefix + (mount === '/' ? '' : mount), out);
    }
  }
}

/** Ilovadagi barcha route'lar (method + to'liq yo'l). */
export function listRoutes(app: Express): RouteInfo[] {
  const out: RouteInfo[] = [];
  const router = (app as unknown as { router: { stack: Layer[] } }).router;
  walk(router.stack, '', out);
  return out;
}

export const routeKey = (r: Pick<RouteInfo, 'method' | 'path'>) => `${r.method} ${r.path}`;

/**
 * Route'ga kira oladigan rollar — FAQAT route'dagi guard middleware'lari metama'lumotidan
 * (`requireCompany`, `requireRole`, `requirePermission` → rol katalogi). Individual grant'lar hisobga olinmaydi.
 * `guarded=false` — route'da hech qanday guard yo'q (ommaviy yoki faqat `requireAuth`).
 */
export function allowedRoles(route: RouteInfo): { roles: Set<Role>; guarded: boolean } {
  const roles = new Set<Role>(ROLES);
  let guarded = false;
  for (const h of route.handlers) {
    const g = guardInfoOf(h);
    if (!g) continue;
    guarded = true;
    if (g.kind === 'company') roles.delete('super_admin');
    else if (g.kind === 'role') {
      for (const r of [...roles]) if (!g.roles.includes(r)) roles.delete(r);
    } else {
      for (const r of [...roles])
        if (!(g.catalog[r] as readonly string[]).includes(g.key)) roles.delete(r);
    }
  }
  return { roles, guarded };
}

/** `:param` larni qiymatlar bilan almashtiradi; berilmaganlari — tasodifiy UUID. */
export function fillPath(path: string, params: Record<string, string> = {}): string {
  return path.replace(/:(\w+)/g, (_m, name: string) => params[name] ?? randomUUID());
}
