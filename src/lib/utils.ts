import type { PrototypeLanguage } from "../types/warpaints";
import type { IPaintAttributes, IWarPaint, WarPaints } from "../types/warpaints";
import { LanguageSubtag, LanguageTranslation } from "../resources/enums";

/**
 * Checks if the attributes array is udefined or empty.
 * @param warpaints An array of war paint attributes.
 * @returns True if the attributes array is udefined or empty, otherwise false.
 */
export function isUndefinedOrEmpty(warpaints: WarPaints, language: PrototypeLanguage): boolean {
    return !(Array.isArray(warpaints[language]) && warpaints[language].length > 0);
}

/**
 * Compares a war paint attribute's id with the given id.
 * @param attribute A war paint attribute object.
 * @param id The id to compare with the war paint attribute's id.
 * @returns True if the war paint attribute's id matches the given id, otherwise false.
 */
export function compareById(attribute: IPaintAttributes, id: number): boolean {
    return attribute.id === id;
}

/**
 * Retrieves the language translation name for a given language code.
 * @param language The language code to be translated.
 * @returns The translated language name.
 * @throws An error if no translation is found for the specified language code.
 */
export function getLanguageTranslation(language: PrototypeLanguage): string {
    const translations = Object.entries(LanguageTranslation).map(([name, code]) => ({name, code}));
    const translation = translations.find(translation => translation.code.toLowerCase() === language.toLowerCase());
    if (translation !== undefined) {
        return translation.name;
    }

    throw new RangeError("No translation exists for the provided language code.");
}

/**
 * Retrieves the language subtag for a given translation.
 * @param translation The translation of the language to be retrieved.
 * @returns The language subtag corresponding to the translation.
 * @throws An error if no language subtag is found matching the provided translation.
 */
export function getLanguageSubtag(translation: string): string {
    const languageTags = Object.entries(LanguageSubtag).map(([name, subtag]) => ({name, subtag}));
    const languageTag = languageTags.find(subtag => subtag.name.toLowerCase() === translation.toLowerCase());
    if (languageTag !== undefined) {
        return languageTag.subtag;
    }

    throw new RangeError("No language subtag was found matching the provided language code.");
}

/**
 * Compares a war paint attribute's id or name with the given id or name.
 * @param attributes A war paint attribute object.
 * @param id The id to compare with the war paint attribute's id.
 * @param name The name to compare with the war paint attribute's name.
 * @returns True if the war paint attribute's id or name matches the given id or name, otherwise false.
 */
export function compareByIdOrName(attributes: IPaintAttributes, warpaint: IWarPaint): boolean {
    const translation = getLanguageTranslation(warpaint.language);
    const subtag = getLanguageSubtag(translation);
    return attributes.id === warpaint.id || attributes.name.toLocaleLowerCase(subtag) === warpaint.name.toLocaleLowerCase(subtag);
}

/**
 * Compares a war paint attribute's id and name with the given id and name.
 * @param attributes A war paint attribute object.
 * @param warpaint The id to compare with the war paint attribute's id.
 * @returns True if both the war paint attribute's id and name matches the given id and name, otherwise false.
 */
export function compareByIdAndName(attributes: IPaintAttributes, warpaint: IWarPaint): boolean {
    const translation = getLanguageTranslation(warpaint.language);
    const subtag = getLanguageSubtag(translation);
    return attributes.id === warpaint.id && attributes.name.toLocaleLowerCase(subtag) === warpaint.name.toLocaleLowerCase(subtag);
}
