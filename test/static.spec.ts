import { describe, expect, test } from "@jest/globals";
import { getAllAttributesOrThrow } from "../src/lib/static";
import warpaints from "../src/resources/static/warpaints.json";
import type { PrototypeLanguage } from "../src/types/warpaints";

describe("getAllAttributesOrThrow", () => {
    test("should throw if no war paints were found", () => {
        // Arrange
        const language = "maltese" as PrototypeLanguage;
    
        // Act and assert
        expect(() => getAllAttributesOrThrow(warpaints, language)).toThrow(RangeError);
    });
});
