import warpaints from "../resources/warpaints.json";

export function getAllWarpaintsOrThrow(language: string) {
    const test = warpaints[language];
    if (!Array.isArray(test)) {
        throw new RangeError();
    }
    return test;
}