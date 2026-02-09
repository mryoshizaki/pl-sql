/**
 * PL/SQL Code Validator
 * 
 * This is a basic syntax validator for PL/SQL code.
 * For production, consider using a more sophisticated parser
 * or connecting to an Oracle database for actual execution.
 */

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export const validatePLSQLSyntax = (code: string): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Basic checks
  if (!code || code.trim().length === 0) {
    errors.push('Code cannot be empty');
    return { isValid: false, errors, warnings };
  }

  // Check for basic SQL/PL/SQL structure
  const hasBegin = /BEGIN/i.test(code);
  const hasEnd = /\bEND\s*;?/i.test(code);
  const hasSelect = /\bSELECT\b/i.test(code);
  const hasUpdate = /\bUPDATE\b/i.test(code);
  const hasDelete = /\bDELETE\b/i.test(code);
  const hasInsert = /\bINSERT\b/i.test(code);

  // If it's a SQL query (SELECT, UPDATE, DELETE, INSERT), don't require BEGIN/END
  if (hasSelect || hasUpdate || hasDelete || hasInsert) {
    // SQL queries are valid without BEGIN/END
  } else if (!hasBegin && !hasEnd) {
    // Might be a DECLARE block or procedure/function
    const hasDeclare = /DECLARE/i.test(code);
    const hasProcedure = /PROCEDURE/i.test(code);
    const hasFunction = /FUNCTION/i.test(code);

    if (!hasDeclare && !hasProcedure && !hasFunction) {
      warnings.push('Code should contain BEGIN...END block, DECLARE block, PROCEDURE/FUNCTION definition, or SQL statement (SELECT/UPDATE/DELETE/INSERT)');
    }
  }

  // Check for common syntax errors
  if (code.includes('==')) {
    errors.push("Use '=' for comparison in PL/SQL, not '=='");
  }

  if (code.includes('&&')) {
    errors.push("Use 'AND' for logical AND in PL/SQL, not '&&'");
  }

  if (code.includes('||') && !code.includes('DBMS_OUTPUT.PUT_LINE')) {
    // || is valid for string concatenation, but check context
    warnings.push("Make sure you're using '||' for string concatenation correctly");
  }

  // Check for balanced parentheses
  const openParens = (code.match(/\(/g) || []).length;
  const closeParens = (code.match(/\)/g) || []).length;
  if (openParens !== closeParens) {
    errors.push('Unbalanced parentheses');
  }

  // Check for balanced quotes
  const singleQuotes = (code.match(/'/g) || []).length;
  if (singleQuotes % 2 !== 0) {
    errors.push('Unbalanced single quotes');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Validates SQL query structure based on test case requirements
 */
const validateSQLStructure = (code: string, normalizedCode: string, testCase: any): boolean => {
  // Extract SQL query type
  const hasSelect = /\bSELECT\b/i.test(code);
  const hasUpdate = /\bUPDATE\b/i.test(code);
  const hasDelete = /\bDELETE\b/i.test(code);
  const hasInsert = /\bINSERT\b/i.test(code);
  
  // Track if we've validated a specific query type
  let queryTypeValidated = false;

  // For SELECT queries, validate structure
  if (hasSelect) {
    queryTypeValidated = true;
    // Must have FROM clause
    if (!/\bFROM\b/i.test(code)) {
      return false;
    }

    // Check if specific table is required - must be in FROM clause
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('employees')) {
      // Must have "FROM employees" (not just "employees" anywhere)
      const fromMatch = code.match(/\bFROM\s+(\w+)/i);
      if (!fromMatch || fromMatch[1].toLowerCase() !== 'employees') {
        return false;
      }
    }

    // Check WHERE clause if required
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('WHERE')) {
      if (!/\bWHERE\b/i.test(code)) {
        return false;
      }
      
      // Extract WHERE clause
      const whereMatch = code.match(/\bWHERE\b[\s\S]*/i);
      if (!whereMatch) {
        return false;
      }
      const whereClause = whereMatch[0];
      
      // Check specific WHERE conditions - must be in WHERE clause
      if (testCase.requiredKeywords.includes('employee_id')) {
        if (!/\bemployee_id\b/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('101')) {
        // Check that 101 is in the WHERE clause with employee_id
        if (!whereClause.includes('101')) {
          return false;
        }
        // Should have employee_id = 101 pattern
        if (!/\bemployee_id\s*=\s*101\b/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('department')) {
        if (!/\bdepartment\b/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('Engineering')) {
        // Check for 'Engineering' in WHERE clause
        if (!whereClause.includes("'Engineering'") && !whereClause.includes("'engineering'")) {
          return false;
        }
        // Should have department = 'Engineering' pattern
        if (!/\bdepartment\s*=\s*['"]Engineering['"]/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('salary')) {
        if (!/\bsalary\b/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('50000')) {
        if (!whereClause.includes('50000')) {
          return false;
        }
        // Should have salary > 50000 pattern
        if (!/\bsalary\s*>\s*50000\b/i.test(whereClause)) {
          return false;
        }
      }
      
      if (testCase.requiredKeywords.includes('AND')) {
        if (!/\bAND\b/i.test(whereClause)) {
          return false;
        }
      }
    }

    // Check ORDER BY if required
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('ORDER BY')) {
      if (!/\bORDER\s+BY\b/i.test(code)) {
        return false;
      }
      
      if (testCase.requiredKeywords.includes('name')) {
        const orderByMatch = code.match(/\bORDER\s+BY\s+(\w+)/i);
        if (!orderByMatch || orderByMatch[1].toLowerCase() !== 'name') {
          return false;
        }
      }
    }
  }

  // For UPDATE queries, validate structure
  if (hasUpdate) {
    queryTypeValidated = true;
    // Must have SET clause
    if (!/\bSET\b/i.test(code)) {
      return false;
    }

    // Must have WHERE clause for safety
    if (!/\bWHERE\b/i.test(code)) {
      return false;
    }

    // Check specific table - must be right after UPDATE
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('employees')) {
      const updateMatch = code.match(/\bUPDATE\s+(\w+)/i);
      if (!updateMatch || updateMatch[1].toLowerCase() !== 'employees') {
        return false;
      }
    }

    // Extract SET and WHERE clauses
    const setMatch = code.match(/\bSET\b([\s\S]*?)\bWHERE\b/i);
    const whereMatch = code.match(/\bWHERE\b[\s\S]*/i);
    
    if (!setMatch || !whereMatch) {
      return false;
    }
    
    const setClause = setMatch[1];
    const whereClause = whereMatch[0];

    // Check SET clause
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('department')) {
      if (!/\bdepartment\b/i.test(setClause)) {
        return false;
      }
    }

    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('Engineering')) {
      if (!setClause.includes("'Engineering'") && !setClause.includes("'engineering'")) {
        return false;
      }
      // Should have department = 'Engineering' pattern
      if (!/\bdepartment\s*=\s*['"]Engineering['"]/i.test(setClause)) {
        return false;
      }
    }

    // Check WHERE clause
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('employee_id')) {
      if (!/\bemployee_id\b/i.test(whereClause)) {
        return false;
      }
    }

    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('101')) {
      if (!whereClause.includes('101')) {
        return false;
      }
      // Should have employee_id = 101 pattern
      if (!/\bemployee_id\s*=\s*101\b/i.test(whereClause)) {
        return false;
      }
    }
  }

  // For DELETE queries, validate structure
  if (hasDelete) {
    queryTypeValidated = true;
    // Must have FROM clause
    if (!/\bFROM\b/i.test(code)) {
      return false;
    }

    // Must have WHERE clause (safety requirement)
    if (!/\bWHERE\b/i.test(code)) {
      return false;
    }

    // Check specific table - must be in FROM clause
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('employees')) {
      const fromMatch = code.match(/\bFROM\s+(\w+)/i);
      if (!fromMatch || fromMatch[1].toLowerCase() !== 'employees') {
        return false;
      }
    }

    // Extract WHERE clause
    const whereMatch = code.match(/\bWHERE\b[\s\S]*/i);
    if (!whereMatch) {
      return false;
    }
    const whereClause = whereMatch[0];

    // Check WHERE clause
    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('employee_id')) {
      if (!/\bemployee_id\b/i.test(whereClause)) {
        return false;
      }
    }

    if (testCase.requiredKeywords && testCase.requiredKeywords.includes('999')) {
      if (!whereClause.includes('999')) {
        return false;
      }
      // Should have employee_id = 999 pattern
      if (!/\bemployee_id\s*=\s*999\b/i.test(whereClause)) {
        return false;
      }
    }
  }

  // If we have required keywords but no query type was detected, fail validation
  if (testCase.requiredKeywords && Array.isArray(testCase.requiredKeywords) && testCase.requiredKeywords.length > 0) {
    // Check if any required keyword is a query type
    const hasQueryTypeKeyword = testCase.requiredKeywords.some((kw: string) => 
      ['SELECT', 'UPDATE', 'DELETE', 'INSERT'].includes(kw.toUpperCase())
    );
    
    // If a query type is required but not detected, fail
    if (hasQueryTypeKeyword && !queryTypeValidated) {
      return false;
    }
  }

  // Only return true if we validated a query type
  // If no query type was detected and validation was attempted, fail
  if (!queryTypeValidated && (hasSelect || hasUpdate || hasDelete || hasInsert)) {
    // A query type was detected but validation failed
    return false;
  }
  
  // If no query type was detected at all, fail validation (unless no validation rules exist)
  if (!queryTypeValidated && !hasSelect && !hasUpdate && !hasDelete && !hasInsert) {
    // No query type detected - this is invalid SQL
    return false;
  }
  
  // Only return true if we successfully validated a query type
  return queryTypeValidated;
};

/**
 * Removes SQL comments from code
 */
const removeComments = (code: string): string => {
  // Remove single-line comments (-- comment)
  let cleaned = code.replace(/--.*$/gm, '');
  // Remove multi-line comments (/* comment */)
  cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, '');
  return cleaned;
};

/**
 * Checks if code contains actual executable SQL (not just comments/whitespace)
 */
const hasExecutableSQL = (code: string): boolean => {
  const cleaned = removeComments(code).trim();
  // Check for SQL keywords that indicate executable statements
  const sqlKeywords = /\b(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|BEGIN|DECLARE|EXEC|EXECUTE)\b/i;
  return sqlKeywords.test(cleaned) && cleaned.length > 0;
};

/**
 * Validates that SQL statements end with a semicolon
 */
const validateSemicolon = (code: string): { valid: boolean; error?: string } => {
  // Remove comments first
  const cleaned = removeComments(code);
  
  // Check if it's a SQL statement (SELECT, UPDATE, DELETE, INSERT)
  const hasSelect = /\bSELECT\b/i.test(cleaned);
  const hasUpdate = /\bUPDATE\b/i.test(cleaned);
  const hasDelete = /\bDELETE\b/i.test(cleaned);
  const hasInsert = /\bINSERT\b/i.test(cleaned);
  
  // Only require semicolon for SQL statements (not for BEGIN/END blocks or DECLARE)
  if (hasSelect || hasUpdate || hasDelete || hasInsert) {
    // Remove all trailing whitespace (including newlines, tabs, spaces)
    const trimmed = cleaned.replace(/\s+$/, '');
    
    // Debug: log what we're checking
    console.log('Semicolon check - trimmed code:', JSON.stringify(trimmed));
    console.log('Ends with semicolon?', trimmed.endsWith(';'));
    
    // Check if the statement ends with a semicolon
    // Must end with semicolon, no exceptions
    if (!trimmed.endsWith(';')) {
      console.log('Semicolon validation FAILED');
      return {
        valid: false,
        error: 'SQL statements must end with a semicolon (;). Please add a semicolon at the end of your statement.',
      };
    }
    
    console.log('Semicolon validation PASSED');
  }
  
  return { valid: true };
};

export const executePLSQLCode = async (
  code: string,
  testCases: any[]
): Promise<{ passed: boolean; testResults: any[]; output: string }> => {
  // This is a simulation - in production, you'd connect to Oracle DB
  // For now, we'll do basic validation and pattern matching

  // First check: Must have executable SQL, not just comments
  if (!hasExecutableSQL(code)) {
    return {
      passed: false,
      testResults: testCases.map((_, index) => ({
        testCaseId: `test-${index}`,
        passed: false,
        output: 'Query validation failed',
        error: 'Code contains only comments or whitespace. Please write actual SQL statements.',
      })),
      output: 'Code contains only comments or whitespace. Please write actual SQL statements.',
    };
  }

  // Check for semicolon requirement - MUST be done before any other validation
  const semicolonCheck = validateSemicolon(code);
  console.log('Semicolon validation result:', semicolonCheck);
  if (!semicolonCheck.valid) {
    console.log('REJECTING: Missing semicolon');
    return {
      passed: false,
      testResults: testCases.map((_, index) => ({
        testCaseId: `test-${index}`,
        passed: false,
        output: 'Query validation failed',
        error: semicolonCheck.error || 'SQL statement must end with a semicolon.',
      })),
      output: semicolonCheck.error || 'SQL statement must end with a semicolon.',
    };
  }
  console.log('Semicolon check passed, continuing validation...');

  const validation = validatePLSQLSyntax(code);
  if (!validation.isValid) {
    return {
      passed: false,
      testResults: [],
      output: validation.errors.join('\n'),
    };
  }

  // Remove comments before normalizing for keyword checking
  const codeWithoutComments = removeComments(code);
  
  // Normalize code for comparison (remove extra whitespace, convert to uppercase for keyword matching)
  const normalizedCode = codeWithoutComments.toUpperCase().replace(/\s+/g, ' ').trim();

  // Simulate execution results
  // In a real implementation, you'd execute the code against test data
  const testResults = testCases.map((testCase, index) => {
    let passed = false;
    let error: string | null = null;

    // Check for required keywords if specified
    if (testCase.requiredKeywords && Array.isArray(testCase.requiredKeywords)) {
      const missingKeywords: string[] = [];
      testCase.requiredKeywords.forEach((keyword: string) => {
        const keywordUpper = keyword.toUpperCase();
        if (!normalizedCode.includes(keywordUpper)) {
          missingKeywords.push(keyword);
        }
      });

      if (missingKeywords.length > 0) {
        error = `Missing required keywords: ${missingKeywords.join(', ')}`;
        return {
          testCaseId: `test-${index}`,
          passed: false,
          output: 'Query validation failed',
          error: error,
        };
      }
    }

    // Check for forbidden keywords if specified
    if (testCase.forbiddenKeywords && Array.isArray(testCase.forbiddenKeywords)) {
      const foundForbidden: string[] = [];
      testCase.forbiddenKeywords.forEach((keyword: string) => {
        const keywordUpper = keyword.toUpperCase();
        if (normalizedCode.includes(keywordUpper)) {
          foundForbidden.push(keyword);
        }
      });

      if (foundForbidden.length > 0) {
        error = `Found forbidden keywords: ${foundForbidden.join(', ')}`;
        return {
          testCaseId: `test-${index}`,
          passed: false,
          output: 'Query validation failed',
          error: error,
        };
      }
    }

    // Validate SQL structure - this is REQUIRED for all test cases
    // Use code without comments for structure validation to avoid matching keywords in comments
    const structureValid = validateSQLStructure(codeWithoutComments, normalizedCode, testCase);
    
    if (testCase.requiredKeywords && Array.isArray(testCase.requiredKeywords) && testCase.requiredKeywords.length > 0) {
      // If we have required keywords, BOTH keyword check AND structure validation must pass
      passed = structureValid;
      if (!passed) {
        error = 'SQL query structure does not match requirements. Check your syntax, table/column names, and ensure keywords are used in the correct context (e.g., WHERE clause, SET clause, etc.).';
      }
    } else if (testCase.forbiddenKeywords && Array.isArray(testCase.forbiddenKeywords) && testCase.forbiddenKeywords.length > 0) {
      // If we only have forbidden keywords, structure validation must pass
      passed = structureValid;
      if (!passed) {
        error = 'SQL query structure does not match requirements.';
      }
    } else {
      // If no specific validation rules, check for expected output in code AND basic structure
      // This is a fallback for test cases without required/forbidden keywords
      const hasExpectedOutput = testCase.expectedOutput && (
        code.includes(testCase.expectedOutput) || 
        code.toLowerCase().includes(testCase.expectedOutput.toLowerCase())
      );
      // Both expected output AND structure validation must pass
      passed = hasExpectedOutput && structureValid;
      if (!passed) {
        if (!hasExpectedOutput) {
          error = 'Expected output not found in code';
        } else {
          error = 'SQL query structure does not match requirements.';
        }
      }
    }
    
    // Final safety check: if no validation rules at all, fail by default
    if (!testCase.requiredKeywords && !testCase.forbiddenKeywords && !testCase.expectedOutput) {
      passed = false;
      error = 'No validation rules specified for this test case.';
    }

    return {
      testCaseId: `test-${index}`,
      passed: passed,
      output: passed ? (testCase.expectedOutput || 'Query validated successfully') : 'Query validation failed',
      error: error,
    };
  });

  const allPassed = testResults.every((result) => result.passed);

  return {
    passed: allPassed,
    testResults,
    output: allPassed ? 'All tests passed! Query is valid.' : 'Some tests failed. Check the requirements.',
  };
};
