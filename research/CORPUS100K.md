# Corpus 100K: evidence-first ingestion

Target 100,000 distinct code–meaning records. This is not achieved yet. No fictitious data is published.

## Source acquisition

1. Wikidata P1813 short names (CC0): run `research/wikidata-shortnames.rq` at https://query.wikidata.org/ and download TSV. Query is a starting batch, not a promise of 100K. Names may not be abbreviations. For scale, use bounded batches or local Wikidata dumps.
2. Legally usable domain corpora: Vietnamese public documents with explicit definitions, university glossaries, standards indexes, textbooks and licensed datasets. Check applicable reuse rights individually. Do not scrape private social profiles or republish raw personal comments.
3. ViLexNorm (https://github.com/ngxtnhi/ViLexNorm) CC BY-NC-SA 4.0: local noncommercial research only, not admitted by the public merge gate. Manual reviewers must distinguish abbreviated forms from spelling corrections, dialect and transliteration.
4. BIPM and IUPAC: unit/element symbols are factual short labels, not lexical initialisms. Distinguish case-sensitive notation.

## Workflow

Use Node.js 18+; no npm dependencies.

```sh
node tools/corpus100k.cjs mine docs.jsonl candidates.json
node tools/corpus100k.cjs wikidata export.tsv wikidata-candidates.json
node tools/corpus100k.cjs merge data/dictionary.json approved.json next-dictionary.json
node tools/corpus100k.cjs audit next-dictionary.json
node tools/corpus100k.cjs sync index.html next-dictionary.json next-index.html
node --test tests/site.test.cjs tests/corpus100k.test.cjs
```

docs.jsonl schema: one object per line with text, source (document URL/ID), license, category and language (vi or en). Mining only observes actual long form (SHORT) pairs whose initials match. No invention of arbitrary abbreviations. The parser is deliberately conservative and misses irregular or lowercase forms; those need reviewed imports.

Review candidates manually and preserve source. Set status=approved, reviewer=<real reviewer>, rightsReviewed=true only after both lexical and license checks. Keep category, kind, license, vi/en/single. If data uses CC BY or CC BY-SA or Apache-2.0, retain license notices and attribution as required; the allowlist is not legal clearance. Do not set approved for unverified generated glosses. Merge refuses unapproved/restricted records and keeps alternate senses. It writes a separate file; inspect the rejected list before replacing production JSON and HTML. Rebuild SQLite with tools/build_dictionary.py if needed; it does not automatically publish candidates.

Published records have distinct types and review status. Test fixture 100K is synthetic and never committed to the dictionary. No human review of all existing records is implied. The target should be tracked by distinct pairs, not by raw row count. For future expansion update audit and manifest after each batch; do not equate corpus occurrences with unique senses.
