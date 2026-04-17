/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SortingStats {
  comparisons: number;
  swaps?: number;
  executionTime: number;
  complexity: string;
}

export interface VisualizationStep {
  array: number[];
  highlights: number[]; // indices of elements being compared/swapped
  range?: [number, number]; // current active subarray range (for merge)
  depth?: number; // current recursion depth (for merge)
  sortedIndex?: number; // index from which the array is sorted (for bubble)
}

export interface SortingResult {
  sortedArray: number[];
  stats: SortingStats;
  steps: VisualizationStep[];
}
