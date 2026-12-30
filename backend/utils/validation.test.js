import { test } from "node:test";
import assert from "node:assert/strict";
import { validateBirthYear } from "./validation.js";

// Release year after birth year
test("Release year is after birth year", () => {
    assert.doesNotThrow(() => {
        validateBirthYear(2020, "1970-07-30");
    });
});

// Release year equals birth year
test("Release year equals birth year", () => {
    assert.doesNotThrow(() => {
        validateBirthYear(1970, "1970-07-30");
    });
});

// Release year before birth year
test("Release year is before birth year", () => {
    assert.throws(() => {
        validateBirthYear(1960, "1970-07-30");
    }, {
        message: "Film release year cannot be before birth year",
        statusCode: 400
    });
});

// Missing birthday
test("Birthday is null", () => {
    assert.doesNotThrow(() => {
        validateBirthYear(2020, null);
    });
});