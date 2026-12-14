export const SEED_PROBLEMS = [
  {
    number: 1,
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    topics: ["Arrays", "Hash Table"],
    acceptanceRate: "52.4%",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly one solution***, and you may not use the *same* element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 6, we return [0, 1].",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    hints: [
      "A brute force approach checks all pairs in O(n^2) time.",
      "Can you use a hash map to trade space for time? Store the complement: target - nums[i].",
    ],
    functionName: "twoSum",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Your solution here
}`,
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Your solution here
        pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your solution here
        return new int[]{};
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Your solution here
        return {};
    }
};`,
    },
    testCases: [
      { input: "[2, 7, 11, 15]\n9", expectedOutput: "[0,1]", isHidden: false },
      { input: "[3, 2, 4]\n6", expectedOutput: "[1,2]", isHidden: false },
      { input: "[3, 3]\n6", expectedOutput: "[0,1]", isHidden: false },
      { input: "[1, 5, 8, 12, 19]\n20", expectedOutput: "[0,4]", isHidden: true },
      { input: "[-3, 4, 3, 90]\n0", expectedOutput: "[0,2]", isHidden: true },
    ],
    visualizerTopic: "arrays",
  },
  {
    number: 2,
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Easy",
    topics: ["String", "Stack"],
    acceptanceRate: "41.8%",
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: "true", explanation: "The parentheses match." },
      { input: 's = "()[]{}"', output: "true", explanation: "All bracket types match correctly." },
      { input: 's = "(]"', output: "false", explanation: "Mismatched bracket types." },
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    hints: [
      "Use a Last-In, First-Out (LIFO) stack to track unmatched opening brackets.",
      "When encountering a closing bracket, check if the stack top matches.",
    ],
    functionName: "isValid",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Your solution here
}`,
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        # Your solution here
        pass`,
      java: `class Solution {
    public boolean isValid(String s) {
        // Your solution here
        return false;
    }
}`,
      cpp: `#include <string>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        // Your solution here
        return false;
    }
};`,
    },
    testCases: [
      { input: '"()"', expectedOutput: "true", isHidden: false },
      { input: '"()[]{}"', expectedOutput: "true", isHidden: false },
      { input: '"(]"', expectedOutput: "false", isHidden: false },
      { input: '"([)]"', expectedOutput: "false", isHidden: true },
      { input: '"{[]}"', expectedOutput: "true", isHidden: true },
    ],
    visualizerTopic: "stack-queue",
  },
  {
    number: 3,
    title: "Binary Search",
    slug: "binary-search",
    difficulty: "Easy",
    topics: ["Arrays", "Binary Search"],
    acceptanceRate: "57.2%",
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    examples: [
      {
        input: "nums = [-1,0,3,5,9,12], target = 9",
        output: "4",
        explanation: "9 exists in nums and its index is 4",
      },
      {
        input: "nums = [-1,0,3,5,9,12], target = 2",
        output: "-1",
        explanation: "2 does not exist in nums so return -1",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All the integers in nums are unique.",
      "nums is sorted in ascending order.",
    ],
    hints: [
      "Maintain two pointers \`left\` and \`right\` bounding the active search window.",
      "Calculate mid = Math.floor((left + right) / 2) to eliminate half the elements each step.",
    ],
    functionName: "search",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  // Your solution here
}`,
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        # Your solution here
        pass`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        // Your solution here
        return -1;
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        // Your solution here
        return -1;
    }
};`,
    },
    testCases: [
      { input: "[-1, 0, 3, 5, 9, 12]\n9", expectedOutput: "4", isHidden: false },
      { input: "[-1, 0, 3, 5, 9, 12]\n2", expectedOutput: "-1", isHidden: false },
      { input: "[5]\n5", expectedOutput: "0", isHidden: false },
      { input: "[2, 4, 6, 8, 10, 12, 14, 16]\n14", expectedOutput: "6", isHidden: true },
    ],
    visualizerTopic: "binary-search",
  },
  {
    number: 4,
    title: "Merge Sorted Array",
    slug: "merge-sorted-array",
    difficulty: "Easy",
    topics: ["Arrays", "Two Pointers", "Sorting"],
    acceptanceRate: "49.6%",
    description: `You are given two integer arrays \`nums1\` and \`nums2\`, sorted in non-decreasing order, and two integers \`m\` and \`n\`, representing the number of elements in \`nums1\` and \`nums2\` respectively.

Merge \`nums1\` and \`nums2\` into a single array sorted in non-decreasing order.

The final sorted array should not be returned by the function, but instead be stored inside the array \`nums1\`. To accommodate this, \`nums1\` has a length of \`m + n\`, where the first \`m\` elements denote the elements that should be merged, and the last \`n\` elements are set to 0 and should be ignored.`,
    examples: [
      {
        input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        output: "[1,2,2,3,5,6]",
        explanation: "The arrays we are merging are [1,2,3] and [2,5,6].",
      },
      {
        input: "nums1 = [1], m = 1, nums2 = [], n = 0",
        output: "[1]",
        explanation: "The arrays we are merging are [1] and [].",
      },
    ],
    constraints: [
      "nums1.length == m + n",
      "nums2.length == n",
      "0 <= m, n <= 200",
      "1 <= m + n <= 200",
      "-10^9 <= nums1[i], nums2[j] <= 10^9",
    ],
    hints: [
      "Starting from the front requires shifting elements. Can you start merging from the back where the zeroes are located?",
      "Set pointer k = m + n - 1 and fill backwards with the larger value between nums1[i] and nums2[j].",
    ],
    functionName: "merge",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1, m, nums2, n) {
  // Your solution here
}`,
      python: `class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        """Do not return anything, modify nums1 in-place instead."""
        pass`,
      java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        // Your solution here
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        // Your solution here
    }
};`,
    },
    testCases: [
      { input: "[1,2,3,0,0,0]\n3\n[2,5,6]\n3", expectedOutput: "[1,2,2,3,5,6]", isHidden: false },
      { input: "[1]\n1\n[]\n0", expectedOutput: "[1]", isHidden: false },
      { input: "[0]\n0\n[1]\n1", expectedOutput: "[1]", isHidden: false },
      { input: "[4,5,6,0,0,0]\n3\n[1,2,3]\n3", expectedOutput: "[1,2,3,4,5,6]", isHidden: true },
    ],
    visualizerTopic: "sorting",
  },
  {
    number: 5,
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    difficulty: "Medium",
    topics: ["Hash Table", "String", "Sliding Window"],
    acceptanceRate: "34.5%",
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: "1", explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: "3", explanation: 'The answer is "wke", with the length of 3.' },
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces.",
    ],
    hints: [
      "Use a sliding window approach with two pointers \`left\` and \`right\`.",
      "Store the most recent index of each character in a map so the left pointer can jump directly.",
    ],
    functionName: "lengthOfLongestSubstring",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  // Your solution here
}`,
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # Your solution here
        pass`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Your solution here
        return 0;
    }
}`,
      cpp: `#include <string>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Your solution here
        return 0;
    }
};`,
    },
    testCases: [
      { input: '"abcabcbb"', expectedOutput: "3", isHidden: false },
      { input: '"bbbbb"', expectedOutput: "1", isHidden: false },
      { input: '"pwwkew"', expectedOutput: "3", isHidden: false },
      { input: '""', expectedOutput: "0", isHidden: true },
      { input: '"au"', expectedOutput: "2", isHidden: true },
      { input: '"dvdf"', expectedOutput: "3", isHidden: true },
    ],
    visualizerTopic: "arrays",
  },
  {
    number: 6,
    title: "3Sum",
    slug: "3sum",
    difficulty: "Medium",
    topics: ["Arrays", "Two Pointers", "Sorting"],
    acceptanceRate: "33.8%",
    description: `Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    examples: [
      {
        input: "nums = [-1,0,1,2,-1,-4]",
        output: "[[-1,-1,2],[-1,0,1]]",
        explanation: "nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0. No duplicate triplets allowed.",
      },
      { input: "nums = [0,1,1]", output: "[]", explanation: "The only possible triplet does not sum up to 0." },
      { input: "nums = [0,0,0]", output: "[[0,0,0]]", explanation: "The only possible triplet sums up to 0." },
    ],
    constraints: [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5",
    ],
    hints: [
      "Sorting the array first makes it easier to bypass duplicates and apply two pointers.",
      "Iterate through nums with pointer i, then use two pointers left and right to find pairs summing to -nums[i].",
    ],
    functionName: "threeSum",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums) {
  // Your solution here
}`,
      python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        # Your solution here
        pass`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Your solution here
        return new ArrayList<>();
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        // Your solution here
        return {};
    }
};`,
    },
    testCases: [
      { input: "[-1, 0, 1, 2, -1, -4]", expectedOutput: "[[-1,-1,2],[-1,0,1]]", isHidden: false },
      { input: "[0, 1, 1]", expectedOutput: "[]", isHidden: false },
      { input: "[0, 0, 0]", expectedOutput: "[[0,0,0]]", isHidden: false },
      { input: "[-2, 0, 1, 1, 2]", expectedOutput: "[[-2,0,2],[-2,1,1]]", isHidden: true },
    ],
    visualizerTopic: "sorting",
  },
  {
    number: 7,
    title: "Group Anagrams",
    slug: "group-anagrams",
    difficulty: "Medium",
    topics: ["Arrays", "Hash Table", "String", "Sorting"],
    acceptanceRate: "67.1%",
    description: `Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in any order.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.`,
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
        explanation: "All groups are collections of anagrams.",
      },
      { input: 'strs = [""]', output: '[[""]]', explanation: "Single empty string." },
      { input: 'strs = ["a"]', output: '[["a"]]', explanation: "Single character." },
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters.",
    ],
    hints: [
      "Two strings are anagrams if and only if their sorted representations are identical.",
      "Alternatively, count character frequencies of 26 letters as a hash key.",
    ],
    functionName: "groupAnagrams",
    starterCode: {
      javascript: `/**
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
  // Your solution here
}`,
      python: `class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        # Your solution here
        pass`,
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Your solution here
        return new ArrayList<>();
    }
}`,
      cpp: `#include <vector>
#include <string>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        // Your solution here
        return {};
    }
};`,
    },
    testCases: [
      { input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: '[["eat","tea","ate"],["tan","nat"],["bat"]]', isHidden: false },
      { input: '[""]', expectedOutput: '[[""]]', isHidden: false },
      { input: '["a"]', expectedOutput: '[["a"]]', isHidden: false },
      { input: '["ab","ba","bac","cab","cba"]', expectedOutput: '[["ab","ba"],["bac","cab","cba"]]', isHidden: true },
    ],
    visualizerTopic: "sorting",
  },
  {
    number: 8,
    title: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    difficulty: "Medium",
    topics: ["Arrays", "Prefix Sum"],
    acceptanceRate: "65.3%",
    description: `Given an integer array \`nums\`, return *an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`*.

The product of any prefix or suffix of \`nums\` is guaranteed to fit in a **32-bit** integer.

You must write an algorithm that runs in \`O(n)\` time and without using the division operation.`,
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]", explanation: "24 = 2*3*4, 12 = 1*3*4, etc." },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]", explanation: "Zero handling without division." },
    ],
    constraints: [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30",
      "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.",
    ],
    hints: [
      "For each index i, the result is (product of elements before i) * (product of elements after i).",
      "Compute left prefix products first, then multiply running right suffix products in a second pass.",
    ],
    functionName: "productExceptSelf",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function productExceptSelf(nums) {
  // Your solution here
}`,
      python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        # Your solution here
        pass`,
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        // Your solution here
        return new int[]{};
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        // Your solution here
        return {};
    }
};`,
    },
    testCases: [
      { input: "[1, 2, 3, 4]", expectedOutput: "[24,12,8,6]", isHidden: false },
      { input: "[-1, 1, 0, -3, 3]", expectedOutput: "[0,0,9,0,0]", isHidden: false },
      { input: "[2, 3]", expectedOutput: "[3,2]", isHidden: false },
      { input: "[4, 3, 2, 1, 2]", expectedOutput: "[12,16,24,48,24]", isHidden: true },
    ],
    visualizerTopic: "arrays",
  },
  {
    number: 9,
    title: "Number of Islands",
    slug: "number-of-islands",
    difficulty: "Medium",
    topics: ["Arrays", "Depth-First Search", "Breadth-First Search", "Matrix"],
    acceptanceRate: "58.4%",
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.`,
    examples: [
      {
        input: `grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]`,
        output: "1",
        explanation: "All connected '1's form a single landmass.",
      },
      {
        input: `grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]`,
        output: "3",
        explanation: "Three separate disconnected landmasses.",
      },
    ],
    constraints: [
      "m == grid.length",
      "n == grid[i].length",
      "1 <= m, n <= 300",
      "grid[i][j] is '0' or '1'.",
    ],
    hints: [
      "Iterate over every cell in the grid. When you find '1', increment the island count.",
      "Launch a BFS or DFS traversal from that cell to sink/mark all connected land cells as '0' (visited).",
    ],
    functionName: "numIslands",
    starterCode: {
      javascript: `/**
 * @param {character[][]} grid
 * @return {number}
 */
function numIslands(grid) {
  // Your solution here
}`,
      python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        # Your solution here
        pass`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        // Your solution here
        return 0;
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        // Your solution here
        return 0;
    }
};`,
    },
    testCases: [
      {
        input: '[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
        expectedOutput: "1",
        isHidden: false,
      },
      {
        input: '[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        expectedOutput: "3",
        isHidden: false,
      },
      {
        input: '[["1"]]',
        expectedOutput: "1",
        isHidden: true,
      },
      {
        input: '[["0"]]',
        expectedOutput: "0",
        isHidden: true,
      },
    ],
    visualizerTopic: "graph",
  },
  {
    number: 10,
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    difficulty: "Hard",
    topics: ["Arrays", "Two Pointers", "Dynamic Programming", "Stack"],
    acceptanceRate: "60.7%",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation: "The above elevation map can trap 6 units of rain water.",
      },
      { input: "height = [4,2,0,3,2,5]", output: "9", explanation: "4 + 2 + 0 + 3 + 2 trapped between walls gives 9 units." },
    ],
    constraints: [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5",
    ],
    hints: [
      "For any index i, the water height is min(max_left, max_right) - height[i].",
      "Two pointers can compute this in O(n) time and O(1) extra space by advancing from the shorter boundary.",
    ],
    functionName: "trap",
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
  // Your solution here
}`,
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        # Your solution here
        pass`,
      java: `class Solution {
    public int trap(int[] height) {
        // Your solution here
        return 0;
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        // Your solution here
        return 0;
    }
};`,
    },
    testCases: [
      { input: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6", isHidden: false },
      { input: "[4,2,0,3,2,5]", expectedOutput: "9", isHidden: false },
      { input: "[3,0,2,0,4]", expectedOutput: "7", isHidden: true },
      { input: "[1,2,3,4,5]", expectedOutput: "0", isHidden: true },
    ],
    visualizerTopic: "dp",
  },
  {
    number: 11,
    title: "Median of Two Sorted Arrays",
    slug: "median-of-two-sorted-arrays",
    difficulty: "Hard",
    topics: ["Arrays", "Binary Search", "Divide and Conquer"],
    acceptanceRate: "39.9%",
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return **the median** of the two sorted arrays.

The overall run time complexity should be \`O(log (m+n))\`.`,
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000", explanation: "Merged array = [1,2,3] and median is 2." },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000", explanation: "Merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5." },
    ],
    constraints: [
      "nums1.length == m",
      "nums2.length == n",
      "0 <= m <= 1000",
      "0 <= n <= 1000",
      "1 <= m + n <= 2000",
      "-10^6 <= nums1[i], nums2[i] <= 10^6",
    ],
    hints: [
      "We want to partition both arrays such that the left half and right half contain equal numbers of elements.",
      "Binary search on the smaller array for the optimal cut position in O(log(min(m, n))).",
    ],
    functionName: "findMedianSortedArrays",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function findMedianSortedArrays(nums1, nums2) {
  // Your solution here
}`,
      python: `class Solution:
    def findMedianSortedArrays(self, nums1: list[int], nums2: list[int]) -> float:
        # Your solution here
        pass`,
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // Your solution here
        return 0.0;
    }
}`,
      cpp: `#include <vector>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        // Your solution here
        return 0.0;
    }
};`,
    },
    testCases: [
      { input: "[1, 3]\n[2]", expectedOutput: "2", isHidden: false },
      { input: "[1, 2]\n[3, 4]", expectedOutput: "2.5", isHidden: false },
      { input: "[0, 0]\n[0, 0]", expectedOutput: "0", isHidden: true },
      { input: "[]\n[1]", expectedOutput: "1", isHidden: true },
    ],
    visualizerTopic: "binary-search",
  },
  {
    number: 12,
    title: "Word Ladder",
    slug: "word-ladder",
    difficulty: "Hard",
    topics: ["Hash Table", "String", "Breadth-First Search"],
    acceptanceRate: "39.1%",
    description: `A **transformation sequence** from word \`beginWord\` to word \`endWord\` using a dictionary \`wordList\` is a sequence of words \`beginWord -> s1 -> s2 -> ... -> sk\` such that:
- Every adjacent pair of words differs by a single letter.
- Every \`si\` for \`1 <= i <= k\` is in \`wordList\`. Note that \`beginWord\` does not need to be in \`wordList\`.
- \`sk == endWord\`

Given two words, \`beginWord\` and \`endWord\`, and a dictionary \`wordList\`, return *the **number of words** in the **shortest transformation sequence** from \`beginWord\` to \`endWord\`, or \`0\` if no such sequence exists.*`,
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: "5",
        explanation: 'One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.',
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: "0",
        explanation: 'The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.',
      },
    ],
    constraints: [
      "1 <= beginWord.length <= 10",
      "endWord.length == beginWord.length",
      "1 <= wordList.length <= 5000",
      "wordList[i].length == beginWord.length",
      "beginWord, endWord, and wordList[i] consist of lowercase English letters.",
      "beginWord != endWord",
      "All the words in wordList are unique.",
    ],
    hints: [
      "Model words as nodes in an unweighted graph where an edge connects words differing by 1 letter.",
      "Since edge weights are 1, Breadth-First Search (BFS) is guaranteed to find the shortest path.",
    ],
    functionName: "ladderLength",
    starterCode: {
      javascript: `/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
function ladderLength(beginWord, endWord, wordList) {
  // Your solution here
}`,
      python: `class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:
        # Your solution here
        pass`,
      java: `import java.util.*;

class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        // Your solution here
        return 0;
    }
}`,
      cpp: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        // Your solution here
        return 0;
    }
};`,
    },
    testCases: [
      {
        input: '"hit"\n"cog"\n["hot","dot","dog","lot","log","cog"]',
        expectedOutput: "5",
        isHidden: false,
      },
      {
        input: '"hit"\n"cog"\n["hot","dot","dog","lot","log"]',
        expectedOutput: "0",
        isHidden: false,
      },
      {
        input: '"a"\n"c"\n["a","b","c"]',
        expectedOutput: "2",
        isHidden: true,
      },
    ],
    visualizerTopic: "graph",
  },
  {
    number: 13,
    title: "Roman to Integer",
    slug: "roman-to-integer",
    difficulty: "Easy",
    topics: ["Math","String"],
    acceptanceRate: "59.1%",
    isPremium: false,
    description: "Solve the Roman to Integer algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "romanToInteger",
    starterCode: {
      javascript: 'function ' + "romanToInteger" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "romanToInteger" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "romanToInteger" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "romanToInteger" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 14,
    title: "Longest Common Prefix",
    slug: "longest-common-prefix",
    difficulty: "Easy",
    topics: ["String","Trie"],
    acceptanceRate: "42.3%",
    isPremium: false,
    description: "Solve the Longest Common Prefix algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "longestCommonPrefix",
    starterCode: {
      javascript: 'function ' + "longestCommonPrefix" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "longestCommonPrefix" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "longestCommonPrefix" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "longestCommonPrefix" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 15,
    title: "3Sum",
    slug: "3sum",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers","Sorting"],
    acceptanceRate: "34.2%",
    isPremium: false,
    description: "Solve the 3Sum algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "3sum",
    starterCode: {
      javascript: 'function ' + "3sum" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "3sum" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "3sum" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "3sum" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 16,
    title: "3Sum Closest",
    slug: "3sum-closest",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers","Sorting"],
    acceptanceRate: "46.1%",
    isPremium: false,
    description: "Solve the 3Sum Closest algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "3sumClosest",
    starterCode: {
      javascript: 'function ' + "3sumClosest" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "3sumClosest" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "3sumClosest" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "3sumClosest" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 17,
    title: "Letter Combinations of a Phone Number",
    slug: "letter-combinations-of-a-phone-number",
    difficulty: "Medium",
    topics: ["Hash Table","String","Backtracking"],
    acceptanceRate: "59.8%",
    isPremium: false,
    description: "Solve the Letter Combinations of a Phone Number algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "letterCombinationsOfAPhoneNumber",
    starterCode: {
      javascript: 'function ' + "letterCombinationsOfAPhoneNumber" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "letterCombinationsOfAPhoneNumber" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "letterCombinationsOfAPhoneNumber" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "letterCombinationsOfAPhoneNumber" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 18,
    title: "4Sum",
    slug: "4sum",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers","Sorting"],
    acceptanceRate: "36.5%",
    isPremium: false,
    description: "Solve the 4Sum algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "4sum",
    starterCode: {
      javascript: 'function ' + "4sum" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "4sum" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "4sum" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "4sum" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 19,
    title: "Remove Nth Node From End of List",
    slug: "remove-nth-node-from-end-of-list",
    difficulty: "Medium",
    topics: ["Linked List","Two Pointers"],
    acceptanceRate: "44.8%",
    isPremium: false,
    description: "Solve the Remove Nth Node From End of List algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "removeNthNodeFromEndOfList",
    starterCode: {
      javascript: 'function ' + "removeNthNodeFromEndOfList" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "removeNthNodeFromEndOfList" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "removeNthNodeFromEndOfList" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "removeNthNodeFromEndOfList" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 20,
    title: "Valid Parentheses II",
    slug: "valid-parentheses-ii",
    difficulty: "Easy",
    topics: ["String","Stack"],
    acceptanceRate: "40.6%",
    isPremium: false,
    description: "Solve the Valid Parentheses II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "validParenthesesIi",
    starterCode: {
      javascript: 'function ' + "validParenthesesIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "validParenthesesIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "validParenthesesIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "validParenthesesIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 21,
    title: "Merge k Sorted Lists",
    slug: "merge-k-sorted-lists",
    difficulty: "Hard",
    topics: ["Linked List","Divide and Conquer","Heap"],
    acceptanceRate: "51.8%",
    isPremium: true,
    description: "Solve the Merge k Sorted Lists algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "mergeKSortedLists",
    starterCode: {
      javascript: 'function ' + "mergeKSortedLists" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "mergeKSortedLists" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "mergeKSortedLists" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "mergeKSortedLists" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 22,
    title: "Swap Nodes in Pairs",
    slug: "swap-nodes-in-pairs",
    difficulty: "Medium",
    topics: ["Linked List","Recursion"],
    acceptanceRate: "63.9%",
    isPremium: false,
    description: "Solve the Swap Nodes in Pairs algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "swapNodesInPairs",
    starterCode: {
      javascript: 'function ' + "swapNodesInPairs" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "swapNodesInPairs" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "swapNodesInPairs" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "swapNodesInPairs" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 23,
    title: "Reverse Nodes in k-Group",
    slug: "reverse-nodes-in-k-group",
    difficulty: "Hard",
    topics: ["Linked List","Recursion"],
    acceptanceRate: "58.2%",
    isPremium: true,
    description: "Solve the Reverse Nodes in k-Group algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "reverseNodesInKGroup",
    starterCode: {
      javascript: 'function ' + "reverseNodesInKGroup" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "reverseNodesInKGroup" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "reverseNodesInKGroup" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "reverseNodesInKGroup" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 24,
    title: "Remove Duplicates from Sorted Array",
    slug: "remove-duplicates-from-sorted-array",
    difficulty: "Easy",
    topics: ["Arrays","Two Pointers"],
    acceptanceRate: "56.3%",
    isPremium: false,
    description: "Solve the Remove Duplicates from Sorted Array algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "removeDuplicatesFromSortedArray",
    starterCode: {
      javascript: 'function ' + "removeDuplicatesFromSortedArray" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "removeDuplicatesFromSortedArray" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "removeDuplicatesFromSortedArray" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "removeDuplicatesFromSortedArray" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 25,
    title: "Implement strStr()",
    slug: "implement-strstr",
    difficulty: "Easy",
    topics: ["Two Pointers","String"],
    acceptanceRate: "41.2%",
    isPremium: false,
    description: "Solve the Implement strStr() algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "implementStrstr",
    starterCode: {
      javascript: 'function ' + "implementStrstr" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "implementStrstr" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "implementStrstr" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "implementStrstr" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 26,
    title: "Divide Two Integers",
    slug: "divide-two-integers",
    difficulty: "Medium",
    topics: ["Math","Bit Manipulation"],
    acceptanceRate: "17.6%",
    isPremium: true,
    description: "Solve the Divide Two Integers algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "divideTwoIntegers",
    starterCode: {
      javascript: 'function ' + "divideTwoIntegers" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "divideTwoIntegers" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "divideTwoIntegers" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "divideTwoIntegers" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 27,
    title: "Substring with Concatenation of All Words",
    slug: "substring-with-concatenation-of-all-words",
    difficulty: "Hard",
    topics: ["Hash Table","String","Sliding Window"],
    acceptanceRate: "32.1%",
    isPremium: true,
    description: "Solve the Substring with Concatenation of All Words algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "substringWithConcatenationOfAllWords",
    starterCode: {
      javascript: 'function ' + "substringWithConcatenationOfAllWords" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "substringWithConcatenationOfAllWords" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "substringWithConcatenationOfAllWords" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "substringWithConcatenationOfAllWords" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 28,
    title: "Next Permutation",
    slug: "next-permutation",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers"],
    acceptanceRate: "39.8%",
    isPremium: false,
    description: "Solve the Next Permutation algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "nextPermutation",
    starterCode: {
      javascript: 'function ' + "nextPermutation" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "nextPermutation" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "nextPermutation" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "nextPermutation" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 29,
    title: "Longest Valid Parentheses",
    slug: "longest-valid-parentheses",
    difficulty: "Hard",
    topics: ["String","Dynamic Programming","Stack"],
    acceptanceRate: "34.5%",
    isPremium: true,
    description: "Solve the Longest Valid Parentheses algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "longestValidParentheses",
    starterCode: {
      javascript: 'function ' + "longestValidParentheses" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "longestValidParentheses" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "longestValidParentheses" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "longestValidParentheses" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 30,
    title: "Search in Rotated Sorted Array",
    slug: "search-in-rotated-sorted-array",
    difficulty: "Medium",
    topics: ["Arrays","Binary Search"],
    acceptanceRate: "40.7%",
    isPremium: false,
    description: "Solve the Search in Rotated Sorted Array algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "searchInRotatedSortedArray",
    starterCode: {
      javascript: 'function ' + "searchInRotatedSortedArray" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "searchInRotatedSortedArray" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "searchInRotatedSortedArray" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "searchInRotatedSortedArray" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 31,
    title: "Find First and Last Position of Element",
    slug: "find-first-and-last-position-of-element",
    difficulty: "Medium",
    topics: ["Arrays","Binary Search"],
    acceptanceRate: "44.1%",
    isPremium: false,
    description: "Solve the Find First and Last Position of Element algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "findFirstAndLastPositionOfElement",
    starterCode: {
      javascript: 'function ' + "findFirstAndLastPositionOfElement" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "findFirstAndLastPositionOfElement" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "findFirstAndLastPositionOfElement" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "findFirstAndLastPositionOfElement" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 32,
    title: "Search Insert Position",
    slug: "search-insert-position",
    difficulty: "Easy",
    topics: ["Arrays","Binary Search"],
    acceptanceRate: "46.2%",
    isPremium: false,
    description: "Solve the Search Insert Position algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "searchInsertPosition",
    starterCode: {
      javascript: 'function ' + "searchInsertPosition" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "searchInsertPosition" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "searchInsertPosition" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "searchInsertPosition" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 33,
    title: "Valid Sudoku",
    slug: "valid-sudoku",
    difficulty: "Medium",
    topics: ["Arrays","Hash Table","Matrix"],
    acceptanceRate: "60.1%",
    isPremium: false,
    description: "Solve the Valid Sudoku algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "validSudoku",
    starterCode: {
      javascript: 'function ' + "validSudoku" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "validSudoku" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "validSudoku" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "validSudoku" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 34,
    title: "Sudoku Solver",
    slug: "sudoku-solver",
    difficulty: "Hard",
    topics: ["Arrays","Hash Table","Backtracking","Matrix"],
    acceptanceRate: "61.4%",
    isPremium: true,
    description: "Solve the Sudoku Solver algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "sudokuSolver",
    starterCode: {
      javascript: 'function ' + "sudokuSolver" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "sudokuSolver" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "sudokuSolver" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "sudokuSolver" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 35,
    title: "Combination Sum",
    slug: "combination-sum",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking"],
    acceptanceRate: "71.2%",
    isPremium: false,
    description: "Solve the Combination Sum algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "combinationSum",
    starterCode: {
      javascript: 'function ' + "combinationSum" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "combinationSum" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "combinationSum" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "combinationSum" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 36,
    title: "Combination Sum II",
    slug: "combination-sum-ii",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking"],
    acceptanceRate: "55.3%",
    isPremium: false,
    description: "Solve the Combination Sum II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "combinationSumIi",
    starterCode: {
      javascript: 'function ' + "combinationSumIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "combinationSumIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "combinationSumIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "combinationSumIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 37,
    title: "First Missing Positive",
    slug: "first-missing-positive",
    difficulty: "Hard",
    topics: ["Arrays","Hash Table"],
    acceptanceRate: "38.2%",
    isPremium: true,
    description: "Solve the First Missing Positive algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "firstMissingPositive",
    starterCode: {
      javascript: 'function ' + "firstMissingPositive" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "firstMissingPositive" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "firstMissingPositive" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "firstMissingPositive" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 38,
    title: "Trapping Rain Water II",
    slug: "trapping-rain-water-ii",
    difficulty: "Hard",
    topics: ["Breadth-First Search","Heap","Matrix"],
    acceptanceRate: "48.9%",
    isPremium: true,
    description: "Solve the Trapping Rain Water II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "trappingRainWaterIi",
    starterCode: {
      javascript: 'function ' + "trappingRainWaterIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "trappingRainWaterIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "trappingRainWaterIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "trappingRainWaterIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 39,
    title: "Multiply Strings",
    slug: "multiply-strings",
    difficulty: "Medium",
    topics: ["Math","String","Simulation"],
    acceptanceRate: "40.5%",
    isPremium: false,
    description: "Solve the Multiply Strings algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "multiplyStrings",
    starterCode: {
      javascript: 'function ' + "multiplyStrings" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "multiplyStrings" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "multiplyStrings" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "multiplyStrings" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 40,
    title: "Wildcard Matching",
    slug: "wildcard-matching",
    difficulty: "Hard",
    topics: ["String","Dynamic Programming","Greedy"],
    acceptanceRate: "28.4%",
    isPremium: true,
    description: "Solve the Wildcard Matching algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "wildcardMatching",
    starterCode: {
      javascript: 'function ' + "wildcardMatching" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "wildcardMatching" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "wildcardMatching" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "wildcardMatching" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 41,
    title: "Jump Game II",
    slug: "jump-game-ii",
    difficulty: "Medium",
    topics: ["Arrays","Dynamic Programming","Greedy"],
    acceptanceRate: "40.6%",
    isPremium: false,
    description: "Solve the Jump Game II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "jumpGameIi",
    starterCode: {
      javascript: 'function ' + "jumpGameIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "jumpGameIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "jumpGameIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "jumpGameIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 42,
    title: "Permutations",
    slug: "permutations",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking"],
    acceptanceRate: "77.8%",
    isPremium: false,
    description: "Solve the Permutations algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "permutations",
    starterCode: {
      javascript: 'function ' + "permutations" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "permutations" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "permutations" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "permutations" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 43,
    title: "Permutations II",
    slug: "permutations-ii",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking"],
    acceptanceRate: "59.2%",
    isPremium: false,
    description: "Solve the Permutations II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "permutationsIi",
    starterCode: {
      javascript: 'function ' + "permutationsIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "permutationsIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "permutationsIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "permutationsIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 44,
    title: "Rotate Image",
    slug: "rotate-image",
    difficulty: "Medium",
    topics: ["Arrays","Math","Matrix"],
    acceptanceRate: "73.9%",
    isPremium: false,
    description: "Solve the Rotate Image algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "rotateImage",
    starterCode: {
      javascript: 'function ' + "rotateImage" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "rotateImage" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "rotateImage" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "rotateImage" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 45,
    title: "Group Anagrams",
    slug: "group-anagrams",
    difficulty: "Medium",
    topics: ["Arrays","Hash Table","String","Sorting"],
    acceptanceRate: "68.4%",
    isPremium: false,
    description: "Solve the Group Anagrams algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "groupAnagrams",
    starterCode: {
      javascript: 'function ' + "groupAnagrams" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "groupAnagrams" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "groupAnagrams" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "groupAnagrams" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 46,
    title: "Pow(x, n)",
    slug: "powx-n",
    difficulty: "Medium",
    topics: ["Math","Recursion"],
    acceptanceRate: "35.1%",
    isPremium: false,
    description: "Solve the Pow(x, n) algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "powxN",
    starterCode: {
      javascript: 'function ' + "powxN" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "powxN" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "powxN" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "powxN" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 47,
    title: "N-Queens",
    slug: "n-queens",
    difficulty: "Hard",
    topics: ["Arrays","Backtracking"],
    acceptanceRate: "67.8%",
    isPremium: true,
    description: "Solve the N-Queens algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "nQueens",
    starterCode: {
      javascript: 'function ' + "nQueens" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "nQueens" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "nQueens" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "nQueens" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 48,
    title: "N-Queens II",
    slug: "n-queens-ii",
    difficulty: "Hard",
    topics: ["Backtracking"],
    acceptanceRate: "73.4%",
    isPremium: true,
    description: "Solve the N-Queens II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "nQueensIi",
    starterCode: {
      javascript: 'function ' + "nQueensIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "nQueensIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "nQueensIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "nQueensIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 49,
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "Medium",
    topics: ["Arrays","Divide and Conquer","Dynamic Programming"],
    acceptanceRate: "51.0%",
    isPremium: false,
    description: "Solve the Maximum Subarray algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "maximumSubarray",
    starterCode: {
      javascript: 'function ' + "maximumSubarray" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "maximumSubarray" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "maximumSubarray" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "maximumSubarray" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 50,
    title: "Spiral Matrix",
    slug: "spiral-matrix",
    difficulty: "Medium",
    topics: ["Arrays","Matrix","Simulation"],
    acceptanceRate: "49.2%",
    isPremium: false,
    description: "Solve the Spiral Matrix algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "spiralMatrix",
    starterCode: {
      javascript: 'function ' + "spiralMatrix" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "spiralMatrix" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "spiralMatrix" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "spiralMatrix" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 51,
    title: "Jump Game",
    slug: "jump-game",
    difficulty: "Medium",
    topics: ["Arrays","Dynamic Programming","Greedy"],
    acceptanceRate: "38.9%",
    isPremium: false,
    description: "Solve the Jump Game algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "jumpGame",
    starterCode: {
      javascript: 'function ' + "jumpGame" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "jumpGame" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "jumpGame" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "jumpGame" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 52,
    title: "Merge Intervals",
    slug: "merge-intervals",
    difficulty: "Medium",
    topics: ["Arrays","Sorting"],
    acceptanceRate: "47.5%",
    isPremium: false,
    description: "Solve the Merge Intervals algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "mergeIntervals",
    starterCode: {
      javascript: 'function ' + "mergeIntervals" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "mergeIntervals" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "mergeIntervals" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "mergeIntervals" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 53,
    title: "Insert Interval",
    slug: "insert-interval",
    difficulty: "Medium",
    topics: ["Arrays"],
    acceptanceRate: "41.3%",
    isPremium: false,
    description: "Solve the Insert Interval algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "insertInterval",
    starterCode: {
      javascript: 'function ' + "insertInterval" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "insertInterval" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "insertInterval" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "insertInterval" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 54,
    title: "Length of Last Word",
    slug: "length-of-last-word",
    difficulty: "Easy",
    topics: ["String"],
    acceptanceRate: "50.2%",
    isPremium: false,
    description: "Solve the Length of Last Word algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "lengthOfLastWord",
    starterCode: {
      javascript: 'function ' + "lengthOfLastWord" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "lengthOfLastWord" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "lengthOfLastWord" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "lengthOfLastWord" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 55,
    title: "Spiral Matrix II",
    slug: "spiral-matrix-ii",
    difficulty: "Medium",
    topics: ["Arrays","Matrix","Simulation"],
    acceptanceRate: "71.0%",
    isPremium: false,
    description: "Solve the Spiral Matrix II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "spiralMatrixIi",
    starterCode: {
      javascript: 'function ' + "spiralMatrixIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "spiralMatrixIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "spiralMatrixIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "spiralMatrixIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 56,
    title: "Permutation Sequence",
    slug: "permutation-sequence",
    difficulty: "Hard",
    topics: ["Math","Recursion"],
    acceptanceRate: "46.7%",
    isPremium: true,
    description: "Solve the Permutation Sequence algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "permutationSequence",
    starterCode: {
      javascript: 'function ' + "permutationSequence" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "permutationSequence" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "permutationSequence" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "permutationSequence" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 57,
    title: "Rotate List",
    slug: "rotate-list",
    difficulty: "Medium",
    topics: ["Linked List","Two Pointers"],
    acceptanceRate: "38.1%",
    isPremium: false,
    description: "Solve the Rotate List algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "rotateList",
    starterCode: {
      javascript: 'function ' + "rotateList" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "rotateList" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "rotateList" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "rotateList" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 58,
    title: "Unique Paths",
    slug: "unique-paths",
    difficulty: "Medium",
    topics: ["Math","Dynamic Programming","Combinatorics"],
    acceptanceRate: "64.2%",
    isPremium: false,
    description: "Solve the Unique Paths algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "uniquePaths",
    starterCode: {
      javascript: 'function ' + "uniquePaths" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "uniquePaths" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "uniquePaths" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "uniquePaths" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 59,
    title: "Unique Paths II",
    slug: "unique-paths-ii",
    difficulty: "Medium",
    topics: ["Arrays","Dynamic Programming","Matrix"],
    acceptanceRate: "41.7%",
    isPremium: false,
    description: "Solve the Unique Paths II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "uniquePathsIi",
    starterCode: {
      javascript: 'function ' + "uniquePathsIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "uniquePathsIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "uniquePathsIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "uniquePathsIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 60,
    title: "Minimum Path Sum",
    slug: "minimum-path-sum",
    difficulty: "Medium",
    topics: ["Arrays","Dynamic Programming","Matrix"],
    acceptanceRate: "63.8%",
    isPremium: false,
    description: "Solve the Minimum Path Sum algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "minimumPathSum",
    starterCode: {
      javascript: 'function ' + "minimumPathSum" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "minimumPathSum" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "minimumPathSum" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "minimumPathSum" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 61,
    title: "Valid Number",
    slug: "valid-number",
    difficulty: "Hard",
    topics: ["String"],
    acceptanceRate: "19.4%",
    isPremium: true,
    description: "Solve the Valid Number algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "validNumber",
    starterCode: {
      javascript: 'function ' + "validNumber" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "validNumber" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "validNumber" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "validNumber" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 62,
    title: "Plus One",
    slug: "plus-one",
    difficulty: "Easy",
    topics: ["Arrays","Math"],
    acceptanceRate: "45.8%",
    isPremium: false,
    description: "Solve the Plus One algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "plusOne",
    starterCode: {
      javascript: 'function ' + "plusOne" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "plusOne" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "plusOne" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "plusOne" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 63,
    title: "Add Binary",
    slug: "add-binary",
    difficulty: "Easy",
    topics: ["Math","String","Bit Manipulation","Simulation"],
    acceptanceRate: "53.6%",
    isPremium: false,
    description: "Solve the Add Binary algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "addBinary",
    starterCode: {
      javascript: 'function ' + "addBinary" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "addBinary" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "addBinary" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "addBinary" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 64,
    title: "Text Justification",
    slug: "text-justification",
    difficulty: "Hard",
    topics: ["Arrays","String","Simulation"],
    acceptanceRate: "43.2%",
    isPremium: true,
    description: "Solve the Text Justification algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "textJustification",
    starterCode: {
      javascript: 'function ' + "textJustification" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "textJustification" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "textJustification" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "textJustification" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 65,
    title: "Sqrt(x)",
    slug: "sqrtx",
    difficulty: "Easy",
    topics: ["Math","Binary Search"],
    acceptanceRate: "38.7%",
    isPremium: false,
    description: "Solve the Sqrt(x) algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "sqrtx",
    starterCode: {
      javascript: 'function ' + "sqrtx" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "sqrtx" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "sqrtx" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "sqrtx" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 66,
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "Easy",
    topics: ["Math","Dynamic Programming","Memoization"],
    acceptanceRate: "53.1%",
    isPremium: false,
    description: "Solve the Climbing Stairs algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "climbingStairs",
    starterCode: {
      javascript: 'function ' + "climbingStairs" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "climbingStairs" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "climbingStairs" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "climbingStairs" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 67,
    title: "Simplify Path",
    slug: "simplify-path",
    difficulty: "Medium",
    topics: ["String","Stack"],
    acceptanceRate: "43.1%",
    isPremium: false,
    description: "Solve the Simplify Path algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "simplifyPath",
    starterCode: {
      javascript: 'function ' + "simplifyPath" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "simplifyPath" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "simplifyPath" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "simplifyPath" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 68,
    title: "Edit Distance",
    slug: "edit-distance",
    difficulty: "Medium",
    topics: ["String","Dynamic Programming"],
    acceptanceRate: "56.3%",
    isPremium: false,
    description: "Solve the Edit Distance algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "editDistance",
    starterCode: {
      javascript: 'function ' + "editDistance" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "editDistance" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "editDistance" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "editDistance" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 69,
    title: "Set Matrix Zeroes",
    slug: "set-matrix-zeroes",
    difficulty: "Medium",
    topics: ["Arrays","Hash Table","Matrix"],
    acceptanceRate: "55.6%",
    isPremium: false,
    description: "Solve the Set Matrix Zeroes algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "setMatrixZeroes",
    starterCode: {
      javascript: 'function ' + "setMatrixZeroes" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "setMatrixZeroes" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "setMatrixZeroes" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "setMatrixZeroes" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 70,
    title: "Search a 2D Matrix",
    slug: "search-a-2d-matrix",
    difficulty: "Medium",
    topics: ["Arrays","Binary Search","Matrix"],
    acceptanceRate: "50.1%",
    isPremium: false,
    description: "Solve the Search a 2D Matrix algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "searchA-2dMatrix",
    starterCode: {
      javascript: 'function ' + "searchA-2dMatrix" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "searchA-2dMatrix" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "searchA-2dMatrix" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "searchA-2dMatrix" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 71,
    title: "Sort Colors",
    slug: "sort-colors",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers","Sorting"],
    acceptanceRate: "61.7%",
    isPremium: false,
    description: "Solve the Sort Colors algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "sortColors",
    starterCode: {
      javascript: 'function ' + "sortColors" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "sortColors" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "sortColors" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "sortColors" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 72,
    title: "Minimum Window Substring",
    slug: "minimum-window-substring",
    difficulty: "Hard",
    topics: ["Hash Table","String","Sliding Window"],
    acceptanceRate: "42.9%",
    isPremium: true,
    description: "Solve the Minimum Window Substring algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "minimumWindowSubstring",
    starterCode: {
      javascript: 'function ' + "minimumWindowSubstring" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "minimumWindowSubstring" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "minimumWindowSubstring" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "minimumWindowSubstring" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 73,
    title: "Combinations",
    slug: "combinations",
    difficulty: "Medium",
    topics: ["Backtracking"],
    acceptanceRate: "70.3%",
    isPremium: false,
    description: "Solve the Combinations algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "combinations",
    starterCode: {
      javascript: 'function ' + "combinations" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "combinations" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "combinations" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "combinations" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 74,
    title: "Subsets",
    slug: "subsets",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking","Bit Manipulation"],
    acceptanceRate: "77.4%",
    isPremium: false,
    description: "Solve the Subsets algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "subsets",
    starterCode: {
      javascript: 'function ' + "subsets" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "subsets" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "subsets" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "subsets" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 75,
    title: "Word Search",
    slug: "word-search",
    difficulty: "Medium",
    topics: ["Arrays","String","Backtracking","Matrix"],
    acceptanceRate: "42.1%",
    isPremium: false,
    description: "Solve the Word Search algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "wordSearch",
    starterCode: {
      javascript: 'function ' + "wordSearch" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "wordSearch" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "wordSearch" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "wordSearch" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 76,
    title: "Remove Duplicates from Sorted Array II",
    slug: "remove-duplicates-from-sorted-array-ii",
    difficulty: "Medium",
    topics: ["Arrays","Two Pointers"],
    acceptanceRate: "57.8%",
    isPremium: false,
    description: "Solve the Remove Duplicates from Sorted Array II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "removeDuplicatesFromSortedArrayIi",
    starterCode: {
      javascript: 'function ' + "removeDuplicatesFromSortedArrayIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "removeDuplicatesFromSortedArrayIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "removeDuplicatesFromSortedArrayIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "removeDuplicatesFromSortedArrayIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 77,
    title: "Search in Rotated Sorted Array II",
    slug: "search-in-rotated-sorted-array-ii",
    difficulty: "Medium",
    topics: ["Arrays","Binary Search"],
    acceptanceRate: "37.6%",
    isPremium: false,
    description: "Solve the Search in Rotated Sorted Array II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "searchInRotatedSortedArrayIi",
    starterCode: {
      javascript: 'function ' + "searchInRotatedSortedArrayIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "searchInRotatedSortedArrayIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "searchInRotatedSortedArrayIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "searchInRotatedSortedArrayIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 78,
    title: "Remove Duplicates from Sorted List",
    slug: "remove-duplicates-from-sorted-list",
    difficulty: "Easy",
    topics: ["Linked List"],
    acceptanceRate: "52.7%",
    isPremium: false,
    description: "Solve the Remove Duplicates from Sorted List algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "removeDuplicatesFromSortedList",
    starterCode: {
      javascript: 'function ' + "removeDuplicatesFromSortedList" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "removeDuplicatesFromSortedList" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "removeDuplicatesFromSortedList" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "removeDuplicatesFromSortedList" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 79,
    title: "Remove Duplicates from Sorted List II",
    slug: "remove-duplicates-from-sorted-list-ii",
    difficulty: "Medium",
    topics: ["Linked List","Two Pointers"],
    acceptanceRate: "47.5%",
    isPremium: false,
    description: "Solve the Remove Duplicates from Sorted List II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "removeDuplicatesFromSortedListIi",
    starterCode: {
      javascript: 'function ' + "removeDuplicatesFromSortedListIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "removeDuplicatesFromSortedListIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "removeDuplicatesFromSortedListIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "removeDuplicatesFromSortedListIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 80,
    title: "Largest Rectangle in Histogram",
    slug: "largest-rectangle-in-histogram",
    difficulty: "Hard",
    topics: ["Arrays","Stack","Monotonic Stack"],
    acceptanceRate: "44.8%",
    isPremium: true,
    description: "Solve the Largest Rectangle in Histogram algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "largestRectangleInHistogram",
    starterCode: {
      javascript: 'function ' + "largestRectangleInHistogram" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "largestRectangleInHistogram" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "largestRectangleInHistogram" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "largestRectangleInHistogram" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 81,
    title: "Maximal Rectangle",
    slug: "maximal-rectangle",
    difficulty: "Hard",
    topics: ["Arrays","Dynamic Programming","Stack","Matrix"],
    acceptanceRate: "47.1%",
    isPremium: true,
    description: "Solve the Maximal Rectangle algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "maximalRectangle",
    starterCode: {
      javascript: 'function ' + "maximalRectangle" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "maximalRectangle" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "maximalRectangle" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "maximalRectangle" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 82,
    title: "Partition List",
    slug: "partition-list",
    difficulty: "Medium",
    topics: ["Linked List","Two Pointers"],
    acceptanceRate: "56.4%",
    isPremium: false,
    description: "Solve the Partition List algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "partitionList",
    starterCode: {
      javascript: 'function ' + "partitionList" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "partitionList" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "partitionList" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "partitionList" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 83,
    title: "Scramble String",
    slug: "scramble-string",
    difficulty: "Hard",
    topics: ["String","Dynamic Programming","Recursion"],
    acceptanceRate: "40.6%",
    isPremium: true,
    description: "Solve the Scramble String algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "scrambleString",
    starterCode: {
      javascript: 'function ' + "scrambleString" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "scrambleString" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "scrambleString" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "scrambleString" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 84,
    title: "Merge Sorted Array",
    slug: "merge-sorted-array",
    difficulty: "Easy",
    topics: ["Arrays","Two Pointers","Sorting"],
    acceptanceRate: "49.8%",
    isPremium: false,
    description: "Solve the Merge Sorted Array algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "mergeSortedArray",
    starterCode: {
      javascript: 'function ' + "mergeSortedArray" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "mergeSortedArray" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "mergeSortedArray" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "mergeSortedArray" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 85,
    title: "Gray Code",
    slug: "gray-code",
    difficulty: "Medium",
    topics: ["Math","Backtracking","Bit Manipulation"],
    acceptanceRate: "59.3%",
    isPremium: false,
    description: "Solve the Gray Code algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "grayCode",
    starterCode: {
      javascript: 'function ' + "grayCode" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "grayCode" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "grayCode" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "grayCode" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 86,
    title: "Subsets II",
    slug: "subsets-ii",
    difficulty: "Medium",
    topics: ["Arrays","Backtracking","Bit Manipulation"],
    acceptanceRate: "57.9%",
    isPremium: false,
    description: "Solve the Subsets II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "subsetsIi",
    starterCode: {
      javascript: 'function ' + "subsetsIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "subsetsIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "subsetsIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "subsetsIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 87,
    title: "Decode Ways",
    slug: "decode-ways",
    difficulty: "Medium",
    topics: ["String","Dynamic Programming"],
    acceptanceRate: "34.8%",
    isPremium: false,
    description: "Solve the Decode Ways algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "decodeWays",
    starterCode: {
      javascript: 'function ' + "decodeWays" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "decodeWays" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "decodeWays" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "decodeWays" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 88,
    title: "Reverse Linked List II",
    slug: "reverse-linked-list-ii",
    difficulty: "Medium",
    topics: ["Linked List"],
    acceptanceRate: "47.9%",
    isPremium: false,
    description: "Solve the Reverse Linked List II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "reverseLinkedListIi",
    starterCode: {
      javascript: 'function ' + "reverseLinkedListIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "reverseLinkedListIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "reverseLinkedListIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "reverseLinkedListIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 89,
    title: "Restore IP Addresses",
    slug: "restore-ip-addresses",
    difficulty: "Medium",
    topics: ["String","Backtracking"],
    acceptanceRate: "49.7%",
    isPremium: false,
    description: "Solve the Restore IP Addresses algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "restoreIpAddresses",
    starterCode: {
      javascript: 'function ' + "restoreIpAddresses" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "restoreIpAddresses" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "restoreIpAddresses" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "restoreIpAddresses" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 90,
    title: "Binary Tree Inorder Traversal",
    slug: "binary-tree-inorder-traversal",
    difficulty: "Easy",
    topics: ["Stack","Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "76.4%",
    isPremium: false,
    description: "Solve the Binary Tree Inorder Traversal algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "binaryTreeInorderTraversal",
    starterCode: {
      javascript: 'function ' + "binaryTreeInorderTraversal" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "binaryTreeInorderTraversal" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "binaryTreeInorderTraversal" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "binaryTreeInorderTraversal" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 91,
    title: "Unique Binary Search Trees II",
    slug: "unique-binary-search-trees-ii",
    difficulty: "Medium",
    topics: ["Dynamic Programming","Backtracking","Tree","Binary Tree"],
    acceptanceRate: "55.2%",
    isPremium: false,
    description: "Solve the Unique Binary Search Trees II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "uniqueBinarySearchTreesIi",
    starterCode: {
      javascript: 'function ' + "uniqueBinarySearchTreesIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "uniqueBinarySearchTreesIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "uniqueBinarySearchTreesIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "uniqueBinarySearchTreesIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 92,
    title: "Unique Binary Search Trees",
    slug: "unique-binary-search-trees",
    difficulty: "Medium",
    topics: ["Math","Dynamic Programming","Tree","Binary Tree"],
    acceptanceRate: "61.3%",
    isPremium: false,
    description: "Solve the Unique Binary Search Trees algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "uniqueBinarySearchTrees",
    starterCode: {
      javascript: 'function ' + "uniqueBinarySearchTrees" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "uniqueBinarySearchTrees" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "uniqueBinarySearchTrees" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "uniqueBinarySearchTrees" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 93,
    title: "Interleaving String",
    slug: "interleaving-string",
    difficulty: "Medium",
    topics: ["String","Dynamic Programming"],
    acceptanceRate: "39.8%",
    isPremium: false,
    description: "Solve the Interleaving String algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "interleavingString",
    starterCode: {
      javascript: 'function ' + "interleavingString" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "interleavingString" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "interleavingString" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "interleavingString" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 94,
    title: "Validate Binary Search Tree",
    slug: "validate-binary-search-tree",
    difficulty: "Medium",
    topics: ["Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "33.2%",
    isPremium: false,
    description: "Solve the Validate Binary Search Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "validateBinarySearchTree",
    starterCode: {
      javascript: 'function ' + "validateBinarySearchTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "validateBinarySearchTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "validateBinarySearchTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "validateBinarySearchTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 95,
    title: "Recover Binary Search Tree",
    slug: "recover-binary-search-tree",
    difficulty: "Medium",
    topics: ["Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "53.6%",
    isPremium: false,
    description: "Solve the Recover Binary Search Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "recoverBinarySearchTree",
    starterCode: {
      javascript: 'function ' + "recoverBinarySearchTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "recoverBinarySearchTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "recoverBinarySearchTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "recoverBinarySearchTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 96,
    title: "Same Tree",
    slug: "same-tree",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "61.7%",
    isPremium: false,
    description: "Solve the Same Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "sameTree",
    starterCode: {
      javascript: 'function ' + "sameTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "sameTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "sameTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "sameTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 97,
    title: "Symmetric Tree",
    slug: "symmetric-tree",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Breadth-First Search"],
    acceptanceRate: "56.8%",
    isPremium: false,
    description: "Solve the Symmetric Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "symmetricTree",
    starterCode: {
      javascript: 'function ' + "symmetricTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "symmetricTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "symmetricTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "symmetricTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 98,
    title: "Binary Tree Level Order Traversal",
    slug: "binary-tree-level-order-traversal",
    difficulty: "Medium",
    topics: ["Tree","Breadth-First Search","Binary Tree"],
    acceptanceRate: "67.2%",
    isPremium: false,
    description: "Solve the Binary Tree Level Order Traversal algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "binaryTreeLevelOrderTraversal",
    starterCode: {
      javascript: 'function ' + "binaryTreeLevelOrderTraversal" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "binaryTreeLevelOrderTraversal" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "binaryTreeLevelOrderTraversal" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "binaryTreeLevelOrderTraversal" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 99,
    title: "Binary Tree Zigzag Level Order Traversal",
    slug: "binary-tree-zigzag-level-order-traversal",
    difficulty: "Medium",
    topics: ["Tree","Breadth-First Search","Binary Tree"],
    acceptanceRate: "59.4%",
    isPremium: false,
    description: "Solve the Binary Tree Zigzag Level Order Traversal algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "binaryTreeZigzagLevelOrderTraversal",
    starterCode: {
      javascript: 'function ' + "binaryTreeZigzagLevelOrderTraversal" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "binaryTreeZigzagLevelOrderTraversal" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "binaryTreeZigzagLevelOrderTraversal" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "binaryTreeZigzagLevelOrderTraversal" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 100,
    title: "Maximum Depth of Binary Tree",
    slug: "maximum-depth-of-binary-tree",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "75.9%",
    isPremium: false,
    description: "Solve the Maximum Depth of Binary Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "maximumDepthOfBinaryTree",
    starterCode: {
      javascript: 'function ' + "maximumDepthOfBinaryTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "maximumDepthOfBinaryTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "maximumDepthOfBinaryTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "maximumDepthOfBinaryTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 101,
    title: "Construct Binary Tree from Preorder and Inorder Traversal",
    slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
    difficulty: "Medium",
    topics: ["Arrays","Hash Table","Divide and Conquer","Tree"],
    acceptanceRate: "64.1%",
    isPremium: false,
    description: "Solve the Construct Binary Tree from Preorder and Inorder Traversal algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "constructBinaryTreeFromPreorderAndInorderTraversal",
    starterCode: {
      javascript: 'function ' + "constructBinaryTreeFromPreorderAndInorderTraversal" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "constructBinaryTreeFromPreorderAndInorderTraversal" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "constructBinaryTreeFromPreorderAndInorderTraversal" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "constructBinaryTreeFromPreorderAndInorderTraversal" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 102,
    title: "Construct Binary Tree from Inorder and Postorder Traversal",
    slug: "construct-binary-tree-from-inorder-and-postorder-traversal",
    difficulty: "Medium",
    topics: ["Arrays","Hash Table","Divide and Conquer","Tree"],
    acceptanceRate: "62.0%",
    isPremium: false,
    description: "Solve the Construct Binary Tree from Inorder and Postorder Traversal algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "constructBinaryTreeFromInorderAndPostorderTraversal",
    starterCode: {
      javascript: 'function ' + "constructBinaryTreeFromInorderAndPostorderTraversal" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "constructBinaryTreeFromInorderAndPostorderTraversal" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "constructBinaryTreeFromInorderAndPostorderTraversal" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "constructBinaryTreeFromInorderAndPostorderTraversal" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 103,
    title: "Binary Tree Level Order Traversal II",
    slug: "binary-tree-level-order-traversal-ii",
    difficulty: "Medium",
    topics: ["Tree","Breadth-First Search","Binary Tree"],
    acceptanceRate: "64.3%",
    isPremium: false,
    description: "Solve the Binary Tree Level Order Traversal II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "binaryTreeLevelOrderTraversalIi",
    starterCode: {
      javascript: 'function ' + "binaryTreeLevelOrderTraversalIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "binaryTreeLevelOrderTraversalIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "binaryTreeLevelOrderTraversalIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "binaryTreeLevelOrderTraversalIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 104,
    title: "Convert Sorted Array to Binary Search Tree",
    slug: "convert-sorted-array-to-binary-search-tree",
    difficulty: "Easy",
    topics: ["Arrays","Divide and Conquer","Tree"],
    acceptanceRate: "71.5%",
    isPremium: false,
    description: "Solve the Convert Sorted Array to Binary Search Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "convertSortedArrayToBinarySearchTree",
    starterCode: {
      javascript: 'function ' + "convertSortedArrayToBinarySearchTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "convertSortedArrayToBinarySearchTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "convertSortedArrayToBinarySearchTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "convertSortedArrayToBinarySearchTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 105,
    title: "Balanced Binary Tree",
    slug: "balanced-binary-tree",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Binary Tree"],
    acceptanceRate: "52.3%",
    isPremium: false,
    description: "Solve the Balanced Binary Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "balancedBinaryTree",
    starterCode: {
      javascript: 'function ' + "balancedBinaryTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "balancedBinaryTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "balancedBinaryTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "balancedBinaryTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 106,
    title: "Minimum Depth of Binary Tree",
    slug: "minimum-depth-of-binary-tree",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Breadth-First Search"],
    acceptanceRate: "47.2%",
    isPremium: false,
    description: "Solve the Minimum Depth of Binary Tree algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "minimumDepthOfBinaryTree",
    starterCode: {
      javascript: 'function ' + "minimumDepthOfBinaryTree" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "minimumDepthOfBinaryTree" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "minimumDepthOfBinaryTree" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "minimumDepthOfBinaryTree" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 107,
    title: "Path Sum",
    slug: "path-sum",
    difficulty: "Easy",
    topics: ["Tree","Depth-First Search","Breadth-First Search"],
    acceptanceRate: "50.8%",
    isPremium: false,
    description: "Solve the Path Sum algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "pathSum",
    starterCode: {
      javascript: 'function ' + "pathSum" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "pathSum" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "pathSum" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "pathSum" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 108,
    title: "Path Sum II",
    slug: "path-sum-ii",
    difficulty: "Medium",
    topics: ["Backtracking","Tree","Depth-First Search"],
    acceptanceRate: "59.1%",
    isPremium: false,
    description: "Solve the Path Sum II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "pathSumIi",
    starterCode: {
      javascript: 'function ' + "pathSumIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "pathSumIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "pathSumIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "pathSumIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 109,
    title: "Flatten Binary Tree to Linked List",
    slug: "flatten-binary-tree-to-linked-list",
    difficulty: "Medium",
    topics: ["Linked List","Stack","Tree","Depth-First Search"],
    acceptanceRate: "65.2%",
    isPremium: false,
    description: "Solve the Flatten Binary Tree to Linked List algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "flattenBinaryTreeToLinkedList",
    starterCode: {
      javascript: 'function ' + "flattenBinaryTreeToLinkedList" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "flattenBinaryTreeToLinkedList" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "flattenBinaryTreeToLinkedList" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "flattenBinaryTreeToLinkedList" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 110,
    title: "Distinct Subsequences",
    slug: "distinct-subsequences",
    difficulty: "Hard",
    topics: ["String","Dynamic Programming"],
    acceptanceRate: "47.6%",
    isPremium: true,
    description: "Solve the Distinct Subsequences algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "distinctSubsequences",
    starterCode: {
      javascript: 'function ' + "distinctSubsequences" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "distinctSubsequences" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "distinctSubsequences" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "distinctSubsequences" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 111,
    title: "Populating Next Right Pointers in Each Node",
    slug: "populating-next-right-pointers-in-each-node",
    difficulty: "Medium",
    topics: ["Tree","Depth-First Search","Breadth-First Search"],
    acceptanceRate: "62.7%",
    isPremium: false,
    description: "Solve the Populating Next Right Pointers in Each Node algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "populatingNextRightPointersInEachNode",
    starterCode: {
      javascript: 'function ' + "populatingNextRightPointersInEachNode" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "populatingNextRightPointersInEachNode" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "populatingNextRightPointersInEachNode" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "populatingNextRightPointersInEachNode" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    number: 112,
    title: "Populating Next Right Pointers in Each Node II",
    slug: "populating-next-right-pointers-in-each-node-ii",
    difficulty: "Medium",
    topics: ["Tree","Depth-First Search","Breadth-First Search"],
    acceptanceRate: "53.1%",
    isPremium: false,
    description: "Solve the Populating Next Right Pointers in Each Node II algorithmic problem. Optimize time and space complexity according to problem constraints.",
    examples: [
      {
        input: 'Standard test input',
        output: 'Expected algorithmic output',
        explanation: 'Follows optimal algorithmic paradigm.'
      }
    ],
    constraints: ['1 <= n <= 10^5', 'Time Limit: 2.0s', 'Memory Limit: 256MB'],
    hints: ['Break problem down into sub-problems.', 'Look for monotonic properties or hash map caching.'],
    functionName: "populatingNextRightPointersInEachNodeIi",
    starterCode: {
      javascript: 'function ' + "populatingNextRightPointersInEachNodeIi" + '(input) {\n  // Your solution here\n}',
      python: 'def ' + "populatingNextRightPointersInEachNodeIi" + '(self, input):\n    pass',
      java: 'class Solution {\n    public int ' + "populatingNextRightPointersInEachNodeIi" + '(int[] input) {\n        return 0;\n    }\n}',
      cpp: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n    int ' + "populatingNextRightPointersInEachNodeIi" + '(vector<int>& input) {\n        return 0;\n    }\n};'
    },
    testCases: [
      { input: '[1, 2, 3]', expectedOutput: 'true', isHidden: false },
      { input: '[]', expectedOutput: 'false', isHidden: true }
    ]
  },
];

export const SEED_CONTESTS = [
  {
    title: "Weekly Contest 42",
    slug: "weekly-contest-42",
    description: "Compete with engineers worldwide on 4 freshly forged algorithmic challenges. Rated contest.",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 18),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 19.5),
    durationMinutes: 90,
    status: "upcoming",
    participantCount: 3842,
    problems: [
      { slug: "two-sum", title: "Two Sum", points: 300 },
      { slug: "longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating", points: 400 },
      { slug: "number-of-islands", title: "Number of Islands", points: 500 },
      { slug: "trapping-rain-water", title: "Trapping Rain Water", points: 600 },
    ],
  },
  {
    title: "Biweekly Contest 18",
    slug: "biweekly-contest-18",
    description: "Weekend algorithm sprint testing advanced data structures and dynamic programming.",
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
    endTime: new Date(Date.now() - 1000 * 60 * 30),
    durationMinutes: 90,
    status: "past",
    participantCount: 5120,
    problems: [
      { slug: "valid-parentheses", title: "Valid Parentheses", points: 300 },
      { slug: "3sum", title: "3Sum", points: 400 },
      { slug: "group-anagrams", title: "Group Anagrams", points: 500 },
      { slug: "word-ladder", title: "Word Ladder", points: 600 },
    ],
  },
  {
    title: "Algo Sprint Invitational",
    slug: "algo-sprint-invitational",
    description: "High-speed coding battle featuring optimal memory algorithms and pointer manipulation.",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 72),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 74),
    durationMinutes: 120,
    status: "upcoming",
    participantCount: 1940,
    problems: [
      { slug: "binary-search", title: "Binary Search", points: 300 },
      { slug: "product-of-array-except-self", title: "Product of Array Except Self", points: 400 },
      { slug: "median-of-two-sorted-arrays", title: "Median of Two Sorted Arrays", points: 600 },
    ],
  },
];

export const SEED_DISCUSSIONS = [
  {
    id: "disc-1",
    title: "How to mentally model pointer references in memory during Linked List reversal",
    category: "Algorithms",
    authorName: "Elena Rostova",
    authorAvatar: "ER",
    content: `When reversing a singly linked list in-place, many beginners struggle with losing pointers. 

The key mental model: You need 3 pointers at all times:
\`prev\` (starts null), \`curr\` (starts head), and \`nextTemp\` (stored before overwriting).

Inside the computer heap, each node contains a value and a 64-bit memory address pointing to the next struct. When you write \`curr.next = prev\`, you break the original chain, which is why \`nextTemp\` MUST be cached beforehand!`,
    tags: ["Pointers", "Linked List", "Memory", "Beginner Tips"],
    upvotes: 142,
    views: 1820,
    commentCount: 18,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: "disc-2",
    title: "System Design & Algo tradeoffs: Two Pointers vs Sliding Window",
    category: "Interview Questions",
    authorName: "Marcus Vance",
    authorAvatar: "MV",
    content: `Both techniques operate in O(n) time on contiguous memory, but their invariants differ:
- **Two Pointers**: Typically starts from opposite boundaries (left=0, right=n-1) and converges towards the center (e.g. 3Sum, Container with Most Water).
- **Sliding Window**: Both pointers expand and contract in the SAME direction (e.g. Longest Substring Without Repeating Characters).

Always articulate which invariant you are preserving during interview walkthroughs.`,
    tags: ["Two Pointers", "Sliding Window", "Interview Prep"],
    upvotes: 98,
    views: 1250,
    commentCount: 9,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
  },
  {
    id: "disc-3",
    title: "Demystifying 0/1 Knapsack: From Recursion Call Stack to 2D DP Table Fill",
    category: "Algorithms",
    authorName: "Devon Reed",
    authorAvatar: "DR",
    content: `If you understand recursion branching, dynamic programming is just caching overlapping subproblems. 

In the Visualizer Lab, toggle to the Memory View and watch how table cells fill bottom-up, saving stack frame allocation overhead!`,
    tags: ["Dynamic Programming", "Recursion", "Visualizer", "DP"],
    upvotes: 215,
    views: 3410,
    commentCount: 31,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
];

export const SEED_STUDY_PLANS = [
  {
    id: "plan-1",
    title: "Algorithmic Foundations",
    slug: "algorithmic-foundations",
    tagline: "Master contiguous memory, pointer traversals, and basic sorting.",
    category: "Foundations",
    badge: "Level 1",
    difficulty: "Beginner",
    color: "from-blue-500 to-cyan-500",
    modules: [
      {
        title: "Contiguous Memory & Arrays",
        description: "Learn memory indexing, bounds checking, and two-pointer sweeps.",
        visualizerTopic: "arrays",
        problemSlugs: ["two-sum", "merge-sorted-array"],
      },
      {
        title: "Stack Frames & LIFO Ordering",
        description: "Understand push/pop pointer offsets and parenthesis matching.",
        visualizerTopic: "stack-queue",
        problemSlugs: ["valid-parentheses"],
      },
      {
        title: "Logarithmic Window Halving",
        description: "Binary search pointer convergence on sorted data arrays.",
        visualizerTopic: "binary-search",
        problemSlugs: ["binary-search"],
      },
    ],
  },
  {
    id: "plan-2",
    title: "The Forge 75: High-Impact LeetCode Core",
    slug: "forge-75",
    tagline: "The essential 75 pattern-defining interview algorithms.",
    category: "Interview Ready",
    badge: "Flagship",
    difficulty: "Intermediate",
    color: "from-amber-500 to-orange-500",
    modules: [
      {
        title: "Sliding Window & Substrings",
        description: "Optimal string parsing and character set tracking.",
        visualizerTopic: "arrays",
        problemSlugs: ["longest-substring-without-repeating-characters", "product-of-array-except-self"],
      },
      {
        title: "Graph Traversal & Matrix Sinks",
        description: "BFS queue vs DFS call stack recursion on grid cells.",
        visualizerTopic: "graph",
        problemSlugs: ["number-of-islands", "word-ladder"],
      },
      {
        title: "Dynamic Programming & Optimization",
        description: "State transitions, memoization tables, and boundary tracking.",
        visualizerTopic: "dp",
        problemSlugs: ["trapping-rain-water"],
      },
    ],
  },
];
