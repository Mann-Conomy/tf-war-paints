import { InvalidWarPaint } from "../resources/enums";
import type { IPaintAttributes } from "../types/warpaints";

export default class PaintAttribute {
    protected readonly id: number;
    protected readonly name: string;

    public constructor(options: Partial<IPaintAttributes> = {}) {
        this.id = options.id || InvalidWarPaint.Id;
        this.name = options.name || InvalidWarPaint.Name;
    }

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
