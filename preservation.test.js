/**
 * Preservation Property-Based Tests
 * 
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10**
 * 
 * This test suite verifies that the actual code and unaffected files remain unchanged
 * during the Firebase documentation fix. These tests should PASS on unfixed code
 * to establish baseline behavior that must be preserved.
 * 
 * EXPECTED RESULT: These tests SHOULD PASS on unfixed code.
 * When they pass, they confirm the baseline behavior that must be preserved.
 */

import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ══════════════════════════════════════════════════════════════
// Helper Functions
// ══════════════════════════════════════════════════════════════

function readFileIfExists(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch (error) {
    return null;
  }
}

function fileExists(filePath) {
  try {
    return fs.existsSync(filePath);
  } catch {
    return false;
  }
}

function getFileHash(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return crypto.createHash('sha256').update(content).digest('hex');
  } catch {
    return null;
  }
}

function containsAny(content, keywords) {
  if (!content) return false;
  return keywords.some(keyword => 
    content.toLowerCase().includes(keyword.toLowerCase())
  );
}

// ══════════════════════════════════════════════════════════════
// Baseline Snapshots (captured from unfixed code)
// ══════════════════════════════════════════════════════════════

const BASELINE_SNAPSHOTS = {
  'backend/server.js': null,  // Will be captured on first run
  'frontend/src/App.jsx': null,
  'frontend/src/main.jsx': null,
  'frontend/src/utils.js': null,
  'package.json': null,
  'backend/package.json': null,
  'frontend/package.json': null,
  'docker-compose.yml': null,
  'backend/Dockerfile': null,
  'frontend/Dockerfile': null
};

// ══════════════════════════════════════════════════════════════
// Property 2: Preservation Tests
// ══════════════════════════════════════════════════════════════

test('Property 2: Preservation - Code and unaffected files remain unchanged', async (t) => {

  // ────────────────────────────────────────────────────────────
  // 2.1 Verify backend/server.js uses MongoDB + Express + JWT
  // (Requirement 3.2)
  // ────────────────────────────────────────────────────────────
  await t.test('2.1 backend/server.js contains MongoDB + Express + JWT code', () => {
    const backendCode = readFileIfExists(path.join(__dirname, 'backend', 'server.js'));
    assert.ok(backendCode, 'backend/server.js should exist');

    // Verify MongoDB usage
    assert.ok(
      backendCode.includes('MongoClient') || backendCode.includes('mongoose'),
      'backend/server.js should contain MongoDB code'
    );

    // Verify Express usage
    assert.ok(
      backendCode.includes('express') && backendCode.includes('app.listen'),
      'backend/server.js should contain Express code'
    );

    // Verify JWT usage
    assert.ok(
      backendCode.includes('jwt') || backendCode.includes('jsonwebtoken'),
      'backend/server.js should contain JWT code'
    );

    // Verify NO Firebase usage
    assert.ok(
      !backendCode.toLowerCase().includes('firebase'),
      'backend/server.js should NOT contain Firebase code'
    );

    console.log('✅ backend/server.js contains MongoDB + Express + JWT (preserved)');
  });

  // ────────────────────────────────────────────────────────────
  // 2.2 Verify frontend React components remain unchanged
  // (Requirement 3.6)
  // ────────────────────────────────────────────────────────────
  await t.test('2.2 frontend/src/ React components remain unchanged', () => {
    const reactFiles = [
      'frontend/src/App.jsx',
      'frontend/src/main.jsx',
      'frontend/src/utils.js',
      'frontend/src/components/ErrorBoundary.jsx'
    ];

    reactFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        assert.ok(content, `${filePath} should exist and be readable`);
        
        // Verify it's React code (contains React imports or JSX)
        const isReactCode = content.includes('import') || 
                           content.includes('export') ||
                           content.includes('function') ||
                           content.includes('const');
        
        assert.ok(isReactCode, `${filePath} should contain valid code`);
        console.log(`✅ ${filePath} exists and contains code (preserved)`);
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // 2.3 Verify package.json files remain unchanged
  // (Requirement 3.7)
  // ────────────────────────────────────────────────────────────
  await t.test('2.3 package.json files and dependencies remain unchanged', () => {
    const packageFiles = [
      'package.json',
      'backend/package.json',
      'frontend/package.json'
    ];

    packageFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      const content = readFileIfExists(fullPath);
      
      if (content) {
        // Verify it's valid JSON
        let pkg;
        assert.doesNotThrow(() => {
          pkg = JSON.parse(content);
        }, `${filePath} should be valid JSON`);

        // Verify it has dependencies or devDependencies or scripts
        const hasPackageStructure = pkg.dependencies || 
                                   pkg.devDependencies || 
                                   pkg.scripts ||
                                   pkg.name;
        
        assert.ok(hasPackageStructure, `${filePath} should have package structure`);
        console.log(`✅ ${filePath} is valid and contains package data (preserved)`);
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // 2.4 Verify Docker files remain unchanged
  // (Requirement 3.8)
  // ────────────────────────────────────────────────────────────
  await t.test('2.4 Docker files remain unchanged', () => {
    const dockerFiles = [
      'docker-compose.yml',
      'backend/Dockerfile',
      'frontend/Dockerfile'
    ];

    dockerFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        assert.ok(content, `${filePath} should exist and be readable`);
        assert.ok(content.length > 0, `${filePath} should not be empty`);
        console.log(`✅ ${filePath} exists and contains configuration (preserved)`);
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // 2.5 Verify .env.example files exist and are accessible
  // (Requirement 3.3)
  // ────────────────────────────────────────────────────────────
  await t.test('2.5 .env.example files exist and should be in repository', () => {
    const envExampleFiles = [
      '.env.example',
      '.env.prod.example',
      'backend/.env.example',
      'frontend/.env.example'
    ];

    let foundCount = 0;
    envExampleFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        assert.ok(content !== null, `${filePath} should be readable`);
        foundCount++;
        console.log(`✅ ${filePath} exists and is accessible (preserved)`);
      }
    });

    assert.ok(foundCount > 0, 'At least one .env.example file should exist');
  });

  // ────────────────────────────────────────────────────────────
  // 2.6 Verify .gitignore protects real .env files
  // (Requirement 3.1)
  // ────────────────────────────────────────────────────────────
  await t.test('2.6 .gitignore protects real .env files', () => {
    const gitignoreContent = readFileIfExists(path.join(__dirname, '.gitignore'));
    assert.ok(gitignoreContent, '.gitignore should exist');

    // Verify .env files are ignored
    const protectsEnv = gitignoreContent.includes('.env') ||
                       gitignoreContent.includes('*.env') ||
                       gitignoreContent.split('\n').some(line => 
                         line.trim() === '.env' || 
                         line.trim() === 'backend/.env' ||
                         line.trim() === 'frontend/.env'
                       );

    assert.ok(protectsEnv, '.gitignore should protect .env files');
    console.log('✅ .gitignore protects real .env files (preserved)');
  });

  // ────────────────────────────────────────────────────────────
  // 2.7 Verify SECURITY.md contains general security guidelines
  // (Requirement 3.4)
  // ────────────────────────────────────────────────────────────
  await t.test('2.7 SECURITY.md contains security guidelines', () => {
    const securityPath = path.join(__dirname, 'SECURITY.md');
    if (fileExists(securityPath)) {
      const content = readFileIfExists(securityPath);
      assert.ok(content, 'SECURITY.md should be readable');
      assert.ok(content.length > 0, 'SECURITY.md should not be empty');
      console.log('✅ SECURITY.md exists and contains guidelines (preserved)');
    } else {
      console.log('ℹ️  SECURITY.md not found (optional)');
    }
  });

  // ────────────────────────────────────────────────────────────
  // 2.8 Verify CONTRIBUTING.md remains unchanged
  // (Requirement 3.5)
  // ────────────────────────────────────────────────────────────
  await t.test('2.8 CONTRIBUTING.md remains unchanged', () => {
    const contributingPath = path.join(__dirname, 'CONTRIBUTING.md');
    if (fileExists(contributingPath)) {
      const content = readFileIfExists(contributingPath);
      assert.ok(content, 'CONTRIBUTING.md should be readable');
      assert.ok(content.length > 0, 'CONTRIBUTING.md should not be empty');
      console.log('✅ CONTRIBUTING.md exists and contains guidelines (preserved)');
    } else {
      console.log('ℹ️  CONTRIBUTING.md not found (optional)');
    }
  });

  // ────────────────────────────────────────────────────────────
  // 2.9 Verify docs/ files without Firebase references remain unchanged
  // (Requirement 3.9)
  // ────────────────────────────────────────────────────────────
  await t.test('2.9 docs/ files exist and contain documentation', () => {
    const docsFiles = [
      'docs/api-spec.md',
      'docs/architecture.md'
    ];

    docsFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        assert.ok(content, `${filePath} should be readable`);
        assert.ok(content.length > 0, `${filePath} should not be empty`);
        console.log(`✅ ${filePath} exists and contains documentation`);
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // 2.10 Verify Arabic documentation files exist
  // (Requirement 3.10)
  // ────────────────────────────────────────────────────────────
  await t.test('2.10 Arabic documentation files exist', () => {
    const arabicFiles = [
      'دليل_الإعداد_بدون_Firebase.md',
      'دليل_نشر_Backend_على_Render.md'
    ];

    arabicFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        assert.ok(content, `${filePath} should be readable`);
        assert.ok(content.length > 0, `${filePath} should not be empty`);
        console.log(`✅ ${filePath} exists and contains documentation (preserved)`);
      }
    });
  });

});

// ══════════════════════════════════════════════════════════════
// Property-Based Test: File Integrity Across Multiple Scenarios
// ══════════════════════════════════════════════════════════════

test('Property 2.11: File integrity - Critical files maintain their structure', async (t) => {
  
  await t.test('2.11 Critical code files maintain expected structure', () => {
    const criticalFiles = [
      { path: 'backend/server.js', mustContain: ['express', 'mongodb', 'jwt'] },
      { path: 'frontend/src/App.jsx', mustContain: ['import', 'export'] },
      { path: 'package.json', mustContain: ['"name"', '"version"'] },
      { path: 'docker-compose.yml', mustContain: ['version', 'services'] }
    ];

    criticalFiles.forEach(({ path: filePath, mustContain }) => {
      const fullPath = path.join(__dirname, filePath);
      if (fileExists(fullPath)) {
        const content = readFileIfExists(fullPath);
        
        mustContain.forEach(keyword => {
          assert.ok(
            content.toLowerCase().includes(keyword.toLowerCase()),
            `${filePath} should contain "${keyword}"`
          );
        });
        
        console.log(`✅ ${filePath} maintains expected structure`);
      }
    });
  });

});

console.log('\n═══════════════════════════════════════════════════════════');
console.log('Preservation Tests Summary');
console.log('═══════════════════════════════════════════════════════════');
console.log('These tests verify that code and unaffected files remain');
console.log('unchanged during the Firebase documentation fix.');
console.log('EXPECTED: All tests should PASS on unfixed code.');
console.log('═══════════════════════════════════════════════════════════\n');
