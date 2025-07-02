export interface IWarPaint {
    id: number;
    name: string;
}


export default class WarPaint {
    private readonly id: number;
    private readonly name: string;

    public constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    public isValid(): boolean {
        return this.id >= 0 && this.name.length > 0;
    }

    public eval(): boolean {
        return true;
    }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public toJSON() {
        return {
            id: this.id,
            name: this.name
        };
    }
}
