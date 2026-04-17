import { SortingResult, VisualizationStep } from '../types';

export const mergeSort = (inputArray: number[]): SortingResult => {
  const steps: VisualizationStep[] = [{ array: [...inputArray], highlights: [], range: [0, inputArray.length - 1], depth: 0 }];
  let comparisons = 0;

  const arr = [...inputArray];

  const merge = (mainArr: number[], start: number, mid: number, endIdx: number, depth: number) => {
    const left = mainArr.slice(start, mid + 1);
    const right = mainArr.slice(mid + 1, endIdx + 1);

    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      comparisons++;
      steps.push({ 
        array: [...mainArr], 
        highlights: [start + i, mid + 1 + j],
        range: [start, endIdx],
        depth
      });
      if (left[i] <= right[j]) {
        mainArr[k] = left[i];
        i++;
      } else {
        mainArr[k] = right[j];
        j++;
      }
      k++;
      steps.push({ 
        array: [...mainArr], 
        highlights: [k - 1],
        range: [start, endIdx],
        depth
      });
    }

    while (i < left.length) {
      mainArr[k] = left[i];
      i++;
      k++;
      steps.push({ 
        array: [...mainArr], 
        highlights: [k - 1],
        range: [start, endIdx],
        depth
      });
    }

    while (j < right.length) {
      mainArr[k] = right[j];
      j++;
      k++;
      steps.push({ 
        array: [...mainArr], 
        highlights: [k - 1],
        range: [start, endIdx],
        depth
      });
    }
  };

  const sort = (mainArr: number[], start: number, endIdx: number, depth: number) => {
    steps.push({ 
      array: [...mainArr], 
      highlights: [], 
      range: [start, endIdx],
      depth
    });

    if (start >= endIdx) return;
    const mid = Math.floor((start + endIdx) / 2);
    sort(mainArr, start, mid, depth + 1);
    sort(mainArr, mid + 1, endIdx, depth + 1);
    merge(mainArr, start, mid, endIdx, depth);
  };

  const startTime = performance.now();
  sort(arr, 0, arr.length - 1, 0);
  const endTime = performance.now();

  return {
    sortedArray: arr,
    stats: {
      comparisons,
      executionTime: endTime - startTime,
      complexity: 'O(n log n)',
    },
    steps,
  };
};
