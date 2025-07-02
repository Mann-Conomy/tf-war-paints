# tf-war-paints

A static Node.js wrapper for Team Fortress 2's many War Paints

[![npm version](https://img.shields.io/npm/v/@mann-conomy/tf-warpaints?style=flat-square&logo=npm)](https://npmjs.com/package/@mann-conomy/tf-warpaints)
[![npm downloads](https://img.shields.io/npm/d18m/@mann-conomy/tf-warpaints?style=flat-square&logo=npm)](https://npmjs.com/package/@mann-conomy/tf-warpaints)
[![Node.js version](https://img.shields.io/node/v/@mann-conomy/tf-warpaints?style=flat-square&logo=nodedotjs)](https://nodejs.org/en/about/releases/)
[![GitHub actions](https://img.shields.io/github/actions/workflow/status/Mann-Conomy/tf-warpaints/test.yml?branch=main&style=flat-square&logo=github&label=test)](https://github.com/Mann-Conomy/tf-warpaints/blob/main/.github/workflows/test.yml)
[![GitHub license](https://img.shields.io/github/license/Mann-Conomy/tf-warpaints?style=flat-square&logo=github)](https://github.com/Mann-Conomy/tf-warpaints/blob/main/LICENSE)

## Installation

Using [npm](https://www.npmjs.com/package/@mann-conomy/tf-warpaints):

```bash
$ npm install @mann-conomy/tf-warpaints
```

Using [yarn](https://yarnpkg.com/package/@mann-conomy/tf-warpaints):

```bash
$ yarn add @mann-conomy/tf-warpaints
```

## Testing

Using [npm](https://docs.npmjs.com/cli/v8/commands/npm-run-script):
```bash
$ npm test
```

Using [yarn](https://classic.yarnpkg.com/lang/en/docs/cli/run/):
```bash
$ yarn test
```

## Examples

Creating and evaluating Unusual particle effects from the Team Fortress 2 game files.

```js
import { UnusualEffect } from "@mann-conomy/tf-warpaints";

try {
    // Create a new Unusual effect to represent Burning Flames
    const effect = new UnusualEffect({ name: "Burning Flames" });

    // Evaluate the Unusual effect based on the provided name
    if (effect.eval()) {
        // Retrieve the Unusal effect's particle id and name
        const { id, name } = effect.find();

        console.log(id, name); // 13, Burning Flames
    }
} catch (error) {
    console.error("Error processing Unusual effect", error.message);
}
```

Want to keep things simple without class instantiation? Opt for the static functions instead!

```js
import { KillstreakEffect } from "@mann-conomy/tf-warpaints";

try {
    // Create a new Killstreak effect to represent Singularity
    const effect = { id: 2006 };

    // Evaluate the Killstreak effect based on the provided id
    if (KillstreakEffect.eval(effect)) {
        // Retrieve the Killstreak effect's name
        const { name } = KillstreakEffect.find(effect);

        console.log("Killstreaker:", name); // Killstreaker: Singularity
    }
} catch (error) {
    console.error("Error processing Killstreak effect", error.message);
}
```

Some more examples are available in the [examples](https://github.com/Mann-Conomy/tf-warpaints/tree/main/examples) and [test](https://github.com/Mann-Conomy/tf-warpaints/tree/main/test) directories.

## Documentation

See the [Wiki pages](https://github.com/Mann-Conomy/tf-warpaints/wiki) for further documentation.

## License

[MIT](LICENSE)

Copyright 2025, The Mann-Conomy Project
