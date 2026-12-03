/**
 * inkBridge.js — loads and drives the ink story through inkjs.
 *
 * Loading strategy:
 *   1. Use precompiled `narrative/main.ink.json` if present (produced by CI or
 *      `npx inkjs-compiler narrative/main.ink -o narrative/main.ink.json`).
 *   2. Otherwise fetch the .ink sources and compile them in the browser with
 *      the compiler bundled in ink-full.js. Handy during development.
 *
 * Tag conventions (write them in ink as `# key: value`):
 *   # era: american            → sets the era label / theme
 *   # speaker: Name            → attributes the line to a speaker
 *   # heading                  → renders the line as a scene heading
 *   # note                     → renders the line as an aside / source note
 *   # dossier: act_787_1903    → unlocks a dossier
 *   # mechanic: decree act_787_1903   → pauses the story and opens a mechanic
 *
 * A line carrying a `mechanic` tag ends the current batch, so the game can run
 * the mechanic before the story continues.
 */

export const NARRATIVE_FILES = [
  'main.ink',
  'era1_american.ink',
  'bridge_1938.ink',
  'era2_japanese.ink',
  'epilogue.ink',
];

/**
 * Parses ink tags into `{ key, value }` objects. A tag without a colon is a flag
 * (`value` is `true`).
 * @param {string[]} tags
 */
export function parseTags(tags = []) {
  return tags.map((raw) => {
    const tag = raw.trim();
    const colon = tag.indexOf(':');
    if (colon === -1) return { key: tag.toLowerCase(), value: true };
    return { key: tag.slice(0, colon).trim().toLowerCase(), value: tag.slice(colon + 1).trim() };
  });
}

export class InkBridge {
  /** @param {{ basePath?: string }} [options] */
  constructor({ basePath = 'narrative/' } = {}) {
    this.basePath = basePath;
    /** @type {any} inkjs.Story */
    this.story = null;
  }

  get ink() {
    const ink = globalThis.inkjs;
    if (!ink) throw new Error('inkjs failed to load. Check that js/vendor/ink-full.js exists and is served.');
    return ink;
  }

  async load() {
    const precompiled = await this.#fetchText('main.ink.json').catch(() => null);
    if (precompiled) {
      this.story = new this.ink.Story(precompiled);
    } else {
      this.story = await this.#compileFromSource();
    }
    this.story.onError = (message, type) => {
      // ErrorType: 0 = Author, 1 = Warning, 2 = Error
      (type === 2 ? console.error : console.warn)(`[ink] ${message}`);
    };
    return this;
  }

  async #compileFromSource() {
    const entries = await Promise.all(
      NARRATIVE_FILES.map(async (name) => [name, await this.#fetchText(name)])
    );
    const sources = Object.fromEntries(entries);

    const errors = [];
    const fileHandler = {
      ResolveInkFilename: (filename) => filename,
      LoadInkFileContents: (filename) => {
        if (!(filename in sources)) {
          throw new Error(`INCLUDE "${filename}" is not listed in NARRATIVE_FILES (js/inkBridge.js).`);
        }
        return sources[filename];
      },
    };
    const errorHandler = (message, type) => {
      if (type === 2) errors.push(message);
      else console.warn(`[ink compiler] ${message}`);
    };

    const options = new this.ink.CompilerOptions('main.ink', [], false, errorHandler, fileHandler);
    const compiler = new this.ink.Compiler(sources['main.ink'], options);
    const story = compiler.Compile();
    if (errors.length || !story) {
      throw new Error(`Ink compilation failed:\n${errors.join('\n')}`);
    }
    return story;
  }

  async #fetchText(name) {
    const response = await fetch(this.basePath + name, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load ${name} (${response.status})`);
    return response.text();
  }

  /**
   * Continues the story until it needs input or hits a mechanic tag.
   * @returns {{ lines: { text: string, tags: {key: string, value: string|true}[] }[],
   *             choices: { index: number, text: string, tags: {key: string, value: string|true}[] }[],
   *             mechanic: { name: string, id: string } | null,
   *             ended: boolean }}
   */
  step() {
    const { story } = this;
    const lines = [];
    let mechanic = null;

    while (story.canContinue) {
      const text = story.Continue();
      const tags = parseTags(story.currentTags);
      lines.push({ text: text.trim(), tags });

      const mechanicTag = tags.find((t) => t.key === 'mechanic' && typeof t.value === 'string');
      if (mechanicTag) {
        const [name, id = ''] = mechanicTag.value.split(/\s+/);
        mechanic = { name, id };
        break;
      }
    }

    const choices = mechanic
      ? []
      : story.currentChoices.map((choice) => ({
          index: choice.index,
          text: choice.text,
          tags: parseTags(choice.tags ?? []),
        }));

    return {
      lines,
      choices,
      mechanic,
      ended: !mechanic && !story.canContinue && story.currentChoices.length === 0,
    };
  }

  choose(index) {
    this.story.ChooseChoiceIndex(index);
  }

  getVar(name) {
    return this.story.variablesState[name];
  }

  setVar(name, value) {
    this.story.variablesState[name] = value;
  }

  observe(name, callback) {
    this.story.ObserveVariable(name, (varName, value) => callback(value, varName));
  }

  saveState() {
    return this.story.state.toJson();
  }

  loadState(json) {
    this.story.state.LoadJson(json);
  }

  reset() {
    this.story.ResetState();
  }
}
