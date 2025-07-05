import { describe, expect, test } from "@jest/globals";
import type { PrototypeLanguage } from "../src/types/warpaints";
import { getLanguageTranslation, getLanguageSubtag } from "../src/lib/utils";

describe("getLanguageTranslation", () => {
    test("should throw an error if no translation exists", () => {
        // Arrange
        const language = "indonesian" as PrototypeLanguage;

        // Act and assert
        expect(() => getLanguageTranslation(language)).toThrow(RangeError);
    });
});

describe("getLanguageSubtag", () => {
    test("should throw an error if no language subtag was found", () => {
        // Arrange
        const translation = "Faroese";

        // Act and assert
        expect(() => getLanguageSubtag(translation)).toThrow(RangeError);
    });
});
