-- PL/SQL Learning Game Seed Data
-- This script populates the database with initial data

-- Insert "The Database Detective" Story
INSERT INTO stories (title, description, total_chapters) VALUES
(
    'The Database Detective',
    'You are a database detective solving mysteries using SQL. Each challenge uncovers clues to solve the case!',
    6
)
ON CONFLICT DO NOTHING;

-- Insert sample achievements
INSERT INTO achievements (name, description, icon, points_reward, criteria) VALUES
('First Steps', 'Complete your first challenge', '🎯', 10, '{"type": "challenges_completed", "value": 1}'),
('On Fire', 'Complete 5 challenges in a row', '🔥', 50, '{"type": "streak", "value": 5}'),
('Scholar', 'Complete all quizzes in a category', '📚', 100, '{"type": "quizzes_completed", "value": 10}'),
('Speed Demon', 'Complete a challenge in under 5 minutes', '⚡', 25, '{"type": "time_limit", "value": 300}'),
('Master', 'Reach level 5', '🏆', 200, '{"type": "level", "value": 5}'),
('Perfect Score', 'Pass all test cases on first try', '💯', 30, '{"type": "perfect_first_try", "value": 1}'),
('Bookworm', 'Read all tutorial articles', '📖', 75, '{"type": "tutorials_read", "value": 10}'),
('Star Student', 'Maintain a 7-day completion streak', '🌟', 150, '{"type": "streak", "value": 7}')
ON CONFLICT DO NOTHING;

-- Insert "The Database Detective" Story Challenges
-- Chapter 1: The First Clue (Basic SELECT)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 1: The First Clue 🕵️',
    'Your detective journey begins! Learn the basics of SELECT.',
    '🎭 STORY: You''re a new database detective, and this is your first case! The HR manager needs your help to view employee records.

📝 YOUR FIRST MISSION: Write a SQL query to select all columns from the employees table.

💡 THIS IS SUPER SIMPLE:
- Use SELECT * FROM employees;
- The * means "all columns"
- Don''t forget the semicolon at the end!

🎯 Remember: SELECT is the most basic SQL command for retrieving data!',
    'easy',
    'storyline',
    20,
    s.id,
    1,
    'You are in the detective training room. A case file sits on your desk.',
    '🕵️ "Welcome, new detective!" says your mentor. "Every great detective starts with the basics. Your first task: view all employee records using SELECT. Simple, right? Let''s begin your journey!"',
    'Detective Smith',
    '🕵️',
    'Your Mentor',
    'Welcome, rookie! I''m Detective Smith, and I''ll be your guide. Every great detective starts with the basics. Your first mission is simple: write a SELECT query to view all employees. Think you can handle it?',
    'Detective Training Room',
    '🏛️',
    'Write a SELECT query to view all employees',
    'Excellent! You''ve retrieved all employee records. You''re officially a database detective now! 🎉',
    '-- Write a SELECT query to get all columns from the employees table
-- Use SELECT * FROM employees;


',
    'SELECT * FROM employees;',
    '[
        {
            "description": "Query should use SELECT * FROM employees",
            "expectedOutput": "SELECT",
            "input": null,
            "requiredKeywords": ["SELECT", "FROM", "employees"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use SELECT * FROM employees;", "The * means all columns", "Don''t forget the semicolon"]'::jsonb,
    1
FROM stories s
WHERE s.title = 'The Database Detective';

-- Chapter 2: The Missing Employee (SELECT with WHERE)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message, query_result_data,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 2: The Missing Employee 🔍',
    'A key employee has gone missing. Find them using WHERE!',
    '🎭 STORY: Great job on your first case! Now you''re ready for a real investigation. Employee ID 101 has disappeared from the system. Your mission: Write a SQL query to find this specific employee.

📋 REQUIREMENTS:
- Write a SELECT query
- Use WHERE clause to filter by employee_id = 101
- Select all columns (*) from the employees table

💡 HINT: WHERE clause filters rows based on conditions. Use WHERE employee_id = 101',
    'easy',
    'storyline',
    40,
    s.id,
    2,
    'You are in the HR office. The manager is panicking about missing employee data.',
    '📞 The phone rings urgently. "Detective! We need your help! Employee 101 is missing from our system. Can you find them?" You open your SQL toolkit. "Time to put my skills to work," you think, as you begin writing your query...',
    'HR Manager Linda',
    '👩‍💼',
    'HR Department Manager',
    'Oh thank goodness you''re here! Employee #101, John Smith, has completely vanished from our database! He was here yesterday, but now... nothing! Can you help me find him? Write a SELECT query with WHERE to search for employee 101!',
    'HR Office',
    '🏢',
    'Find the missing employee with ID 101 using WHERE clause',
    'Amazing detective work! You found John Smith in the Engineering department. The case is solved! 🎊',
    '[
        {
            "employee_id": 101,
            "name": "John Smith",
            "department": "Engineering",
            "status": "Found"
        }
    ]'::jsonb,
    '-- Write a SELECT query to find employee with ID 101
-- Use WHERE clause to filter by employee_id = 101


',
    'SELECT * FROM employees WHERE employee_id = 101;',
    '[
        {
            "description": "Query should use SELECT with WHERE clause",
            "expectedOutput": "SELECT",
            "input": null,
            "requiredKeywords": ["SELECT", "FROM", "employees", "WHERE", "employee_id", "101"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use SELECT * FROM employees WHERE employee_id = 101;", "WHERE filters rows based on conditions", "Use = for equality comparison"]'::jsonb,
    1
FROM stories s
WHERE s.title = 'The Database Detective';

-- Chapter 3: Sorting the Evidence (ORDER BY)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message, query_result_data,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 3: Sorting the Evidence 📊',
    'Sort employee records by name to organize the evidence.',
    '🎭 STORY: The evidence is piling up! To make sense of it all, you need to organize the employee records. Your mission: Sort all employees by their name in alphabetical order.

📋 REQUIREMENTS:
- Write a SELECT query to get all employees
- Use ORDER BY to sort by name column
- Sort in ascending order (A to Z)

💡 HINT: ORDER BY name ASC will sort alphabetically. ASC is optional (it''s the default).',
    'easy',
    'storyline',
    50,
    s.id,
    3,
    'You are in the evidence room. Files are scattered everywhere.',
    '📁 "Detective, we need to organize these files!" says the evidence clerk. "Can you sort all employees by name? It will help us find patterns in the case." You nod and start writing your query...',
    'Evidence Clerk Tom',
    '📋',
    'Evidence Room Clerk',
    'Hey detective! These employee records are a mess. Can you help me sort them by name? Write a SELECT query with ORDER BY to organize them alphabetically. It''ll make our investigation much easier!',
    'Evidence Room',
    '📁',
    'Sort all employees by name using ORDER BY',
    'Perfect! The records are now organized alphabetically. This will help us spot patterns! 📊',
    '[
        {"name": "Alice Johnson", "department": "Sales"},
        {"name": "Bob Williams", "department": "Marketing"},
        {"name": "John Smith", "department": "Engineering"}
    ]'::jsonb,
    '-- Write a SELECT query to get all employees sorted by name
-- Use ORDER BY to sort alphabetically


',
    'SELECT * FROM employees ORDER BY name;',
    '[
        {
            "description": "Query should use SELECT with ORDER BY",
            "expectedOutput": "SELECT",
            "input": null,
            "requiredKeywords": ["SELECT", "FROM", "employees", "ORDER BY", "name"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use SELECT * FROM employees ORDER BY name;", "ORDER BY sorts the results", "name is the column to sort by"]'::jsonb,
    1
FROM stories s
WHERE s.title = 'The Database Detective';

-- Chapter 4: Updating the Record (UPDATE)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message, query_result_data,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 4: Updating the Record ✏️',
    'Update employee information to correct the database.',
    '🎭 STORY: The investigation reveals that employee 101''s department was incorrectly recorded. You need to update it to "Engineering".

📋 REQUIREMENTS:
- Write an UPDATE statement
- Update the employees table
- Set department = ''Engineering''
- Use WHERE to target employee_id = 101

💡 HINT: UPDATE employees SET department = ''Engineering'' WHERE employee_id = 101;',
    'medium',
    'storyline',
    60,
    s.id,
    4,
    'You are in the records office. A correction needs to be made.',
    '📝 "Detective, we found an error!" says the records manager. "Employee 101''s department is wrong. Can you update it to Engineering?" You pull out your SQL toolkit...',
    'Records Manager Sarah',
    '📝',
    'Records Department Manager',
    'Detective! We discovered that employee 101''s department was recorded incorrectly. Can you update it to "Engineering"? Write an UPDATE statement with WHERE to fix this record!',
    'Records Office',
    '📝',
    'Update employee 101''s department to Engineering',
    'Great work! The record has been updated. The database is now accurate! ✏️',
    '[
        {
            "employee_id": 101,
            "name": "John Smith",
            "department": "Engineering",
            "status": "Updated"
        }
    ]'::jsonb,
    '-- Write an UPDATE statement to change employee 101''s department
-- Set department to ''Engineering''
-- Use WHERE to target employee_id = 101


',
    'UPDATE employees SET department = ''Engineering'' WHERE employee_id = 101;',
    '[
        {
            "description": "Query should use UPDATE with SET and WHERE",
            "expectedOutput": "UPDATE",
            "input": null,
            "requiredKeywords": ["UPDATE", "employees", "SET", "department", "Engineering", "WHERE", "employee_id", "101"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use UPDATE employees SET department = ''Engineering'' WHERE employee_id = 101;", "SET specifies what to change", "WHERE specifies which row to update"]'::jsonb,
    2
FROM stories s
WHERE s.title = 'The Database Detective';

-- Chapter 5: Removing the Suspect (DELETE)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message, query_result_data,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 5: Removing the Suspect 🗑️',
    'Remove a terminated employee from the database.',
    '🎭 STORY: The investigation is complete! Employee 999 was terminated and needs to be removed from the database.

📋 REQUIREMENTS:
- Write a DELETE statement
- Delete from the employees table
- Use WHERE to target employee_id = 999

⚠️ WARNING: Always use WHERE with DELETE! Without it, you''ll delete ALL records!

💡 HINT: DELETE FROM employees WHERE employee_id = 999;',
    'medium',
    'storyline',
    70,
    s.id,
    5,
    'You are in the security office. A terminated employee record needs removal.',
    '🔒 "Detective, employee 999 has been terminated," says security. "We need to remove their record from the database. Can you handle this?" You carefully write your DELETE statement...',
    'Security Officer Mike',
    '🔒',
    'Security Department',
    'Detective, we need to remove employee 999 from the database. They''ve been terminated. Write a DELETE statement with WHERE to remove this specific employee. Be careful - always use WHERE!',
    'Security Office',
    '🔒',
    'Delete employee 999 from the database',
    'Record removed successfully! The database is clean. Great detective work! 🗑️',
    '[
        {
            "employee_id": 999,
            "status": "Deleted",
            "message": "Employee record removed successfully"
        }
    ]'::jsonb,
    '-- Write a DELETE statement to remove employee 999
-- Use WHERE to target employee_id = 999
-- ⚠️ Always use WHERE with DELETE!


',
    'DELETE FROM employees WHERE employee_id = 999;',
    '[
        {
            "description": "Query should use DELETE with WHERE",
            "expectedOutput": "DELETE",
            "input": null,
            "requiredKeywords": ["DELETE", "FROM", "employees", "WHERE", "employee_id", "999"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use DELETE FROM employees WHERE employee_id = 999;", "Always use WHERE with DELETE!", "Without WHERE, you''ll delete all records"]'::jsonb,
    2
FROM stories s
WHERE s.title = 'The Database Detective';

-- Chapter 6: The Final Investigation (Advanced WHERE with multiple conditions)
INSERT INTO challenges (title, description, instructions, difficulty, category, points, 
                        story_id, story_chapter, story_context, story_narrative,
                        npc_name, npc_avatar, npc_role, npc_dialogue,
                        location_name, location_icon, quest_objective, success_message, query_result_data,
                        starter_code, solution_code, test_cases, hints, level_required)
SELECT
    'Chapter 6: The Final Investigation 🔎',
    'Find employees in Engineering department with salary greater than 50000.',
    '🎭 STORY: The final piece of the puzzle! You need to find all employees in the Engineering department who earn more than $50,000.

📋 REQUIREMENTS:
- Write a SELECT query
- Use WHERE with multiple conditions
- Filter by department = ''Engineering''
- Filter by salary > 50000
- Use AND to combine conditions

💡 HINT: WHERE department = ''Engineering'' AND salary > 50000',
    'medium',
    'storyline',
    80,
    s.id,
    6,
    'You are in the final investigation room. All clues point to this query.',
    '🎯 "Detective, this is it!" says your mentor. "Find all Engineering employees earning over $50,000. This will solve the case!" You write your final query with confidence...',
    'Detective Smith',
    '🕵️',
    'Your Mentor',
    'Rookie, you''ve come a long way! Now for your final test: find all employees in Engineering who earn more than $50,000. Use WHERE with AND to combine multiple conditions. You''ve got this!',
    'Investigation Room',
    '🎯',
    'Find Engineering employees with salary > 50000 using WHERE with AND',
    'Case closed! You''ve mastered SQL queries. You''re now a true Database Detective! 🏆',
    '[
        {"employee_id": 101, "name": "John Smith", "department": "Engineering", "salary": 75000},
        {"employee_id": 205, "name": "Jane Doe", "department": "Engineering", "salary": 65000}
    ]'::jsonb,
    '-- Write a SELECT query to find Engineering employees with salary > 50000
-- Use WHERE with AND to combine conditions


',
    'SELECT * FROM employees WHERE department = ''Engineering'' AND salary > 50000;',
    '[
        {
            "description": "Query should use SELECT with WHERE and AND",
            "expectedOutput": "SELECT",
            "input": null,
            "requiredKeywords": ["SELECT", "FROM", "employees", "WHERE", "department", "Engineering", "AND", "salary", "50000"],
            "forbiddenKeywords": []
        }
    ]'::jsonb,
    '["Use SELECT * FROM employees WHERE department = ''Engineering'' AND salary > 50000;", "AND combines multiple conditions", "Use > for greater than comparison"]'::jsonb,
    2
FROM stories s
WHERE s.title = 'The Database Detective';

-- Insert sample quiz
INSERT INTO quizzes (title, description, difficulty, category, time_limit, points) VALUES
(
    'SQL Basics Quiz',
    'Test your knowledge of SQL fundamentals',
    'easy',
    'basics',
    600,
    50
)
ON CONFLICT DO NOTHING;

-- Insert quiz questions (assuming quiz_id from above)
INSERT INTO quiz_questions (quiz_id, question, question_type, options, correct_answer, explanation, order_index)
SELECT 
    q.id,
    'What is the correct syntax for selecting all columns from a table?',
    'multiple-choice',
    '[
        "SELECT ALL FROM employees;",
        "SELECT * FROM employees;",
        "SELECT columns FROM employees;",
        "GET * FROM employees;"
    ]'::jsonb,
    '1',
    'In SQL, SELECT * FROM table_name retrieves all columns from the specified table. The asterisk (*) is a wildcard that means "all columns".',
    1
FROM quizzes q
WHERE q.title = 'SQL Basics Quiz'
LIMIT 1;
