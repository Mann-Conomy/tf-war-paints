import "dotenv/config";
import { glob } from "glob";
import { VDF } from "@mann-conomy/vdf-utils";
import { readFile, writeFile, mkdir } from "fs/promises";
import { join } from "path";
import WarPaint from "../src/classes/warpaint";
import type { PrototypeObjectDefinitions } from "../src/types/warpaints";

/**
 * Gets the path to the Team Fortress 2 resource folder.
 * @returns The path to the Team Fortress 2 resource folder.
 * @throws An error if the resource path is not defined.
 */
function getResourcePath() {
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
async function getPrototypeFiles() {
    const cwd = getResourcePath();
    const files = await glob("tf_proto_obj_defs_*.txt", { cwd, ignore: ["tf_proto_obj_defs_koreana.txt"] });
    return files.filter(file => /^tf_proto_obj_defs_[a-zA-Z0-9]+\.txt$/.test(file));
}

/**
 * Reads the contents of a specified prototype file.
 * @param base The base name of the prototype file to read.
 * @returns A promise that resolves to the contents of the prototype file.
 */
async function readPrototypeFile(base: string) {
    const root = getResourcePath();
    const path = join(root, base);
    return await readFile(path, "utf16le");
}


/**
 * Writes an array of paintkit files to the specified directory.
 * @param Warpaints An array of paintkit files.
 * @returns A promise that resolves when all files have been saved.
 */
async function writeWarpaintsFile(Warpaints: Record<string, WarPaint[]>, encoding: BufferEncoding) {
    const dir = join(process.cwd(), "src/resources");
    const path = join(dir, "warpaints.json");
    await mkdir(dir, { recursive: true });
    await writeFile(path, JSON.stringify(Warpaints), encoding);
}

function isPaintkitId(definition: string) {
    return /^9_\d+_field\s*\{\s*field_number:\s*\d+\s*\}$/.test(definition);
}

function isPaintkitUnused(value: string) {
    const name = getPaintkitName(value);
    return /^[0-9]/.test(name);
}

function isPaintkit(definition: string, name: string): boolean {
    return isPaintkitId(definition) && !isPaintkitUnused(name);
}

function getPaintkitId(definition: string) {
    const id = definition.split("_")[1];
    if (id) {
        return parseInt(id);
    }

    throw new RangeError();
}

function getPaintkitName(value: string): string {
    const name = value.replace(/[^\p{L}\p{N}. ]/gu, "");
    return name.trim();
}

export type PrototypeObjectDefinitionsFilter = (definition: string, name: string) => boolean;

function getPaintkits(tokens: Record<string, string>, filter: PrototypeObjectDefinitionsFilter) {
    const warpaints = Object.entries(tokens).filter(([key, value]) => filter(key, value)).map(([key, value]) => {
        const id = getPaintkitId(key);
        const name = getPaintkitName(value);
        return new WarPaint(id, name);
    });

    return warpaints.filter(paintkit => paintkit.isValid()).sort((a, b) => a.getId() - b.getId());
}

function createPaintkitsObject(): Record<string, WarPaint[]> {
    return Object.create(Object.prototype);
}

(async() => {
    const prototypeFiles = await getPrototypeFiles();
    const warpaints = createPaintkitsObject();

    for (const prototypeFile of prototypeFiles) {
        const prototypes = await readPrototypeFile(prototypeFile);
        const definitions = VDF.parse<PrototypeObjectDefinitions>(prototypes);
        warpaints[definitions.lang.Language] = getPaintkits(definitions.lang.Tokens, isPaintkit);
    }
    
    await writeWarpaintsFile(warpaints, "utf-8");
})();
