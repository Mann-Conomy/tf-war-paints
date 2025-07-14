import PaintAttribute from "./attribute";
import { isUndefinedOrEmpty } from "../lib/utils";
import { LanguageTranslation } from "../resources/enums";
import warpaints from "../resources/static/warpaints.json";
import type { IWarPaint, PrototypeLanguage } from "../types/warpaints";
import { evaluate, find, getAllAttributesOrThrow, translate } from "../lib/static";

/**
 * Represents any War Paint from the Team Fortress 2 game files.
 */
export default class WarPaint extends PaintAttribute {
    private readonly language: PrototypeLanguage;

    /**
     * Creates a new instance of WarPaint.
     * @param options The options for the War Paint object.
     */
    public constructor(options: Partial<IWarPaint> = {}) {
        super(options);

        this.language = options.language || LanguageTranslation.English;
        if (isUndefinedOrEmpty(warpaints, this.language)) {
            throw new RangeError("No War Paints were found matching the provided language code");
        }
    }

    /**
     * Evaluates the War Paint based on the provided strictness.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns True if a matching War Paint is found, otherwise false.
     */
    public eval(strict = false): boolean {
        return evaluate(warpaints, this.json(), strict);
    }

    /**
     * Evaluates the War Paint based on the provided strictness.
     * @param warpaint The War Paint object to evaluate.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns True if a matching War Paint is found, otherwise false.
     */
    public static eval(warpaint: Partial<IWarPaint>, strict = false): boolean {
        return evaluate(warpaints, warpaint, strict);
    }

    /**
     * Finds a War Paint based on the specified options.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns The War Paint that matches the specified options.
     * @throws An error if the War Paint is too new or if no War Paint was found with the specified options.
     */
    public find(strict = false) {
        return find(warpaints, this.json(), strict);
    }
    /**
     * Finds a War Paint based on the specified options.
     * @param warpaint The War Paint object to find.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns The War Paint that matches the specified options.
     * @throws An error if the War Paint is too new or if no War Paint was found with the specified options.
     */
    public static find(warpaint: Partial<IWarPaint>, strict = false) {
        return find(warpaints, warpaint, strict);
    }

    /**
     * Translates a War Paint to the specified language.
     * @param language The language code to translate the War Paint to.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns The translated War Paint that matches this War Paint instance.
     * @throws An error if no War Paint matches this War Paint instancet.
     */
    public translate(language: PrototypeLanguage, strict = false) {
        return translate(warpaints, this.json(), language, strict);
    }

    /**
     * Translates a War Paint to the specified language.
     * @param warpaint The War Paint object to translate.
     * @param language The language code to translate the War Paint to.
     * @param strict If true, it enables strict evaluation for both the War Paint's id and name, if false, it evaluates by either the id or name.
     * @returns The translated War Paint that matches the warpaint object.
     * @throws An error if no War Paint matches the warpaint object.
     */
    public static translate(warpaint: Partial<IWarPaint>, language: PrototypeLanguage, strict = false) {
        return translate(warpaints, warpaint, language, strict);
    }
    
    /**
     * Gets all the War Paints currently available in Team Fortress 2.
     * @returns An array of paint attributes for each War Paint in Team Fortress 2.
     */
    public all() {
        return getAllAttributesOrThrow(warpaints, this.language);
    }

    /**
     * Gets all the War Paints currently available in Team Fortress 2.
     * @param language The language code for which to get the War Paint attributes.
     * @returns An array of paint attributes for each War Paint in Team Fortress 2.
     */
    public static all(language: PrototypeLanguage) {
        return getAllAttributesOrThrow(warpaints, language);
    }

    /**
     * Converts the War Paint to a JSON object.
     * @returns The JSON representation of the War Paint.
     */
    public json(): IWarPaint {
        return {
            id: this.id,
            name: this.name,
            language: this.language,
        };
    }

    /**
     * Gets the current language code for the War Paint's name.
     * @returns The War Paint's current language code.
     */
    public getLanguage(): PrototypeLanguage {
        return this.language;
    }

    /**
     * Converts the War Paint to a JSON string.
     * @returns The JSON string representation of the War Paint.
     */
    public stringify(): string {
        return JSON.stringify(this.json());
    }

    /**
     * Converts the War Paint to a string.
     * @returns The string representation of the War Paint.
     */
    public override toString(): string {
        return [this.id, this.name, this.language].join(";");
    }

    /**
     * Creates a copy of the current War Paint instance.
     * @returns A new War Paint instance with the same properties as the current instance.
     */
    public copy(): WarPaint {
        return new WarPaint(this.json());
    }
}
