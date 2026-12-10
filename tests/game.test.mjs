import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isUnlocked, completeLevel, sanitizeProgress, swapTiles, shuffleTiles, isSolved } from '../src/lib/game.ts';
const ids = ['quiz', 'puzzle', 'stars', 'hidden'];
test('levels open in sequence', () => { assert.equal(isUnlocked(ids, [], 'quiz'), true); assert.equal(isUnlocked(ids, [], 'puzzle'), false); assert.equal(isUnlocked(ids, ['quiz'], 'puzzle'), true); assert.equal(isUnlocked(ids, ['quiz'], 'stars'), false); });
test('no skipping or duplicate rewards', () => { assert.deepEqual(completeLevel(ids, [], 'hidden'), []); assert.deepEqual(completeLevel(ids, ['quiz'], 'quiz'), ['quiz']); assert.deepEqual(completeLevel(ids, ['quiz'], 'puzzle'), ['quiz','puzzle']); });
test('corrupt saved progress is sanitized', () => { assert.deepEqual(sanitizeProgress(ids, null), []); assert.deepEqual(sanitizeProgress(ids, ['quiz','hidden']), ['quiz']); assert.deepEqual(sanitizeProgress(ids, ['quiz','quiz','puzzle']), ['quiz','puzzle']); });
test('tile swapping is immutable and solvable', () => { const original = [1,0,2]; const swapped = swapTiles(original,0,1); assert.deepEqual(original,[1,0,2]); assert.equal(isSolved(swapped),true); });
test('shuffle returns all nine tiles and never starts solved', () => { for(let i=0;i<100;i++){ const shuffled=shuffleTiles(); assert.deepEqual([...shuffled].sort((a,b)=>a-b), [0,1,2,3,4,5,6,7,8]); assert.equal(isSolved(shuffled),false); } });
