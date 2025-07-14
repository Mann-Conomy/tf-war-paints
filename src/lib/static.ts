import type { PrototypeLanguage } from "../types/warpaints";
import type { IPaintAttributes, IWarPaint } from "../types/warpaints";
import { InvalidWarPaint, LanguageTranslation } from "../resources/enums";
import { compareById, compareByIdAndName, compareByIdOrName } from "./utils";

/**
 * Creates a War Paint object, filling in missing properties with default values.
 * @param warpaint A partial War Paint object with optional properties.
 * @returns A complete War Paint object with default values for missing properties.
 */
function createWarPaintWithDefaults(warpaint: Partial<IWarPaint>): IWarPaint {
    return {
        id: warpaint.id || InvalidWarPaint.Id,
        name: warpaint.name || InvalidWarPaint.Name,
        language: warpaint.language || LanguageTranslation.English
    };
}

/**
 * Gets all the War Paints currently available in Team Fortress 2.
 * @param warpaints An array of War Paints.
 * @param language The language code for which to get the War Paints.
 * @returns An array of warpaint attributes for each War Paint in Team Fortress 2.
 */
export function getAllAttributesOrThrow(warpaints: Record<PrototypeLanguage, IPaintAttributes[]>, language: PrototypeLanguage): IPaintAttributes[] {
    const attributes = warpaints[language];
    if (!Array.isArray(attributes)) {
        throw new RangeError("No War Paints were found matching the provided language code.");
    }

    return attributes;
}

/**
 * Evaluates the War Paint based on the provided strictness.
 * @param warpaints An array of War Paints.
 * @param warpaint The War Paint object to evaluate.
 * @param strict If true, it enables strict evaluation for both the paint's id and name, if false, it evaluates by either the id or name.
 * @returns True if a matching warpaint attribute is found, otherwise false.
 */
export function evaluate(warpaints: Record<PrototypeLanguage, IPaintAttributes[]>, warpaint: Partial<IWarPaint>, strict: boolean) {
    const paint = createWarPaintWithDefaults(warpaint);
    const attributes = getAllAttributesOrThrow(warpaints, paint.language);

    if (strict) {
        return attributes.some(attribute => compareByIdAndName(attribute, paint));
    }

    return attributes.some(attribute => compareByIdOrName(attribute, paint));
}

/**
 * Finds a warpaint attribute based on the specified options.
 * @param warpaints An array of War Paints.
 * @param warpaint The War Paint object to find.
 * @param strict If true, it enables strict evaluation for both the paint's id and name, if false, it evaluates by either the id or name.
 * @returns The warpaint attribute that matches the specified options.
 * @throws An error if the War Paint is too new or if no War Paint was found with the specified options.
 */
export function find(warpaints: Record<PrototypeLanguage, IPaintAttributes[]>, warpaint: Partial<IWarPaint>, strict: boolean) {
    const paint = createWarPaintWithDefaults(warpaint);
    const attributes = getAllAttributesOrThrow(warpaints, paint.language);

    if (strict) {
        const attribute = attributes.find(attribute => compareByIdAndName(attribute, paint));
        if (attribute !== undefined) {
            return attribute;
        }

        throw new RangeError("No War Paint was found with the specified id and name.");
    }

    const attribute = attributes.find(attribute => compareByIdOrName(attribute, paint));
    if (attribute !== undefined) {
        return attribute;
    }

    throw new RangeError("No War Paint was found with the specified id or name.");
}

/**
 * Translates a warpaint attribute to the specified language.
 * @param warpaints An array of War Paints.
 * @param warpaint The War Paint object to translate.
 * @param language The language code to translate the warpaint attribute to.
 * @param strict If true, it enables strict evaluation for both the paint's id and name, if false, it evaluates by either the id or name.
 * @returns The translated warpaint attribute that matches the constructor options.
 * @throws An error if no War Paint matches the constructor options.
 */
export function translate(warpaints: Record<PrototypeLanguage, IPaintAttributes[]>, warpaint: Partial<IWarPaint>, language: PrototypeLanguage, strict: boolean) {
    const paint = find(warpaints, warpaint, strict);
    const attributes = getAllAttributesOrThrow(warpaints, language);
    const attribute = attributes.find(attribute => compareById(attribute, paint.id));
    if (attribute !== undefined) {
        return attribute;
    }

    throw new Error("No translation exists for this War Paint.");
}
