#!/usr/bin/env node

/**
 * Content validation script for Physical AI & Humanoid Robotics textbook
 * Validates APA 7 citation format and basic readability metrics
 */

const fs = require('fs');
const path = require('path');

// Function to validate APA 7 citations in text content
function validateAPACitations(content) {
  // Look for APA-style patterns: Author (Year). Title.
  const apaRegex = /[A-Z][a-z]+[, ]+[A-Z][a-z]*[., ]*[A-Z]?[a-z]*[., ]*[A-Z]?[a-z]*\.? \([0-9]{4}\)\./g;
  const matches = content.match(apaRegex);
  return matches || [];
}

// Function to calculate basic readability metrics
function calculateReadability(content) {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = content.split(/\s+/).filter(w => w.length > 0);
  const syllables = countSyllables(content);

  const avgWordsPerSentence = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;

  // Flesch Reading Ease Score (simplified)
  const fleschScore = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);

  return {
    sentences: sentences.length,
    words: words.length,
    syllables: syllables,
    avgWordsPerSentence: avgWordsPerSentence,
    avgSyllablesPerWord: avgSyllablesPerWord,
    fleschScore: fleschScore,
    gradeLevel: getGradeLevelFromFlesch(fleschScore)
  };
}

// Helper function to count syllables (simplified)
function countSyllables(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  let count = 0;

  for (const word of words) {
    let wordCount = 0;
    let vowels = 'aeiouy';
    let prevVowel = false;

    for (let i = 0; i < word.length; i++) {
      if (vowels.includes(word[i])) {
        if (!prevVowel) {
          wordCount++;
        }
        prevVowel = true;
      } else {
        prevVowel = false;
      }
    }

    // Every word has at least one syllable
    if (wordCount === 0) {
      wordCount = 1;
    }

    // Silent 'e' at the end
    if (word.endsWith('e') && wordCount > 1) {
      wordCount--;
    }

    count += wordCount;
  }

  return count;
}

// Convert Flesch score to grade level
function getGradeLevelFromFlesch(score) {
  if (score >= 90) return "5th grade";
  if (score >= 80) return "6th grade";
  if (score >= 70) return "7th grade";
  if (score >= 60) return "8th-9th grade";
  if (score >= 50) return "10th-12th grade";
  if (score >= 30) return "College";
  return "College Graduate";
}

// Validate content file
function validateFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Validate APA citations
  const citations = validateAPACitations(content);

  // Calculate readability
  const readability = calculateReadability(content);

  // Check for Grade 10-12 compliance (Flesch score of 50 or higher - meaning at or below 10th-12th grade level)
  const gradeLevelCompliant = readability.fleschScore >= 50;

  return {
    filePath: filePath,
    citationCount: citations.length,
    citations: citations,
    readability: readability,
    gradeLevelCompliant: gradeLevelCompliant
  };
}

// Process all markdown files in docs directory
function validateAllDocs() {
  const docsDir = path.join(__dirname, '../docs');
  const results = [];

  function processDirectory(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        processDirectory(filePath);
      } else if (file.endsWith('.md') || file.endsWith('.mdx')) {
        results.push(validateFile(filePath));
      }
    }
  }

  processDirectory(docsDir);
  return results;
}

// Main execution
if (require.main === module) {
  console.log('Validating content for Physical AI & Humanoid Robotics textbook...\n');

  const results = validateAllDocs();

  let totalFiles = 0;
  let compliantFiles = 0;
  let totalCitations = 0;

  for (const result of results) {
    totalFiles++;
    totalCitations += result.citationCount;

    console.log(`File: ${result.filePath}`);
    console.log(`  - Citations found: ${result.citationCount}`);
    console.log(`  - Readability score: ${result.readability.fleschScore.toFixed(2)}`);
    console.log(`  - Grade level: ${result.readability.gradeLevel}`);
    console.log(`  - Grade 10-12 compliant: ${result.gradeLevelCompliant ? 'YES' : 'NO'}`);
    console.log('');

    if (result.gradeLevelCompliant) {
      compliantFiles++;
    }
  }

  console.log('=== SUMMARY ===');
  console.log(`Files processed: ${totalFiles}`);
  console.log(`Grade 10-12 compliant: ${compliantFiles}/${totalFiles}`);
  console.log(`Total citations found: ${totalCitations}`);
  console.log(`Compliance rate: ${((compliantFiles/totalFiles)*100).toFixed(2)}%`);

  // Exit with error code if compliance is below threshold
  if (compliantFiles/totalFiles < 0.8) { // Require 80% compliance
    console.log('\nWARNING: Less than 80% of files meet Grade 10-12 readability standards!');
    process.exit(1);
  }
}

module.exports = {
  validateAPACitations,
  calculateReadability,
  validateFile,
  validateAllDocs
};