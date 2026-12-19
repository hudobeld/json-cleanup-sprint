# JSON Cleanup Sprint — first record per id, numeric sort, fields preserved

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=badge)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/hudobeld/json-cleanup-sprint/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=badge)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/hudobeld/json-cleanup-sprint/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=badge)

Node.js 22, standard library only. The entry program reads a JSON array of
objects from stdin, keeps the first record for each `id` (later duplicates,
even with different data, are dropped), sorts the survivors by ascending
numeric `id` — negatives and large safe integers sort numerically, never as
strings — and writes the resulting JSON array to stdout with every field of
each surviving record preserved. An empty array returns an empty array.

Method: one pass into a `Map` keyed by `id` (O(n), first record wins), then a
single numeric sort (O(n log n)). No quadratic scans, no extra logging, and
stdout carries exactly the resulting JSON array.
