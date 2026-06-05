// ==========================================
// GLOBAL STATE TRACKERS
// ==========================================
let activeBackButtonAction = null;
let currentQuestion = 0;
let currentProblems = [];
let questionStatus = [];
let activeStorageKey = "";   // Dynamically tracks localStorage partition
let activeDisplayTitle = "";  // Dynamically tracks UI sub-header titles
let isExamMode = false;
let examTimerInterval = null;
let examTimeRemaining = 10800; // 3 Hours in seconds (60 secs * 60 mins * 3)
let studentExamSelections = [];

// ==========================================
// SYSTEM INITIALIZATION & CORE REFACTOR
// ==========================================

/**
 * Generic core engine function to load ANY problem set arrays dynamically.
 */
function loadProblemSet(problemArray, storageKey, displayTitle, backMenuFunction) {
    isExamMode = false; // Make sure exam flags are down
    clearInterval(examTimerInterval);

    currentProblems = problemArray;
    currentQuestion = 0;
    activeStorageKey = storageKey; 
    activeDisplayTitle = displayTitle;
    activeBackButtonAction = backMenuFunction; // Stores the functional route back

    let saved = localStorage.getItem(storageKey);
    if (saved) {
        questionStatus = JSON.parse(saved);
    } else {
        questionStatus = new Array(currentProblems.length).fill("empty");
    }

    displayQuestion();
}

function login() {
    window.location.href = "dashboard.html";
}

// ==========================================
// PRIMARY CATEGORY ROUTERS (ROOT NAVIGATION)
// ==========================================

function loadPhysics() {
    isExamMode = false;
    clearInterval(examTimerInterval);
    document.getElementById("subjectTitle").innerText = "Physics";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="openMechanics()">
            <span>Mechanics</span>
            <span>Progress Tracked</span>
        </div>
        <div class="chapter" onclick="openElectrostatics()">
            <span>Electrostatics</span>
            <span>Progress Tracked</span>
        </div>
        <div class="chapter" onclick="openModernPhysics()">
            <span>Modern Physics</span>
            <span>Progress Tracked</span>
        </div>
    `;
}

function loadChemistry() {
    isExamMode = false;
    clearInterval(examTimerInterval);
    document.getElementById("subjectTitle").innerText = "Chemistry";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="openOrganic()">Organic Chemistry</div>
        <div class="chapter" onclick="openPhysical()">Physical Chemistry</div>
        <div class="chapter" onclick="openInorganic()">Inorganic Chemistry</div>
    `;
}

function loadMaths() {
    isExamMode = false;
    clearInterval(examTimerInterval);
    document.getElementById("subjectTitle").innerText = "Mathematics";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="openCalculus()">Calculus</div>
        <div class="chapter" onclick="openAlgebra()">Algebra</div>
        <div class="chapter" onclick="openCoordinate()">Coordinate Geometry</div>
        <div class="chapter" onclick="openVectors3D()">Vectors & 3D</div>
    `;
}

// ==========================================
// PHYSICS SUB-CHAPTER MENU HANDLERS
// ==========================================

function openMechanics() {
    let saved1100 = JSON.parse(localStorage.getItem("mechanics1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("mechanics1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("mechanics1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("mechanics1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("mechanics1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Physics > Mechanics";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('mechanics', 'Mechanics', openMechanics)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(mechanics1100, 'mechanics1100Status', 'Mechanics - Rating 1100', openMechanics)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${mechanics1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(mechanics1200, 'mechanics1200Status', 'Mechanics - Rating 1200', openMechanics)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${mechanics1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(mechanics1300, 'mechanics1300Status', 'Mechanics - Rating 1300', openMechanics)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${mechanics1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(mechanics1400, 'mechanics1400Status', 'Mechanics - Rating 1400', openMechanics)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${mechanics1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(mechanics1500, 'mechanics1500Status', 'Mechanics - Rating 1500', openMechanics)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${mechanics1500.length}</span></div>
        <div class="chapter" onclick="loadPhysics()">⬅ Back</div>
    `;
}

function openElectrostatics() {
    let saved1100 = JSON.parse(localStorage.getItem("electro1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("electro1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("electro1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("electro1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("electro1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Physics > Electrostatics";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('electrostatics', 'Electrostatics', openElectrostatics)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(electrostatics1100, 'electro1100Status', 'Electrostatics - Rating 1100', openElectrostatics)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${electrostatics1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(electrostatics1200, 'electro1200Status', 'Electrostatics - Rating 1200', openElectrostatics)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${electrostatics1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(electrostatics1300, 'electro1300Status', 'Electrostatics - Rating 1300', openElectrostatics)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${electrostatics1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(electrostatics1400, 'electro1400Status', 'Electrostatics - Rating 1400', openElectrostatics)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${electrostatics1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(electrostatics1500, 'electro1500Status', 'Electrostatics - Rating 1500', openElectrostatics)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${electrostatics1500.length}</span></div>
        <div class="chapter" onclick="loadPhysics()">⬅ Back</div>
    `;
}

function openModernPhysics() {
    let saved1100 = JSON.parse(localStorage.getItem("modern1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("modern1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("modern1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("modern1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("modern1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Physics > Modern Physics";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('modernPhysics', 'Modern Physics', openModernPhysics)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(modernPhysics1100, 'modern1100Status', 'Modern Physics - Rating 1100', openModernPhysics)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${modernPhysics1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(modernPhysics1200, 'modern1200Status', 'Modern Physics - Rating 1200', openModernPhysics)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${modernPhysics1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(modernPhysics1300, 'modern1300Status', 'Modern Physics - Rating 1300', openModernPhysics)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${modernPhysics1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(modernPhysics1400, 'modern1400Status', 'Modern Physics - Rating 1400', openModernPhysics)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${modernPhysics1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(modernPhysics1500, 'modern1500Status', 'Modern Physics - Rating 1500', openModernPhysics)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${modernPhysics1500.length}</span></div>
        <div class="chapter" onclick="loadPhysics()">⬅ Back</div>
    `;
}

// ==========================================
// CHEMISTRY SUB-CHAPTER MENU HANDLERS
// ==========================================

function openOrganic() {
    let saved1100 = JSON.parse(localStorage.getItem("organic1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("organic1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("organic1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("organic1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("organic1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Chemistry > Organic Chemistry";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('organic', 'Organic Chemistry', openOrganic)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(organic1100, 'organic1100Status', 'Organic Chem - Rating 1100', openOrganic)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${organic1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(organic1200, 'organic1200Status', 'Organic Chem - Rating 1200', openOrganic)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${organic1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(organic1300, 'organic1300Status', 'Organic Chem - Rating 1300', openOrganic)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${organic1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(organic1400, 'organic1400Status', 'Organic Chem - Rating 1400', openOrganic)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${organic1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(organic1500, 'organic1500Status', 'Organic Chem - Rating 1500', openOrganic)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${organic1500.length}</span></div>
        <div class="chapter" onclick="loadChemistry()">⬅ Back</div>
    `;
}

function openPhysical() {
    let saved1100 = JSON.parse(localStorage.getItem("physical1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("physical1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("physical1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("physical1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("physical1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Chemistry > Physical Chemistry";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('physical', 'Physical Chemistry', openPhysical)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(physical1100, 'physical1100Status', 'Physical Chem - Rating 1100', openPhysical)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${physical1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(physical1200, 'physical1200Status', 'Physical Chem - Rating 1200', openPhysical)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${physical1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(physical1300, 'physical1300Status', 'Physical Chem - Rating 1300', openPhysical)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${physical1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(physical1400, 'physical1400Status', 'Physical Chem - Rating 1400', openPhysical)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${physical1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(physical1500, 'physical1500Status', 'Physical Chem - Rating 1500', openPhysical)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${physical1500.length}</span></div>
        <div class="chapter" onclick="loadChemistry()">⬅ Back</div>
    `;
}

function openInorganic() {
    let saved1100 = JSON.parse(localStorage.getItem("inorganic1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("inorganic1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("inorganic1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("inorganic1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("inorganic1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Chemistry > Inorganic Chemistry";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('inorganic', 'Inorganic Chemistry', openInorganic)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(inorganic1100, 'inorganic1100Status', 'Inorganic Chem - Rating 1100', openInorganic)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${inorganic1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(inorganic1200, 'inorganic1200Status', 'Inorganic Chem - Rating 1200', openInorganic)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${inorganic1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(inorganic1300, 'inorganic1300Status', 'Inorganic Chem - Rating 1300', openInorganic)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${inorganic1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(inorganic1400, 'inorganic1400Status', 'Inorganic Chem - Rating 1400', openInorganic)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${inorganic1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(inorganic1500, 'inorganic1500Status', 'Inorganic Chem - Rating 1500', openInorganic)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${inorganic1500.length}</span></div>
        <div class="chapter" onclick="loadChemistry()">⬅ Back</div>
    `;
}

// ==========================================
// MATHEMATICS SUB-CHAPTER MENU HANDLERS
// ==========================================

function openCalculus() {
    let saved1100 = JSON.parse(localStorage.getItem("calculus1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("calculus1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("calculus1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("calculus1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("calculus1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Maths > Calculus";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('calculus', 'Calculus', openCalculus)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(calculus1100, 'calculus1100Status', 'Calculus - Rating 1100', openCalculus)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${calculus1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(calculus1200, 'calculus1200Status', 'Calculus - Rating 1200', openCalculus)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${calculus1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(calculus1300, 'calculus1300Status', 'Calculus - Rating 1300', openCalculus)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${calculus1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(calculus1400, 'calculus1400Status', 'Calculus - Rating 1400', openCalculus)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${calculus1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(calculus1500, 'calculus1500Status', 'Calculus - Rating 1500', openCalculus)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${calculus1500.length}</span></div>
        <div class="chapter" onclick="loadMaths()">⬅ Back</div>
    `;
}

function openAlgebra() {
    let saved1100 = JSON.parse(localStorage.getItem("algebra1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("algebra1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("algebra1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("algebra1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("algebra1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Maths > Algebra";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('algebra', 'Algebra', openAlgebra)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(algebra1100, 'algebra1100Status', 'Algebra - Rating 1100', openAlgebra)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${algebra1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(algebra1200, 'algebra1200Status', 'Algebra - Rating 1200', openAlgebra)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${algebra1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(algebra1300, 'algebra1300Status', 'Algebra - Rating 1300', openAlgebra)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${algebra1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(algebra1400, 'algebra1400Status', 'Algebra - Rating 1400', openAlgebra)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${algebra1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(algebra1500, 'algebra1500Status', 'Algebra - Rating 1500', openAlgebra)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${algebra1500.length}</span></div>
        <div class="chapter" onclick="loadMaths()">⬅ Back</div>
    `;
}

function openCoordinate() {
    let saved1100 = JSON.parse(localStorage.getItem("coordinate1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("coordinate1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("coordinate1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("coordinate1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("coordinate1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Maths > Coordinate Geometry";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('coordinate', 'Coordinate Geometry', openCoordinate)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(coordinate1100, 'coordinate1100Status', 'Coordinate - Rating 1100', openCoordinate)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${coordinate1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(coordinate1200, 'coordinate1200Status', 'Coordinate - Rating 1200', openCoordinate)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${coordinate1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(coordinate1300, 'coordinate1300Status', 'Coordinate - Rating 1300', openCoordinate)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${coordinate1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(coordinate1400, 'coordinate1400Status', 'Coordinate - Rating 1400', openCoordinate)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${coordinate1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(coordinate1500, 'coordinate1500Status', 'Coordinate - Rating 1500', openCoordinate)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${coordinate1500.length}</span></div>
        <div class="chapter" onclick="loadMaths()">⬅ Back</div>
    `;
}

function openVectors3D() {
    let saved1100 = JSON.parse(localStorage.getItem("vector1100Status")) || [];
    let saved1200 = JSON.parse(localStorage.getItem("vector1200Status")) || [];
    let saved1300 = JSON.parse(localStorage.getItem("vector1300Status")) || [];
    let saved1400 = JSON.parse(localStorage.getItem("vector1400Status")) || [];
    let saved1500 = JSON.parse(localStorage.getItem("vector1500Status")) || [];

    document.getElementById("subjectTitle").innerText = "Maths > Vectors & 3D";
    document.getElementById("chapterContainer").innerHTML = `
        <div class="chapter" onclick="showDemoFormulas('vectors3d', 'Vectors & 3D', openVectors3D)">📘 Important Formulas</div>
        <div class="chapter" onclick="loadProblemSet(vector3D1100, 'vector1100Status', 'Vectors & 3D - Rating 1100', openVectors3D)"><span>⭐ Rating 1100</span> <span>${getSolvedCount(saved1100)}/${vector3D1100.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(vector3D1200, 'vector1200Status', 'Vectors & 3D - Rating 1200', openVectors3D)"><span>⭐ Rating 1200</span> <span>${getSolvedCount(saved1200)}/${vector3D1200.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(vector3D1300, 'vector1300Status', 'Vectors & 3D - Rating 1300', openVectors3D)"><span>⭐ Rating 1300</span> <span>${getSolvedCount(saved1300)}/${vector3D1300.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(vector3D1400, 'vector1400Status', 'Vectors & 3D - Rating 1400', openVectors3D)"><span>🚀 Rating 1400</span> <span>${getSolvedCount(saved1400)}/${vector3D1400.length}</span></div>
        <div class="chapter" onclick="loadProblemSet(vector3D1500, 'vector1500Status', 'Vectors & 3D - Rating 1500', openVectors3D)"><span>🔥 Rating 1500</span> <span>${getSolvedCount(saved1500)}/${vector3D1500.length}</span></div>
        <div class="chapter" onclick="loadMaths()">⬅ Back</div>
    `;
}
// ==========================================
// CORE LAYOUT RENDERING & RUNTIME ENGINES
// ==========================================

function checkAnswer() {
    let selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        document.getElementById("answerResult").innerHTML = "⚠ Please select an option";
        return;
    }

    let problem = currentProblems[currentQuestion];
    if (parseInt(selected.value) === problem.answer) {
        document.getElementById("answerResult").innerHTML = "✅ Correct";
    } else {
        document.getElementById("answerResult").innerHTML = "❌ Wrong";
    }
}

function displayQuestion() {
    let problem = currentProblems[currentQuestion];
    document.getElementById("subjectTitle").innerText = activeDisplayTitle || "Problem Set";

    let backButtonHtml = "";
    if (activeBackButtonAction) {
        let labelText = isExamMode ? "🚪 Abandon Exam & Exit" : "⬅ Quit & Go Back";
        backButtonHtml = `<button onclick="${activeBackButtonAction.name}()" style="background:#ef4444; margin-top: 15px; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;">${labelText}</button>`;
    }

    let dynamicControlsHtml = "";
    if (isExamMode) {
        dynamicControlsHtml = `
            <div style="margin-top: 15px; display: flex; flex-wrap: wrap; gap: 10px;">
                <button onclick="recordExamChoice(); nextQuestion();" style="background: #22c55e; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;">Save & Next →</button>
                <button onclick="recordExamChoice(); confirmJeeSubmission();" style="background: #3b82f6; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight:bold;">🏁 Submit Entire Test</button>
            </div>
        `;
    } else {
        dynamicControlsHtml = `
            <div style="margin-top: 15px; display: flex; gap: 10px;">
                <button onclick="checkAnswer()">Submit Answer</button>
                <button onclick="openExternalAI()" style="background: #8b5cf6; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;">✨ Ask AI</button>
            </div>
            <p id="answerResult"></p>
            <div class="status-buttons" style="margin-top: 15px; display: flex; gap: 8px;">
                <button onclick="markCompleted()" style="background: #22c55e; color: white; padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer;">✅ Completed</button>
                <button onclick="markRevise()" style="background: #3b82f6; color: white; padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer;">🔵 Revise</button>
                <button onclick="markAttempted()" style="background: #f97316; color: white; padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer;">🟠 Attempted</button>
            </div>
        `;
    }

    let optionsMarkup = "";
    for (let i = 0; i < 4; i++) {
        let isChecked = isExamMode && studentExamSelections[currentQuestion] === i ? "checked" : "";
        optionsMarkup += `<label><input type="radio" name="answer" value="${i}" ${isChecked} onchange="if(isExamMode) recordExamChoice()"> ${problem.options[i]}</label>`;
    }

    let dynamicNavigatorHeader = `<h3>Questions</h3>`;
    if (isExamMode) {
        dynamicNavigatorHeader = `
            <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 6px; padding: 8px; text-align: center; margin-bottom: 12px;">
                <span style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #ef4444; display:block; font-weight:bold; margin-bottom:2px;">⏱️ Remaining Time</span>
                <span id="jeeLiveClock" style="font-family: monospace; font-size: 1.3rem; font-weight: bold; color: #f8fafc;">03:00:00</span>
            </div>
            <h3 style="margin-top:5px;">Questions</h3>
        `;
    }

    // Notice the style override blocks below—this bypasses CSS file mismatches!
    document.getElementById("chapterContainer").innerHTML = `
        <style>
            .nav-btn { width: 35px; height: 35px; margin: 4px; border: none; border-radius: 50%; font-weight: bold; cursor: pointer; color: white; background: #475569; transition: all 0.2s; }
            .nav-completed { background: #22c55e !important; color: white !important; }
            .nav-revise { background: #3b82f6 !important; color: white !important; }
            .nav-attempted { background: #f97316 !important; color: white !important; }
            .nav-unattempted { background: #475569; color: #94a3b8; }
            .nav-active { border: 2px solid #ffffff !important; transform: scale(1.15); box-shadow: 0 0 8px #ffffff; }
        </style>
        <div class="question-layout">
            <div class="problem-card">
                <h2>Problem ${currentQuestion + 1}</h2>
                <p style="color: #94a3b8;">${isExamMode ? `${studentExamSelections.filter(x=>x!==-1).length} of ${currentProblems.length} Answered` : `Mode: Standard Practice`}</p>
                <p class="question">${problem.question}</p>
                <div class="options">
                    ${optionsMarkup}
                </div>
                
                ${dynamicControlsHtml}
                <br>
                ${!isExamMode ? `<button onclick="nextQuestion()">Next Question →</button><br>` : ""}
                ${backButtonHtml} 
            </div>
            <div class="navigator">
                ${dynamicNavigatorHeader}
                ${buildNavigator()}
            </div>
        </div>
    `;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= currentProblems.length) {
        if (isExamMode) {
            currentQuestion = currentProblems.length - 1; 
            alert("You are at the final question. Use the navigation buttons or hit 'Submit Entire Test' to finish.");
        } else {
            let backClick = activeBackButtonAction ? `${activeBackButtonAction.name}()` : 'loadPhysics()';
            document.getElementById("chapterContainer").innerHTML = `
                <div class="problem-card">
                    <h2>🎉 Completed</h2>
                    <p>You finished all problems in this set!</p>
                    <button onclick="${backClick}">Return to Menu</button>
                </div>
            `;
            return;
        }
    }
    displayQuestion();
}

function buildNavigator() {
    let html = "";
    let totalQuestions = currentProblems.length; // Uses the absolute length of your active array

    for (let i = 0; i < totalQuestions; i++) {
        let statusClass = "nav-unattempted"; 
        
        if (isExamMode) {
            if (studentExamSelections[i] !== -1) statusClass = "nav-completed"; 
        } else {
            if (questionStatus[i] === "completed") statusClass = "nav-completed";
            else if (questionStatus[i] === "revise") statusClass = "nav-revise";
            else if (questionStatus[i] === "attempted") statusClass = "nav-attempted";
        }

        let activeClass = (i === currentQuestion) ? "nav-active" : "";
        html += `<button class="nav-btn ${statusClass} ${activeClass}" onclick="jumpToQuestion(${i})">${i + 1}</button>`;
    }
    return html;
}

function jumpToQuestion(index) {
    if (isExamMode) {
        recordExamChoice(); 
    }
    currentQuestion = index;
    displayQuestion(); 
}

// ==========================================
// COMPLIANT METRIC UTILITIES & STATE STORAGE
// ==========================================

function markRevise() {
    // 1. Update the tracking state array
    questionStatus[currentQuestion] = "revise";
    
    // 2. Commit safely to localStorage
    if (activeStorageKey) {
        localStorage.setItem(activeStorageKey, JSON.stringify(questionStatus));
    }
    
    // 3. RE-RENDER INSTANTLY: Shakes up your status palette grid color matching
    displayQuestion();
}

function markAttempted() {
    // 1. Update the tracking state array
    questionStatus[currentQuestion] = "attempted";
    
    // 2. Commit safely to localStorage
    if (activeStorageKey) {
        localStorage.setItem(activeStorageKey, JSON.stringify(questionStatus));
    }
    
    // 3. RE-RENDER INSTANTLY: Re-draw updates layout circle indicators cleanly
    displayQuestion();
}

function markCompleted() {
    // Check if the current question is turning to completed for the first time
    if (questionStatus[currentQuestion] !== "completed") {
        recordStreakActivity();
    }

    // 1. Update the tracking state array
    questionStatus[currentQuestion] = "completed";
    
    // 2. Commit safely to localStorage
    if (activeStorageKey) {
        localStorage.setItem(activeStorageKey, JSON.stringify(questionStatus));
    }
    
    // 3. RE-RENDER INSTANTLY: This forces the circle color to shift immediately!
    updateProfileStats(); 
    displayQuestion();    
}

function getCompletedCount() {
    let count = 0;
    for(let i = 0; i < questionStatus.length; i++) {
        if (questionStatus[i] === "completed") count++;
    }
    return count;
}

// Fixed bug where getSolvedCount failed if array wasn't created yet
function getSolvedCount(statusArray) {
    if (!Array.isArray(statusArray)) return 0;
    let count = 0;
    for(let i = 0; i < statusArray.length; i++) {
        if (statusArray[i] === "completed") count++;
    }
    return count;
}

// ==========================================
// FORMULA VISUALIZATION ENGINE
// ==========================================
function showDemoFormulas(chapterKey, displayTitle, backFunction) {
    document.getElementById("subjectTitle").innerText = `${displayTitle} Formulas`;
    
    let formulas = (typeof formulaDatabase !== 'undefined' && formulaDatabase[chapterKey]) 
                   ? formulaDatabase[chapterKey] 
                   : ["No formulas uploaded yet or formulas.js file is missing."];
    
    let htmlContent = formulas.map(formula => `<div class="chapter">${formula}</div>`).join('');
    htmlContent += `<div class="chapter" onclick="${backFunction.name}()">⬅ Back</div>`;
    
    document.getElementById("chapterContainer").innerHTML = htmlContent;
}

function openExternalAI() {
    let problem = currentProblems[currentQuestion];
    
    let promptText = `Solve this problem step-by-step:\n\n` +
                     `Question: ${problem.question}\n` +
                     `Options:\n` +
                     `A) ${problem.options[0]}\n` +
                     `B) ${problem.options[1]}\n` +
                     `C) ${problem.options[2]}\n` +
                     `D) ${problem.options[3]}\n\n` +
                     `Please provide a clear conceptual breakdown and pinpoint the correct option.`;

    let encodedPrompt = encodeURIComponent(promptText);
    let chatGptUrl = `https://chatgpt.com/?q=${encodedPrompt}`;
    window.open(chatGptUrl, '_blank');
}

// ==========================================
// CENTRAL PROFILE SYNC ENGINE
// ==========================================

function updateProfileStats() {
    const storageKeys = [
        "mechanics1100Status", "mechanics1200Status", "mechanics1300Status", "mechanics1400Status", "mechanics1500Status",
        "electro1100Status", "electro1200Status", "electro1300Status", "electro1400Status", "electro1500Status",
        "modern1100Status", "modern1200Status", "modern1300Status", "modern1400Status", "modern1500Status",
        "organic1100Status", "organic1200Status", "organic1300Status", "organic1400Status", "organic1500Status",
        "physical1100Status", "physical1200Status", "physical1300Status", "physical1400Status", "physical1500Status",
        "inorganic1100Status", "inorganic1200Status", "inorganic1300Status", "inorganic1400Status", "inorganic1500Status",
        "calculus1100Status", "calculus1200Status", "calculus1300Status", "calculus1400Status", "calculus1500Status",
        "algebra1100Status", "algebra1200Status", "algebra1300Status", "algebra1400Status", "algebra1500Status",
        "coordinate1100Status", "coordinate1200Status", "coordinate1300Status", "coordinate1400Status", "coordinate1500Status",
        "vector1100Status", "vector1200Status", "vector1300Status", "vector1400Status", "vector1500Status"
    ];

    let totalSolved = 0;
    storageKeys.forEach(key => {
        let savedStatus = JSON.parse(localStorage.getItem(key)) || [];
        savedStatus.forEach(status => {
            if (status === "completed") totalSolved++;
        });
    });

    let ratingTier = "1000 (Novice)";
    if (totalSolved >= 10) ratingTier = "1150 (Apprentice)";
    if (totalSolved >= 25) ratingTier = "1300 (Specialist)";
    if (totalSolved >= 50) ratingTier = "1500 (Expert)";
    if (totalSolved >= 80) ratingTier = "1800 (Master)";

    let currentStreak = parseInt(localStorage.getItem("userStreakCount")) || 0;

    if (document.getElementById("profileSolved")) document.getElementById("profileSolved").innerText = totalSolved;
    if (document.getElementById("profileRank")) document.getElementById("profileRank").innerText = ratingTier;
    if (document.getElementById("profileStreak")) document.getElementById("profileStreak").innerText = `${currentStreak} ${currentStreak === 1 ? 'Day' : 'Days'}`;
}

function recordStreakActivity() {
    let todayStr = new Date().toDateString();
    let lastActivity = localStorage.getItem("lastCompletionDate");
    let currentStreak = parseInt(localStorage.getItem("userStreakCount")) || 0;

    if (!lastActivity) {
        currentStreak = 1;
    } else {
        let yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        let yesterdayStr = yesterday.toDateString();

        if (lastActivity === yesterdayStr) {
            currentStreak += 1;
        } else if (lastActivity !== todayStr) {
            currentStreak = 1;
        }
    }

    localStorage.setItem("lastCompletionDate", todayStr);
    localStorage.setItem("userStreakCount", currentStreak);
}

function showProfile() {
    updateProfileStats(); 
    let popup = document.getElementById("profilePopup");
    popup.style.display = (popup.style.display === "block") ? "none" : "block";
}

// ==========================================
// JEE MOCK TEST MENU & ROUTING ROUTINES
// ==========================================

function loadJeeMockMenu() {
    isExamMode = false;
    clearInterval(examTimerInterval);
    
    document.getElementById("subjectTitle").innerText = "JEE Mains Examination Testing Terminal";
    
    document.getElementById("chapterContainer").innerHTML = `
        <div style="max-width: 850px; margin: 0 auto; padding: 10px; text-align: left; font-family: sans-serif;">
            <p style="color: #94a3b8; font-size: 1rem; line-height: 1.5; margin-bottom: 20px;">
                Welcome to the examination node. Launching any terminal below initializes a strict 75-question diagnostic simulation under official time constraint layouts.
            </p>
            
            <h3 style="color: #f8fafc; border-bottom: 2px solid #334155; padding-bottom: 6px; margin-bottom: 15px;">🎯 Section A: Rated Simulated Mock Papers</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-bottom: 30px;">
                
                <div style="background: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155; border-left: 4px solid #3b82f6;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📝 Grand Mock - Rating 1100</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Foundational Full syllabus revision paper.</p>
                    <button onclick="startJeeExam(typeof mock75_1100 !== 'undefined' ? mock75_1100 : [], 'JEE Mock Paper (Rating 1100)')" style="background: #3b82f6; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Boot Terminal</button>
                </div>

                <div style="background: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155; border-left: 4px solid #10b981;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📝 Grand Mock - Rating 1200</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Standard entry-level threshold assessment.</p>
                    <button onclick="startJeeExam(typeof mock75_1200 !== 'undefined' ? mock75_1200 : [], 'JEE Mock Paper (Rating 1200)')" style="background: #10b981; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Boot Terminal</button>
                </div>

                <div style="background: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155; border-left: 4px solid #eab308;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📝 Grand Mock - Rating 1300</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Intermediate application difficulty weight.</p>
                    <button onclick="startJeeExam(typeof mock75_1300 !== 'undefined' ? mock75_1300 : [], 'JEE Mock Paper (Rating 1300)')" style="background: #eab308; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Boot Terminal</button>
                </div>

                <div style="background: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155; border-left: 4px solid #f97316;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">🚀 Grand Mock - Rating 1400</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Advanced tier rank optimization matrices.</p>
                    <button onclick="startJeeExam(typeof mock75_1400 !== 'undefined' ? mock75_1400 : [], 'JEE Mock Paper (Rating 1400)')" style="background: #f97316; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Boot Terminal</button>
                </div>

                <div style="background: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155; border-left: 4px solid #ef4444;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">🔥 Grand Mock - Rating 1500</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Elite conceptual threshold problems.</p>
                    <button onclick="startJeeExam(typeof mock75_1500 !== 'undefined' ? mock75_1500 : [], 'JEE Mock Paper (Rating 1500)')" style="background: #ef4444; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Boot Terminal</button>
                </div>
            </div>

            <h3 style="color: #f8fafc; border-bottom: 2px solid #334155; padding-bottom: 6px; margin-bottom: 15px;">🏛️ Section B: Authentic Previous Year Papers (PYPs)</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px;">
                
                <div style="background: #0f172a; padding: 15px; border-radius: 8px; border: 1px solid #1e293b; border-top: 3px solid #a855f7;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📊 JEE Main 2024 Paper</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Official January / April structural shifts.</p>
                    <button onclick="startJeeExam(typeof pypJee2024 !== 'undefined' ? pypJee2024 : [], 'JEE Main 2024 Archive Paper')" style="background: #a855f7; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Launch Exam</button>
                </div>

                <div style="background: #0f172a; padding: 15px; border-radius: 8px; border: 1px solid #1e293b; border-top: 3px solid #6366f1;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📊 JEE Main 2025 Paper</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Core official evaluation syllabus paper.</p>
                    <button onclick="startJeeExam(typeof pypJee2025 !== 'undefined' ? pypJee2025 : [], 'JEE Main 2025 Archive Paper')" style="background: #6366f1; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Launch Exam</button>
                </div>

                <div style="background: #0f172a; padding: 15px; border-radius: 8px; border: 1px solid #1e293b; border-top: 3px solid #ec4899;">
                    <h4 style="margin: 0 0 5px 0; color: #f8fafc;">📊 JEE Main 2026 Paper</h4>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 12px 0;">Most recent official assessment trends.</p>
                    <button onclick="startJeeExam(typeof pypJee2026 !== 'undefined' ? pypJee2026 : [], 'JEE Main 2026 Archive Paper')" style="background: #ec4899; color:white; border:none; width:100%; padding: 8px; border-radius:4px; cursor:pointer; font-weight:bold; font-size:0.85rem;">Launch Exam</button>
                </div>

            </div>
            <button onclick="loadPhysics()" style="background:#475569; margin-top: 25px; color: white; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; width:100%; font-weight:bold;">⬅ Return to Core Desktop Dashboard</button>
        </div>
    `;
}

function startJeeExam(paperQuestions, titleText) {
    if(!paperQuestions || paperQuestions.length === 0) {
        alert("ℹ This question data array asset is currently empty. Please attach your JSON problem array object structure to launch.");
        return;
    }
    isExamMode = true;
    currentProblems = paperQuestions;
    currentQuestion = 0;
    activeDisplayTitle = titleText;
    activeBackButtonAction = loadJeeMockMenu;
    
    studentExamSelections = new Array(currentProblems.length).fill(-1);
    examTimeRemaining = 10800; // 3 Hours

    displayQuestion();
    
    clearInterval(examTimerInterval);
    examTimerInterval = setInterval(updateJeeClock, 1000);
}

function updateJeeClock() {
    if (!isExamMode) {
        clearInterval(examTimerInterval);
        return;
    }

    examTimeRemaining--;

    let hrs = Math.floor(examTimeRemaining / 3600);
    let mins = Math.floor((examTimeRemaining % 3600) / 60);
    let secs = examTimeRemaining % 60;

    let timeString = `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    let element = document.getElementById("jeeLiveClock");
    if (element) {
        element.innerText = timeString;
    }

    if (examTimeRemaining <= 0) {
        clearInterval(examTimerInterval);
        alert("🚨 Time is completely up! Compiling your responses based on standard JEE protocols.");
        compileJeeResults();
    }
}

function recordExamChoice() {
    let selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        studentExamSelections[currentQuestion] = parseInt(selected.value);
    }
}

function confirmJeeSubmission() {
    let answeredCount = studentExamSelections.filter(choice => choice !== -1).length;
    let totalQuestions = currentProblems.length;
    let unattemptedCount = totalQuestions - answeredCount;

    let confirmation = confirm(
        `Are you sure you want to submit your exam early?\n\n` +
        `📝 Progress Summary:\n` +
        `• Answered: ${answeredCount}\n` +
        `• Unattempted: ${unattemptedCount}\n\n` +
        `Click OK to finalize your scorecard grading.`
    );

    if (confirmation) {
        compileJeeResults();
    }
}

/**
 * Computes JEE Mains +4 / -1 Marking System Metrics & Renders the Complete Review Sheet
 */
function compileJeeResults() {
    isExamMode = false;
    clearInterval(examTimerInterval);
    document.getElementById("subjectTitle").innerText = "Official JEE Examination Scorecard";

    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let unattempted = 0;
    let reviewCardsHtml = "";

    currentProblems.forEach((problem, idx) => {
        let chosenIdx = studentExamSelections[idx];
        let isCorrect = chosenIdx === problem.answer;

        let pointsAwarded = "";
        let borderLeftColor = "";

        if (chosenIdx === -1) {
            unattempted++;
            pointsAwarded = `<span style="color: #64748b; font-weight:bold;">0 Marks (Unattempted)</span>`;
            borderLeftColor = "#64748b";
        } else if (isCorrect) {
            correctAnswers++;
            pointsAwarded = `<span style="color: #22c55e; font-weight:bold;">+4 Marks (Correct)</span>`;
            borderLeftColor = "#22c55e";
        } else {
            incorrectAnswers++;
            pointsAwarded = `<span style="color: #ef4444; font-weight:bold;">-1 Mark (Incorrect)</span>`;
            borderLeftColor = "#ef4444";
        }

        let studentChoiceText = chosenIdx === -1 ? "None" : problem.options[chosenIdx];
        let correctChoiceText = problem.options[problem.answer];

        reviewCardsHtml += `
            <div style="background: #1e293b; padding: 15px; border-radius: 6px; border-left: 5px solid ${borderLeftColor}; margin-bottom: 12px; text-align: left;">
                <h4 style="margin: 0 0 5px 0; color: #f8fafc;">Question ${idx + 1}</h4>
                <p style="color: #cbd5e1; font-size: 0.95rem; margin-bottom: 10px;">${problem.question}</p>
                <p style="font-size: 0.85rem; margin: 2px 0;"><strong>Your Selection:</strong> ${studentChoiceText}</p>
                <p style="font-size: 0.85rem; margin: 2px 0; color: #22c55e;"><strong>Correct Answer:</strong> ${correctChoiceText}</p>
                <p style="font-size: 0.85rem; margin: 6px 0 0 0;">Evaluation: ${pointsAwarded}</p>
            </div>
        `;
    });

    let totalScore = (correctAnswers * 4) - (incorrectAnswers * 1);
    let totalPossible = currentProblems.length * 4;

    document.getElementById("chapterContainer").innerHTML = `
        <div style="max-width: 700px; margin: 0 auto; padding: 10px;">
            <div style="background: #1e293b; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 20px; border: 1px solid #334155;">
                <h2 style="margin: 0 0 10px 0; color: #f8fafc;">Final Score Summary</h2>
                <div style="font-size: 2.5rem; font-weight: bold; color: ${totalScore >= (totalPossible * 0.5) ? '#22c55e' : '#f59e0b'}; margin-bottom: 15px;">
                    ${totalScore} / ${totalPossible} Marks
                </div>
                <div style="display: flex; justify-content: space-around; background: #0f172a; padding: 12px; border-radius: 6px;">
                    <div><span style="color: #22c55e; font-weight: bold;">✔ Correct:</span> ${correctAnswers}</div>
                    <div><span style="color: #ef4444; font-weight: bold;">❌ Wrong:</span> ${incorrectAnswers}</div>
                    <div><span style="color: #64748b; font-weight: bold;">⚪ Skipped:</span> ${unattempted}</div>
                </div>
            </div>
            <h3 style="color: #f8fafc; text-align: left; margin-bottom: 10px;">Review Sheet Details</h3>
            ${reviewCardsHtml}
            <button onclick="loadJeeMockMenu()" style="background: #3b82f6; color: white; width: 100%; border: none; padding: 12px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-top: 15px;">🚪 Complete Review and Exit Terminal</button>
        </div>
    `;
}