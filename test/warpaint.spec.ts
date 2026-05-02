import { describe, expect, test } from "@jest/globals";
import WarPaint from "../src/classes/warpaint"
import { PrototypeLanguage } from "../src/types/warpaints";
import PaintAttribute from "../src/classes/attribute";

describe("WarPaint", () => {
    test("a new WarPaint should be an instance of WarPaint", () => {
        // Arrange
        const warpaint = new WarPaint();

        // Act and assert
        expect(warpaint).toBeInstanceOf(WarPaint);
    });

    test("should return default values if the War Paint object is undefined", () => {
        // Arrange
        const warpaint = new WarPaint();

        // Act
        const id = warpaint.getId();
        const name = warpaint.getName();
        const language = warpaint.getLanguage();

        // Assert
        expect(id).toBe(-1);
        expect(name).toBe("None");
        expect(language).toBe("English");
    });

    test("copy should return a copy of the current instance", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 286, name: "Skull Cracked" });

        // Act
        const copy = warpaint.copy();
        const result = copy.find();

        // Assert
        expect(result.id).toBe(286);
        expect(result.name).toBe("Skull Cracked");
        expect(copy.getLanguage()).toBe("English");
    });

    test("toString should return the War Paint's id, name and language joined by a semicolon", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 1, name: "Sandkanonen", language: "swedish" });

        // Act
        const result = warpaint.toString();

        // Assert
        expect(result).toBe("1;Sandkanonen;swedish");
    });

    test("should find the War Paint attributes by the WarPaint's name", () => {
        // Arrange
        const warpaint = new WarPaint({ name: "Broken Record" });

        // Act
        const attributes = warpaint.find();

        // Assert
        expect(attributes.id).toBe(432);
        expect(attributes.name).toBe("Broken Record");
    });

    test("find should throw if searching with only one paramter and strict mode is enabled", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 69 });

        // Act and assert
        expect(() => warpaint.find(true)).toThrow(RangeError);
        expect(() => WarPaint.find(warpaint.json(), true)).toThrow(RangeError);
    });

    test("should find the War Paint attributes with strict mode enabled", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 405, name: "Bonzo Gnawed" });

        // Act
        const first = warpaint.find(true);
        const second = WarPaint.find(warpaint.json(), true);

        // Assert
        expect([first.id, second.id]).toAllBe(405);
        expect([first.name, second.name]).toAllBe("Bonzo Gnawed");
    });

    test("should throw when find is called without any constructor parameters", () => {
        // Arrange
        const warpaint = new WarPaint();
        const empty = Object.create(Object.prototype);

        // Act and assert
        expect(() => warpaint.find()).toThrow(RangeError);
        expect(() => WarPaint.find(empty)).toThrow(RangeError);
    });

    test("eval should return true if the name matches a known War Paint", () => {
        // Arrange
        const warpaint = new WarPaint({ name: "Bombardeo en Alfombra", language: "spanish" });

        // Act
        const first = warpaint.eval();
        const second = WarPaint.eval(warpaint.json());

        // Assert
        expect([first, second]).toAllBe(true);
    });

    test("eval should return true if the id and name matches a known War Paint", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 289, name: "Neonween" });

        // Act
        const first = warpaint.eval(true);
        const second = WarPaint.eval(warpaint.json(), true);

        // Assert
        expect([first, second]).toAllBe(true);
    });

    test("should translate Gift Wrapped to Dutch", () => {
        // Arrange
        const warpaint = new WarPaint({ name: "Gift Wrapped" });

        // Act
        const first = warpaint.translate("dutch");
        const second = WarPaint.translate(warpaint.json(), "dutch");

        // Assert
        expect([first.name, second.name]).toAllBe("Cadeauverpakking");
    });

    test("translate should throw an error if no translation exists", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 266 });
        const language = "pirate" as PrototypeLanguage;

        // Act and assert
        expect(() => warpaint.translate(language)).toThrow(Error);
        expect(() => WarPaint.translate(warpaint.json(), language)).toThrow(Error);
    });

    test("translate should throw if no constructor parameters is given", () => {
        // Arrange
        const warpaint = new WarPaint();

        // Act and assert
        expect(() => warpaint.translate("dutch")).toThrow(RangeError);
        expect(() => WarPaint.translate(warpaint.json(), "dutch")).toThrow(RangeError);
    });

    test("all should return all the War Paints", () => {
        // Arrange
        const warpaint = new WarPaint();

        // Act
        const first = warpaint.all();
        const second = WarPaint.all(warpaint.getLanguage());

        // Assert
        expect([first.length, second.length]).toAllBe(242);
    });

    test("should throw if the language code is invalid", () => {
        // Arrange
        const language = "indonesian" as PrototypeLanguage;

        // Act and assert
        expect(() => new WarPaint({ language })).toThrow(RangeError);
    });

    test("stringify should return the War Paint as a JSON string", () => {
        // Arrange
        const warpaint = new WarPaint({ id: 428, name: "Team Charged" });

        // Act
        const result = warpaint.stringify();

        // Assert
        expect(result).toBe(JSON.stringify(warpaint.json()));
    });
});

describe("PaintAttribute", () => {
    test("new PaintAttribute should valid", () => {
        // Arrange
        const attribute = new PaintAttribute({ id: 203, name: "Merc Stained" });

        // Act
        const result = attribute.isValid();

        // Assert
        expect(result).toBe(true);
    });

    test("new empty PaintAttribute instance should not be valid", () => {
        // Arrange
        const attribute = new PaintAttribute();

        // Act
        const result = attribute.isValid();

        // Assert
        expect(result).toBe(false);
    });
});
