export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  description: string;
  task: string;
  hints: string[];
  solution: string;
  explanation: string;
  expectedOutput?: string;
}

export const practiceProblems: PracticeProblem[] = [
  // EASY PROBLEMS
  {
    id: 'practice-1',
    title: 'Select All Employees',
    difficulty: 'easy',
    category: 'SELECT Basics',
    description: 'Retrieve all information from the employees table.',
    task: 'Write a query to select all columns and rows from the employees table.',
    hints: [
      'Use SELECT statement',
      'Use * to select all columns',
      'FROM specifies the table name'
    ],
    solution: 'SELECT * FROM employees;',
    explanation: 'The asterisk (*) is a wildcard that selects all columns. This is useful for exploring data but in production, specify exact columns for better performance.',
  },
  {
    id: 'practice-2',
    title: 'Filter by Department',
    difficulty: 'easy',
    category: 'WHERE Clause',
    description: 'Find employees in the Sales department.',
    task: 'Select first_name, last_name, and salary for all employees where department is \'Sales\'.',
    hints: [
      'Use WHERE clause to filter',
      'String values need single quotes',
      'Comparison operator is ='
    ],
    solution: 'SELECT first_name, last_name, salary\nFROM employees\nWHERE department = \'Sales\';',
    explanation: 'WHERE filters rows based on conditions. String comparisons are case-sensitive in some databases.',
  },
  {
    id: 'practice-3',
    title: 'Sort by Salary',
    difficulty: 'easy',
    category: 'ORDER BY',
    description: 'List employees sorted by salary from highest to lowest.',
    task: 'Select employee names and salaries, ordered by salary in descending order.',
    hints: [
      'Use ORDER BY clause',
      'DESC means descending (high to low)',
      'ASC is ascending (default)'
    ],
    solution: 'SELECT first_name, last_name, salary\nFROM employees\nORDER BY salary DESC;',
    explanation: 'ORDER BY sorts results. DESC sorts from highest to lowest. Multiple columns can be specified for secondary sorting.',
  },
  {
    id: 'practice-4',
    title: 'Count Employees',
    difficulty: 'easy',
    category: 'Aggregate Functions',
    description: 'Count the total number of employees.',
    task: 'Write a query to count all employees in the employees table.',
    hints: [
      'Use COUNT() function',
      'COUNT(*) counts all rows',
      'No GROUP BY needed for total count'
    ],
    solution: 'SELECT COUNT(*) as total_employees\nFROM employees;',
    explanation: 'COUNT(*) returns the number of rows. Using an alias (as total_employees) makes the output more readable.',
  },
  {
    id: 'practice-5',
    title: 'High Salary Filter',
    difficulty: 'easy',
    category: 'WHERE Clause',
    description: 'Find employees earning more than $70,000.',
    task: 'Select employee names and salaries where salary is greater than 70000.',
    hints: [
      'Use > operator for greater than',
      'No quotes needed for numbers',
      'WHERE clause filters before display'
    ],
    solution: 'SELECT first_name, last_name, salary\nFROM employees\nWHERE salary > 70000;',
    explanation: 'Comparison operators (>, <, >=, <=, =, !=) work with numeric values without quotes.',
  },

  // MEDIUM PROBLEMS
  {
    id: 'practice-6',
    title: 'Average Salary by Department',
    difficulty: 'medium',
    category: 'GROUP BY',
    description: 'Calculate average salary for each department.',
    task: 'Group employees by department and calculate average salary for each.',
    hints: [
      'Use GROUP BY clause',
      'AVG() calculates average',
      'Include department in SELECT'
    ],
    solution: 'SELECT department, AVG(salary) as avg_salary\nFROM employees\nGROUP BY department\nORDER BY avg_salary DESC;',
    explanation: 'GROUP BY aggregates rows with same values. All non-aggregated columns in SELECT must be in GROUP BY.',
  },
  {
    id: 'practice-7',
    title: 'Customer Orders Join',
    difficulty: 'medium',
    category: 'JOINS',
    description: 'Combine customer and order information.',
    task: 'Select customer names with their order IDs and order dates using INNER JOIN.',
    hints: [
      'Use INNER JOIN to combine tables',
      'ON clause specifies join condition',
      'Match customer_id columns'
    ],
    solution: 'SELECT c.customer_name, o.order_id, o.order_date\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id;',
    explanation: 'INNER JOIN returns only matching records from both tables. Table aliases (c, o) improve readability.',
  },
  {
    id: 'practice-8',
    title: 'Employees Above Average',
    difficulty: 'medium',
    category: 'Subqueries',
    description: 'Find employees earning more than the company average.',
    task: 'Select employees where salary is greater than the average salary of all employees.',
    hints: [
      'Use subquery to calculate average',
      'Subquery goes in WHERE clause',
      'Compare salary to subquery result'
    ],
    solution: 'SELECT first_name, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);',
    explanation: 'Subquery executes first, returning average salary. Main query then uses this value for comparison.',
  },
  {
    id: 'practice-9',
    title: 'Top 5 Products',
    difficulty: 'medium',
    category: 'LIMIT',
    description: 'Find the 5 most expensive products.',
    task: 'Select product names and prices, showing only the top 5 by price.',
    hints: [
      'Use ORDER BY to sort by price',
      'Use DESC for highest first',
      'LIMIT restricts number of rows'
    ],
    solution: 'SELECT product_name, price\nFROM products\nORDER BY price DESC\nLIMIT 5;',
    explanation: 'LIMIT is efficient for pagination and top-N queries. Always use with ORDER BY for consistent results.',
  },
  {
    id: 'practice-10',
    title: 'Email Pattern Search',
    difficulty: 'medium',
    category: 'Pattern Matching',
    description: 'Find all Gmail users.',
    task: 'Select customer names and emails where email ends with @gmail.com.',
    hints: [
      'Use LIKE operator for patterns',
      '% matches any characters',
      'Pattern is case-insensitive in most databases'
    ],
    solution: 'SELECT customer_name, email\nFROM customers\nWHERE email LIKE \'%@gmail.com\';',
    explanation: '% wildcard matches zero or more characters. _ matches exactly one character.',
  },

  // HARD PROBLEMS
  {
    id: 'practice-11',
    title: 'Rank Employees by Salary',
    difficulty: 'hard',
    category: 'Window Functions',
    description: 'Rank employees within each department by salary.',
    task: 'Use window function to assign rank to employees within their department based on salary.',
    hints: [
      'Use RANK() or ROW_NUMBER() window function',
      'PARTITION BY department',
      'ORDER BY salary DESC'
    ],
    solution: 'SELECT \n  first_name,\n  last_name,\n  department,\n  salary,\n  RANK() OVER (PARTITION BY department ORDER BY salary DESC) as dept_rank\nFROM employees;',
    explanation: 'Window functions perform calculations across related rows. PARTITION BY divides data into groups.',
  },
  {
    id: 'practice-12',
    title: 'Running Total Sales',
    difficulty: 'hard',
    category: 'Window Functions',
    description: 'Calculate cumulative sales over time.',
    task: 'Create a running total of daily sales ordered by date.',
    hints: [
      'Use SUM() as window function',
      'ORDER BY date',
      'No PARTITION needed for overall total'
    ],
    solution: 'SELECT \n  sale_date,\n  daily_sales,\n  SUM(daily_sales) OVER (ORDER BY sale_date) as running_total\nFROM sales\nORDER BY sale_date;',
    explanation: 'Running totals accumulate values. Window frame extends from first row to current row by default.',
  },
  {
    id: 'practice-13',
    title: 'Complex Join Query',
    difficulty: 'hard',
    category: 'Multiple JOINS',
    description: 'Combine data from orders, customers, and products.',
    task: 'Show order details with customer names and product information using multiple joins.',
    hints: [
      'Join orders to customers',
      'Join orders to order_items',
      'Join order_items to products'
    ],
    solution: 'SELECT \n  o.order_id,\n  c.customer_name,\n  p.product_name,\n  oi.quantity,\n  oi.quantity * p.price as line_total\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN products p ON oi.product_id = p.product_id;',
    explanation: 'Multiple joins connect related data across tables. Order of joins can affect performance.',
  },
  {
    id: 'practice-14',
    title: 'Recursive Employee Hierarchy',
    difficulty: 'hard',
    category: 'CTE (Recursive)',
    description: 'Show organizational hierarchy using recursive CTE.',
    task: 'Display employee hierarchy showing each employee and their manager chain.',
    hints: [
      'Use WITH RECURSIVE',
      'Base case: top-level (manager_id IS NULL)',
      'Recursive case: join to self'
    ],
    solution: 'WITH RECURSIVE emp_hierarchy AS (\n  SELECT employee_id, first_name, manager_id, 1 as level\n  FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.employee_id, e.first_name, e.manager_id, eh.level + 1\n  FROM employees e\n  JOIN emp_hierarchy eh ON e.manager_id = eh.employee_id\n)\nSELECT * FROM emp_hierarchy ORDER BY level, employee_id;',
    explanation: 'Recursive CTEs traverse hierarchical data. Base case starts recursion, recursive case continues it.',
  },
  {
    id: 'practice-15',
    title: 'Sales Performance Analysis',
    difficulty: 'hard',
    category: 'Advanced Aggregation',
    description: 'Analyze sales performance with complex aggregations.',
    task: 'Calculate total sales, average order value, and customer count by month.',
    hints: [
      'Use DATE_FORMAT or EXTRACT for month',
      'Multiple aggregate functions',
      'GROUP BY month'
    ],
    solution: 'SELECT \n  DATE_FORMAT(order_date, \'%Y-%m\') as month,\n  COUNT(DISTINCT customer_id) as unique_customers,\n  COUNT(*) as total_orders,\n  SUM(total) as total_sales,\n  AVG(total) as avg_order_value\nFROM orders\nGROUP BY DATE_FORMAT(order_date, \'%Y-%m\')\nORDER BY month DESC;',
    explanation: 'Combining multiple aggregates provides comprehensive analysis. DATE functions extract time components.',
  },
];

export const getProblemsByDifficulty = (difficulty: 'easy' | 'medium' | 'hard') => {
  return practiceProblems.filter(p => p.difficulty === difficulty);
};
