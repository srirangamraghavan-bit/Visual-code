import { SortingResult, VisualizationStep } from '../types';

export const bubbleSort = (inputArray: number[]): SortingResult => {
  const arr = [...inputArray];
  const n = arr.length;
  // Initialize with sortedIndex = n (nothing sorted yet)
  const steps: VisualizationStep[] = [{ array: [...arr], highlights: [], sortedIndex: n }];
  let comparisons = 0;
  let swaps = 0;

  const start = performance.now();
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({ 
        array: [...arr], 
        highlights: [j, j + 1], 
        sortedIndex: n - i 
      });
      
      if (arr[j] > arr[j + 1]) {
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ 
          array: [...arr], 
          highlights: [j, j + 1], 
          sortedIndex: n - i 
        });
      }
    }
    // After pass i ends, index n - i - 1 is now officially part of sorted tail
    steps.push({ 
      array: [...arr], 
      highlights: [], 
      sortedIndex: n - i - 1 
    });
  }

  const end = performance.now();

  return {
    sortedArray: arr,
    stats: {
      comparisons,
      swaps,
      executionTime: end - start,
      complexity: 'O(n²)',
    },
    steps,
  };
};
