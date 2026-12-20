import assert from "node:assert/strict";
import test from "node:test";
import { canBuildFlush, compareHandsSimple, formatHand, nextFlushRank } from "../src/handUtils.js";
import gameLogic from "../../server/src/gameLogic.js";

function flush(...primaryRanks) {
  return { type: "FLUSH", primaryRanks, suit: "HEARTS" };
}

test("flush labels preserve every rank and abbreviate only three or more", () => {
  assert.equal(formatHand(flush(14)), "Ace high hearts");
  assert.equal(formatHand(flush(14, 13)), "Ace-King high hearts");
  assert.equal(formatHand(flush(14, 12, 10)), "A-Q-10 high hearts");
  assert.equal(formatHand(flush(14, 13, 11, 8)), "A-K-J-8 high hearts");
  assert.equal(formatHand(flush(14, 13, 11, 8, 6)), "A-K-J-8-6 high hearts");
});

test("a player can match four ranks while building a raise on the fifth", () => {
  const current = flush(14, 13, 11, 8, 6);
  const ranks = [];
  for (const rank of [14, 13, 11, 8]) {
    assert.equal(nextFlushRank(ranks, current), rank);
    ranks.push(rank);
    assert.ok(canBuildFlush(ranks, current));
    assert.ok(compareHandsSimple(flush(...ranks), current) < 0);
  }

  assert.equal(canBuildFlush([...ranks, 5], current), false);
  assert.equal(canBuildFlush([...ranks, 6], current), false);
  assert.equal(nextFlushRank(ranks, current), 7);
  const raise = flush(...ranks, 7);
  assert.ok(compareHandsSimple(raise, current) > 0);
  assert.ok(gameLogic.isValidBid(current, gameLogic.normalizeHand(raise)));
  assert.equal(nextFlushRank(raise.primaryRanks, current), null);
});

test("flush choices respect rank limits, duplicate ranks and the highest possible flush", () => {
  assert.equal(nextFlushRank([], null), 6);
  assert.equal(canBuildFlush([14, 14], null), false);
  assert.equal(canBuildFlush([14, 4], null), false);
  assert.equal(nextFlushRank([14], flush(14)), 5);
  assert.equal(nextFlushRank([14, 13, 11], flush(14, 13, 11, 8, 7)), 9);
  assert.equal(nextFlushRank([], flush(14, 13, 12, 11, 10)), null);
});
