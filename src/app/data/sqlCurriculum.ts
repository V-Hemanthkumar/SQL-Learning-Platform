export interface SQLTopic {
  id: string;
  title: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  content: {
    explanation: string;
    syntax?: string;
    examples: {
      title: string;
      code: string;
      explanation: string;
    }[];
    keyPoints: string[];
  };
}

export const sqlCurriculum: SQLTopic[] = [
  // BEGINNER LEVEL
  {
    id: 'sql-intro',
    title: 'Introduction to SQL',
    category: 'Fundamentals',
    level: 'beginner',
    description: 'Learn what SQL is and why it\'s essential for data management',
    content: {
      explanation: 'SQL (Structured Query Language) is a standard programming language designed for managing and manipulating relational databases. It allows you to create, read, update, and delete data efficiently.',
      examples: [
        {
          title: 'What is a Database?',
          code: '-- A database is an organized collection of data\n-- Tables store data in rows and columns\n-- Example: A "users" table might store user information',
          explanation: 'Databases organize data into tables, similar to spreadsheets, making it easy to store and retrieve information.'
        }
      ],
      keyPoints: [
        'SQL is the standard language for relational databases',
        'It\'s used by major database systems: MySQL, PostgreSQL, Oracle, SQL Server',
        'SQL statements are divided into categories: DDL, DML, DCL, TCL',
        'SQL is declarative - you specify what you want, not how to get it'
      ]
    }
  },
  {
    id: 'select-basics',
    title: 'SELECT Statement Basics',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Master the fundamental SELECT statement to retrieve data',
    content: {
      explanation: 'The SELECT statement is used to query and retrieve data from database tables. It\'s the most commonly used SQL command.',
      syntax: 'SELECT column1, column2, ...\nFROM table_name\nWHERE condition;',
      examples: [
        {
          title: 'Select All Columns',
          code: 'SELECT * FROM employees;',
          explanation: 'The asterisk (*) selects all columns from the employees table.'
        },
        {
          title: 'Select Specific Columns',
          code: 'SELECT first_name, last_name, salary\nFROM employees;',
          explanation: 'This retrieves only the specified columns, which is more efficient than using *.'
        },
        {
          title: 'Using WHERE Clause',
          code: 'SELECT first_name, last_name\nFROM employees\nWHERE department = \'Sales\';',
          explanation: 'The WHERE clause filters results to show only employees in the Sales department.'
        }
      ],
      keyPoints: [
        'Always specify column names instead of * for better performance',
        'WHERE clause filters rows based on conditions',
        'Column names are case-insensitive in most databases',
        'Use single quotes for string values in conditions'
      ]
    }
  },
  {
    id: 'where-clause',
    title: 'WHERE Clause & Conditions',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Filter data using various condition operators',
    content: {
      explanation: 'The WHERE clause filters records based on specified conditions. You can use comparison operators, logical operators, and pattern matching.',
      syntax: 'WHERE column operator value\nWHERE condition1 AND/OR condition2',
      examples: [
        {
          title: 'Comparison Operators',
          code: 'SELECT * FROM products\nWHERE price > 100 AND stock_quantity < 50;',
          explanation: 'Finds products priced over $100 with low stock (less than 50 units).'
        },
        {
          title: 'IN Operator',
          code: 'SELECT * FROM employees\nWHERE department IN (\'Sales\', \'Marketing\', \'HR\');',
          explanation: 'The IN operator checks if a value matches any value in a list.'
        },
        {
          title: 'BETWEEN Operator',
          code: 'SELECT * FROM orders\nWHERE order_date BETWEEN \'2024-01-01\' AND \'2024-12-31\';',
          explanation: 'BETWEEN filters values within a specified range (inclusive).'
        },
        {
          title: 'LIKE Pattern Matching',
          code: 'SELECT * FROM customers\nWHERE email LIKE \'%@gmail.com\';',
          explanation: 'LIKE with % wildcard finds all Gmail email addresses.'
        }
      ],
      keyPoints: [
        'Comparison operators: =, !=, <, >, <=, >=',
        'Logical operators: AND, OR, NOT',
        'IN checks for multiple possible values',
        'BETWEEN is inclusive of both boundary values',
        'LIKE uses % (any characters) and _ (single character) wildcards',
        'IS NULL checks for NULL values (not = NULL)'
      ]
    }
  },
  {
    id: 'order-by',
    title: 'ORDER BY - Sorting Results',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Sort query results in ascending or descending order',
    content: {
      explanation: 'ORDER BY sorts the result set by one or more columns. By default, it sorts in ascending order.',
      syntax: 'SELECT columns\nFROM table\nORDER BY column1 ASC|DESC, column2 ASC|DESC;',
      examples: [
        {
          title: 'Simple Ascending Sort',
          code: 'SELECT first_name, last_name, salary\nFROM employees\nORDER BY salary ASC;',
          explanation: 'Sorts employees by salary from lowest to highest (ASC is default).'
        },
        {
          title: 'Descending Sort',
          code: 'SELECT product_name, price\nFROM products\nORDER BY price DESC;',
          explanation: 'Shows products sorted by price from highest to lowest.'
        },
        {
          title: 'Multiple Column Sort',
          code: 'SELECT first_name, last_name, department\nFROM employees\nORDER BY department ASC, last_name ASC;',
          explanation: 'First sorts by department, then by last name within each department.'
        }
      ],
      keyPoints: [
        'ASC = ascending (default), DESC = descending',
        'Can sort by multiple columns - order matters',
        'NULL values appear first in ASC, last in DESC',
        'Can sort by column aliases or expressions'
      ]
    }
  },
  {
    id: 'insert',
    title: 'INSERT - Adding Data',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Learn to insert new records into database tables',
    content: {
      explanation: 'The INSERT statement adds new rows to a table. You can insert a single row or multiple rows at once.',
      syntax: 'INSERT INTO table_name (column1, column2, ...)\nVALUES (value1, value2, ...);',
      examples: [
        {
          title: 'Insert Single Row',
          code: 'INSERT INTO employees (first_name, last_name, email, hire_date)\nVALUES (\'John\', \'Doe\', \'john.doe@company.com\', \'2024-01-15\');',
          explanation: 'Inserts a new employee record with specified values.'
        },
        {
          title: 'Insert Multiple Rows',
          code: 'INSERT INTO products (product_name, price, category)\nVALUES \n  (\'Laptop\', 1200.00, \'Electronics\'),\n  (\'Mouse\', 25.00, \'Electronics\'),\n  (\'Desk Chair\', 350.00, \'Furniture\');',
          explanation: 'Inserts three products in a single statement - more efficient than separate inserts.'
        },
        {
          title: 'Insert from Another Table',
          code: 'INSERT INTO archived_orders (order_id, customer_id, total)\nSELECT order_id, customer_id, total\nFROM orders\nWHERE order_date < \'2020-01-01\';',
          explanation: 'Copies old orders to an archive table using a SELECT statement.'
        }
      ],
      keyPoints: [
        'Column list is optional if inserting into all columns in order',
        'Values must match column data types',
        'String and date values need single quotes',
        'AUTO_INCREMENT columns don\'t need values',
        'Multiple row inserts are more efficient than separate statements'
      ]
    }
  },
  {
    id: 'update',
    title: 'UPDATE - Modifying Data',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Update existing records in database tables',
    content: {
      explanation: 'The UPDATE statement modifies existing data in a table. Always use a WHERE clause to avoid updating all rows.',
      syntax: 'UPDATE table_name\nSET column1 = value1, column2 = value2\nWHERE condition;',
      examples: [
        {
          title: 'Update Single Column',
          code: 'UPDATE employees\nSET salary = 75000\nWHERE employee_id = 101;',
          explanation: 'Updates the salary for employee with ID 101.'
        },
        {
          title: 'Update Multiple Columns',
          code: 'UPDATE products\nSET price = price * 1.10,\n    last_updated = CURRENT_DATE\nWHERE category = \'Electronics\';',
          explanation: 'Increases prices by 10% for all electronics and updates the timestamp.'
        },
        {
          title: 'Conditional Update',
          code: 'UPDATE orders\nSET status = \'Shipped\',\n    ship_date = CURRENT_DATE\nWHERE status = \'Processing\' AND payment_received = TRUE;',
          explanation: 'Updates order status only for paid orders that are being processed.'
        }
      ],
      keyPoints: [
        'ALWAYS include WHERE clause to avoid updating all rows',
        'Can update multiple columns in one statement',
        'Can use expressions and calculations in SET clause',
        'Test with SELECT before running UPDATE',
        'Use transactions for important updates'
      ]
    }
  },
  {
    id: 'delete',
    title: 'DELETE - Removing Data',
    category: 'DML (Data Manipulation)',
    level: 'beginner',
    description: 'Delete records from database tables safely',
    content: {
      explanation: 'The DELETE statement removes rows from a table. Like UPDATE, always use WHERE to avoid deleting all data.',
      syntax: 'DELETE FROM table_name\nWHERE condition;',
      examples: [
        {
          title: 'Delete Specific Row',
          code: 'DELETE FROM employees\nWHERE employee_id = 999;',
          explanation: 'Removes the employee with ID 999 from the table.'
        },
        {
          title: 'Delete Multiple Rows',
          code: 'DELETE FROM orders\nWHERE order_date < \'2020-01-01\'\n  AND status = \'Cancelled\';',
          explanation: 'Removes all cancelled orders from before 2020.'
        },
        {
          title: 'Delete All Rows (Careful!)',
          code: '-- Use with extreme caution!\nDELETE FROM temp_data;\n\n-- Better alternative for clearing tables:\nTRUNCATE TABLE temp_data;',
          explanation: 'DELETE without WHERE removes all rows. TRUNCATE is faster for clearing entire tables.'
        }
      ],
      keyPoints: [
        'ALWAYS use WHERE clause unless you want to delete all rows',
        'Test with SELECT first to verify which rows will be deleted',
        'DELETE is logged and can be rolled back (in transaction)',
        'TRUNCATE is faster but can\'t be rolled back',
        'Foreign key constraints may prevent deletion',
        'Consider soft deletes (status flag) instead of hard deletes'
      ]
    }
  },

  // INTERMEDIATE LEVEL
  {
    id: 'aggregate-functions',
    title: 'Aggregate Functions',
    category: 'Functions',
    level: 'intermediate',
    description: 'Perform calculations on sets of data',
    content: {
      explanation: 'Aggregate functions perform calculations on multiple rows and return a single result. Common functions include COUNT, SUM, AVG, MAX, and MIN.',
      syntax: 'SELECT aggregate_function(column_name)\nFROM table_name\nWHERE condition\nGROUP BY column_name;',
      examples: [
        {
          title: 'Basic Aggregates',
          code: 'SELECT \n  COUNT(*) as total_employees,\n  AVG(salary) as avg_salary,\n  MAX(salary) as highest_salary,\n  MIN(salary) as lowest_salary,\n  SUM(salary) as total_payroll\nFROM employees;',
          explanation: 'Calculates various statistics about employee salaries.'
        },
        {
          title: 'GROUP BY with Aggregates',
          code: 'SELECT department, COUNT(*) as emp_count, AVG(salary) as avg_salary\nFROM employees\nGROUP BY department\nORDER BY avg_salary DESC;',
          explanation: 'Shows employee count and average salary for each department.'
        },
        {
          title: 'HAVING Clause',
          code: 'SELECT category, COUNT(*) as product_count, AVG(price) as avg_price\nFROM products\nGROUP BY category\nHAVING COUNT(*) > 10 AND AVG(price) > 50;',
          explanation: 'HAVING filters groups (use WHERE for row filtering before grouping).'
        }
      ],
      keyPoints: [
        'COUNT(*) counts all rows, COUNT(column) counts non-NULL values',
        'AVG ignores NULL values in calculations',
        'GROUP BY groups rows that have the same values',
        'HAVING filters groups after aggregation',
        'WHERE filters rows before aggregation',
        'All non-aggregated columns in SELECT must be in GROUP BY'
      ]
    }
  },
  {
    id: 'joins',
    title: 'JOINS - Combining Tables',
    category: 'Advanced Queries',
    level: 'intermediate',
    description: 'Combine data from multiple tables using joins',
    content: {
      explanation: 'JOINs combine rows from two or more tables based on related columns. Understanding joins is crucial for working with relational databases.',
      syntax: 'SELECT columns\nFROM table1\nJOIN_TYPE table2\nON table1.column = table2.column;',
      examples: [
        {
          title: 'INNER JOIN',
          code: 'SELECT e.first_name, e.last_name, d.department_name\nFROM employees e\nINNER JOIN departments d ON e.department_id = d.department_id;',
          explanation: 'Returns only employees who belong to a department (matching records in both tables).'
        },
        {
          title: 'LEFT JOIN',
          code: 'SELECT c.customer_name, o.order_id, o.order_date\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nORDER BY c.customer_name;',
          explanation: 'Returns all customers, including those without orders (NULL for order columns).'
        },
        {
          title: 'Multiple JOINS',
          code: 'SELECT o.order_id, c.customer_name, p.product_name, oi.quantity\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN products p ON oi.product_id = p.product_id;',
          explanation: 'Combines data from four tables to show complete order details.'
        },
        {
          title: 'SELF JOIN',
          code: 'SELECT e.first_name as employee, m.first_name as manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.employee_id;',
          explanation: 'Joins table to itself to show employee-manager relationships.'
        }
      ],
      keyPoints: [
        'INNER JOIN: Returns matching records in both tables',
        'LEFT JOIN: All left table records + matching right records',
        'RIGHT JOIN: All right table records + matching left records',
        'FULL OUTER JOIN: All records from both tables',
        'Use table aliases for readability',
        'Join condition typically uses foreign key relationships'
      ]
    }
  },
  {
    id: 'subqueries',
    title: 'Subqueries',
    category: 'Advanced Queries',
    level: 'intermediate',
    description: 'Use nested queries for complex data retrieval',
    content: {
      explanation: 'A subquery is a query nested inside another query. Subqueries can be used in SELECT, FROM, WHERE, and HAVING clauses.',
      syntax: 'SELECT columns\nFROM table\nWHERE column operator (SELECT column FROM table WHERE condition);',
      examples: [
        {
          title: 'Subquery in WHERE',
          code: 'SELECT first_name, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);',
          explanation: 'Finds employees earning more than the company average salary.'
        },
        {
          title: 'Subquery with IN',
          code: 'SELECT product_name, price\nFROM products\nWHERE category_id IN (\n  SELECT category_id \n  FROM categories \n  WHERE category_name IN (\'Electronics\', \'Computers\')\n);',
          explanation: 'Uses subquery to find products in specific categories.'
        },
        {
          title: 'Correlated Subquery',
          code: 'SELECT e.first_name, e.last_name, e.salary\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(salary)\n  FROM employees\n  WHERE department_id = e.department_id\n);',
          explanation: 'Finds employees earning more than their department\'s average (subquery references outer query).'
        },
        {
          title: 'Subquery in SELECT',
          code: 'SELECT \n  product_name,\n  price,\n  (SELECT AVG(price) FROM products) as avg_price,\n  price - (SELECT AVG(price) FROM products) as price_diff\nFROM products;',
          explanation: 'Shows each product\'s price compared to average price.'
        }
      ],
      keyPoints: [
        'Subqueries must return appropriate data type for context',
        'Single-row subqueries use =, <, >, etc.',
        'Multi-row subqueries use IN, ANY, ALL',
        'Correlated subqueries reference outer query columns',
        'EXISTS checks for existence of rows in subquery',
        'Subqueries can often be replaced with JOINs for better performance'
      ]
    }
  },
  {
    id: 'ddl-create',
    title: 'CREATE - Database Objects',
    category: 'DDL (Data Definition)',
    level: 'intermediate',
    description: 'Create databases, tables, and other database objects',
    content: {
      explanation: 'CREATE statements define database structure. They create databases, tables, indexes, views, and other objects.',
      syntax: 'CREATE TABLE table_name (\n  column1 datatype constraints,\n  column2 datatype constraints,\n  ...\n);',
      examples: [
        {
          title: 'Create Table with Constraints',
          code: 'CREATE TABLE employees (\n  employee_id INT PRIMARY KEY AUTO_INCREMENT,\n  first_name VARCHAR(50) NOT NULL,\n  last_name VARCHAR(50) NOT NULL,\n  email VARCHAR(100) UNIQUE NOT NULL,\n  hire_date DATE NOT NULL,\n  salary DECIMAL(10, 2) CHECK (salary > 0),\n  department_id INT,\n  FOREIGN KEY (department_id) REFERENCES departments(department_id)\n);',
          explanation: 'Creates employees table with various constraints for data integrity.'
        },
        {
          title: 'Create Index',
          code: 'CREATE INDEX idx_employee_email ON employees(email);\nCREATE INDEX idx_employee_name ON employees(last_name, first_name);',
          explanation: 'Indexes speed up queries on email and name columns.'
        },
        {
          title: 'Create Database',
          code: 'CREATE DATABASE company_db\nCHARACTER SET utf8mb4\nCOLLATE utf8mb4_unicode_ci;',
          explanation: 'Creates a new database with UTF-8 character encoding.'
        }
      ],
      keyPoints: [
        'PRIMARY KEY uniquely identifies each row',
        'FOREIGN KEY maintains referential integrity',
        'NOT NULL prevents null values',
        'UNIQUE ensures no duplicate values',
        'CHECK validates data against conditions',
        'AUTO_INCREMENT generates sequential numbers',
        'Choose appropriate data types for efficiency'
      ]
    }
  },
  {
    id: 'ddl-alter',
    title: 'ALTER - Modifying Structure',
    category: 'DDL (Data Definition)',
    level: 'intermediate',
    description: 'Modify existing database table structures',
    content: {
      explanation: 'ALTER TABLE modifies existing table structure by adding, modifying, or dropping columns and constraints.',
      syntax: 'ALTER TABLE table_name\nADD|MODIFY|DROP column_name datatype constraints;',
      examples: [
        {
          title: 'Add Column',
          code: 'ALTER TABLE employees\nADD phone_number VARCHAR(20),\nADD date_of_birth DATE;',
          explanation: 'Adds new columns to existing table.'
        },
        {
          title: 'Modify Column',
          code: 'ALTER TABLE employees\nMODIFY COLUMN salary DECIMAL(12, 2);',
          explanation: 'Changes salary column to allow larger values.'
        },
        {
          title: 'Add Constraint',
          code: 'ALTER TABLE orders\nADD CONSTRAINT fk_customer\nFOREIGN KEY (customer_id) REFERENCES customers(customer_id);',
          explanation: 'Adds foreign key constraint to existing table.'
        },
        {
          title: 'Drop Column',
          code: 'ALTER TABLE employees\nDROP COLUMN middle_name;',
          explanation: 'Removes column from table (data is lost!).'
        }
      ],
      keyPoints: [
        'ALTER TABLE can add, modify, or drop columns',
        'Be cautious - changes can cause data loss',
        'Adding NOT NULL column to populated table requires DEFAULT',
        'Foreign keys may prevent certain modifications',
        'Consider impact on existing applications',
        'Always backup before structural changes'
      ]
    }
  },
  {
    id: 'constraints',
    title: 'Constraints & Data Integrity',
    category: 'DDL (Data Definition)',
    level: 'intermediate',
    description: 'Ensure data quality and integrity with constraints',
    content: {
      explanation: 'Constraints enforce rules at the database level to maintain data accuracy and consistency.',
      examples: [
        {
          title: 'Primary Key',
          code: 'CREATE TABLE products (\n  product_id INT PRIMARY KEY,\n  product_name VARCHAR(100) NOT NULL\n);\n\n-- Composite primary key\nCREATE TABLE order_items (\n  order_id INT,\n  product_id INT,\n  quantity INT,\n  PRIMARY KEY (order_id, product_id)\n);',
          explanation: 'Primary keys uniquely identify records. Composite keys use multiple columns.'
        },
        {
          title: 'Foreign Key with Actions',
          code: 'CREATE TABLE orders (\n  order_id INT PRIMARY KEY,\n  customer_id INT NOT NULL,\n  FOREIGN KEY (customer_id) \n    REFERENCES customers(customer_id)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\n);',
          explanation: 'CASCADE automatically propagates changes to related records.'
        },
        {
          title: 'Check Constraints',
          code: 'CREATE TABLE products (\n  product_id INT PRIMARY KEY,\n  price DECIMAL(10,2) CHECK (price >= 0),\n  stock INT CHECK (stock >= 0),\n  rating DECIMAL(3,2) CHECK (rating BETWEEN 0 AND 5)\n);',
          explanation: 'CHECK constraints validate data before insertion.'
        },
        {
          title: 'Unique Constraint',
          code: 'CREATE TABLE users (\n  user_id INT PRIMARY KEY,\n  email VARCHAR(100) UNIQUE NOT NULL,\n  username VARCHAR(50) UNIQUE NOT NULL\n);',
          explanation: 'UNIQUE ensures no duplicate values in specified columns.'
        }
      ],
      keyPoints: [
        'PRIMARY KEY: Unique + Not Null identifier',
        'FOREIGN KEY: Maintains referential integrity',
        'UNIQUE: No duplicate values allowed',
        'NOT NULL: Column must have a value',
        'CHECK: Custom validation rules',
        'DEFAULT: Provides value if none specified',
        'Constraints can be named for better management'
      ]
    }
  },

  // ADVANCED LEVEL
  {
    id: 'views',
    title: 'Views',
    category: 'Database Objects',
    level: 'advanced',
    description: 'Create virtual tables with views',
    content: {
      explanation: 'Views are virtual tables based on SELECT queries. They simplify complex queries, enhance security, and provide data abstraction.',
      syntax: 'CREATE VIEW view_name AS\nSELECT columns\nFROM tables\nWHERE conditions;',
      examples: [
        {
          title: 'Simple View',
          code: 'CREATE VIEW employee_summary AS\nSELECT \n  employee_id,\n  CONCAT(first_name, \' \', last_name) as full_name,\n  department_name,\n  salary\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;\n\n-- Use the view\nSELECT * FROM employee_summary WHERE salary > 70000;',
          explanation: 'Views can be queried like regular tables.'
        },
        {
          title: 'Security View',
          code: 'CREATE VIEW employee_public AS\nSELECT \n  employee_id,\n  first_name,\n  last_name,\n  department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;\n-- Hides sensitive salary information',
          explanation: 'Use views to expose only necessary data to users.'
        },
        {
          title: 'Aggregate View',
          code: 'CREATE VIEW department_statistics AS\nSELECT \n  d.department_name,\n  COUNT(*) as employee_count,\n  AVG(e.salary) as avg_salary,\n  MAX(e.salary) as max_salary\nFROM departments d\nLEFT JOIN employees e ON d.department_id = e.department_id\nGROUP BY d.department_id, d.department_name;',
          explanation: 'Pre-computed aggregations for reporting.'
        }
      ],
      keyPoints: [
        'Views don\'t store data - they execute query each time',
        'Materialized views cache results for performance',
        'Can simplify complex joins and aggregations',
        'Provide security by limiting data access',
        'Some views are updatable (simple views)',
        'Use views for consistent business logic',
        'Can impact performance if overused'
      ]
    }
  },
  {
    id: 'indexes',
    title: 'Indexes & Performance',
    category: 'Performance Tuning',
    level: 'advanced',
    description: 'Optimize query performance with indexes',
    content: {
      explanation: 'Indexes are data structures that improve query performance by allowing faster data retrieval. They work like book indexes, helping the database find data without scanning every row.',
      syntax: 'CREATE INDEX index_name\nON table_name (column1, column2, ...);',
      examples: [
        {
          title: 'Single Column Index',
          code: 'CREATE INDEX idx_employee_email ON employees(email);\n\n-- Query will use index\nSELECT * FROM employees WHERE email = \'john@company.com\';',
          explanation: 'Speeds up lookups on email column.'
        },
        {
          title: 'Composite Index',
          code: 'CREATE INDEX idx_order_customer_date \nON orders(customer_id, order_date);\n\n-- Efficient for queries like:\nSELECT * FROM orders \nWHERE customer_id = 123 \nAND order_date > \'2024-01-01\';',
          explanation: 'Multi-column index useful for queries filtering on both columns.'
        },
        {
          title: 'Unique Index',
          code: 'CREATE UNIQUE INDEX idx_username ON users(username);\n\n-- Prevents duplicate usernames and speeds up lookups',
          explanation: 'Enforces uniqueness while providing performance benefits.'
        },
        {
          title: 'Analyze Index Usage',
          code: 'EXPLAIN SELECT * FROM employees WHERE last_name = \'Smith\';\n\n-- Shows if query uses indexes',
          explanation: 'EXPLAIN helps identify performance issues.'
        }
      ],
      keyPoints: [
        'Indexes speed up SELECT but slow down INSERT/UPDATE/DELETE',
        'Primary keys automatically create indexes',
        'Foreign keys should usually be indexed',
        'Index columns used in WHERE, JOIN, ORDER BY',
        'Don\'t over-index - balance read vs write performance',
        'Composite indexes: column order matters',
        'Regular index maintenance is important',
        'Monitor and remove unused indexes'
      ]
    }
  },
  {
    id: 'transactions',
    title: 'Transactions & ACID',
    category: 'TCL (Transaction Control)',
    level: 'advanced',
    description: 'Ensure data consistency with transactions',
    content: {
      explanation: 'Transactions group multiple operations into a single unit of work. ACID properties (Atomicity, Consistency, Isolation, Durability) ensure data integrity.',
      syntax: 'START TRANSACTION;\n-- SQL statements\nCOMMIT; -- or ROLLBACK;',
      examples: [
        {
          title: 'Bank Transfer Transaction',
          code: 'START TRANSACTION;\n\nUPDATE accounts \nSET balance = balance - 1000 \nWHERE account_id = 101;\n\nUPDATE accounts \nSET balance = balance + 1000 \nWHERE account_id = 202;\n\nCOMMIT; -- Both updates succeed or both fail',
          explanation: 'Ensures money isn\'t lost if operation fails halfway.'
        },
        {
          title: 'Transaction with Rollback',
          code: 'START TRANSACTION;\n\nINSERT INTO orders (customer_id, total) \nVALUES (123, 500.00);\n\n-- Check if customer has credit\nSELECT credit_limit FROM customers WHERE customer_id = 123;\n\n-- If insufficient credit:\nROLLBACK; -- Undoes the INSERT\n\n-- If sufficient credit:\nCOMMIT; -- Saves the INSERT',
          explanation: 'ROLLBACK undoes all changes since transaction started.'
        },
        {
          title: 'Savepoints',
          code: 'START TRANSACTION;\n\nINSERT INTO orders VALUES (...);\nSAVEPOINT order_created;\n\nINSERT INTO order_items VALUES (...);\nSAVEPOINT items_added;\n\nUPDATE inventory SET stock = stock - 1;\n-- Error occurs\n\nROLLBACK TO items_added; -- Undo only inventory update\nCOMMIT;',
          explanation: 'Savepoints allow partial rollbacks within transactions.'
        }
      ],
      keyPoints: [
        'ACID: Atomicity, Consistency, Isolation, Durability',
        'Atomicity: All or nothing - no partial completion',
        'Consistency: Database remains in valid state',
        'Isolation: Concurrent transactions don\'t interfere',
        'Durability: Committed data survives system failures',
        'Auto-commit mode commits each statement automatically',
        'Long transactions can cause locks and performance issues',
        'Use appropriate isolation levels'
      ]
    }
  },
  {
    id: 'stored-procedures',
    title: 'Stored Procedures',
    category: 'Programmability',
    level: 'advanced',
    description: 'Create reusable SQL code blocks',
    content: {
      explanation: 'Stored procedures are precompiled SQL code stored in the database. They accept parameters, contain logic, and can be called from applications.',
      syntax: 'CREATE PROCEDURE procedure_name(parameters)\nBEGIN\n  -- SQL statements\nEND;',
      examples: [
        {
          title: 'Simple Procedure',
          code: 'CREATE PROCEDURE GetEmployeesByDept(IN dept_name VARCHAR(50))\nBEGIN\n  SELECT * FROM employees\n  WHERE department = dept_name;\nEND;\n\n-- Call procedure\nCALL GetEmployeesByDept(\'Sales\');',
          explanation: 'Parameterized query encapsulated in a procedure.'
        },
        {
          title: 'Procedure with Logic',
          code: 'CREATE PROCEDURE ProcessOrder(\n  IN p_customer_id INT,\n  IN p_product_id INT,\n  IN p_quantity INT,\n  OUT p_order_id INT\n)\nBEGIN\n  DECLARE v_price DECIMAL(10,2);\n  \n  -- Get product price\n  SELECT price INTO v_price FROM products WHERE product_id = p_product_id;\n  \n  -- Create order\n  INSERT INTO orders (customer_id, total, order_date)\n  VALUES (p_customer_id, v_price * p_quantity, NOW());\n  \n  SET p_order_id = LAST_INSERT_ID();\n  \n  -- Update inventory\n  UPDATE products SET stock = stock - p_quantity\n  WHERE product_id = p_product_id;\nEND;',
          explanation: 'Complex business logic with variables and multiple operations.'
        },
        {
          title: 'Error Handling',
          code: 'CREATE PROCEDURE SafeTransfer(\n  IN from_account INT,\n  IN to_account INT,\n  IN amount DECIMAL(10,2)\n)\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n  BEGIN\n    ROLLBACK;\n    SELECT \'Error occurred, transaction rolled back\' AS message;\n  END;\n  \n  START TRANSACTION;\n  \n  UPDATE accounts SET balance = balance - amount WHERE account_id = from_account;\n  UPDATE accounts SET balance = balance + amount WHERE account_id = to_account;\n  \n  COMMIT;\nEND;',
          explanation: 'Automatic rollback on errors ensures data integrity.'
        }
      ],
      keyPoints: [
        'Reduce network traffic - execute multiple statements',
        'Improve performance - precompiled and cached',
        'Enhance security - grant access to procedure, not tables',
        'Centralize business logic',
        'Support parameters: IN, OUT, INOUT',
        'Can use variables, loops, conditionals',
        'Use for complex operations and validations',
        'Version control is important for maintenance'
      ]
    }
  },
  {
    id: 'triggers',
    title: 'Triggers',
    category: 'Programmability',
    level: 'advanced',
    description: 'Automate actions with database triggers',
    content: {
      explanation: 'Triggers are stored procedures that automatically execute in response to specific events (INSERT, UPDATE, DELETE) on a table.',
      syntax: 'CREATE TRIGGER trigger_name\nBEFORE|AFTER INSERT|UPDATE|DELETE\nON table_name\nFOR EACH ROW\nBEGIN\n  -- trigger logic\nEND;',
      examples: [
        {
          title: 'Audit Trail Trigger',
          code: 'CREATE TRIGGER employee_audit\nAFTER UPDATE ON employees\nFOR EACH ROW\nBEGIN\n  INSERT INTO employee_audit (\n    employee_id,\n    old_salary,\n    new_salary,\n    changed_by,\n    changed_at\n  )\n  VALUES (\n    NEW.employee_id,\n    OLD.salary,\n    NEW.salary,\n    USER(),\n    NOW()\n  );\nEND;',
          explanation: 'Automatically logs salary changes for compliance.'
        },
        {
          title: 'Validation Trigger',
          code: 'CREATE TRIGGER validate_order\nBEFORE INSERT ON orders\nFOR EACH ROW\nBEGIN\n  DECLARE customer_credit DECIMAL(10,2);\n  \n  SELECT credit_limit INTO customer_credit\n  FROM customers\n  WHERE customer_id = NEW.customer_id;\n  \n  IF NEW.total > customer_credit THEN\n    SIGNAL SQLSTATE \'45000\'\n    SET MESSAGE_TEXT = \'Order exceeds customer credit limit\';\n  END IF;\nEND;',
          explanation: 'Prevents orders that exceed credit limits.'
        },
        {
          title: 'Update Timestamp Trigger',
          code: 'CREATE TRIGGER update_modified_time\nBEFORE UPDATE ON products\nFOR EACH ROW\nBEGIN\n  SET NEW.updated_at = NOW();\n  SET NEW.updated_by = USER();\nEND;',
          explanation: 'Automatically maintains timestamp and user fields.'
        },
        {
          title: 'Inventory Management Trigger',
          code: 'CREATE TRIGGER update_inventory\nAFTER INSERT ON order_items\nFOR EACH ROW\nBEGIN\n  UPDATE products\n  SET stock_quantity = stock_quantity - NEW.quantity\n  WHERE product_id = NEW.product_id;\n  \n  -- Alert if stock is low\n  IF (SELECT stock_quantity FROM products WHERE product_id = NEW.product_id) < 10 THEN\n    INSERT INTO low_stock_alerts (product_id, alert_date)\n    VALUES (NEW.product_id, NOW());\n  END IF;\nEND;',
          explanation: 'Automatically updates inventory and creates alerts.'
        }
      ],
      keyPoints: [
        'BEFORE triggers: Validate/modify data before operation',
        'AFTER triggers: Audit/cascade changes after operation',
        'NEW: Refers to new row (INSERT, UPDATE)',
        'OLD: Refers to old row (UPDATE, DELETE)',
        'Use sparingly - can impact performance',
        'Can\'t call stored procedures that return results',
        'Be careful with recursive triggers',
        'Document triggers - they\'re "hidden" logic',
        'Consider alternatives like application code'
      ]
    }
  },
  {
    id: 'normalization',
    title: 'Database Normalization',
    category: 'Database Design',
    level: 'advanced',
    description: 'Design efficient database schemas',
    content: {
      explanation: 'Normalization is the process of organizing data to reduce redundancy and improve data integrity. It involves dividing tables and establishing relationships.',
      examples: [
        {
          title: 'Unnormalized (0NF)',
          code: '-- Bad: Repeating groups and redundancy\nCREATE TABLE orders_bad (\n  order_id INT,\n  customer_name VARCHAR(100),\n  customer_email VARCHAR(100),\n  customer_phone VARCHAR(20),\n  product_1 VARCHAR(100),\n  product_2 VARCHAR(100),\n  product_3 VARCHAR(100)\n);',
          explanation: 'Multiple products in one row causes problems when varying quantities of products.'
        },
        {
          title: 'First Normal Form (1NF)',
          code: '-- Each column contains atomic values\nCREATE TABLE orders (\n  order_id INT PRIMARY KEY,\n  customer_name VARCHAR(100),\n  customer_email VARCHAR(100),\n  product_name VARCHAR(100),\n  quantity INT\n);\n-- Problem: Customer data repeats for each product',
          explanation: 'Eliminate repeating groups - each field contains single value.'
        },
        {
          title: 'Second Normal Form (2NF)',
          code: '-- Separate entities into different tables\nCREATE TABLE customers (\n  customer_id INT PRIMARY KEY,\n  customer_name VARCHAR(100),\n  customer_email VARCHAR(100)\n);\n\nCREATE TABLE orders (\n  order_id INT PRIMARY KEY,\n  customer_id INT,\n  order_date DATE,\n  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)\n);\n\nCREATE TABLE order_items (\n  order_id INT,\n  product_id INT,\n  quantity INT,\n  PRIMARY KEY (order_id, product_id)\n);',
          explanation: 'Remove partial dependencies - non-key attributes depend on entire primary key.'
        },
        {
          title: 'Third Normal Form (3NF)',
          code: '-- Remove transitive dependencies\nCREATE TABLE employees (\n  employee_id INT PRIMARY KEY,\n  first_name VARCHAR(50),\n  last_name VARCHAR(50),\n  department_id INT,\n  FOREIGN KEY (department_id) REFERENCES departments(department_id)\n);\n\nCREATE TABLE departments (\n  department_id INT PRIMARY KEY,\n  department_name VARCHAR(100),\n  manager_id INT\n);\n-- Not: employee_id, first_name, department_name, manager_name',
          explanation: 'Non-key attributes depend only on primary key, not on other non-key attributes.'
        }
      ],
      keyPoints: [
        '1NF: Atomic values, no repeating groups',
        '2NF: 1NF + no partial dependencies',
        '3NF: 2NF + no transitive dependencies',
        'BCNF: Stricter version of 3NF',
        'Benefits: Reduces redundancy, improves integrity',
        'Trade-offs: More joins, possible performance impact',
        'Denormalization: Sometimes needed for performance',
        'Balance normalization with real-world requirements'
      ]
    }
  },
  {
    id: 'performance-tuning',
    title: 'Query Optimization',
    category: 'Performance Tuning',
    level: 'advanced',
    description: 'Optimize SQL queries for better performance',
    content: {
      explanation: 'Query optimization involves writing efficient SQL and understanding how the database executes queries. Small changes can dramatically improve performance.',
      examples: [
        {
          title: 'Use EXPLAIN',
          code: 'EXPLAIN SELECT e.first_name, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nWHERE e.salary > 70000;\n\n-- Shows execution plan, indexes used, rows scanned',
          explanation: 'Always analyze slow queries with EXPLAIN to identify bottlenecks.'
        },
        {
          title: 'Avoid SELECT *',
          code: '-- Inefficient\nSELECT * FROM employees;\n\n-- Better: Select only needed columns\nSELECT employee_id, first_name, last_name, email\nFROM employees;',
          explanation: 'Reduces data transfer and memory usage.'
        },
        {
          title: 'Use WHERE Instead of HAVING',
          code: '-- Inefficient: HAVING filters after grouping\nSELECT department, COUNT(*)\nFROM employees\nGROUP BY department\nHAVING department = \'Sales\';\n\n-- Better: WHERE filters before grouping\nSELECT department, COUNT(*)\nFROM employees\nWHERE department = \'Sales\'\nGROUP BY department;',
          explanation: 'Filter rows early to reduce processing.'
        },
        {
          title: 'Optimize Joins',
          code: '-- Inefficient: Function on joined column\nSELECT *\nFROM orders o\nJOIN customers c ON LOWER(o.customer_email) = LOWER(c.email);\n\n-- Better: Index can\'t be used with functions\nSELECT *\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id;',
          explanation: 'Use indexed columns in join conditions without functions.'
        },
        {
          title: 'Use EXISTS vs IN',
          code: '-- For large subqueries, EXISTS can be faster\nSELECT *\nFROM customers c\nWHERE EXISTS (\n  SELECT 1\n  FROM orders o\n  WHERE o.customer_id = c.customer_id\n  AND o.order_date > \'2024-01-01\'\n);\n\n-- IN loads entire subquery result\nSELECT *\nFROM customers c\nWHERE c.customer_id IN (\n  SELECT customer_id FROM orders WHERE order_date > \'2024-01-01\'\n);',
          explanation: 'EXISTS stops at first match; IN processes all results.'
        },
        {
          title: 'Limit Results',
          code: 'SELECT product_name, price\nFROM products\nORDER BY created_at DESC\nLIMIT 20;\n\n-- Don\'t fetch all data if you only need some',
          explanation: 'Use LIMIT to reduce data transfer and processing.'
        }
      ],
      keyPoints: [
        'Profile queries with EXPLAIN and EXPLAIN ANALYZE',
        'Index columns used in WHERE, JOIN, ORDER BY',
        'Avoid functions on indexed columns in WHERE',
        'Use covering indexes when possible',
        'Partition large tables for better performance',
        'Cache frequently accessed data',
        'Denormalize when read performance is critical',
        'Monitor slow query logs',
        'Update statistics for accurate query plans',
        'Consider query result caching at application level'
      ]
    }
  },
  {
    id: 'window-functions',
    title: 'Window Functions',
    category: 'Advanced Queries',
    level: 'advanced',
    description: 'Perform calculations across row sets',
    content: {
      explanation: 'Window functions perform calculations across a set of rows related to the current row. Unlike aggregate functions, they don\'t group rows into a single output.',
      syntax: 'function() OVER (\n  [PARTITION BY partition_expression]\n  [ORDER BY sort_expression]\n  [ROWS|RANGE frame_specification]\n)',
      examples: [
        {
          title: 'ROW_NUMBER',
          code: 'SELECT \n  employee_id,\n  first_name,\n  department,\n  salary,\n  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) as dept_rank\nFROM employees;\n\n-- Assigns sequential number within each department',
          explanation: 'Useful for pagination and ranking.'
        },
        {
          title: 'RANK and DENSE_RANK',
          code: 'SELECT \n  product_name,\n  category,\n  sales,\n  RANK() OVER (PARTITION BY category ORDER BY sales DESC) as rank,\n  DENSE_RANK() OVER (PARTITION BY category ORDER BY sales DESC) as dense_rank\nFROM product_sales;\n\n-- RANK: 1,2,2,4  DENSE_RANK: 1,2,2,3',
          explanation: 'RANK skips numbers after ties; DENSE_RANK doesn\'t.'
        },
        {
          title: 'Running Total',
          code: 'SELECT \n  order_date,\n  daily_sales,\n  SUM(daily_sales) OVER (ORDER BY order_date) as running_total\nFROM daily_sales_summary\nORDER BY order_date;',
          explanation: 'Calculates cumulative sum without GROUP BY.'
        },
        {
          title: 'Moving Average',
          code: 'SELECT \n  sale_date,\n  amount,\n  AVG(amount) OVER (\n    ORDER BY sale_date\n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) as seven_day_avg\nFROM sales;',
          explanation: 'Calculates 7-day moving average for trend analysis.'
        },
        {
          title: 'LAG and LEAD',
          code: 'SELECT \n  sale_date,\n  amount,\n  LAG(amount, 1) OVER (ORDER BY sale_date) as prev_day_amount,\n  LEAD(amount, 1) OVER (ORDER BY sale_date) as next_day_amount,\n  amount - LAG(amount, 1) OVER (ORDER BY sale_date) as daily_change\nFROM sales;',
          explanation: 'Access previous or next row values for comparisons.'
        }
      ],
      keyPoints: [
        'Don\'t collapse rows like GROUP BY does',
        'PARTITION BY divides result set into partitions',
        'ORDER BY determines calculation order within partition',
        'Frame clause (ROWS/RANGE) defines window size',
        'Common functions: ROW_NUMBER, RANK, DENSE_RANK, NTILE',
        'Aggregate functions work as window functions too',
        'LAG/LEAD access previous/next rows',
        'FIRST_VALUE/LAST_VALUE get boundary values',
        'More efficient than self-joins for many use cases'
      ]
    }
  },
  {
    id: 'cte',
    title: 'Common Table Expressions (CTEs)',
    category: 'Advanced Queries',
    level: 'advanced',
    description: 'Create temporary result sets with CTEs',
    content: {
      explanation: 'CTEs (WITH clause) create temporary named result sets that exist only during query execution. They improve readability and enable recursive queries.',
      syntax: 'WITH cte_name AS (\n  SELECT ...\n)\nSELECT * FROM cte_name;',
      examples: [
        {
          title: 'Simple CTE',
          code: 'WITH high_earners AS (\n  SELECT employee_id, first_name, last_name, salary\n  FROM employees\n  WHERE salary > 80000\n)\nSELECT * FROM high_earners\nWHERE first_name LIKE \'J%\'\nORDER BY salary DESC;',
          explanation: 'Makes complex queries more readable by breaking them into steps.'
        },
        {
          title: 'Multiple CTEs',
          code: 'WITH \ndepartment_avg AS (\n  SELECT department_id, AVG(salary) as avg_salary\n  FROM employees\n  GROUP BY department_id\n),\nrich_departments AS (\n  SELECT * FROM department_avg WHERE avg_salary > 70000\n)\nSELECT e.first_name, e.last_name, d.department_name, da.avg_salary\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN rich_departments da ON e.department_id = da.department_id;',
          explanation: 'Chain multiple CTEs for complex analysis.'
        },
        {
          title: 'Recursive CTE - Hierarchy',
          code: 'WITH RECURSIVE employee_hierarchy AS (\n  -- Base case: top-level managers\n  SELECT employee_id, first_name, manager_id, 1 as level\n  FROM employees\n  WHERE manager_id IS NULL\n  \n  UNION ALL\n  \n  -- Recursive case: their reports\n  SELECT e.employee_id, e.first_name, e.manager_id, eh.level + 1\n  FROM employees e\n  JOIN employee_hierarchy eh ON e.manager_id = eh.employee_id\n)\nSELECT * FROM employee_hierarchy\nORDER BY level, employee_id;',
          explanation: 'Traverses hierarchical data like org charts.'
        },
        {
          title: 'Recursive CTE - Number Series',
          code: 'WITH RECURSIVE date_series AS (\n  SELECT DATE(\'2024-01-01\') as date\n  UNION ALL\n  SELECT DATE_ADD(date, INTERVAL 1 DAY)\n  FROM date_series\n  WHERE date < \'2024-01-31\'\n)\nSELECT ds.date, COALESCE(s.amount, 0) as sales\nFROM date_series ds\nLEFT JOIN sales s ON ds.date = s.sale_date;',
          explanation: 'Generates series of dates to fill gaps in data.'
        }
      ],
      keyPoints: [
        'CTEs improve query readability and maintenance',
        'Can reference earlier CTEs in the same WITH clause',
        'Recursive CTEs need base case and recursive case',
        'Use for hierarchies, graphs, series generation',
        'More readable than subqueries for complex queries',
        'Can be used multiple times in main query',
        'Not materialized - executed each time referenced',
        'Consider views for frequently used CTEs',
        'Add MAXRECURSION limit for safety'
      ]
    }
  },
];

export const getCategorizedTopics = () => {
  const categories = new Map<string, SQLTopic[]>();
  
  sqlCurriculum.forEach(topic => {
    if (!categories.has(topic.category)) {
      categories.set(topic.category, []);
    }
    categories.get(topic.category)!.push(topic);
  });
  
  return categories;
};

export const getTopicsByLevel = (level: 'beginner' | 'intermediate' | 'advanced') => {
  return sqlCurriculum.filter(topic => topic.level === level);
};
