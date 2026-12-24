import { useCallback, useEffect, useRef, useState } from "react";
import type { DeskData } from "@shared/desk";

// Live data for the desk: loaded on opening, every 20 seconds while the page is in view, and
// again right after each of Sia's own actions.

const POLL_MS = 20_000;

export interface Desk {
  data?: DeskData;
  error?: string;
  get: <T>(path: string) => Promise<T>;
  /** Sends an action and reloads. Throws with a readable message when it didn't work. */
  act: <T = { ok: true }>(path: string, body: unknown) => Promise<T>;
}

export function useDesk(token: string): Desk {
  const [data, setData] = useState<DeskData>();
  const [error, setError] = useState<string>();
  const auth = useRef(token);
  auth.current = token;
  const turn = useRef(0);

  const call = useCallback(async (path: string, body?: unknown) => {
    let r: Response;
    try {
      r = await fetch(path, {
        method: body === undefined ? "GET" : "POST",
        headers: { Authorization: `Bearer ${auth.current}`, ...(body === undefined ? {} : { "Content-Type": "application/json" }) },
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: "no-store",
      });
    } catch {
      throw new Error("No connection. Check your internet and try again.");
    }
    const json = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(json.message || `The server answered ${r.status}. Try again.`);
    return json;
  }, []);

  const load = useCallback(async () => {
    const mine = ++turn.current; // an older, slower answer must not overwrite a newer one
    try {
      const next = (await call("/api/admin/desk")) as DeskData;
      if (mine !== turn.current) return;
      setData(next);
      setError(undefined);
    } catch (e) {
      if (mine === turn.current) setError((e as Error).message);
    }
  }, [call]);

  useEffect(() => {
    void load();
    const inView = () => document.visibilityState === "visible" && void load();
    const timer = window.setInterval(inView, POLL_MS);
    document.addEventListener("visibilitychange", inView);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", inView);
    };
  }, [load, token]);

  const act = useCallback(
    async (path: string, body: unknown) => {
      try {
        return await call(path, body);
      } finally {
        await load();
      }
    },
    [call, load],
  );

  return { data, error, get: call, act };
}

/** One button press at a time, with its error. */
export function useAction() {
  const [busy, setBusy] = useState<string>();
  const [error, setError] = useState<string>();
  const run = async (name: string, fn: () => Promise<unknown>) => {
    if (busy) return false;
    setBusy(name);
    setError(undefined);
    try {
      await fn();
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    } finally {
      setBusy(undefined);
    }
  };
  return { busy, error, run };
}
