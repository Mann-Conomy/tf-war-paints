export type PrototypeTokens = Record<string, string>;

export interface PrototypeObjectDefinitions {
    lang: {
        Language: string;
        Tokens: PrototypeTokens;
    }
}
