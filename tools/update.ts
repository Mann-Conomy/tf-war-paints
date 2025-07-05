import "dotenv/config";
import { glob } from "glob";
import { join } from "path";
import { VDF } from "@mann-conomy/vdf-utils";
import PaintAttribute from "../src/classes/attribute";
import { readFile, writeFile, mkdir } from "fs/promises";
import type { PrototypeObjectDefinitions, PrototypeObjectDefinitionsFilter } from "../src/types/warpaints";

/**
 * Gets the path to the Team Fortress 2 resource folder.
 * @returns The path to the Team Fortress 2 resource folder.
 * @throws An error if the resource path is not defined.
 */
function getResourcePath(): string {
    const path = process.env.TF_RESOURCE_PATH;
    if (path !== undefined) {
        return path;
    }

    throw new Error("The resource path is not defined.");
}

/**
 * Retrieves files that match the prototype pattern from the resource directory.
 * @returns A promise that resolves to an array of prototype file names.
 */
async function getPrototypeFiles(): Promise<string[]> {
    const cwd = getResourcePath();
    const files = await glob("tf_proto_obj_defs_*.txt", { cwd, ignore: ["tf_proto_obj_defs_koreana.txt"] });
    return files.filter(file => /^tf_proto_obj_defs_[a-zA-Z0-9]+\.txt$/.test(file));
}

/**
 * Reads the contents of a specified prototype file.
 * @param base The base name of the prototype file to read.
 * @returns A promise that resolves to the contents of the prototype file.
 */
async function readPrototypeFile(base: string): Promise<string> {
    const root = getResourcePath();
    const path = join(root, base);
    return await readFile(path, "utf16le");
}


/**
 * Writes an array of WarPaint files to the specified directory.
 * @param Warpaints An array of WarPaint files.
 * @returns A promise that resolves when all files have been saved.
 */
async function writeWarPaintsFile(Warpaints: Record<string, PaintAttribute[]>, encoding: BufferEncoding): Promise<void> {
    const dir = join(process.cwd(), "src/resources/static");
    const path = join(dir, "warpaints.json");
    await mkdir(dir, { recursive: true });
    await writeFile(path, JSON.stringify(Warpaints), encoding);
}

/**
 * 
 * @param definition 
 * @returns 
 */
function isWarPaintId(definition: string): boolean {
    return /^9_\d+_field\s*\{\s*field_number:\s*\d+\s*\}$/.test(definition);
}

/**
 * 
 * @param value 
 * @returns 
 */
function isWarPaintUnused(value: string): boolean {
    const name = getWarPaintName(value);
    return /^[0-9]/.test(name);
}

/**
 * 
 * @param definition 
 * @param name 
 * @returns 
 */
function isWarPaint(definition: string, name: string): boolean {
    return isWarPaintId(definition) && !isWarPaintUnused(name);
}

/**
 * 
 * @param definition 
 * @returns 
 */
function getWarPaintId(definition: string): number {
    const id = definition.split("_")[1];
    if (id) {
        return parseInt(id);
    }

    throw new RangeError();
}

/**
 * 
 * @param value 
 * @returns 
 */
function getWarPaintName(value: string): string {
    const name = value.replace(/[^\p{L}\p{N}. ]/gu, "");
    return name.trim();
}

/**
 * Retrieves war paint attributes based on the provided tokens and filter.
 * @param tokens An object containing key-value pairs where keys are tokens and values are the corresponding translations.
 * @param filter A filter function to determine which attributes to include.
 * @returns An array of PaintAttribute objects.
 */
function getWarPaints(tokens: Record<string, string>, filter: PrototypeObjectDefinitionsFilter) {
    const warpaints = Object.entries(tokens)
        .filter(([key, value]) => filter(key, value))
        .map(([key, value]) => {
            const id = getWarPaintId(key);
            const name = getWarPaintName(value);
            return new PaintAttribute({id, name});
        });

    return warpaints
        .filter(paint => paint.isValid())
        .sort((a, b) => a.getId() - b.getId());
}

/**
 * Creates a new empty JavaScript object.
 * @returns An empty JavaScript object.
 */
function createWarPaintsObject(): Record<string, PaintAttribute[]> {
    return Object.create(Object.prototype);
}

/**
 * Updates the war paints file by parsing Team Fortress 2 language files using tf-parser.
 * @returns A promise that resolves when the war paints file have been saved.
 */
(async() => {
    const prototypeFiles = await getPrototypeFiles();
    const warpaints = createWarPaintsObject();

    for (const prototypeFile of prototypeFiles) {
        const prototypes = await readPrototypeFile(prototypeFile);
        const definitions = VDF.parse<PrototypeObjectDefinitions>(prototypes);
        warpaints[definitions.lang.Language] = getWarPaints(definitions.lang.Tokens, isWarPaint);
    }
    
    await writeWarPaintsFile(warpaints, "utf-8");
})();
