import fs from "node:fs";
import assert from "node:assert/strict";

import { topology } from "topojson-server";
import { feature } from "topojson-client";

const inputPath =
  "src/assets/maps/world-india-corrected.json";

const outputPath =
  "src/assets/maps/world-india-optimized.json";

const source = fs.readFileSync(inputPath, "utf8");

const original = JSON.parse(source);
const compact = JSON.parse(source);

const requiredProperties = [
  "ADM0_A3",
  "ADMIN",
  "NAME",
  "name",
];

for (const item of compact.features) {
  const properties = item.properties || {};

  item.properties = Object.fromEntries(
    requiredProperties
      .filter((key) => Object.hasOwn(properties, key))
      .map((key) => [key, properties[key]])
  );
}

// Zero quantization: preserve original coordinate precision.

const optimized = topology(
  { world: compact },
  0
);

// Validate the converted map.

const restored = feature(
  optimized,
  optimized.objects.world
);

assert.equal(
  original.features.length,
  restored.features.length,
  "Feature count changed."
);

function samePoint(a, b) {
  return (
    a.length === b.length &&
    a.every((value, index) => value === b[index])
  );
}

function sameRing(a, b) {
  if (a.length !== b.length) return false;

  const length = a.length - 1;

  if (length <= 0) return false;

  if (!samePoint(a[0], a[length])) return false;
  if (!samePoint(b[0], b[length])) return false;

  for (let start = 0; start < length; start++) {
    if (!samePoint(a[0], b[start])) continue;

    let matches = true;

    for (let i = 0; i < length; i++) {
      if (!samePoint(a[i], b[(start + i) % length])) {
        matches = false;
        break;
      }
    }

    if (matches) return true;
  }

  return false;
}

function validateGeometry(a, b) {
  assert.equal(a?.type, b?.type);

  if (!a) return;

  if (a.type === "Polygon") {
    assert.equal(a.coordinates.length, b.coordinates.length);

    a.coordinates.forEach((ring, index) => {
      assert.ok(
        sameRing(ring, b.coordinates[index]),
        "Polygon coordinates changed."
      );
    });

    return;
  }

  if (a.type === "MultiPolygon") {
    assert.equal(a.coordinates.length, b.coordinates.length);

    a.coordinates.forEach((polygon, index) => {
      validateGeometry(
        { type: "Polygon", coordinates: polygon },
        {
          type: "Polygon",
          coordinates: b.coordinates[index],
        }
      );
    });

    return;
  }

  assert.deepEqual(a, b);
}

original.features.forEach((item, index) => {
  const result = restored.features[index];

  for (const key of requiredProperties) {
    assert.equal(
      item.properties?.[key],
      result.properties?.[key]
    );
  }

  validateGeometry(item.geometry, result.geometry);
});

const output = JSON.stringify(optimized);

fs.writeFileSync(outputPath, output);

const before = fs.statSync(inputPath).size;
const after = fs.statSync(outputPath).size;

console.log("Map optimization completed.");
console.log("Features:", original.features.length);

console.log(
  "Original size:",
  (before / 1024 / 1024).toFixed(2),
  "MB"
);

console.log(
  "Optimized size:",
  (after / 1024 / 1024).toFixed(2),
  "MB"
);

console.log(
  "Reduction:",
  ((1 - after / before) * 100).toFixed(2) + "%"
);

console.log("Coordinate validation passed.");