/**
 * Represents the Steam language codes used in the Team Fortress 2 prototype files.
 */
export type PrototypeLanguage = "ukrainian" | "turkish" | "thai" | "tchinese" | "swedish" | "spanish" | "schinese" | "russian" | "romanian" | "portuguese" | "polish" | "norwegian" | "latam" | "korean" | "italian" | "hungarian" | "greek" | "german" | "french" | "finnish" | "English" | "dutch" | "danish" | "czech" | "bulgarian" | "brazilian";

/**
 * An object containing key-value pairs where keys are tokens and values are the corresponding translations.
 */
export type PrototypeTokens = Record<string, string>;

/**
 * Represents a Team Fortress 2 prototype file parsed into a JSON object.
 */
export interface PrototypeObjectDefinitions {
    lang: {
        /**
         * The language of the file.
         */
        Language: PrototypeLanguage;
        /**
         * An object containing key-value pairs where keys are tokens and values are the corresponding translations.
         */
        Tokens: PrototypeTokens;
    }
}

/**
 * A filter function for paint attributes.
 * @param attribute The attribute to be checked.
 * @returns True if the attribute passes the filter, otherwise false.
 */
export type PrototypeObjectDefinitionsFilter = (definition: string, name: string) => boolean;

/**
 * Represents a paint attribute from the Team Fortress 2 game files.
 */
export interface IPaintAttributes {
    /**
     * The unique identifier for the paint attribute.
     */
    id: number;
    /**
     * The in-game name of the paint attribute.
     */
    name: string;
}

/**
 * Represents a War Paint from the Team Fortress 2 game files.
 */
export interface IWarPaint extends IPaintAttributes {
    /**
     * The language code for the War Paint.
     */
    language: PrototypeLanguage;
}

/**
 * A record of paint attribute object indexed by Steam language codes.
 */
export type WarPaints = Record<PrototypeLanguage, IPaintAttributes[]>;
