# QueryLens

A tiny CLI to scan local files and report where a query appears. Solo-friendly, no external deps.

## Usage

Examples:
- `querylens search TODO --summary`
- `querylens search function src`


Tip: pass --summary to only print the summary table.

- Install locally: `npm link`
- Search in current dir: `querylens search TODO`
- Search in a subdir: `querylens search import src`

