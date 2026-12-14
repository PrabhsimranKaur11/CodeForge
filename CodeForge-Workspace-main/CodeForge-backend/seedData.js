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
      "Maintain two pointers `left` and `right` bounding the active search window.",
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
      "Use a sliding window approach with two pointers `left` and `right`.",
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
];

export const SEED_CONTESTS = [
  {
    title: "Weekly Contest 42",
    slug: "weekly-contest-42",
    description: "Compete with engineers worldwide on 4 freshly forged algorithmic challenges. Rated contest.",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 18), // 18h from now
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
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 2), // started 2h ago -> ended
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36),
  },
  {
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
  },
];

export const SEED_STUDY_PLANS = [
  {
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
