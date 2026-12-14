import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  ArrowRight,
  GitBranch,
  Search,
  ArrowUpDown,
  Cpu,
  Share2,
  Workflow,
  Repeat
} from 'lucide-react';

export const VISUALIZER_TOPICS = [
  {
    id: 'arrays',
    title: 'Arrays & Memory Layout',
    category: 'Linear Data Structures',
    desc: 'Contiguous memory cells, index calculating math, O(1) random access, and element shifting on insert/delete.',
    icon: Layers,
    complexity: 'Access O(1) · Search O(N)',
    subtopics: ['Contiguous Memory', 'Insert at Index', 'Delete & Shift']
  },
  {
    id: 'linked-list',
    title: 'Linked List & Pointers',
    category: 'Pointer-based Structures',
    desc: 'Heap nodes connected by memory addresses, head/tail pointers, dynamic node traversal, and in-place reversal.',
    icon: Share2,
    complexity: 'Insert O(1) · Access O(N)',
    subtopics: ['Singly Linked List', 'Insert / Delete Node', 'In-place Reversal']
  },
  {
    id: 'stack-queue',
    title: 'Stack & Queue',
    category: 'LIFO & FIFO',
    desc: 'Push/pop call frames on stack and enqueue/dequeue head-tail buffer queues with boundary checks.',
    icon: ArrowUpDown,
    complexity: 'Push/Pop O(1)',
    subtopics: ['LIFO Stack Frame', 'FIFO Queue', 'Parenthesis Validation']
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    category: 'Search Algorithms',
    desc: 'Logarithmic search space halving with left, mid, and right pointers on sorted contiguous arrays.',
    icon: Search,
    complexity: 'Time O(log N) · Space O(1)',
    subtopics: ['Pointer Convergence', 'Mid Calculation', 'Boundary Updates']
  },
  {
    id: 'sorting-bubble',
    title: 'Bubble Sort',
    category: 'Sorting Algorithms',
    desc: 'Repeatedly swap adjacent elements that are out of order. Simple O(n²) but great for learning swaps.',
    icon: ArrowUpDown,
    complexity: 'Time O(N²) · Space O(1)',
    subtopics: ['Adjacent Comparisons', 'Swap Logic', 'Pass Tracking']
  },
  {
    id: 'sorting-selection',
    title: 'Selection Sort',
    category: 'Sorting Algorithms',
    desc: 'Find the minimum in each pass and place it at the front. Minimum swaps, always O(n²) comparisons.',
    icon: ArrowUpDown,
    complexity: 'Time O(N²) · Space O(1)',
    subtopics: ['Minimum Finding', 'Position Swapping', 'Sorted Partition']
  },
  {
    id: 'sorting-insertion',
    title: 'Insertion Sort',
    category: 'Sorting Algorithms',
    desc: 'Build a sorted left portion one element at a time. O(n) on nearly-sorted data.',
    icon: ArrowUpDown,
    complexity: 'Time O(N²) best O(N) · Space O(1)',
    subtopics: ['Key Selection', 'Shift Right', 'Insertion Point']
  },
  {
    id: 'sorting-merge',
    title: 'Merge Sort',
    category: 'Sorting Algorithms',
    desc: 'Divide array recursively, sort halves, merge back. Stable O(n log n) with O(n) extra space.',
    icon: ArrowUpDown,
    complexity: 'Time O(N log N) · Space O(N)',
    subtopics: ['Divide Phase', 'Merge Phase', 'Recursion Tree']
  },
  {
    id: 'sorting-quick',
    title: 'Quick Sort',
    category: 'Sorting Algorithms',
    desc: 'Pick a pivot, partition around it. Fastest in practice for average case — O(n log n) average.',
    icon: ArrowUpDown,
    complexity: 'Time O(N log N) avg · Space O(log N)',
    subtopics: ['Pivot Selection', 'Partition Logic', 'Recursion']
  },
  {
    id: 'binary-search-tree',
    title: 'Binary Search Tree (BST)',
    category: 'Trees & Hierarchies',
    desc: 'Dynamic tree node insertion, balance searching, node deletion with in-order predecessor, and tree traversals.',
    icon: GitBranch,
    complexity: 'Search O(log N) · Balanced',
    subtopics: ['Insert & Search', 'Inorder / Preorder / Postorder', 'Delete Node']
  },
  {
    id: 'graph',
    title: 'Graph: BFS & DFS',
    category: 'Graphs & Networks',
    desc: 'Adjacency list node exploration, visited sets, FIFO queue state for BFS, and recursion call stack for DFS.',
    icon: Workflow,
    complexity: 'Time O(V + E)',
    subtopics: ['Breadth-First Search (Queue)', 'Depth-First Search (Stack)', 'Cycle Detection']
  },
  {
    id: 'dijkstra',
    title: 'Dijkstra Shortest Path',
    category: 'Greedy & Graphs',
    desc: 'Priority queue relaxation of weighted edges and shortest distance table updates across connected nodes.',
    icon: Cpu,
    complexity: 'Time O((V + E) log V)',
    subtopics: ['Min-Heap State', 'Distance Relaxation', 'Optimal Path Construction']
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    category: 'Memoization & Tabulation',
    desc: 'Bottom-up 2D table fill, state transitions, subproblem dependency lookup, and Knapsack capacity grid.',
    icon: Layers,
    complexity: 'Optimal Substructure',
    subtopics: ['Fibonacci Tabulation', '0/1 Knapsack Grid', 'State Transitions']
  },
  {
    id: 'recursion',
    title: 'Recursion & Call Stack',
    category: 'Machine Execution',
    desc: 'Deep dive into computer stack frames: return addresses, local scope variables, stack overflow, and unwinding.',
    icon: Repeat,
    complexity: 'Stack Frame Allocation',
    subtopics: ['Factorial Call Tree', 'Fibonacci Recursion', 'Stack Unwinding']
  },
];

export default function VisualizerHubPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Top Action */}
      <div className="flex justify-end pb-1">
        <Link
          to="/visualizer/arrays"
          className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
        >
          <span>Quick Start: Arrays</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {VISUALIZER_TOPICS.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <div
              key={topic.id}
              onClick={() => navigate(`/visualizer/${topic.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/visualizer/${topic.id}`);
                }
              }}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 hover:border-[#76ABAE] dark:hover:border-[#76ABAE]/60 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#76ABAE]/40"
            >

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-[#76ABAE]/15 border border-[#76ABAE]/30 text-[#76ABAE] group-hover:scale-110 group-hover:bg-[#76ABAE]/25 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-[#EEEEEE]/40">
                      TOPIC 0{index + 1}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#76ABAE]">
                    {topic.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] group-hover:text-[#76ABAE] transition-colors mt-0.5 mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 line-clamp-3 mb-4 leading-relaxed">
                    {topic.desc}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {topic.subtopics.map((sub) => (
                      <span
                        key={sub}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#222831] text-[10px] text-slate-500 dark:text-[#EEEEEE]/60"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-slate-400">
                    {topic.complexity}
                  </span>
                  <span className="font-bold text-[#76ABAE] group-hover:underline inline-flex items-center gap-1">
                    <span>Launch Lab</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
