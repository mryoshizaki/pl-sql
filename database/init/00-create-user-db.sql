-- Create plsql_user database for default connections
-- This prevents "database plsql_user does not exist" errors
-- when clients connect without specifying a database name

-- Connect to postgres database to create new database
\c postgres

-- Create the database if it doesn't exist
SELECT 'CREATE DATABASE plsql_user'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'plsql_user')\gexec

-- Switch back to the main database
\c plsql_game
