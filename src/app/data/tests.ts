export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Test {
  id: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  passingScore: number;
  timeLimit?: number; // minutes
  questions: TestQuestion[];
}

export const tests: Test[] = [
  {
    id: 'beginner-test-1',
    title: 'SQL Fundamentals',
    level: 'beginner',
    description: 'Test your understanding of basic SQL concepts, SELECT statements, and simple queries.',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 'q1',
        question: 'Which SQL statement is used to retrieve data from a database?',
        options: ['GET', 'SELECT', 'RETRIEVE', 'FETCH'],
        correctAnswer: 1,
        explanation: 'SELECT is the standard SQL statement for retrieving data from database tables.'
      },
      {
        id: 'q2',
        question: 'What does the WHERE clause do in a SQL query?',
        options: [
          'Sorts the results',
          'Filters rows based on a condition',
          'Joins two tables',
          'Groups rows together'
        ],
        correctAnswer: 1,
        explanation: 'The WHERE clause filters rows that meet specified conditions before returning results.'
      },
      {
        id: 'q3',
        question: 'Which keyword is used to sort query results?',
        options: ['SORT', 'ARRANGE', 'ORDER BY', 'SORT BY'],
        correctAnswer: 2,
        explanation: 'ORDER BY is used to sort query results in ascending (ASC) or descending (DESC) order.'
      },
      {
        id: 'q4',
        question: 'What does the asterisk (*) represent in: SELECT * FROM employees;',
        options: [
          'All rows',
          'All columns',
          'All databases',
          'All tables'
        ],
        correctAnswer: 1,
        explanation: 'The asterisk (*) is a wildcard that selects all columns from the specified table.'
      },
      {
        id: 'q5',
        question: 'Which SQL statement is used to add new data to a table?',
        options: ['ADD', 'INSERT', 'PUT', 'CREATE'],
        correctAnswer: 1,
        explanation: 'INSERT INTO is used to add new rows of data to a table.'
      },
      {
        id: 'q6',
        question: 'What is the correct syntax to delete all rows from a table named "users"?',
        options: [
          'DELETE * FROM users;',
          'DELETE FROM users;',
          'REMOVE FROM users;',
          'DROP users;'
        ],
        correctAnswer: 1,
        explanation: 'DELETE FROM table_name removes rows. Without WHERE, it deletes all rows (use with caution!).'
      },
      {
        id: 'q7',
        question: 'Which operator is used for pattern matching in SQL?',
        options: ['MATCH', 'PATTERN', 'LIKE', 'SEARCH'],
        correctAnswer: 2,
        explanation: 'LIKE operator is used with wildcards (% and _) for pattern matching in WHERE clauses.'
      },
      {
        id: 'q8',
        question: 'What does UPDATE statement do?',
        options: [
          'Creates new records',
          'Deletes records',
          'Modifies existing records',
          'Retrieves records'
        ],
        correctAnswer: 2,
        explanation: 'UPDATE statement modifies data in existing rows based on specified conditions.'
      },
      {
        id: 'q9',
        question: 'Which clause is used with ORDER BY to sort in descending order?',
        options: ['DOWN', 'DESC', 'DESCENDING', 'REVERSE'],
        correctAnswer: 1,
        explanation: 'DESC (short for descending) sorts from highest to lowest. ASC is ascending (default).'
      },
      {
        id: 'q10',
        question: 'What is the purpose of the DISTINCT keyword?',
        options: [
          'Sorts unique values',
          'Removes duplicate rows from results',
          'Counts unique values',
          'Filters NULL values'
        ],
        correctAnswer: 1,
        explanation: 'DISTINCT removes duplicate rows, returning only unique combinations of selected columns.'
      }
    ]
  },
  {
    id: 'intermediate-test-1',
    title: 'Joins and Aggregations',
    level: 'intermediate',
    description: 'Test your knowledge of joins, aggregate functions, GROUP BY, and subqueries.',
    passingScore: 70,
    timeLimit: 20,
    questions: [
      {
        id: 'q1',
        question: 'Which type of JOIN returns all records from both tables, with NULL for non-matching records?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
        correctAnswer: 3,
        explanation: 'FULL OUTER JOIN returns all records from both tables, filling with NULL where there\'s no match.'
      },
      {
        id: 'q2',
        question: 'What does the COUNT(*) function do?',
        options: [
          'Counts all columns',
          'Counts all rows including NULLs',
          'Counts all non-NULL values',
          'Counts unique values'
        ],
        correctAnswer: 1,
        explanation: 'COUNT(*) counts all rows in a result set, including rows with NULL values.'
      },
      {
        id: 'q3',
        question: 'Which clause filters groups created by GROUP BY?',
        options: ['WHERE', 'FILTER', 'HAVING', 'GROUP FILTER'],
        correctAnswer: 2,
        explanation: 'HAVING filters groups after aggregation, while WHERE filters rows before grouping.'
      },
      {
        id: 'q4',
        question: 'What is the difference between INNER JOIN and LEFT JOIN?',
        options: [
          'No difference',
          'INNER JOIN returns only matching rows, LEFT JOIN includes all left table rows',
          'LEFT JOIN is faster',
          'INNER JOIN requires primary keys'
        ],
        correctAnswer: 1,
        explanation: 'INNER JOIN returns only matching records. LEFT JOIN returns all left table records plus matches from right.'
      },
      {
        id: 'q5',
        question: 'Which aggregate function calculates the average?',
        options: ['MEAN', 'AVERAGE', 'AVG', 'CALC_AVG'],
        correctAnswer: 2,
        explanation: 'AVG() calculates the average (mean) of numeric values, ignoring NULL values.'
      },
      {
        id: 'q6',
        question: 'In a GROUP BY query, which columns can appear in the SELECT clause?',
        options: [
          'Any columns',
          'Only aggregated columns',
          'Only columns in GROUP BY',
          'Columns in GROUP BY or aggregated columns'
        ],
        correctAnswer: 3,
        explanation: 'SELECT can include columns in GROUP BY and/or aggregate functions. Other columns cause errors.'
      },
      {
        id: 'q7',
        question: 'What does a subquery do?',
        options: [
          'Runs before the main query',
          'Replaces the main query',
          'Runs in parallel',
          'Is executed within another query'
        ],
        correctAnswer: 3,
        explanation: 'A subquery is a query nested inside another query, used in SELECT, FROM, WHERE, or HAVING clauses.'
      },
      {
        id: 'q8',
        question: 'Which JOIN returns all records from the left table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
        correctAnswer: 1,
        explanation: 'LEFT JOIN (or LEFT OUTER JOIN) returns all left table records, with NULLs for non-matching right records.'
      },
      {
        id: 'q9',
        question: 'What does MAX() function return?',
        options: [
          'The maximum count',
          'The highest value in a column',
          'The row with maximum value',
          'All maximum values'
        ],
        correctAnswer: 1,
        explanation: 'MAX() returns the highest value in a column, useful for finding maximums in numeric or date columns.'
      },
      {
        id: 'q10',
        question: 'When should you use HAVING instead of WHERE?',
        options: [
          'Always',
          'Never',
          'When filtering aggregate results',
          'When joining tables'
        ],
        correctAnswer: 2,
        explanation: 'HAVING filters aggregated data (after GROUP BY), while WHERE filters individual rows (before GROUP BY).'
      }
    ]
  },
  {
    id: 'advanced-test-1',
    title: 'Advanced SQL Techniques',
    level: 'advanced',
    description: 'Master-level test covering window functions, CTEs, performance optimization, and complex queries.',
    passingScore: 75,
    timeLimit: 30,
    questions: [
      {
        id: 'q1',
        question: 'What is the primary difference between window functions and aggregate functions?',
        options: [
          'Window functions are faster',
          'Window functions don\'t collapse rows',
          'Aggregate functions use more memory',
          'There is no difference'
        ],
        correctAnswer: 1,
        explanation: 'Window functions perform calculations without collapsing rows, unlike aggregate functions with GROUP BY.'
      },
      {
        id: 'q2',
        question: 'What does PARTITION BY do in a window function?',
        options: [
          'Splits data across servers',
          'Divides result set into partitions for separate calculation',
          'Creates table partitions',
          'Filters data'
        ],
        correctAnswer: 1,
        explanation: 'PARTITION BY divides rows into partitions, calculating window functions separately for each partition.'
      },
      {
        id: 'q3',
        question: 'What is a CTE (Common Table Expression)?',
        options: [
          'A permanent table',
          'A temporary view',
          'A temporary named result set',
          'A stored procedure'
        ],
        correctAnswer: 2,
        explanation: 'CTEs (using WITH clause) create temporary named result sets that exist only during query execution.'
      },
      {
        id: 'q4',
        question: 'Which is typically faster for checking existence of related records?',
        options: ['IN', 'EXISTS', 'Both are same', 'Depends on database'],
        correctAnswer: 1,
        explanation: 'EXISTS is often faster as it stops at first match. IN loads entire subquery result set.'
      },
      {
        id: 'q5',
        question: 'What is the purpose of database indexes?',
        options: [
          'Store data',
          'Speed up data retrieval',
          'Ensure data uniqueness',
          'Create relationships'
        ],
        correctAnswer: 1,
        explanation: 'Indexes create data structures that speed up data retrieval but slow down INSERT/UPDATE/DELETE operations.'
      },
      {
        id: 'q6',
        question: 'What does the RANK() window function do with tied values?',
        options: [
          'Gives them sequential numbers',
          'Gives same rank and skips next rank',
          'Gives same rank without skipping',
          'Throws an error'
        ],
        correctAnswer: 1,
        explanation: 'RANK() assigns same rank to ties and skips subsequent ranks (e.g., 1,2,2,4). DENSE_RANK doesn\'t skip.'
      },
      {
        id: 'q7',
        question: 'What is the main benefit of stored procedures?',
        options: [
          'Better performance and reusability',
          'Larger storage capacity',
          'Automatic backups',
          'Faster queries only'
        ],
        correctAnswer: 0,
        explanation: 'Stored procedures are precompiled, reusable, reduce network traffic, and centralize business logic.'
      },
      {
        id: 'q8',
        question: 'When does a BEFORE trigger execute?',
        options: [
          'Before the database starts',
          'Before the specified operation on the table',
          'Before any query',
          'Before the application starts'
        ],
        correctAnswer: 1,
        explanation: 'BEFORE triggers execute before INSERT, UPDATE, or DELETE operations, allowing validation or modification.'
      },
      {
        id: 'q9',
        question: 'What is database normalization primarily used for?',
        options: [
          'Improving query speed',
          'Reducing data redundancy',
          'Increasing storage',
          'Creating backups'
        ],
        correctAnswer: 1,
        explanation: 'Normalization organizes data to reduce redundancy and improve data integrity by dividing tables logically.'
      },
      {
        id: 'q10',
        question: 'What does EXPLAIN command help you understand?',
        options: [
          'SQL syntax',
          'Query execution plan',
          'Database schema',
          'Error messages'
        ],
        correctAnswer: 1,
        explanation: 'EXPLAIN shows how the database will execute a query, helping identify performance bottlenecks and index usage.'
      }
    ]
  }
];

export const getTestsByLevel = (level: 'beginner' | 'intermediate' | 'advanced') => {
  return tests.filter(test => test.level === level);
};
