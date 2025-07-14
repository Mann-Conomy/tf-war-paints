import { InvalidWarPaint } from "../resources/enums";
import type { IPaintAttributes } from "../types/warpaints";

/**
 * Represents a paint attribute from the Team Fortress 2 game files.
 */
export default class PaintAttribute {
    protected readonly id: number;
    protected readonly name: string;

    /**
     * Creates a new instance of PaintAttribute.
     * @param id The paint attribute's in-game ID.
     * @param name The paint attribute's in-game name.
     */
    public constructor(options: Partial<IPaintAttributes> = {}) {
        this.id = options.id || InvalidWarPaint.Id;
        this.name = options.name || InvalidWarPaint.Name;
    }

    /**
     * Check if the paint attributes are valid.
     * @returns True if the paint attribute is valid, otherwise false.
     */
    public isValid(): boolean {
        return this.id >= 0 && this.name.length > 0;
    }

    /**
     * Gets the war paint's in-game ID.
     * @returns The in-game ID of the war paint.
     */
    getId(): number {
        return this.id;
    }

    /**
     * Gets the war paint's in-game name.
     * @returns The in-game name of the war paint.
     */
    getName(): string {
        return this.name;
    }
}
