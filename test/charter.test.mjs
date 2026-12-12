// ha-* charter: no filled button (a see-through face, at most an outline), list rows with a 10 px radius and the
// popup at the top of the card.
import assert from "node:assert/strict";
import { test } from "node:test";
import { cardsSource } from "./source.mjs";

// The declarations of a CSS rule of the cards' styles, by its exact selector.
const rule = (sel) => cardsSource.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  for (const sel of [".iconbtn", ".tab", ".tab.active", ".header .zoom"]) {
    assert.ok(rule(sel), `${sel} is styled`);
    assert.doesNotMatch(rule(sel).replace(/all: unset;/, ""), /background(-color)?:/, sel);
  }
  // Only the hover tints a round icon button.
  assert.match(rule(".iconbtn:hover"), /background: color-mix\(in srgb, currentColor \d+%, transparent\)/);
});

test("charter: rows with a 10 px radius, the popup at the top of the card", () => {
  assert.match(rule(".row"), /border-radius: 10px/);
  assert.match(rule(".backdrop"), /align-items: flex-start/);
});
