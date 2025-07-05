import PaintAttribute from "./attribute";
import { isUndefinedOrEmpty } from "../lib/utils";
import { LanguageTranslation } from "../resources/enums";
import warpaints from "../resources/static/warpaints.json";
import type { IWarPaint, PrototypeLanguage } from "../types/warpaints";
import { evaluate, find, getAllAttributesOrThrow, translate } from "../lib/static";

export default class WarPaint extends PaintAttribute {
    private readonly language: PrototypeLanguage;

    public constructor(options: Partial<IWarPaint> = {}) {
        super(options);

        this.language = options.language || LanguageTranslation.English;
        if (isUndefinedOrEmpty(warpaints, this.language)) {
            throw new RangeError("No war paints were found matching the provided language code");
        }
    }

    /**
     * 
     * @param strict 
     * @returns 
     */
    public eval(strict = false): boolean {
        return evaluate(warpaints, this.json(), strict);
    }

    /**
     * 
     * @param warpaint 
     * @param strict 
     * @returns 
     */
    public static eval(warpaint: Partial<IWarPaint>, strict = false): boolean {
        return evaluate(warpaints, warpaint, strict);
    }

    /**
     * 
     * @param strict 
     * @returns 
     */
    public find(strict = false) {
        return find(warpaints, this.json(), strict);
    }

    /**
     * 
     * @param warpaint 
     * @param strict 
     * @returns 
     */
    public static find(warpaint: Partial<IWarPaint>, strict = false) {
        return find(warpaints, warpaint, strict);
    }

    /**
     * 
     * @param language 
     * @param strict 
     * @returns 
     */
    public translate(language: PrototypeLanguage, strict = false) {
        return translate(warpaints, this.json(), language, strict);
    }

    /**
     * 
     * @param warpaint 
     * @param language 
     * @param strict 
     * @returns 
     */
    public static translate(warpaint: Partial<IWarPaint>, language: PrototypeLanguage, strict = false) {
        return translate(warpaints, warpaint, language, strict);
    }
    
    /**
     * 
     * @returns 
     */
    public all() {
        return getAllAttributesOrThrow(warpaints, this.language);
    }

    /**
     * 
     * @param language 
     * @returns 
     */
    public static all(language: PrototypeLanguage) {
        return getAllAttributesOrThrow(warpaints, language);
    }

    /**
     * 
     * @returns 
     */
    public json(): IWarPaint {
        return {
            id: this.id,
            name: this.name,
            language: this.language,
        };
    }

    /**
     * Gets the current language code for the WarPaint's name.
     * @returns The WarPaint's current language code.
     */
    getLanguage(): PrototypeLanguage {
        return this.language;
    }

    /**
     * Converts the WarPaint to a JSON string.
     * @returns The JSON string representation of the WarPaint.
     */
    stringify(): string {
        return JSON.stringify(this.json());
    }

    /**
     * Converts the WarPaint to a string.
     * @returns The string representation of the WarPaint.
     */
    override toString(): string {
        return [this.id, this.name, this.language].join(";");
    }

    /**
     * Creates a copy of the current WarPaint instance.
     * @returns A new WarPaint instance with the same properties as the current instance.
     */
    copy(): WarPaint {
        return new WarPaint(this.json());
    }
}
