import {
  getEffectiveResourceAudience,
  LearningResource,
} from './rbacAndData';

/**
 * Curated official reference roadmaps and teaching guides for both
 * Paavai Engineering College students and faculty members.
 * Merged cleanly with live Firestore `resources` (Firestore takes priority).
 */
export const CURATED_STARTER_RESOURCES: LearningResource[] = [
  // ── STUDENT RESOURCES ──────────────────────────────────────────────────────
  {
    id: 'res_student_dsa_foundations',
    title: 'DSA Foundations: Arrays, Strings & Recursion',
    track: 'DSA',
    level: 'Beginner',
    audience: 'students',
    access: 'basic',
    estimatedHours: 12,
    problemCount: 30,
    summary:
      'Build rock-solid fundamentals in array traversal, string manipulation, two pointers, recursion, and time complexity analysis before advancing to trees and graphs.',
    url: 'https://www.hackerrank.com/domains/data-structures',
    topics: ['Arrays', 'Strings', 'Two Pointers', 'Recursion', 'Prefix Sums'],
    isCurated: true,
  },
  {
    id: 'res_student_visualgo_lab',
    title: 'Interactive Algorithm & Data Structure Visualizer',
    track: 'DSA',
    level: 'Beginner',
    audience: 'students',
    access: 'basic',
    estimatedHours: 6,
    problemCount: 20,
    summary:
      'Step-by-step interactive animations for sorting, linked lists, binary search trees, AVL rotations, and graph traversal to strengthen conceptual intuition.',
    url: 'https://visualgo.net/en',
    topics: ['Sorting', 'BST Traversal', 'AVL Rotations', 'Dijkstra Visualization'],
    isCurated: true,
  },
  {
    id: 'res_student_dsa_graphs_dp',
    title: 'Placement DSA: Trees, Graphs & Dynamic Programming',
    track: 'DSA',
    level: 'Intermediate',
    audience: 'students',
    access: 'full',
    estimatedHours: 24,
    problemCount: 55,
    summary:
      'Targeted technical interview preparation covering binary trees, BFS/DFS graph traversal, shortest paths, greedy paradigms, and state-transition DP.',
    url: 'https://www.hackerrank.com/interview/interview-preparation-kit',
    topics: ['Binary Trees', 'BFS & DFS', 'Shortest Paths', 'Dynamic Programming', 'Greedy'],
    isCurated: true,
  },
  {
    id: 'res_student_dsa_cp_algorithms',
    title: 'Advanced Competitive Algorithms & Range Queries',
    track: 'DSA',
    level: 'Advanced',
    audience: 'students',
    access: 'full',
    estimatedHours: 20,
    problemCount: 40,
    summary:
      'Deep dive into Segment Trees, Fenwick Trees, Disjoint Set Union, and network flow techniques for national hackathons and ICPC-style campus contests.',
    url: 'https://cp-algorithms.com/',
    topics: ['Segment Trees', 'Fenwick Tree', 'Disjoint Set Union', 'Graph Flows'],
    isCurated: true,
  },
  {
    id: 'res_student_python_core',
    title: 'Python 3 Problem Solving & Standard Collections',
    track: 'Python',
    level: 'Beginner',
    audience: 'students',
    access: 'basic',
    estimatedHours: 10,
    problemCount: 35,
    summary:
      'Master Pythonic problem solving with list comprehensions, dictionaries, sets, collections.Counter, itertools, and clean input/output handling for timed rounds.',
    url: 'https://www.hackerrank.com/domains/python',
    topics: ['Comprehensions', 'Collections', 'Itertools', 'String Parsing', 'Dictionaries'],
    isCurated: true,
  },
  {
    id: 'res_student_java_oops',
    title: 'Java OOP, Collections Framework & Placement Prep',
    track: 'Java',
    level: 'Intermediate',
    audience: 'students',
    access: 'basic',
    estimatedHours: 14,
    problemCount: 42,
    summary:
      'Practice object-oriented design, ArrayList, HashMap, PriorityQueue, custom Comparators, exception handling, and Java Streams frequently tested in campus drives.',
    url: 'https://www.hackerrank.com/domains/java',
    topics: ['OOP Principles', 'Collections API', 'Comparators', 'Exception Handling', 'Streams'],
    isCurated: true,
  },
  {
    id: 'res_student_sql_queries',
    title: 'Relational SQL: Joins, Subqueries & Window Functions',
    track: 'SQL',
    level: 'Intermediate',
    audience: 'students',
    access: 'basic',
    estimatedHours: 10,
    problemCount: 36,
    summary:
      'Structured SQL practice covering multi-table joins, GROUP BY aggregations, nested queries, CTEs, and analytical window functions for backend and analyst interviews.',
    url: 'https://www.hackerrank.com/domains/sql',
    topics: ['INNER & LEFT JOIN', 'GROUP BY', 'Window Functions', 'CTEs', 'Subqueries'],
    isCurated: true,
  },
  {
    id: 'res_student_ps_sprint',
    title: 'Campus Weekly Contest & 50-Problem Placement Sprint',
    track: 'Problem Solving',
    level: 'Intermediate',
    audience: 'students',
    access: 'full',
    estimatedHours: 18,
    problemCount: 50,
    summary:
      'Timed 50-problem sprint blending sliding window, binary search on answer, bit manipulation, and constructive math to sharpen accuracy under pressure.',
    url: 'https://www.hackerrank.com/domains/algorithms',
    topics: ['Sliding Window', 'Binary Search', 'Bit Manipulation', 'Time Complexity'],
    isCurated: true,
  },

  // ── FACULTY MEMBER RESOURCES ───────────────────────────────────────────────
  {
    id: 'res_faculty_contest_authoring',
    title: 'Faculty Guide: Authoring HackerRank Lab Contests & Test Cases',
    track: 'Faculty & Teaching',
    level: 'Beginner',
    audience: 'faculty',
    access: 'basic',
    estimatedHours: 4,
    problemCount: 12,
    summary:
      'Step-by-step guide for faculty coordinators to author custom programming problems, configure edge-case test suites, set memory/time limits, and host department contests.',
    url: 'https://support.hackerrank.com/hc/en-us/categories/115001679787-Creating-Questions',
    topics: ['Problem Authoring', 'Boundary Test Cases', 'Subtask Scoring', 'Time & Memory Limits'],
    isCurated: true,
  },
  {
    id: 'res_faculty_curriculum_mapping',
    title: 'Engineering CSE, IT & AI&DS Lab-to-HackerRank Mapping',
    track: 'Faculty & Teaching',
    level: 'Intermediate',
    audience: 'faculty',
    access: 'basic',
    estimatedHours: 6,
    problemCount: 24,
    summary:
      'Semester-aligned problem set mapping for Data Structures Lab, OOP in Java, Python Programming, and DBMS SQL Labs tailored to Outcome-Based Education (OBE).',
    url: 'https://www.hackerrank.com/work',
    topics: ['Data Structures Lab', 'DBMS SQL Lab', 'OOP Java Lab', 'Outcome-Based Education'],
    isCurated: true,
  },
  {
    id: 'res_faculty_code_integrity',
    title: 'Automated Grading, Rubrics & Code Similarity Review',
    track: 'Faculty & Teaching',
    level: 'Intermediate',
    audience: 'faculty',
    access: 'basic',
    estimatedHours: 5,
    problemCount: 15,
    summary:
      'Best practices for faculty evaluators covering hidden test-case grading, similarity detection review, viva-voce follow-up questions, and continuous internal assessment rubrics.',
    url: 'https://support.hackerrank.com/hc/en-us',
    topics: ['Code Similarity Review', 'Evaluation Rubrics', 'Viva Follow-Ups', 'Continuous Assessment'],
    isCurated: true,
  },
  {
    id: 'res_faculty_cses_mentoring',
    title: 'CSES Benchmark Problem Set for Faculty Team Coaching',
    track: 'Problem Solving',
    level: 'Advanced',
    audience: 'faculty',
    access: 'basic',
    estimatedHours: 12,
    problemCount: 30,
    summary:
      'Standardized algorithmic benchmark problems and lecture reference sequences for faculty mentors guiding competitive coding clubs, Smart India Hackathon teams, and ICPC cohorts.',
    url: 'https://cses.fi/problemset/',
    topics: ['Algorithm Benchmarks', 'Club Mentoring', 'ICPC & SIH Coaching', 'Seminar Reference'],
    isCurated: true,
  },

  // ── SHARED (STUDENTS & FACULTY) RESOURCES ──────────────────────────────────
  {
    id: 'res_both_python_docs',
    title: 'Official Python 3 Standard Library & Lab Reference',
    track: 'Python',
    level: 'Beginner',
    audience: 'both',
    access: 'basic',
    estimatedHours: 8,
    problemCount: 25,
    summary:
      'Authoritative Python 3 language and standard library reference for classroom instruction, practical lab assignments, and student self-paced debugging.',
    url: 'https://docs.python.org/3/tutorial/index.html',
    topics: ['Syntax Reference', 'Standard Library', 'Debugging', 'Lab Exercises'],
    isCurated: true,
  },
  {
    id: 'res_both_mysql_ref',
    title: 'SQL & Relational Database Design Lab Reference',
    track: 'SQL',
    level: 'Beginner',
    audience: 'both',
    access: 'basic',
    estimatedHours: 8,
    problemCount: 28,
    summary:
      'Shared reference for faculty DBMS labs and student interview preparation covering schema normalization, constraints, indexing fundamentals, and query tuning.',
    url: 'https://dev.mysql.com/doc/refman/8.0/en/tutorial.html',
    topics: ['Schema Design', 'Normal Forms', 'Indexing Basics', 'Query Tuning'],
    isCurated: true,
  },
];

/**
 * Merges live Firestore resources (priority) with curated baseline Student & Faculty resources,
 * deduplicating by document ID and normalized title.
 */
export function mergeLearningResources(
  firestoreResources: LearningResource[]
): LearningResource[] {
  const normalized = firestoreResources.map((res) => ({
    ...res,
    audience: getEffectiveResourceAudience(res),
  }));

  const seenIds = new Set(normalized.map((r) => r.id));
  const seenTitles = new Set(normalized.map((r) => r.title.trim().toLowerCase()));

  const additions = CURATED_STARTER_RESOURCES.filter(
    (curated) =>
      !seenIds.has(curated.id) &&
      !seenTitles.has(curated.title.trim().toLowerCase())
  );

  return [...normalized, ...additions];
}
