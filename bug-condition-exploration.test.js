/**
 * Bug Condition Exploration Test
 * 
 * **Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 1.10, 1.11, 1.12**
 * 
 * This test explores the bug condition: Documentation contains Firebase references
 * while the actual code uses MongoDB + Express + JWT.
 * 
 * EXPECTED RESULT: This test SHOULD FAIL on unfixed documentation.
 * When it fails, it proves the bug exists and documents the counterexamples.
 */

import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ══════════════════════════════════════════════════════════════
// Bug Condition Definition (from design.md)
// ══════════════════════════════════════════════════════════════
// isBugCondition(input) returns true when:
// - input.path is a documentation file
// - input.content contains Firebase references
// - actualCodebase.backend uses MongoDB + Express + JWT
// - actualCodebase.backend does NOT use Firebase

const DOCUMENTATION_FILES = [
  'README.md',
  'FIXED_COMPLETE.md',
  'ملخص_الإصلاح.md',
  'DEPLOYMENT.md',
  'PROJECT_STATUS.md',
  'QUICK_START.md',
  'START_HERE.md',
  'المتغيرات_بالتفصيل.md',
  'خطوات_الإعداد_السريع.md',
  'كيفية_الحصول_على_المتغيرات.md',
  'دليل_الإعداد_بدون_Firebase.md',
  'دليل_نشر_Backend_على_Render.md'
];

const FIREBASE_KEYWORDS = [
  'Firebase',
  'Firestore',
  'Firebase Auth',
  'Firebase Storage',
  'Firebase Console',
  'firebase.json',
  'VITE_FIREBASE_',
  'firebaseConfig',
  'Firebase Hosting',
  'Firebase Edition'
];

const MONGODB_KEYWORDS = [
  'mongodb',
  'MongoClient',
  'mongoose',
  'MONGODB_URI'
];

const EXPRESS_KEYWORDS = [
  'express',
  'app.listen',
  'app.get',
  'app.post'
];

const JWT_KEYWORDS = [
  'jwt',
  'jsonwebtoken',
  'JWT_SECRET'
];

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

function containsAny(content, keywords) {
  if (!content) return false;
  return keywords.some(keyword => content.includes(keyword));
}

function findAllOccurrences(content, keywords) {
  if (!content) return [];
  const found = [];
  keywords.forEach(keyword => {
    if (content.includes(keyword)) {
      const count = (content.match(new RegExp(keyword, 'g')) || []).length;
      found.push({ keyword, count });
    }
  });
  return found;
}

// ══════════════════════════════════════════════════════════════
// Property 1: Bug Condition Exploration
// ══════════════════════════════════════════════════════════════

test('Property 1: Bug Condition - Documentation contains Firebase references while code uses MongoDB', async (t) => {
  const counterexamples = [];

  // Step 1: Verify that backend/server.js uses MongoDB + Express + JWT (NOT Firebase)
  await t.test('1.1 Verify backend/server.js uses MongoDB + Express + JWT', () => {
    const backendCode = readFileIfExists(path.join(__dirname, 'backend', 'server.js'));
    assert.ok(backendCode, 'backend/server.js should exist');

    const usesMongoDb = containsAny(backendCode, MONGODB_KEYWORDS);
    const usesExpress = containsAny(backendCode, EXPRESS_KEYWORDS);
    const usesJWT = containsAny(backendCode, JWT_KEYWORDS);
    const usesFirebase = backendCode.toLowerCase().includes('firebase');

    assert.ok(usesMongoDb, 'backend/server.js should use MongoDB');
    assert.ok(usesExpress, 'backend/server.js should use Express');
    assert.ok(usesJWT, 'backend/server.js should use JWT');
    assert.ok(!usesFirebase, 'backend/server.js should NOT use Firebase');

    console.log('✅ Confirmed: backend/server.js uses MongoDB + Express + JWT (NOT Firebase)');
  });

  // Step 2: Check each documentation file for Firebase references
  await t.test('1.2 Check documentation files for Firebase references', () => {
    DOCUMENTATION_FILES.forEach(filename => {
      const filePath = path.join(__dirname, filename);
      const content = readFileIfExists(filePath);

      if (!content) {
        console.log(`⚠️  File not found: ${filename}`);
        return;
      }

      const firebaseRefs = findAllOccurrences(content, FIREBASE_KEYWORDS);

      if (firebaseRefs.length > 0) {
        counterexamples.push({
          file: filename,
          firebaseReferences: firebaseRefs,
          totalOccurrences: firebaseRefs.reduce((sum, ref) => sum + ref.count, 0)
        });
      }
    });

    console.log('\n📊 Bug Condition Exploration Results:');
    console.log('═══════════════════════════════════════\n');

    if (counterexamples.length > 0) {
      console.log(`❌ Found ${counterexamples.length} documentation files with Firebase references:\n`);
      
      counterexamples.forEach(example => {
        console.log(`📄 ${example.file}`);
        console.log(`   Total Firebase references: ${example.totalOccurrences}`);
        example.firebaseReferences.forEach(ref => {
          console.log(`   - "${ref.keyword}": ${ref.count} occurrence(s)`);
        });
        console.log('');
      });

      console.log('🐛 BUG CONFIRMED: Documentation mentions Firebase while backend/server.js uses MongoDB + Express + JWT\n');
    } else {
      console.log('✅ No Firebase references found in documentation\n');
    }
  });

  // Step 3: Check for unused Firebase files
  await t.test('1.3 Check for unused Firebase files', () => {
    const firebaseFiles = [
      'frontend/.firebase',
      'frontend/.firebaserc',
      'frontend/firebase.json'
    ];

    const foundFiles = [];
    firebaseFiles.forEach(file => {
      const filePath = path.join(__dirname, file);
      if (fs.existsSync(filePath)) {
        foundFiles.push(file);
      }
    });

    if (foundFiles.length > 0) {
      console.log('📁 Found unused Firebase files:');
      foundFiles.forEach(file => console.log(`   - ${file}`));
      console.log('');
      counterexamples.push({
        type: 'unused_files',
        files: foundFiles
      });
    }
  });

  // Step 4: Check .gitignore for .env.example issue
  await t.test('1.4 Check .gitignore for .env.example issue', () => {
    const gitignoreContent = readFileIfExists(path.join(__dirname, '.gitignore'));
    
    if (gitignoreContent) {
      const lines = gitignoreContent.split('\n');
      const problematicLines = lines.filter(line => 
        line.trim() === '.env.example' || line.trim() === '.env.prod.example'
      );

      if (problematicLines.length > 0) {
        console.log('⚠️  .gitignore incorrectly ignores .env.example files:');
        problematicLines.forEach(line => console.log(`   - "${line}"`));
        console.log('');
        counterexamples.push({
          type: 'gitignore_issue',
          lines: problematicLines
        });
      }
    }
  });

  // Step 5: Assert that bug condition exists (test should FAIL on unfixed code)
  await t.test('1.5 Assert bug condition exists (EXPECTED TO FAIL)', () => {
    // This assertion SHOULD FAIL on unfixed documentation
    // When it fails, it proves the bug exists
    assert.strictEqual(
      counterexamples.length,
      0,
      `Bug Condition Detected: Found ${counterexamples.length} issue(s). ` +
      `Documentation contains Firebase references while backend uses MongoDB + Express + JWT. ` +
      `Counterexamples: ${JSON.stringify(counterexamples, null, 2)}`
    );
  });
});
