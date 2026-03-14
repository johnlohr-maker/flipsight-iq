import { Hono } from "hono";
import type { Env } from './core-utils';
import { FlipEntity, WatchlistEntity, UserEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { WatchlistUpdate } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // FLIPS
  app.get('/api/flips', async (c) => {
    await FlipEntity.ensureSeed(c.env);
    const result = await FlipEntity.list(c.env, null, 100);
    return ok(c, result.items);
  });
  // WATCHLIST
  app.get('/api/watchlist', async (c) => {
    const userId = "default"; // Simplified for this phase
    const entity = new WatchlistEntity(c.env, userId);
    const state = await entity.getState();
    // Fetch actual flip details for the IDs in the watchlist
    const flips = await Promise.all(
      state.itemIds.map(async id => {
        const flip = new FlipEntity(c.env, id);
        if (await flip.exists()) return flip.getState();
        return null;
      })
    );
    return ok(c, flips.filter(f => f !== null));
  });
  app.post('/api/watchlist/toggle', async (c) => {
    const { itemId } = await c.req.json() as WatchlistUpdate;
    if (!itemId) return bad(c, 'itemId required');
    const userId = "default";
    const entity = new WatchlistEntity(c.env, userId);
    if (!await entity.exists()) {
      await WatchlistEntity.create(c.env, { id: userId, itemIds: [itemId] });
      return ok(c, { itemIds: [itemId] });
    }
    const newItemIds = await entity.toggle(itemId);
    return ok(c, { itemIds: newItemIds });
  });
  // USERS (Template Default)
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const result = await UserEntity.list(c.env, null, 10);
    return ok(c, result);
  });
}