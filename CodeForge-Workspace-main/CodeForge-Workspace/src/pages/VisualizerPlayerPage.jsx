import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
  Play, Pause, SkipBack, SkipForward, RotateCcw,
  ChevronRight, Sliders, Cpu, Layers, Code2, Terminal, Shuffle,
  Plus, Trash2, ArrowUpDown, Check, X, RotateCw, ZoomIn, ZoomOut, Hash, AlertCircle,
  Sparkles, Bot, Copy, Loader2, BookOpen
} from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { parseTestCaseInputs } from '../utils/codeRunner';
import { VISUALIZER_TOPICS } from './VisualizerHubPage';

// ─── Algorithm Frame Generators ──────────────────────────────────────────────

function* bubbleSortFrames(arr) {
  const a = [...arr];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...a], comparing: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => n - 1 - k), swapped: false, desc: `Comparing a[${j}]=${a[j]} and a[${j+1}]=${a[j+1]}`, vars: { i, j, comparing: `a[${j}] vs a[${j+1}]` }, pseudoLine: 4 };
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        yield { array: [...a], comparing: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => n - 1 - k), swapped: true, desc: `Swapped! a[${j}]=${a[j]} ↔ a[${j+1}]=${a[j+1]}`, vars: { i, j, swapped: `${a[j+1]} ↔ ${a[j]}` }, pseudoLine: 5 };
      }
    }
    yield { array: [...a], comparing: [], sorted: Array.from({ length: i + 1 }, (_, k) => n - 1 - k), swapped: false, desc: `Pass ${i + 1} complete. Largest element is in its final position.`, vars: { i, pass: i + 1 }, pseudoLine: 2 };
  }
  yield { array: [...a], comparing: [], sorted: Array.from({ length: n }, (_, k) => k), swapped: false, desc: 'Array is fully sorted! ✓', vars: { done: true }, pseudoLine: 7 };
}

function* selectionSortFrames(arr) {
  const a = [...arr];
  const n = a.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    yield { array: [...a], comparing: [i], minIdx, sorted: [...sorted], desc: `Finding minimum in unsorted portion (starting at index ${i})`, vars: { i, minIdx }, pseudoLine: 2 };
    for (let j = i + 1; j < n; j++) {
      yield { array: [...a], comparing: [j, minIdx], minIdx, sorted: [...sorted], desc: `Comparing a[${j}]=${a[j]} with current min a[${minIdx}]=${a[minIdx]}`, vars: { i, j, minIdx, currentMin: a[minIdx] }, pseudoLine: 4 };
      if (a[j] < a[minIdx]) {
        minIdx = j;
        yield { array: [...a], comparing: [j], minIdx, sorted: [...sorted], desc: `New minimum found: a[${minIdx}]=${a[minIdx]}`, vars: { i, j, minIdx, newMin: a[minIdx] }, pseudoLine: 5 };
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      yield { array: [...a], comparing: [i, minIdx], minIdx: i, sorted: [...sorted], desc: `Swapping a[${i}]=${a[i]} into position ${i}`, vars: { i, minIdx, swapped: true }, pseudoLine: 6 };
    }
    sorted.push(i);
    yield { array: [...a], comparing: [], minIdx: -1, sorted: [...sorted], desc: `Element ${a[i]} placed at index ${i} ✓`, vars: { i, placed: a[i] }, pseudoLine: 7 };
  }
  sorted.push(n - 1);
  yield { array: [...a], comparing: [], minIdx: -1, sorted, desc: 'Array sorted! ✓', vars: { done: true }, pseudoLine: 8 };
}

function* insertionSortFrames(arr) {
  const a = [...arr];
  const n = a.length;
  yield { array: [...a], comparing: [], key: -1, sorted: [0], desc: 'First element is trivially sorted.', vars: { i: 1 }, pseudoLine: 1 };
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    yield { array: [...a], comparing: [i], key: i, sorted: Array.from({ length: i }, (_, k) => k), desc: `Key = ${key}. Inserting into sorted left portion.`, vars: { i, key, j }, pseudoLine: 2 };
    while (j >= 0 && a[j] > key) {
      yield { array: [...a], comparing: [j, j + 1], key: j + 1, sorted: Array.from({ length: i }, (_, k) => k), desc: `a[${j}]=${a[j]} > key=${key}, shifting right`, vars: { i, key, j, shifting: a[j] }, pseudoLine: 4 };
      a[j + 1] = a[j];
      j--;
      yield { array: [...a], comparing: [j + 1], key: j + 1, sorted: Array.from({ length: i }, (_, k) => k), desc: `Shifted. Now checking position ${j}`, vars: { i, key, j }, pseudoLine: 4 };
    }
    a[j + 1] = key;
    yield { array: [...a], comparing: [], key: j + 1, sorted: Array.from({ length: i + 1 }, (_, k) => k), desc: `Inserted key=${key} at index ${j + 1} ✓`, vars: { i, key, insertedAt: j + 1 }, pseudoLine: 5 };
  }
  yield { array: [...a], comparing: [], key: -1, sorted: Array.from({ length: n }, (_, k) => k), desc: 'Array fully sorted! ✓', vars: { done: true }, pseudoLine: 6 };
}

function* binarySearchFrames(arr, target) {
  const sorted = [...arr].sort((a, b) => a - b);
  let left = 0, right = sorted.length - 1;
  yield { array: sorted, left, right, mid: -1, found: -1, target, desc: `Searching for target=${target}. Array must be sorted.`, vars: { left, right, target }, pseudoLine: 1 };
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    yield { array: sorted, left, right, mid, found: -1, target, desc: `mid = ⌊(${left}+${right})/2⌋ = ${mid}. Checking arr[${mid}]=${sorted[mid]}`, vars: { left, right, mid, 'arr[mid]': sorted[mid], target }, pseudoLine: 3 };
    if (sorted[mid] === target) {
      yield { array: sorted, left, right, mid, found: mid, target, desc: `Found! arr[${mid}] = ${target} ✓ Returning index ${mid}`, vars: { left, right, mid, found: mid }, pseudoLine: 4 };
      return;
    } else if (sorted[mid] < target) {
      yield { array: sorted, left, right: right, mid, found: -1, target, desc: `arr[${mid}]=${sorted[mid]} < target=${target}. Search RIGHT half.`, vars: { left, right, mid, decision: 'left = mid + 1' }, pseudoLine: 6 };
      left = mid + 1;
    } else {
      yield { array: sorted, left, right, mid, found: -1, target, desc: `arr[${mid}]=${sorted[mid]} > target=${target}. Search LEFT half.`, vars: { left, right, mid, decision: 'right = mid - 1' }, pseudoLine: 7 };
      right = mid - 1;
    }
  }
  yield { array: sorted, left, right, mid: -1, found: -1, target, desc: `Target ${target} not found in array. Return -1.`, vars: { result: -1 }, pseudoLine: 8 };
}

function* mergeSortFrames(arr) {
  const a = [...arr];
  const steps = [];
  function mergeSort(arr, l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    steps.push({ array: [...a], dividing: [l, mid, r], merging: null, desc: `Divide: [${l}..${r}] → [${l}..${mid}] and [${mid+1}..${r}]`, vars: { left: l, right: r, mid }, pseudoLine: 2 });
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    let i = l, j = mid + 1;
    const temp = [];
    while (i <= mid && j <= r) {
      steps.push({ array: [...a], dividing: null, merging: [l, r], desc: `Merging: comparing a[${i}]=${a[i]} vs a[${j}]=${a[j]}`, vars: { i, j, 'a[i]': a[i], 'a[j]': a[j] }, pseudoLine: 5 });
      if (a[i] <= a[j]) { temp.push(a[i++]); } else { temp.push(a[j++]); }
    }
    while (i <= mid) temp.push(a[i++]);
    while (j <= r) temp.push(a[j++]);
    for (let k = 0; k < temp.length; k++) a[l + k] = temp[k];
    steps.push({ array: [...a], dividing: null, merging: [l, r], desc: `Merged [${l}..${r}] → [${temp.join(', ')}]`, vars: { merged: temp.join(', '), range: `${l}..${r}` }, pseudoLine: 7 });
  }
  mergeSort(a, 0, a.length - 1);
  for (const s of steps) yield s;
  yield { array: a, dividing: null, merging: null, desc: 'Array fully sorted! ✓', vars: { done: true }, pseudoLine: 8 };
}

function* arraysFrames(arr, target) {
  const a = [...arr];
  const n = a.length;
  yield { array: [...a], comparing: [], sorted: [], desc: `Array initialized with ${n} contiguous memory blocks. Access is O(1).`, vars: { length: n, target }, pseudoLine: 0 };
  for (let i = 0; i < n; i++) {
    yield { array: [...a], comparing: [i], sorted: [], desc: `Checking index [${i}]: arr[${i}] = ${a[i]} (BaseAddr + ${i} * 4 bytes)`, vars: { index: i, value: a[i], memoryOffset: `0x${(1000 + i * 4).toString(16)}` }, pseudoLine: 2 };
    if (a[i] === target) {
      yield { array: [...a], comparing: [], sorted: [i], desc: `Match found at index [${i}]! arr[${i}] === ${target} ✓`, vars: { index: i, found: true }, pseudoLine: 3 };
      return;
    }
  }
  yield { array: [...a], comparing: [], sorted: [], desc: `Target ${target} checked across all contiguous elements.`, vars: { found: false }, pseudoLine: 4 };
}

function* twoPointersFrames(arr, target) {
  const sorted = [...arr].sort((a, b) => a - b);
  let l = 0, r = sorted.length - 1;
  yield { array: sorted, comparing: [l, r], left: l, right: r, desc: `Initialize left pointer at index 0 and right pointer at index ${r}`, vars: { left: l, right: r, target }, pseudoLine: 0 };
  while (l < r) {
    const sum = sorted[l] + sorted[r];
    yield { array: sorted, comparing: [l, r], left: l, right: r, desc: `Sum: sorted[${l}] (${sorted[l]}) + sorted[${r}] (${sorted[r]}) = ${sum}`, vars: { left: l, right: r, sum, target }, pseudoLine: 2 };
    if (sum === target) {
      yield { array: sorted, comparing: [], sorted: [l, r], left: l, right: r, desc: `Target found! Pair (${sorted[l]}, ${sorted[r]}) adds up to ${target} ✓`, vars: { left: l, right: r, match: true }, pseudoLine: 3 };
      return;
    } else if (sum < target) {
      yield { array: sorted, comparing: [l, r], left: l, right: r, desc: `Sum ${sum} < ${target}. Increment left pointer to increase sum.`, vars: { left: l + 1, right: r }, pseudoLine: 5 };
      l++;
    } else {
      yield { array: sorted, comparing: [l, r], left: l, right: r, desc: `Sum ${sum} > ${target}. Decrement right pointer to reduce sum.`, vars: { left: l, right: r - 1 }, pseudoLine: 7 };
      r--;
    }
  }
  yield { array: sorted, comparing: [], sorted: [], desc: `No pair found that sums to ${target}.`, vars: { found: false }, pseudoLine: 8 };
}

function* hashMapFrames(arr, target) {
  const map = {};
  yield {
    array: [...arr],
    comparing: [],
    sorted: [],
    desc: `Initialize Hash Map: Map() to store seen numbers and indices for O(1) complement lookups.`,
    vars: { target, 'map.size': 0 },
    pseudoLine: 1,
    actionType: 'init',
  };

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    const complement = target - val;

    yield {
      array: [...arr],
      comparing: [i],
      sorted: [],
      desc: `i = ${i}, nums[${i}] = ${val}. Calculate complement = ${target} - ${val} = ${complement}. Check if map has key ${complement}.`,
      vars: { i, 'nums[i]': val, complement, 'inMap?': complement in map ? 'true' : 'false' },
      pseudoLine: 3,
      actionType: 'check',
    };

    if (complement in map) {
      const matchIdx = map[complement];
      yield {
        array: [...arr],
        comparing: [matchIdx, i],
        sorted: [matchIdx, i],
        desc: `Match found! complement ${complement} exists in map at index ${matchIdx}. Solution: indices [${matchIdx}, ${i}] sum to ${target} ✓`,
        vars: { solution: `[${matchIdx}, ${i}]`, 'nums[match]': complement, 'nums[i]': val, sum: target },
        pseudoLine: 4,
        actionType: 'return',
      };
      return;
    }

    map[val] = i;
    yield {
      array: [...arr],
      comparing: [i],
      sorted: [],
      desc: `Complement ${complement} not in map. Store map.set(${val}, ${i}). Current map entries: ${Object.keys(map).length}.`,
      vars: { stored: `${val} → index ${i}`, 'map.size': Object.keys(map).length },
      pseudoLine: 5,
      actionType: 'update',
    };
  }

  yield {
    array: [...arr],
    comparing: [],
    sorted: [],
    desc: `Finished scanning array. No pair found that sums to ${target}. Return [].`,
    vars: { result: '[]' },
    pseudoLine: 6,
    actionType: 'return',
  };
}

function* slidingWindowFrames(arr) {
  const a = [...arr];
  let windowSize = 3;
  let currentSum = 0;
  for (let i = 0; i < windowSize && i < a.length; i++) currentSum += a[i];
  let maxSum = currentSum;
  yield { array: [...a], comparing: [0, 1, 2], desc: `Initial window [0..2] sum = ${currentSum}`, vars: { window: '0..2', currentSum, maxSum }, pseudoLine: 1 };

  for (let i = windowSize; i < a.length; i++) {
    currentSum = currentSum - a[i - windowSize] + a[i];
    maxSum = Math.max(maxSum, currentSum);
    yield { array: [...a], comparing: [i - windowSize + 1, i], desc: `Slide window to [${i - windowSize + 1}..${i}]: sum = ${currentSum} (Max = ${maxSum})`, vars: { window: `${i - windowSize + 1}..${i}`, added: a[i], removed: a[i - windowSize], currentSum, maxSum }, pseudoLine: 3 };
  }
  yield { array: [...a], comparing: [], sorted: Array.from({ length: a.length }, (_, k) => k), desc: `Sliding window complete. Maximum window sum is ${maxSum} ✓`, vars: { maxSum, done: true }, pseudoLine: 5 };
}

function* linkedListFrames(arr) {
  const a = [...arr];
  yield { array: [...a], comparing: [0], desc: 'Start at Head pointer: Node(val=' + a[0] + ', next -> Node ' + (a[1] || 'null') + ')', vars: { curr: a[0], next: a[1] }, pseudoLine: 1 };
  for (let i = 0; i < a.length; i++) {
    yield { array: [...a], comparing: [i], sorted: Array.from({ length: i }, (_, k) => k), desc: `Traversing node ${i}: address 0x${(2048 + i * 32).toString(16)} pointing to next node`, vars: { node: a[i], index: i }, pseudoLine: 2 };
  }
  yield { array: [...a], comparing: [], sorted: Array.from({ length: a.length }, (_, k) => k), desc: 'Reached tail (next == null). In-place pointer reversal complete ✓', vars: { reversed: true }, pseudoLine: 4 };
}

function* stackQueueFrames(arr) {
  const a = [...arr];
  const stack = [];
  for (let i = 0; i < Math.min(4, a.length); i++) {
    stack.push(a[i]);
    yield { array: [...a], comparing: [i], desc: `Push element ${a[i]} to Top of Stack. LIFO depth = ${stack.length}`, vars: { stack: stack.join(' -> '), top: a[i] }, pseudoLine: 1 };
  }
  while (stack.length > 0) {
    const popped = stack.pop();
    yield { array: [...a], comparing: [], desc: `Pop element ${popped} from Stack. LIFO retrieval ✓`, vars: { popped, remaining: stack.length }, pseudoLine: 3 };
  }
}

function* dpFrames(arr) {
  const a = [...arr];
  const n = a.length;
  const dp = new Array(n).fill(0);
  dp[0] = a[0];
  if (n > 1) dp[1] = Math.max(a[0], a[1]);
  yield { array: [...a], comparing: [0], desc: `DP base case: dp[0] = ${dp[0]}`, vars: { 'dp[0]': dp[0] }, pseudoLine: 1 };
  for (let i = 2; i < n; i++) {
    dp[i] = Math.max(dp[i - 1], dp[i - 2] + a[i]);
    yield { array: [...a], comparing: [i, i - 1, i - 2], desc: `dp[${i}] = max(dp[${i-1}], dp[${i-2}] + arr[${i}]) = ${dp[i]}`, vars: { i, 'dp[i]': dp[i], formula: `max(${dp[i-1]}, ${dp[i-2]}+${a[i]})` }, pseudoLine: 3 };
  }
  yield { array: [...a], comparing: [], sorted: Array.from({ length: n }, (_, k) => k), desc: `Optimal solution found in DP table: ${dp[n - 1]} ✓`, vars: { result: dp[n - 1] }, pseudoLine: 5 };
}

function* quickSortFrames(arr) {
  const a = [...arr];
  const steps = [];
  function partition(low, high) {
    const pivot = a[high];
    steps.push({ array: [...a], comparing: [high], pivot: high, desc: `Pivot selected: a[${high}]=${pivot}`, vars: { low, high, pivot }, pseudoLine: 1 });
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ array: [...a], comparing: [j, high], pivot: high, desc: `Comparing a[${j}]=${a[j]} with pivot ${pivot}`, vars: { i, j, 'a[j]': a[j], pivot }, pseudoLine: 3 });
      if (a[j] <= pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        if (i !== j) {
          steps.push({ array: [...a], comparing: [i, j], swapped: true, pivot: high, desc: `Swapped a[${i}]=${a[i]} and a[${j}]=${a[j]}`, vars: { i, j, swapped: true }, pseudoLine: 4 });
        }
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    steps.push({ array: [...a], comparing: [i + 1, high], swapped: true, sorted: [i + 1], desc: `Placed pivot ${pivot} at sorted index ${i + 1} ✓`, vars: { pivotIndex: i + 1 }, pseudoLine: 5 });
    return i + 1;
  }
  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    }
  }
  quickSort(0, a.length - 1);
  for (const s of steps) yield s;
  yield { array: a, comparing: [], sorted: Array.from({ length: a.length }, (_, k) => k), desc: 'Quick Sort complete. Array fully sorted! ✓', vars: { done: true }, pseudoLine: 6 };
}

function* bstFrames(arr) {
  const a = [...arr];
  yield { array: [...a], comparing: [0], sorted: [0], desc: `Root node created with value ${a[0]}`, vars: { root: a[0] }, pseudoLine: 0 };
  for (let i = 1; i < a.length; i++) {
    const val = a[i];
    yield { array: [...a], comparing: [i, 0], desc: `Inserting ${val}: comparing with root ${a[0]} (${val < a[0] ? 'Go LEFT child' : 'Go RIGHT child'})`, vars: { inserting: val, current: a[0], branch: val < a[0] ? 'Left' : 'Right' }, pseudoLine: 1 };
    yield { array: [...a], comparing: [i], sorted: Array.from({ length: i + 1 }, (_, k) => k), desc: `Node ${val} inserted into BST hierarchy ✓`, vars: { node: val, index: i }, pseudoLine: 2 };
  }
  yield { array: [...a].sort((x, y) => x - y), comparing: [], sorted: Array.from({ length: a.length }, (_, k) => k), desc: 'In-order BST traversal yields sorted elements! ✓', vars: { traversal: 'In-order (Sorted)' }, pseudoLine: 3 };
}

function* recursionFrames(arr) {
  const n = Math.min(arr.length, 6);
  for (let i = 0; i < n; i++) {
    yield { array: arr.slice(0, n), comparing: [i], desc: `Call stack push: fact(${i + 1}) allocated frame in memory`, vars: { stackDepth: i + 1, activeFrame: `fact(${i + 1})` }, pseudoLine: 1 };
  }
  for (let i = n - 1; i >= 0; i--) {
    yield { array: arr.slice(0, n), comparing: [i], sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k), desc: `Unwinding stack frame: fact(${i + 1}) returned. Frame popped.`, vars: { stackDepth: i, popped: `fact(${i + 1})` }, pseudoLine: 3 };
  }
}

// ─── Pseudocode definitions per algorithm ────────────────────────────────────
const PSEUDO = {
  'sorting-bubble': [
    'for i in 0..n-1:',
    '  for j in 0..n-i-2:',
    '    // Compare adjacent',
    '    if arr[j] > arr[j+1]:',
    '      swap(arr[j], arr[j+1])',
    '  // i-th largest in place',
    '  // Continue',
    'return arr',
  ],
  'sorting-selection': [
    'for i in 0..n-1:',
    '  minIdx = i',
    '  for j in i+1..n:',
    '    if arr[j] < arr[minIdx]:',
    '      minIdx = j',
    '  swap(arr[i], arr[minIdx])',
    '  // i-th position filled',
    'return arr',
  ],
  'sorting-insertion': [
    'for i in 1..n:',
    '  key = arr[i]',
    '  j = i - 1',
    '  while j >= 0 and arr[j] > key:',
    '    arr[j+1] = arr[j]; j--',
    '  arr[j+1] = key',
    'return arr',
  ],
  'sorting-merge': [
    'mergeSort(arr, l, r):',
    '  if l >= r: return',
    '  mid = (l + r) / 2',
    '  mergeSort(arr, l, mid)',
    '  mergeSort(arr, mid+1, r)',
    '  merge(arr, l, mid, r)',
    '  // Merged result',
    'return arr',
  ],
  'sorting-quick': [
    'quickSort(arr, low, high):',
    '  pivot = arr[high]',
    '  i = low - 1',
    '  for j in low..high-1:',
    '    if arr[j] <= pivot:',
    '      i++; swap(arr[i], arr[j])',
    '  swap(arr[i+1], arr[high])',
    'return partition index',
  ],
  'binary-search': [
    'binarySearch(arr, target):',
    '  left=0, right=n-1',
    '  while left <= right:',
    '    mid = (left + right) / 2',
    '    if arr[mid] == target:',
    '      return mid  // Found!',
    '    elif arr[mid] < target:',
    '      left = mid + 1',
    '    else:',
    '      right = mid - 1',
    '  return -1  // Not found',
  ],
  'arrays': [
    'arrayAccess(arr, index):',
    '  baseAddr = 0x1000',
    '  targetAddr = baseAddr + index * 4',
    '  return *targetAddr  // O(1)',
  ],
  'two-pointers': [
    'twoPointers(arr, target):',
    '  l = 0, r = n - 1',
    '  while l < r:',
    '    if arr[l] + arr[r] == target: return [l, r]',
    '    elif arr[l] + arr[r] < target: l++',
    '    else: r--',
  ],
  'sliding-window': [
    'slidingWindow(arr, k):',
    '  wSum = sum(arr[0..k])',
    '  for i in k..n-1:',
    '    wSum += arr[i] - arr[i-k]',
    '    maxSum = max(maxSum, wSum)',
  ],
  'linked-list': [
    'reverseList(head):',
    '  prev = null, curr = head',
    '  while curr != null:',
    '    next = curr.next',
    '    curr.next = prev',
    '    prev = curr; curr = next',
    '  return prev',
  ],
  'stack-queue': [
    'stackOperations():',
    '  stack.push(val)',
    '  top = stack.peek()',
    '  val = stack.pop()',
  ],
  'dynamic-programming': [
    'fibTabulation(n):',
    '  dp[0] = 0, dp[1] = 1',
    '  for i in 2..n:',
    '    dp[i] = dp[i-1] + dp[i-2]',
    '  return dp[n]',
  ],
  'binary-search-tree': [
    'bstInsert(root, val):',
    '  if val < root.val: root.left = insert(root.left, val)',
    '  else: root.right = insert(root.right, val)',
    '  return root',
  ],
  'recursion': [
    'factorial(n):',
    '  if n <= 1: return 1  // Base Case',
    '  return n * factorial(n - 1)  // Stack Push',
  ],
};

const COMPLEXITY = {
  'sorting-bubble': { time: 'O(n²)', space: 'O(1)', note: 'Simple but slow. Good for nearly-sorted data.' },
  'sorting-selection': { time: 'O(n²)', space: 'O(1)', note: 'Always O(n²) comparisons, minimum swaps.' },
  'sorting-insertion': { time: 'O(n²) worst, O(n) best', space: 'O(1)', note: 'Excellent for small or nearly-sorted arrays.' },
  'sorting-merge': { time: 'O(n log n)', space: 'O(n)', note: 'Stable sort. Divide-and-conquer approach.' },
  'sorting-quick': { time: 'O(n log n) avg, O(n²) worst', space: 'O(log n)', note: 'Fastest in practice. Pivot choice matters.' },
  'binary-search': { time: 'O(log n)', space: 'O(1)', note: 'Requires sorted array. Halves search space each step.' },
  'arrays': { time: 'Access O(1) · Search O(n)', space: 'O(n)', note: 'Contiguous memory chunk with indexed arithmetic.' },
  'two-pointers': { time: 'O(n)', space: 'O(1)', note: 'Converges inwards on sorted arrays without extra memory.' },
  'sliding-window': { time: 'O(n)', space: 'O(1)', note: 'Maintains running state across fixed or dynamic intervals.' },
  'linked-list': { time: 'Traverse O(n) · Insert O(1)', space: 'O(1)', note: 'Nodes allocated anywhere on heap connected by pointer references.' },
  'stack-queue': { time: 'Push/Pop O(1)', space: 'O(n)', note: 'LIFO call execution frames and FIFO buffer queuing.' },
  'dynamic-programming': { time: 'O(n)', space: 'O(n)', note: 'Overlapping subproblems solved once and tabulated.' },
  'binary-search-tree': { time: 'Search O(log n)', space: 'O(h)', note: 'Hierarchical node partitioning with sorted in-order traversal.' },
  'recursion': { time: 'O(n)', space: 'O(n)', note: 'Call stack frames pushed for each activation record.' },
};

function mapFrameToUserCodeLine(frame, userCodeLines, stepIdx) {
  if (!userCodeLines || userCodeLines.length === 0) return 0;

  const semantic = {
    init: -1,
    loop: -1,
    compute: -1,
    check: -1,
    match: -1,
    update: -1,
    returnFail: -1,
  };

  userCodeLines.forEach((rawLine, idx) => {
    const l = rawLine.trim();
    if (!l || l.startsWith('//') || l.startsWith('#') || l.startsWith('/*')) return;

    if ((l.includes('Map') || l.includes('let l') || l.includes('left') || l.includes('dict') || l.includes('int i =')) && semantic.init === -1) {
      semantic.init = idx;
    } else if ((l.includes('for') || l.includes('while')) && semantic.loop === -1) {
      semantic.loop = idx;
    } else if ((l.includes('complement =') || l.includes('sum =') || l.includes('mid =')) && semantic.compute === -1) {
      semantic.compute = idx;
    } else if ((l.includes('if') || l.includes('has(') || l.includes('==') || l.includes('<') || l.includes('>')) && semantic.check === -1) {
      semantic.check = idx;
    } else if (l.includes('return') && semantic.check !== -1 && semantic.match === -1) {
      semantic.match = idx;
    } else if ((l.includes('.set(') || l.includes('l++') || l.includes('r--') || l.includes('swap') || l.includes('left =') || l.includes('right =')) && semantic.update === -1) {
      semantic.update = idx;
    } else if (l.includes('return') && idx > (semantic.loop || 0)) {
      semantic.returnFail = idx;
    }
  });

  const validLines = userCodeLines
    .map((l, idx) => ({ l: l.trim(), idx }))
    .filter(item => item.l && !item.l.startsWith('//') && !item.l.startsWith('#') && !item.l.startsWith('/*'));

  if (validLines.length === 0) return 0;

  if (stepIdx === 0 && semantic.init !== -1) return semantic.init;

  if (frame?.actionType === 'init' && semantic.init !== -1) return semantic.init;
  if (frame?.actionType === 'return' && semantic.match !== -1 && (frame.sorted?.length > 0 || frame.vars?.match || frame.vars?.solution)) return semantic.match;
  if (frame?.actionType === 'check') {
    if (semantic.compute !== -1) return semantic.compute;
    if (semantic.check !== -1) return semantic.check;
  }
  if (frame?.actionType === 'update' && semantic.update !== -1) return semantic.update;

  if (frame?.found !== undefined && frame.found !== -1 && semantic.match !== -1) return semantic.match;
  if (frame?.vars?.done && semantic.returnFail !== -1) return semantic.returnFail;

  const pseudoIdx = frame?.pseudoLine ?? 0;
  const mapped = validLines[Math.min(pseudoIdx, validLines.length - 1)];
  return mapped ? mapped.idx : validLines[0].idx;
}

function generateFrames(topicId, arr, target, userCode = '') {
  const frames = [];
  let gen;

  // If user code uses Hash Map or Object dictionary, visualize hash map execution
  if (userCode && (userCode.includes('Map') || userCode.includes('map') || userCode.includes('dict') || userCode.includes('complement'))) {
    gen = hashMapFrames(arr, target);
  } else {
    switch (topicId) {
      case 'sorting-bubble': gen = bubbleSortFrames(arr); break;
      case 'sorting-selection': gen = selectionSortFrames(arr); break;
      case 'sorting-insertion': gen = insertionSortFrames(arr); break;
      case 'sorting-merge': gen = mergeSortFrames(arr); break;
      case 'sorting-quick': gen = quickSortFrames(arr); break;
      case 'binary-search': gen = binarySearchFrames(arr, target); break;
      case 'arrays': gen = arraysFrames(arr, target); break;
      case 'two-pointers': gen = twoPointersFrames(arr, target); break;
      case 'sliding-window': gen = slidingWindowFrames(arr); break;
      case 'linked-list': gen = linkedListFrames(arr); break;
      case 'stack-queue': gen = stackQueueFrames(arr); break;
      case 'dynamic-programming': gen = dpFrames(arr); break;
      case 'binary-search-tree': gen = bstFrames(arr); break;
      case 'recursion': gen = recursionFrames(arr); break;
      default: gen = bubbleSortFrames(arr); break;
    }
  }
  let result = gen.next();
  while (!result.done) { frames.push(result.value); result = gen.next(); }
  return frames;
}

const DEFAULT_ARRAY = [64, 34, 25, 12, 22, 11, 90];
const BINARY_TARGET = 25;

// ─── Sub-Components ───────────────────────────────────────────────────────────

function SortingCanvas({ frame, topicId, visualScale = 1.0 }) {
  if (!frame) return null;
  const { array = [], comparing = [], sorted = [], swapped, minIdx, key, pivot, found, left, right, mid, target, dividing, merging } = frame;
  const max = Math.max(...array, 1);
  const n = Math.max(array.length, 1);

  // Dynamically scale based on both element count and visualScale
  const chartHeight = Math.round(230 * Math.max(0.75, Math.min(1.6, visualScale)));
  const barWidth = Math.max(14, Math.min(62, Math.round((480 / n) * visualScale)));
  const boxWidth = Math.max(34, Math.min(68, Math.round((540 / n) * visualScale)));
  const boxHeight = Math.round(boxWidth * 1.15);
  const boxFontSize = Math.max(11, Math.min(18, Math.round(boxWidth * 0.35)));

  const isMemoryBoxTopic = (
    topicId === 'binary-search' ||
    topicId === 'arrays' ||
    topicId === 'two-pointers' ||
    topicId === 'sliding-window' ||
    topicId === 'linked-list' ||
    topicId === 'stack-queue' ||
    topicId === 'binary-search-tree' ||
    topicId === 'recursion'
  );

  return (
    <div className="relative z-10 w-full flex flex-col items-center gap-4 px-4 my-auto">
      {/* Step description badge */}
      <div className="text-center max-w-xl">
        <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-[#EEEEEE] bg-white/95 dark:bg-[#222831]/95 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200 dark:border-[#76ABAE]/30 shadow-md">
          {frame.desc}
        </p>
      </div>

      {isMemoryBoxTopic ? (
        /* Box / Array Cell representation with responsive wrap & scale */
        <div className="flex items-end gap-2 sm:gap-3 flex-wrap justify-center py-3 max-w-full overflow-x-auto">
          {array.map((val, i) => {
            const isFound = found === i;
            const isMid = mid === i;
            const isLeft = i === left;
            const isRight = i === right;
            const isComparing = comparing.includes(i);
            const isSorted = sorted.includes(i);
            const isSwap = swapped && isComparing;

            let badge = '.';
            if (isFound) badge = 'found!';
            else if (isMid) badge = 'mid';
            else if (isLeft) badge = 'left';
            else if (isRight) badge = 'right';
            else if (isSwap) badge = 'swap';
            else if (isComparing) badge = 'compare';

            return (
              <div key={i} className="flex flex-col items-center gap-1 transition-all duration-200">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {topicId === 'linked-list' ? `N${i}` : `[${i}]`}
                </span>
                <div
                  style={{ width: `${boxWidth}px`, height: `${boxHeight}px` }}
                  className={`rounded-xl sm:rounded-2xl flex items-center justify-center font-black font-mono transition-all duration-200 border-2 shadow-lg ${
                    isFound || isSorted
                      ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-emerald-300 shadow-emerald-500/30 scale-105'
                      : isSwap
                      ? 'bg-gradient-to-br from-rose-500 to-rose-600 text-white border-rose-300 shadow-rose-500/40 scale-110 animate-bounce'
                      : isComparing
                      ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 border-amber-200 shadow-amber-500/40 scale-110 ring-4 ring-amber-400/30'
                      : isMid
                      ? 'bg-gradient-to-br from-[#76ABAE] to-[#5A9396] text-white border-white scale-105'
                      : isLeft
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white border-blue-300'
                      : isRight
                      ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white border-purple-300'
                      : 'bg-white dark:bg-[#222831] text-slate-800 dark:text-[#EEEEEE] border-slate-300 dark:border-slate-700 shadow-sm'
                  }`}
                >
                  <span style={{ fontSize: `${boxFontSize}px` }}>{val}</span>
                </div>
                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-full shadow-xs ${
                  isFound ? 'bg-emerald-500 text-white'
                  : isSwap ? 'bg-rose-500 text-white animate-pulse'
                  : isComparing ? 'bg-amber-400 text-black font-black'
                  : isMid ? 'bg-[#76ABAE] text-[#222831]'
                  : isLeft ? 'bg-blue-500 text-white'
                  : isRight ? 'bg-purple-500 text-white'
                  : 'opacity-0'
                }`}>
                  {badge}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        /* Dynamic Scalable Bar Chart */
        <div
          className="flex items-end justify-center gap-1.5 sm:gap-2 px-3 w-full overflow-x-auto pb-2"
          style={{ height: `${chartHeight}px` }}
        >
          {array.map((val, i) => {
            const heightPct = Math.max(14, Math.round((val / max) * 100));
            const isComparing = comparing.includes(i);
            const isSorted = sorted.includes(i);
            const isMin = minIdx === i;
            const isKey = key === i;
            const isPivot = pivot === i;
            const isSwap = frame.swapped && isComparing;
            const inMergeRange = merging && i >= merging[0] && i <= merging[1];

            return (
              <div
                key={i}
                className="flex flex-col justify-end items-center h-full transition-all duration-200 shrink-0"
                style={{ width: `${barWidth}px` }}
              >
                {/* Number on top of bar */}
                <span className={`text-[10px] sm:text-[11px] font-mono font-bold mb-1 transition-colors ${
                  isSwap ? 'text-rose-600 dark:text-rose-400 font-black scale-110'
                  : isComparing ? 'text-amber-600 dark:text-amber-400 font-black scale-110'
                  : isSorted ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                  : 'text-slate-700 dark:text-slate-200 font-semibold'
                }`}>
                  {val}
                </span>

                {/* The Color Bar */}
                <div
                  className={`w-full rounded-t-lg sm:rounded-t-xl transition-all duration-200 flex items-center justify-center relative overflow-hidden ${
                    isSorted
                      ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 border-t-2 border-emerald-300 shadow-lg shadow-emerald-500/30'
                      : isSwap
                      ? 'bg-gradient-to-t from-rose-600 to-rose-400 border-t-2 border-rose-200 shadow-xl shadow-rose-500/50 scale-105 ring-2 ring-rose-400'
                      : isComparing
                      ? 'bg-gradient-to-t from-amber-400 to-amber-300 border-t-2 border-amber-100 shadow-xl shadow-amber-500/50 scale-105 ring-4 ring-amber-400/40 animate-pulse'
                      : isMin
                      ? 'bg-gradient-to-t from-purple-600 to-purple-400 border-t-2 border-purple-200 shadow-md shadow-purple-500/30'
                      : isKey
                      ? 'bg-gradient-to-t from-blue-600 to-blue-400 border-t-2 border-blue-200 shadow-md shadow-blue-500/30'
                      : isPivot
                      ? 'bg-gradient-to-t from-orange-600 to-orange-400 border-t-2 border-orange-200 shadow-md shadow-orange-500/30'
                      : inMergeRange
                      ? 'bg-gradient-to-t from-teal-500 to-teal-300 shadow-sm'
                      : 'bg-gradient-to-t from-[#5A9396] to-[#76ABAE] dark:from-[#31363F] dark:to-[#76ABAE] border-t border-white/30 shadow-md'
                  }`}
                  style={{ height: `${heightPct}%` }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-white/40" />
                  {heightPct > 28 && barWidth >= 22 && (
                    <span className={`font-mono font-bold text-[10px] sm:text-xs drop-shadow select-none ${isComparing ? 'text-slate-950 font-black' : 'text-white'}`}>
                      {val}
                    </span>
                  )}
                </div>

                {/* Index label below bar */}
                <span className={`text-[9px] font-mono mt-1.5 transition-colors ${
                  isComparing ? 'text-amber-600 dark:text-amber-400 font-bold' : 'text-slate-500 dark:text-slate-400'
                }`}>
                  [{i}]
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Legend with Color Dots */}
      <div className="flex flex-wrap items-center gap-3 justify-center text-[11px] font-semibold pt-1">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 shadow-xs ring-1 ring-amber-300" />
          <span>Comparing</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 shadow-xs ring-1 ring-rose-300" />
          <span>Swapping</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-xs ring-1 ring-emerald-300" />
          <span>Sorted</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#5A9396] to-[#9ECDD0] shadow-xs" />
          <span>Unsorted</span>
        </span>
        {topicId === 'sorting-selection' && (
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600" />
            <span>Minimum</span>
          </span>
        )}
        {topicId === 'sorting-quick' && (
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600" />
            <span>Pivot</span>
          </span>
        )}
      </div>
    </div>
  );
}

function MemoryCanvas({ frame, array, visualScale = 1.0 }) {
  if (!frame) return null;
  const baseAddr = 0x7FFF5FBFF800;
  const data = frame.array || array || [];
  const scale = Math.max(0.85, Math.min(1.3, visualScale));

  return (
    <div
      className="relative z-10 w-full max-w-2xl space-y-3 px-4 my-auto transition-transform duration-200"
      style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
    >
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[#76ABAE]">
          Inside the Computer: Contiguous Memory
        </span>
        <p className="text-xs text-slate-400 mt-0.5">
          32-bit integers: each cell = 4 bytes • {data.length} active elements ({data.length * 4} bytes total)
        </p>
      </div>

      <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#181B20] border border-slate-200 dark:border-slate-700 text-xs font-mono space-y-1 text-slate-800 dark:text-slate-300 shadow-sm max-h-[360px] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-[#181B20] flex justify-between text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-1.5 text-[11px] font-semibold z-10">
          <span>Address</span>
          <span>+Offset</span>
          <span>Value (Hex / Dec)</span>
          <span>State</span>
        </div>
        {data.map((val, i) => {
          const addr = (baseAddr + i * 4).toString(16).toUpperCase();
          const isActive = (frame.comparing || []).includes(i) || frame.mid === i || frame.found === i;
          return (
            <div
              key={i}
              className={`flex justify-between items-center py-1.5 px-2.5 rounded transition-all ${
                isActive
                  ? 'bg-[#76ABAE]/20 text-[#76ABAE] font-bold border border-[#76ABAE]/40 shadow-xs'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">0x{addr}</span>
              <span className="text-slate-400 dark:text-slate-500 text-[11px]">
                +0x{(i * 4).toString(16).toUpperCase().padStart(2, '0')}
              </span>
              <span className="font-bold">
                0x{Number(val >= 0 ? val : 0xFFFFFFFF + val + 1).toString(16).toUpperCase().padStart(8, '0')} <span className="text-[#76ABAE]">({val})</span>
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${isActive ? 'bg-[#76ABAE] text-[#222831]' : 'text-slate-400'}`}>
                {isActive ? '▶ ACTIVE' : 'IDLE'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-[#76ABAE]/10 border border-[#76ABAE]/20 text-xs text-slate-600 dark:text-[#EEEEEE]/70">
        <p className="font-bold text-[#76ABAE] mb-1">Memory Layout:</p>
        <p>
          Arrays store elements in <strong>contiguous</strong> memory. Element at index <code className="text-[#9ECDD0]">i</code> is at address <code className="text-[#9ECDD0]">base + i × sizeof(int)</code>. Total memory occupied = <code className="text-[#9ECDD0]">{data.length * 4} bytes</code>.
        </p>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function VisualizerPlayerPage() {
  const { topic } = useParams();
  const location = useLocation();
  const problemContext = location.state || null;

  const currentTopic = VISUALIZER_TOPICS.find(t => t.id === topic) || {
    id: topic || 'sorting-bubble', title: 'Bubble Sort', category: 'Sorting'
  };

  const [activeSideTab, setActiveSideTab] = useState('controls');
  const [showUserCode, setShowUserCode] = useState(!!problemContext?.userCode);
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [copiedCodeKey, setCopiedCodeKey] = useState(null);

  const userCodeLines = (problemContext?.userCode || '').split('\n');

  const [inputArr, setInputArr] = useState(DEFAULT_ARRAY);
  const [inputText, setInputText] = useState(DEFAULT_ARRAY.join(', '));
  const [newValInput, setNewValInput] = useState('');
  const [targetInput, setTargetInput] = useState(String(BINARY_TARGET));
  const [inputFeedback, setInputFeedback] = useState(null);
  const [frames, setFrames] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [visualScale, setVisualScale] = useState(1.2);
  const [viewMode, setViewMode] = useState('algorithm');
  const intervalRef = useRef(null);
  const feedbackTimerRef = useRef(null);

  // Initialize dataset from problemContext testCase if available
  useEffect(() => {
    if (problemContext?.testCase?.input) {
      try {
        const parsedArgs = parseTestCaseInputs(problemContext.testCase.input);
        let foundArr = null;
        let foundTarget = null;

        for (const arg of parsedArgs) {
          if (Array.isArray(arg) && !foundArr) {
            foundArr = arg.filter(n => typeof n === 'number');
          } else if (typeof arg === 'number' && foundTarget === null) {
            foundTarget = arg;
          }
        }

        if (foundArr && foundArr.length > 0) {
          setInputArr(foundArr);
          setInputText(foundArr.join(', '));
        }
        if (foundTarget !== null) {
          setTargetInput(String(foundTarget));
        }
      } catch (tcErr) {
        console.warn('Error parsing testcase into visualizer:', tcErr);
      }
    }
  }, [problemContext]);

  const handleCopyCode = (key, text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedCodeKey(key);
    setTimeout(() => setCopiedCodeKey(null), 2000);
  };

  const handleOptimizeAI = async () => {
    const codeToOptimize = problemContext?.userCode
      || problemContext?.standardSolution
      || currentTopic?.solution
      || '';
    if (!codeToOptimize) return;
    setAiLoading(true);
    setAiResult(null);
    try {
      const res = await apiClient.optimizeCode({
        code: codeToOptimize,
        language: problemContext?.language || 'javascript',
        problemTitle: problemContext?.problemTitle || currentTopic?.title || 'Algorithm Problem',
        problemDescription: problemContext?.problemDescription || '',
      });
      setAiResult(res);
    } catch (err) {
      setAiResult({
        optimizedCode: codeToOptimize,
        explanation: '',
        timeComplexity: 'Optimal',
        spaceComplexity: 'Optimal',
        approach: 'Optimal Algorithm',
        aiEnabled: false,
      });
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    if (problemContext?.userCode || currentTopic?.solution) {
      handleOptimizeAI();
    }
  }, [problemContext?.userCode]);

  const usesTarget = topic === 'binary-search' || topic === 'arrays' || topic === 'two-pointers';
  const pseudo = PSEUDO[topic] || PSEUDO['sorting-bubble'];
  const complexity = COMPLEXITY[topic] || COMPLEXITY['sorting-bubble'];

  const showFeedback = (text, type = 'success') => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    setInputFeedback({ text, type });
    feedbackTimerRef.current = setTimeout(() => {
      setInputFeedback(null);
    }, 3000);
  };

  // Build frames on mount / when input, target, or user code changes
  useEffect(() => {
    const targetVal = parseInt(targetInput, 10);
    const validTarget = !isNaN(targetVal) ? targetVal : (inputArr[0] ?? BINARY_TARGET);
    const newFrames = generateFrames(topic, inputArr, validTarget, problemContext?.userCode || '');
    setFrames(newFrames);
    setStepIdx(0);
    setIsPlaying(false);
  }, [topic, inputArr, targetInput, problemContext?.userCode]);

  // Auto-play
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setStepIdx(prev => {
          if (prev >= frames.length - 1) { setIsPlaying(false); return prev; }
          return prev + 1;
        });
      }, 1000 / speed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, speed, frames.length]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') { e.preventDefault(); setIsPlaying(p => !p); }
      if (e.code === 'ArrowRight') setStepIdx(p => Math.min(frames.length - 1, p + 1));
      if (e.code === 'ArrowLeft') setStepIdx(p => Math.max(0, p - 1));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [frames.length]);

  // Handle dataset size change (S: 5, M: 8, L: 12, XL: 16, or slider 3..22)
  const handleSizeChange = (newSize) => {
    const size = Math.max(3, Math.min(22, Number(newSize)));
    const current = [...inputArr];
    let updated;
    if (size > current.length) {
      const needed = size - current.length;
      const added = Array.from({ length: needed }, () => Math.floor(Math.random() * 88) + 11);
      updated = [...current, ...added];
    } else {
      updated = current.slice(0, size);
    }
    setInputArr(updated);
    setInputText(updated.join(', '));
    showFeedback(`Resized dataset to ${size} elements`, 'success');
  };

  // Add a single custom element
  const handleAddElement = (e) => {
    if (e) e.preventDefault();
    const val = parseInt(newValInput.trim(), 10);
    if (isNaN(val)) {
      showFeedback('Please enter a valid number to add', 'error');
      return;
    }
    if (inputArr.length >= 24) {
      showFeedback('Maximum 24 elements supported in visualizer', 'error');
      return;
    }
    const updated = [...inputArr, val];
    setInputArr(updated);
    setInputText(updated.join(', '));
    setNewValInput('');
    showFeedback(`Added ${val} to dataset (size: ${updated.length})`, 'success');
  };

  // Remove a single element by index
  const handleRemoveElement = (index) => {
    if (inputArr.length <= 2) {
      showFeedback('At least 2 elements are required for visualization', 'error');
      return;
    }
    const removedVal = inputArr[index];
    const updated = inputArr.filter((_, idx) => idx !== index);
    setInputArr(updated);
    setInputText(updated.join(', '));
    showFeedback(`Removed element ${removedVal}`, 'success');
  };

  // Apply custom array text (bulk input)
  const applyInput = useCallback((e) => {
    if (e) e.preventDefault();
    try {
      // Split on commas, spaces, or brackets
      const clean = inputText.replace(/[\[\]]/g, ' ');
      const parsed = clean
        .split(/[\s,]+/)
        .map(s => parseInt(s.trim(), 10))
        .filter(n => !isNaN(n));

      if (parsed.length < 2) {
        showFeedback('Please provide at least 2 numbers (e.g. 5, 12, 42)', 'error');
        return;
      }
      if (parsed.length > 24) {
        showFeedback('Please limit custom data to 24 numbers maximum', 'error');
        return;
      }

      setInputArr(parsed);
      setInputText(parsed.join(', '));
      showFeedback(`✓ Applied ${parsed.length} custom elements`, 'success');
    } catch (_) {
      showFeedback('Invalid format. Use numbers separated by commas or spaces', 'error');
    }
  }, [inputText]);

  // Presets
  const randomize = () => {
    const size = inputArr.length || 7;
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
    setInputArr(arr);
    setInputText(arr.join(', '));
    showFeedback(`🎲 Generated ${size} random elements`, 'success');
  };

  const sortAscending = () => {
    const sorted = [...inputArr].sort((a, b) => a - b);
    setInputArr(sorted);
    setInputText(sorted.join(', '));
    showFeedback('📈 Sorted dataset in ascending order', 'success');
  };

  const sortDescending = () => {
    const sorted = [...inputArr].sort((a, b) => b - a);
    setInputArr(sorted);
    setInputText(sorted.join(', '));
    showFeedback('📉 Sorted dataset in descending order', 'success');
  };

  const resetDefault = () => {
    setInputArr(DEFAULT_ARRAY);
    setInputText(DEFAULT_ARRAY.join(', '));
    setTargetInput(String(BINARY_TARGET));
    showFeedback('↺ Reset dataset to default sample', 'success');
  };

  const frame = frames[stepIdx];
  const activePseudoLine = frame?.pseudoLine ?? -1;
  const activeUserLine = mapFrameToUserCodeLine(frame, userCodeLines, stepIdx);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20 text-xs">
        <div className="flex items-center gap-2 text-slate-500 dark:text-[#EEEEEE]/60">
          <Link to="/visualizer" className="hover:text-[#76ABAE] transition-colors">Visualizer Lab</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {problemContext?.problemTitle ? (
            <>
              {problemContext.problemSlug ? (
                <Link to={`/problems/${problemContext.problemSlug}`} className="hover:text-[#76ABAE] transition-colors font-medium">
                  {problemContext.problemNumber ? `#${problemContext.problemNumber} ` : ''}{problemContext.problemTitle}
                </Link>
              ) : (
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {problemContext.problemTitle}
                </span>
              )}
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1 text-[#76ABAE]">
                <Code2 className="w-3 h-3" />
                <span>Visualizing Your Code</span>
              </span>
            </>
          ) : (
            <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">{currentTopic.title}</span>
          )}
          <span className="px-2 py-0.5 rounded bg-[#76ABAE]/10 text-[#76ABAE] font-bold text-[10px] uppercase tracking-wider">{complexity.time}</span>
          <span className="px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 font-mono text-[10px]">
            {inputArr.length} elements
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-slate-200/80 dark:bg-[#31363F] border border-slate-300 dark:border-[#76ABAE]/30 flex items-center gap-1">
            <button
              onClick={() => setViewMode('algorithm')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${viewMode === 'algorithm' ? 'bg-white dark:bg-[#222831] text-[#76ABAE] shadow-sm' : 'text-slate-500 dark:text-[#EEEEEE]/60 hover:text-slate-900 dark:hover:text-[#EEEEEE]'}`}
            >
              <Layers className="w-3.5 h-3.5" /><span>Algorithm View</span>
            </button>
            <button
              onClick={() => setViewMode('memory')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${viewMode === 'memory' ? 'bg-white dark:bg-[#222831] text-[#76ABAE] shadow-sm' : 'text-slate-500 dark:text-[#EEEEEE]/60 hover:text-slate-900 dark:hover:text-[#EEEEEE]'}`}
            >
              <Cpu className="w-3.5 h-3.5" /><span>Memory View</span>
            </button>
          </div>
          <Link to="/problems" className="px-3.5 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all">
            <Terminal className="w-3.5 h-3.5" /><span>Practice Problems</span>
          </Link>
        </div>
      </div>

      {/* Main Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-210px)] min-h-[580px]">
        {/* Canvas + Controls */}
        <div className="lg:col-span-2 flex flex-col rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm overflow-hidden">
          {/* Canvas */}
          <div className="flex-1 relative flex items-center justify-center p-4 bg-slate-50/70 dark:bg-[#1a1f26] overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #76ABAE 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            {frames.length === 0 ? (
              <div className="text-center text-slate-400 text-sm">
                <p className="mb-2 font-semibold">Generating steps...</p>
              </div>
            ) : viewMode === 'algorithm' ? (
              <SortingCanvas frame={frame} topicId={topic} visualScale={visualScale} />
            ) : (
              <MemoryCanvas frame={frame} array={inputArr} visualScale={visualScale} />
            )}
          </div>

          {/* Controls Bar */}
          <div className="p-3 bg-white dark:bg-[#222831] border-t border-slate-200 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            {/* Playback step buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => { setStepIdx(0); setIsPlaying(false); }}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#31363F] text-slate-600 dark:text-[#EEEEEE]/80"
                title="Restart (Step 0)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#31363F] text-slate-600 dark:text-[#EEEEEE]/80"
                title="Step Back (←)"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1.5 rounded-xl bg-[#76ABAE] text-[#222831] font-bold flex items-center gap-1.5 hover:bg-[#68989b] shadow-sm transition-all"
                title="Play/Pause (Space)"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                onClick={() => setStepIdx(Math.min(frames.length - 1, stepIdx + 1))}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#31363F] text-slate-600 dark:text-[#EEEEEE]/80"
                title="Step Forward (→)"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step Slider */}
            <div className="flex-1 min-w-[130px] max-w-[200px] flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400 w-5 text-right">{stepIdx + 1}</span>
              <input
                type="range"
                min="0"
                max={Math.max(0, frames.length - 1)}
                value={stepIdx}
                onChange={e => setStepIdx(Number(e.target.value))}
                className="w-full accent-[#76ABAE] cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg"
              />
              <span className="text-[11px] font-mono text-slate-400 w-5">{frames.length}</span>
            </div>

            {/* EVENTFUL DATASET SIZE CONTROL: S, M, L, XL + Slider */}
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#181B20] px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700/60 shadow-xs">
              <span className="text-[11px] text-slate-600 dark:text-slate-300 font-bold">Size:</span>
              {[
                { label: 'S', count: 5 },
                { label: 'M', count: 8 },
                { label: 'L', count: 12 },
                { label: 'XL', count: 16 },
              ].map(p => {
                const isActive = inputArr.length === p.count;
                return (
                  <button
                    key={p.label}
                    onClick={() => handleSizeChange(p.count)}
                    className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#76ABAE] text-[#222831] shadow-xs scale-105'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
                    }`}
                    title={`${p.label} Preset: ${p.count} elements`}
                  >
                    {p.label}
                  </button>
                );
              })}
              <input
                type="range"
                min="3"
                max="22"
                value={inputArr.length}
                onChange={e => handleSizeChange(e.target.value)}
                className="w-14 accent-[#76ABAE] cursor-pointer ml-1 h-1.5"
                title={`Array Size: ${inputArr.length} elements`}
              />
              <span className="text-[10px] font-mono font-bold text-[#76ABAE] min-w-7 text-right">
                {inputArr.length}
              </span>
            </div>

            {/* Visual Zoom Scale */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-[#181B20] px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-400 font-semibold">Zoom:</span>
              {[
                { label: '1x', val: 1.0 },
                { label: '1.2x', val: 1.2 },
                { label: '1.5x', val: 1.5 },
              ].map(z => (
                <button
                  key={z.label}
                  onClick={() => setVisualScale(z.val)}
                  className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                    Math.abs(visualScale - z.val) < 0.1
                      ? 'bg-[#76ABAE]/30 text-[#76ABAE]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>

            {/* Playback Speed */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-400 font-semibold hidden md:inline">Speed:</span>
              {[0.5, 1, 2, 4].map(s => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors ${
                    speed === s ? 'bg-[#76ABAE] text-[#222831]' : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Pseudocode + Live Data & Controls OR AI Code & Solution */}
        <div className="flex flex-col gap-2 overflow-hidden">
          {/* Side Tab Switcher */}
          <div className="p-1 rounded-xl bg-slate-200/80 dark:bg-[#31363F] border border-slate-300 dark:border-[#76ABAE]/30 flex items-center gap-1 shrink-0">
            <button
              onClick={() => setActiveSideTab('controls')}
              className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeSideTab === 'controls'
                  ? 'bg-white dark:bg-[#222831] text-[#76ABAE] shadow-xs'
                  : 'text-slate-500 dark:text-[#EEEEEE]/60 hover:text-slate-900 dark:hover:text-[#EEEEEE]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Controls & Data</span>
            </button>

            <button
              onClick={() => setActiveSideTab('ai')}
              className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeSideTab === 'ai'
                  ? 'bg-white dark:bg-[#222831] text-[#76ABAE] shadow-xs'
                  : 'text-slate-500 dark:text-[#EEEEEE]/60 hover:text-slate-900 dark:hover:text-[#EEEEEE]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>AI & Solution</span>
              {problemContext?.problemTitle && (
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              )}
            </button>
          </div>

          {activeSideTab === 'ai' ? (
            /* ── AI & SOLUTIONS PANEL ── */
            <div className="rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-4 shadow-sm flex-1 flex flex-col gap-3 overflow-y-auto">
              {/* Problem Name Badge */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60">
                <span className="text-[10px] font-bold text-[#76ABAE] uppercase tracking-wider block">
                  Problem Context
                </span>
                <p className="font-extrabold text-sm text-slate-900 dark:text-[#EEEEEE] truncate">
                  {problemContext?.problemTitle ? (
                    `${problemContext.problemNumber ? `#${problemContext.problemNumber} ` : ''}${problemContext.problemTitle}`
                  ) : (
                    `${currentTopic.title} (General Lab)`
                  )}
                </p>
                {problemContext?.problemSlug && (
                  <Link
                    to={`/problems/${problemContext.problemSlug}`}
                    className="text-[11px] text-[#76ABAE] hover:underline font-semibold block mt-0.5"
                  >
                    ← Return to Problem Details
                  </Link>
                )}
              </div>

              {/* AI Optimized Solution */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-amber-500/10 via-[#76ABAE]/10 to-transparent border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-500 dark:text-amber-400 flex items-center gap-1.5">
                    <Bot className="w-4 h-4" />
                    <span>AI-Optimized Solution</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {aiLoading ? (
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin text-[#76ABAE]" />
                        <span>Optimizing...</span>
                      </span>
                    ) : (
                      <button
                        onClick={handleOptimizeAI}
                        disabled={!problemContext?.userCode && !currentTopic?.solution}
                        className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 text-[10px] font-bold cursor-pointer disabled:opacity-40"
                      >
                        Re-optimize
                      </button>
                    )}
                  </div>
                </div>

                {aiResult && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold border border-emerald-500/30">
                        Approach: {aiResult.approach || 'Optimal Algorithm'}
                      </span>
                      {aiResult.timeComplexity && (
                        <span className="px-2 py-0.5 rounded bg-[#76ABAE]/15 text-[#76ABAE] font-bold">
                          Time: {aiResult.timeComplexity}
                        </span>
                      )}
                      {aiResult.spaceComplexity && (
                        <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 font-bold">
                          Space: {aiResult.spaceComplexity}
                        </span>
                      )}
                    </div>

                    {aiResult.explanation && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans bg-white/40 dark:bg-black/20 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-700/50">
                        {aiResult.explanation}
                      </p>
                    )}

                    <div className="relative rounded-lg bg-[#181B20] p-2.5 border border-slate-800">
                      <div className="flex items-center justify-between pb-1 mb-1 border-b border-slate-800 text-[10px] text-slate-400">
                        <span>Optimized Code</span>
                        <button
                          onClick={() => handleCopyCode('ai', aiResult.optimizedCode)}
                          className="flex items-center gap-1 hover:text-white transition-colors"
                        >
                          {copiedCodeKey === 'ai' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedCodeKey === 'ai' ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <pre className="font-mono text-[11px] text-slate-200 whitespace-pre-wrap max-h-40 overflow-y-auto">
                        {aiResult.optimizedCode}
                      </pre>
                    </div>
                  </div>
                )}

                {!aiResult && !aiLoading && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    {problemContext?.userCode
                      ? 'Click Re-optimize to generate AI optimized code.'
                      : 'Navigate from a problem page with code to view AI optimization.'}
                  </p>
                )}
              </div>

              {/* Standard Editorial Solution */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#76ABAE]" />
                    <span>Standard Reference Solution</span>
                  </span>
                  {problemContext?.standardSolution && (
                    <button
                      onClick={() => handleCopyCode('standard', problemContext.standardSolution)}
                      className="text-[10px] text-slate-400 hover:text-slate-200 flex items-center gap-1"
                    >
                      {copiedCodeKey === 'standard' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCodeKey === 'standard' ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
                <div className="rounded-lg bg-[#181B20] p-2.5 border border-slate-800 font-mono text-[11px] text-slate-200 max-h-36 overflow-y-auto whitespace-pre-wrap">
                  {problemContext?.standardSolution || `// Standard canonical template for ${currentTopic.title}
function solution(data) {
  // Optimal standard implementation
  return data;
}`}
                </div>
              </div>

              {/* User's Written Code */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#76ABAE]" />
                    <span>Your Written Code</span>
                  </span>
                  {problemContext?.userCode && (
                    <button
                      onClick={() => handleCopyCode('user', problemContext.userCode)}
                      className="text-[10px] text-slate-400 hover:text-slate-200 flex items-center gap-1"
                    >
                      {copiedCodeKey === 'user' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCodeKey === 'user' ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
                <div className="rounded-lg bg-[#181B20] p-2.5 border border-slate-800 font-mono text-[11px] text-slate-200 max-h-36 overflow-y-auto whitespace-pre-wrap">
                  {problemContext?.userCode || '// No user code passed yet. Click Visualizer on a problem page.'}
                </div>
              </div>
            </div>
          ) : (
            /* ── NORMAL CONTROLS & PSEUDOCODE PANEL ── */
            <>
              {/* Code Box: Visualizing User's Code (with Pseudocode fallback toggle) */}
              <div className="rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-3.5 shadow-sm shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-[#76ABAE]" />
                      <span>{showUserCode && problemContext?.userCode ? `Your Code (${problemContext?.language || 'javascript'})` : 'Pseudocode'}</span>
                    </span>
                    {problemContext?.userCode && (
                      <div className="flex items-center rounded-lg bg-slate-100 dark:bg-[#222831] p-0.5 border border-slate-200 dark:border-slate-700 text-[10px]">
                        <button
                          type="button"
                          onClick={() => setShowUserCode(true)}
                          className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                            showUserCode
                              ? 'bg-[#76ABAE] text-[#222831] shadow-xs'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Your Code
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowUserCode(false)}
                          className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                            !showUserCode
                              ? 'bg-[#76ABAE] text-[#222831] shadow-xs'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Pseudocode
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Step {stepIdx + 1}/{frames.length}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#181B20] text-slate-300 font-mono text-[11px] space-y-0.5 max-h-[160px] overflow-y-auto scrollbar-thin">
                  {(showUserCode && problemContext?.userCode ? userCodeLines : pseudo).map((line, idx) => {
                    const isActive = showUserCode && problemContext?.userCode ? (idx === activeUserLine) : (idx === activePseudoLine);
                    return (
                      <div
                        key={idx}
                        className={`py-0.5 px-2 rounded transition-all duration-150 flex items-start gap-2 ${
                          isActive
                            ? 'bg-[#76ABAE]/30 text-[#76ABAE] font-bold border-l-2 border-[#76ABAE] shadow-xs'
                            : 'text-slate-400 hover:bg-white/5'
                        }`}
                      >
                        <span className="text-slate-600 select-none w-5 text-right shrink-0">{idx + 1}</span>
                        <span className="whitespace-pre truncate">{line || ' '}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Custom Data & Variables Box */}
              <div className="rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-4 shadow-sm flex-1 flex flex-col gap-3 overflow-y-auto">
                {/* Live variables */}
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5 mb-1.5">
                    <Sliders className="w-3.5 h-3.5 text-[#76ABAE]" /><span>Live Execution Variables</span>
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 font-mono text-xs">
                    {frame && Object.entries(frame.vars || {}).slice(0, 4).map(([k, v]) => (
                      <div key={k} className="p-1.5 px-2 rounded-lg bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/50">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block">{k}</span>
                        <span className="font-bold text-[#76ABAE] truncate block text-[11px]">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                </div>

            {/* ── CUSTOM USER DATA SECTION ── */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-[#76ABAE]" />
                  <span>Your Data ({inputArr.length} items)</span>
                </span>
                <span className="text-[10px] text-slate-400">Click × to remove</span>
              </div>

              {/* Real-time Status / Feedback Banner */}
              {inputFeedback && (
                <div
                  className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all animate-in fade-in duration-200 ${
                    inputFeedback.type === 'error'
                      ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                      : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  }`}
                >
                  {inputFeedback.type === 'error' ? <AlertCircle className="w-3.5 h-3.5 shrink-0" /> : <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{inputFeedback.text}</span>
                </div>
              )}

              {/* Interactive Element Chips */}
              <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto p-1.5 bg-slate-50 dark:bg-[#222831]/80 rounded-xl border border-slate-200 dark:border-slate-700/50">
                {inputArr.map((val, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/30 text-xs font-mono font-bold text-slate-800 dark:text-[#EEEEEE] shadow-2xs group"
                  >
                    <span>{val}</span>
                    <button
                      onClick={() => handleRemoveElement(idx)}
                      className="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 p-0.5 rounded transition-colors cursor-pointer"
                      title={`Remove ${val}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Add Single Element Input */}
              <form onSubmit={handleAddElement} className="flex gap-1.5">
                <input
                  type="number"
                  placeholder="Add number (e.g. 42)"
                  value={newValInput}
                  onChange={e => setNewValInput(e.target.value)}
                  className="flex-1 px-2.5 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1 shadow-xs transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </form>

              {/* Bulk Array Input */}
              <form onSubmit={applyInput} className="space-y-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    placeholder="e.g. 10, 20, 30, 40, 50"
                    className="flex-1 px-2.5 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-[#76ABAE] text-white hover:text-[#222831] font-bold text-xs transition-all cursor-pointer shrink-0"
                    title="Apply custom list"
                  >
                    Apply
                  </button>
                </div>
              </form>

              {/* Target Input (for Search algorithms) */}
              {usesTarget && (
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-[#222831]/60 border border-slate-200 dark:border-slate-700/50">
                  <span className="text-[11px] font-bold text-[#76ABAE] shrink-0">Search Target:</span>
                  <input
                    type="number"
                    value={targetInput}
                    onChange={e => setTargetInput(e.target.value)}
                    placeholder="Target"
                    className="w-20 px-2 py-1 rounded-lg text-xs bg-white dark:bg-[#181B20] border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                  <span className="text-[10px] text-slate-400 flex-1 text-right">
                    Searched value
                  </span>
                </div>
              )}

              {/* Preset Buttons */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={randomize}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-700 dark:text-[#EEEEEE] text-[11px] font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                  title="Randomize Values"
                >
                  <Shuffle className="w-3 h-3 text-[#76ABAE]" />
                  <span>Random</span>
                </button>
                <button
                  type="button"
                  onClick={sortAscending}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-700 dark:text-[#EEEEEE] text-[11px] font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                  title="Sort Ascending"
                >
                  <ArrowUpDown className="w-3 h-3 text-[#76ABAE]" />
                  <span>Sort Asc</span>
                </button>
                <button
                  type="button"
                  onClick={sortDescending}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-700 dark:text-[#EEEEEE] text-[11px] font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                  title="Sort Descending"
                >
                  <ArrowUpDown className="w-3 h-3 text-amber-500" />
                  <span>Sort Desc</span>
                </button>
                <button
                  type="button"
                  onClick={resetDefault}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-500 dark:text-slate-400 hover:text-rose-500 text-[11px] font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer ml-auto"
                  title="Reset to default sample"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Complexity badge */}
            <div className="p-2.5 rounded-xl bg-[#76ABAE]/10 border border-[#76ABAE]/20 text-[11px] space-y-0.5 mt-auto">
              <div className="flex justify-between items-center font-bold text-[#76ABAE]">
                <span>Complexity</span>
                <span>{complexity.time}</span>
              </div>
              <p className="text-slate-500 dark:text-[#EEEEEE]/50 text-[10px]">{complexity.note}</p>
            </div>
          </div>
        </>
      )}
    </div>
  </div>
</div>
  );
}
