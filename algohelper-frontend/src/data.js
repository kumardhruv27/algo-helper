export const groups = [{
        id: 1,
        name: "Dynamic Programming",
        visibility: "Public",
        questions: 12,
        subgroups: [
            { id: 11, name: "Knapsack Pattern", questions: 5 },
            { id: 12, name: "LIS Pattern", questions: 7 },
        ],
    },
    {
        id: 2,
        name: "Graphs",
        visibility: "Private",
        questions: 8,
        subgroups: [
            { id: 21, name: "BFS / DFS", questions: 4 },
            { id: 22, name: "Shortest Path", questions: 4 },
        ],
    },
];

export const questions = [{
        id: 1,
        title: "0/1 Knapsack",
        difficulty: "Medium",
        tags: ["dp", "knapsack"],
        updated: "2 hours ago",
        link: "https://leetcode.com",
        notes: `🧠 Intuition:
Use choices: take or not take.

🐢 Brute Force:
Try all subsets.

⚡ Optimized Approach:
Use DP table.

⏱ Time Complexity:
O(n * W)

📦 Space Complexity:
O(n * W)

❌ Mistakes / Edge Cases:
Capacity zero, empty items.`,
    },
    {
        id: 2,
        title: "Longest Increasing Subsequence",
        difficulty: "Medium",
        tags: ["dp", "binary-search"],
        updated: "1 day ago",
        link: "https://leetcode.com",
        notes: "Use DP or binary search optimized approach.",
    },
    {
        id: 3,
        title: "Number of Islands",
        difficulty: "Medium",
        tags: ["graph", "dfs", "bfs"],
        updated: "3 days ago",
        link: "https://leetcode.com",
        notes: "Use DFS/BFS to visit connected land cells.",
    },
];