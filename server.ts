// Standalone host for Cuzinho e Cuzão (slug cuzinho-e-cuzao-2).
// Reuses the game's own built server bundle (server/dist/actions.js) and
// built client (client/dist) read-only, and re-implements the tiny part of
// the Muse space runtime the game actually needs:
//   - POST /actions  {action, args} -> {data} / {error}
//   - ctx.db() via Drizzle + libsql over a local SQLite file
//   - ctx.invalidateQueries() as a no-op (clients poll getState every 800ms)
// The game uses nothing else from ctx (no viewer, blobs, inference, tools).
// Nothing in the artifact directory is modified by this server.

import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { Actions } from "./vendor/actions.js";
import { EMBEDDED_ASSETS } from "./vendor/embedded-assets.ts";

const PORT = Number(process.env.PORT || 8787);
const DB_PATH = process.env.DB_PATH || new URL("./data/app.db", import.meta.url).pathname;
const CLIENT_DIR = new URL("./public", import.meta.url).pathname;

// --- Schema (same tables as the game's drizzle migrations 0002/0003) ---
export const rooms = sqliteTable("rooms", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  state: text("state").notNull(),
  version: integer("version").notNull().default(1),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
export const officialScores = sqliteTable("official_scores", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull().unique(),
  vitorias: integer("vitorias").notNull().default(0),
  vices: integer("vices").notNull().default(0),
  campeonatos: integer("campeonatos").notNull().default(0),
  rodadas: integer("rodadas").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
export const scoreEvents = sqliteTable("score_events", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});
export const profiles = sqliteTable("profiles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull().unique(),
  friendCode: text("friend_code").notNull().unique(),
  token: text("token"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
export const friendships = sqliteTable("friendships", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ownerKey: text("owner_key").notNull(),
  friendKey: text("friend_key").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});
export const categoryScores = sqliteTable("category_scores", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull(),
  category: text("category", { enum: ["oficial", "mista", "bots"] }).notNull(),
  partidas: integer("partidas").notNull().default(0),
  vitorias: integer("vitorias").notNull().default(0),
  rodadasVencidas: integer("rodadas_vencidas").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
export const matchHistory = sqliteTable("match_history", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull(),
  category: text("category", { enum: ["oficial", "mista", "bots"] }).notNull(),
  champion: integer("champion").notNull().default(0),
  rodadasVencidas: integer("rodadas_vencidas").notNull().default(0),
  humans: integer("humans").notNull().default(0),
  bots: integer("bots").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});
const schema = { rooms, officialScores, scoreEvents, profiles, friendships, categoryScores, matchHistory };

const client = createClient({ url: `file:${DB_PATH}` });
const db = drizzle(client, { schema });

// Create tables if missing (idempotent; mirrors drizzle 0002 + 0003).
await client.executeMultiple(`
CREATE TABLE IF NOT EXISTS rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  state TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS official_scores (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  name text NOT NULL,
  name_key text NOT NULL UNIQUE,
  vitorias integer NOT NULL DEFAULT 0,
  vices integer NOT NULL DEFAULT 0,
  campeonatos integer NOT NULL DEFAULT 0,
  rodadas integer NOT NULL DEFAULT 0,
  updated_at integer NOT NULL
);
CREATE TABLE IF NOT EXISTS score_events (
  id text PRIMARY KEY NOT NULL,
  created_at integer NOT NULL
);
CREATE TABLE IF NOT EXISTS profiles (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  name text NOT NULL,
  name_key text NOT NULL UNIQUE,
  friend_code text NOT NULL UNIQUE,
  token text,
  created_at integer NOT NULL,
  updated_at integer NOT NULL
);
CREATE TABLE IF NOT EXISTS friendships (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  owner_key text NOT NULL,
  friend_key text NOT NULL,
  created_at integer NOT NULL,
  UNIQUE (owner_key, friend_key)
);
CREATE TABLE IF NOT EXISTS category_scores (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  name text NOT NULL,
  name_key text NOT NULL,
  category text NOT NULL,
  partidas integer NOT NULL DEFAULT 0,
  vitorias integer NOT NULL DEFAULT 0,
  rodadas_vencidas integer NOT NULL DEFAULT 0,
  updated_at integer NOT NULL,
  UNIQUE (name_key, category)
);
CREATE TABLE IF NOT EXISTS match_history (
  id text PRIMARY KEY NOT NULL,
  name text NOT NULL,
  name_key text NOT NULL,
  category text NOT NULL,
  champion integer NOT NULL DEFAULT 0,
  rodadas_vencidas integer NOT NULL DEFAULT 0,
  humans integer NOT NULL DEFAULT 0,
  bots integer NOT NULL DEFAULT 0,
  created_at integer NOT NULL
);`);
// Older DBs may have profiles without the token column (migration 0005).
try { await client.execute("ALTER TABLE profiles ADD COLUMN token text"); } catch {}

const ctx = {
  slug: "cuzinho-e-cuzao-2",
  invocationId: crypto.randomUUID(),
  spaceDir: CLIENT_DIR,
  db: () => db,
  invalidateQueries: () => {},
  executePrivileged: async () => {
    throw new Error("privileged contracts are not available in the standalone host");
  },
  blobs: {
    put: async () => { throw new Error("blobs not available standalone"); },
    getUrl: async () => { throw new Error("blobs not available standalone"); },
    delete: async () => { throw new Error("blobs not available standalone"); },
    head: async () => null,
    list: async () => [],
  },
  viewer: undefined,
};

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const server = Bun.serve({
  port: PORT,
  hostname: "0.0.0.0",
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, actions: Object.keys(Actions) });
    }

    if (url.pathname === "/actions" && req.method === "POST") {
      let body: any;
      try {
        body = await req.json();
      } catch {
        return Response.json({ error: "invalid JSON body" }, { status: 400 });
      }
      const def: any = (Actions as any)[body?.action];
      if (!def) {
        return Response.json({ error: `unknown action: ${String(body?.action)}` }, { status: 404 });
      }
      try {
        const args = def.request ? def.request.parse(body.args ?? {}) : (body.args ?? {});
        const result = await def.handler({ ...ctx, invocationId: crypto.randomUUID() }, args);
        let data = result;
        try {
          if (def.response) data = def.response.parse(result);
        } catch {
          data = result; // keep raw result if response validation is stricter than the handler
        }
        return Response.json({ data });
      } catch (err: any) {
        const message = err?.issues
          ? `validation failed: ${JSON.stringify(err.issues).slice(0, 500)}`
          : (err?.message || "action failed");
        console.error(`[actions] ${body?.action} failed:`, message);
        return Response.json({ error: message }, { status: 400 });
      }
    }

    // Embedded character/shot-glass WebP art (base64 text for GitHub pushes).
    const embedded = EMBEDDED_ASSETS[url.pathname];
    if (embedded) {
      return new Response(Buffer.from(embedded, "base64"), {
        headers: { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable" },
      });
    }

    // Static client files.
    let path = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    if (path.includes("..")) return new Response("not found", { status: 404 });
    const file = Bun.file(CLIENT_DIR + path);
    if (await file.exists()) {
      const ext = path.slice(path.lastIndexOf("."));
      return new Response(file, { headers: { "content-type": MIME[ext] || "application/octet-stream" } });
    }
    return new Response("not found", { status: 404 });
  },
});

console.log(`Cuzinho e Cuzão standalone server on http://localhost:${server.port} (db: ${DB_PATH})`);
console.log(`Actions: ${Object.keys(Actions).join(", ")}`);
