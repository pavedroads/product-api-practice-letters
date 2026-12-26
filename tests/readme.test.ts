// The drawings of the README, held against what is in this repository. The shared check looks more closely: at each arrow, and whether a picture was made from its drawing.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parse } from 'yaml'

type Component = { openTo?: string[] | Record<string, string[]>, calls?: string[], secrets?: string[] }
const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const app = parse(read('app.yaml')) as { components: Record<string, Component>, resources?: Record<string, unknown> }
/** Every word that somebody can read in a drawing. The names of its boxes are among them. */
const words = (name: string) => [...read(`docs/drawings/${name}.drawio`).matchAll(/ (?:value|label)="([^"]*)"/g)].flatMap(([, text]) => text!.replace(/&lt;.*?&gt;/g, ' ').split(/\s+/))
/** The picture stands in the README below this line, with words for everybody who can't see it. */
const shows = (name: string, below: string) => assert.match(read('README.md').split(below)[1]!.split('\n## ')[0]!, new RegExp(`!\\[[^\\]]{40,}\\]\\(docs/drawings/${name}\\.png\\)`))

test('The drawing names the secret of the app', () => {
  const secrets = Object.values(app.components).flatMap(({ secrets = [] }) => secrets)
  assert.ok(secrets.length > 0)
  assert.deepEqual(secrets.filter(name => !words('secret').includes(name)), [], 'docs/drawings/secret.drawio does not name them')
  shows('secret', '# practice-letters\n')
})
