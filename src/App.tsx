/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo, Dispatch, SetStateAction, MutableRefObject } from 'react';
import { InputBox } from './components/InputBox';
import { ResultCard } from './components/ResultCard';
import { Visualizer } from './components/Visualizer';
import { MergeVisualizer } from './components/MergeVisualizer';
import { BubbleVisualizer } from './components/BubbleVisualizer';
import { bubbleSort } from './algorithms/bubbleSort';
import { mergeSort } from './algorithms/mergeSort';
import { SortingResult, VisualizationStep } from './types';
import { Settings2 } from 'lucide-react';

export default function App() {
  const [inputNumbers, setInputNumbers] = useState<number[]>([]);
  const [bubbleResult, setBubbleResult] = useState<SortingResult | null>(null);
  const [mergeResult, setMergeResult] = useState<SortingResult | null>(null);
  
  const [bubbleCurrentStep, setBubbleCurrentStep] = useState<number>(0);
  const [mergeCurrentStep, setMergeCurrentStep] = useState<number>(0);
  
  const [isSorting, setIsSorting] = useState(false);
  const [speed, setSpeed] = useState(50); // ms delay

  const bubbleTimer = useRef<NodeJS.Timeout | null>(null);
  const mergeTimer = useRef<NodeJS.Timeout | null>(null);

  const maxVal = useMemo(() => 
    inputNumbers.length > 0 ? Math.max(...inputNumbers) : 0
  , [inputNumbers]);

  const handleRun = (numbers: number[]) => {
    clearTimeout(bubbleTimer.current!);
    clearTimeout(mergeTimer.current!);
    setBubbleCurrentStep(0);
    setMergeCurrentStep(0);
    setIsSorting(true);
    setInputNumbers(numbers);

    const bResult = bubbleSort(numbers);
    const mResult = mergeSort(numbers);

    setBubbleResult(bResult);
    setMergeResult(mResult);

    playSteps(bResult.steps, setBubbleCurrentStep, bubbleTimer);
    playSteps(mResult.steps, setMergeCurrentStep, mergeTimer);
  };

  const playSteps = (
    steps: VisualizationStep[], 
    setter: Dispatch<SetStateAction<number>>,
    timerRef: MutableRefObject<NodeJS.Timeout | null>
  ) => {
    let index = 0;
    const play = () => {
      if (index < steps.length) {
        setter(index);
        index++;
        timerRef.current = setTimeout(play, speed);
      } else {
        setIsSorting(false);
      }
    };
    play();
  };

  useEffect(() => {
    return () => {
      clearTimeout(bubbleTimer.current!);
      clearTimeout(mergeTimer.current!);
    };
  }, []);

  const diffRatio = useMemo(() => {
    if (!bubbleResult || !mergeResult) return null;
    return (bubbleResult.stats.comparisons / mergeResult.stats.comparisons).toFixed(1);
  }, [bubbleResult, mergeResult]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] flex flex-col overflow-x-hidden">
      {/* Header Area */}
      <header className="h-[80px] px-8 md:px-12 flex items-center justify-between border-b border-[#334155] bg-[#0F172A]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tighter">
          Complexity<span className="text-[#22D3EE]">Lab</span>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          <InputBox onRun={handleRun} disabled={isSorting} />
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-none lg:grid-rows-2 gap-6">
        
        {/* Mobile Input (visible on smaller screens) */}
        <div className="lg:hidden col-span-1 md:col-span-2">
           <InputBox onRun={handleRun} disabled={isSorting} />
        </div>

        {/* Bubble Sort Visualizer Card */}
        <div className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col min-h-[360px]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#22D3EE] px-2 py-1 rounded bg-white/5">Algorithm</span>
              <h3 className="text-xl font-semibold mt-2">Bubble Sort</h3>
            </div>
            <div className="font-mono text-sm text-[#94A3B8]">O(n²)</div>
          </div>
          
          <div className="flex-1 min-h-[180px] mb-4">
             <BubbleVisualizer 
                array={bubbleResult?.steps[bubbleCurrentStep]?.array || inputNumbers}
                highlights={bubbleResult?.steps[bubbleCurrentStep]?.highlights || []}
                sortedIndex={bubbleResult?.steps[bubbleCurrentStep]?.sortedIndex ?? inputNumbers.length}
                maxVal={maxVal}
              />
          </div>

          <div className="bg-black/20 p-3 rounded-lg font-mono text-xs text-[#10B981] truncate">
            {bubbleResult ? `[${bubbleResult.sortedArray.join(', ')}]` : 'Waiting for input...'}
          </div>
        </div>

        {/* Merge Sort Visualizer Card */}
        <div className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col min-h-[360px]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#A855F7] px-2 py-1 rounded bg-white/5">Algorithm</span>
              <h3 className="text-xl font-semibold mt-2">Merge Sort</h3>
            </div>
            <div className="font-mono text-sm text-[#94A3B8]">O(n log n)</div>
          </div>
          
          <div className="flex-1 min-h-[180px] mb-4">
             <MergeVisualizer 
                array={mergeResult?.steps[mergeCurrentStep]?.array || inputNumbers}
                highlights={mergeResult?.steps[mergeCurrentStep]?.highlights || []}
                range={mergeResult?.steps[mergeCurrentStep]?.range || [0, inputNumbers.length - 1]}
                depth={mergeResult?.steps[mergeCurrentStep]?.depth || 0}
                maxVal={maxVal}
              />
          </div>

          <div className="bg-black/20 p-3 rounded-lg font-mono text-xs text-[#10B981] truncate">
            {mergeResult ? `[${mergeResult.sortedArray.join(', ')}]` : 'Waiting for input...'}
          </div>
        </div>

        {/* Stats Column 1: Bubble */}
        <div className="lg:col-span-1">
          <ResultCard 
            title="Bubble Stats" 
            stats={bubbleResult ? bubbleResult.stats : null}
            tagColor="text-[#22D3EE]"
          />
        </div>

        {/* Stats Column 2: Merge */}
        <div className="lg:col-span-1">
          <ResultCard 
            title="Merge Stats" 
            stats={mergeResult ? mergeResult.stats : null}
            tagColor="text-[#A855F7]"
            isMerge
          />
        </div>

        {/* Insight Card / Controls */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-[#334155] rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-white px-2 py-1 rounded bg-white/10">Analysis Insight</span>
            <div className="mt-4">
              {bubbleResult && mergeResult ? (
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  In this simulation, <span className="text-[#A855F7] font-bold">Merge Sort</span> performed <span className="text-white font-bold underline underline-offset-4 decoration-[#A855F7]/50">{diffRatio}x fewer comparisons</span> than Bubble Sort. For larger datasets, this gap grows exponentially due to algorithmic scaling.
                </p>
              ) : (
                <p className="text-[#94A3B8] text-sm leading-relaxed italic">
                  Run a comparison to see deep performance insights and algorithmic scaling factors.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5">
            <Settings2 size={16} className="text-[#94A3B8]" />
            <div className="flex-1">
              <div className="flex justify-between text-[8px] font-bold text-[#94A3B8] uppercase tracking-widest mb-1">
                <span>Playback Speed</span>
                <span>{speed}ms</span>
              </div>
              <input 
                type="range" min="5" max="200" step="5" value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22D3EE]"
              />
            </div>
          </div>
          
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#22D3EE]/5 rounded-full blur-2xl group-hover:bg-[#22D3EE]/10 transition-colors" />
        </div>
      </main>
    </div>
  );
}


