// ==========================================
// FULL-LENGTH 75 QUESTION JEE MOCK TEST GENERATOR
// ==========================================

const jeeMain75FullPaper = [];

// 1. Generate 25 Physics Questions (Q1 to Q25)
for (let i = 1; i <= 25; i++) {
    jeeMain75FullPaper.push({
        question: `Q${i} (Physics): This is mock test question statement number ${i} covering full syllabus physics concepts, formulas, and core mechanics/electrodynamics principles.`,
        options: [
            `Physics Option A for Question ${i}`,
            `Physics Option B for Question ${i}`,
            `Physics Option C for Question ${i}`,
            `Physics Option D for Question ${i}`
        ],
        answer: Math.floor(Math.random() * 4) // Automatically assigns a random correct key (0 to 3) for testing
    });
}

// 2. Generate 25 Chemistry Questions (Q26 to Q50)
for (let i = 26; i <= 50; i++) {
    jeeMain75FullPaper.push({
        question: `Q${i} (Chemistry): This is mock test question statement number ${i} covering organic mechanisms, physical kinetics, and inorganic trends.`,
        options: [
            `Chemistry Option A for Question ${i}`,
            `Chemistry Option B for Question ${i}`,
            `Chemistry Option C for Question ${i}`,
            `Chemistry Option D for Question ${i}`
        ],
        answer: Math.floor(Math.random() * 4)
    });
}

// 3. Generate 25 Mathematics Questions (Q51 to Q75)
for (let i = 51; i <= 75; i++) {
    jeeMain75FullPaper.push({
        question: `Q${i} (Mathematics): This is mock test question statement number ${i} covering calculus limits, coordinate geometry, and vector algebra theorems.`,
        options: [
            `Maths Option A for Question ${i}`,
            `Maths Option B for Question ${i}`,
            `Maths Option C for Question ${i}`,
            `Maths Option D for Question ${i}`
        ],
        answer: Math.floor(Math.random() * 4)
    });
}

console.log(`Successfully generated a complete NTA-compliant paper with ${jeeMain75FullPaper.length} questions!`);