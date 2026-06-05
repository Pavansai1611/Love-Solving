// formulas.js
const formulaDatabase = {
    mechanics: [
        "v = u + at", 
        "s = ut + ½at²", 
        "v² = u² + 2as"
    ],
    electrostatics: [
        "F = k · (q₁q₂) / r²", 
        "E = F / q", 
        "V = k · q / r"
    ],
    modernPhysics: [
        "E = hν", 
        "λ = h / p", 
        "E = mc²"
    ],
    organic: [
        "DBE = C + 1 - (H/2) + (N/2)", 
        "Stability: Benzyl > Allyl > 3° > 2° > 1°"
    ],
    physical: [
        "PV = nRT", 
        "pH = -log[H⁺]", 
        "ΔG = ΔH - TΔS"
    ],
    inorganic: [
        "Hückel Rule: 4n + 2 π e⁻", 
        "CFSE Octahedral = -0.4·t2g + 0.6·eg"
    ],
    calculus: [
        "d/dx (u/v) = (vu' - uv') / v²", 
        "∫ ln(x) dx = x ln(x) - x + C"
    ],
    algebra: [
        "x = [-b ± √(b² - 4ac)] / 2a", 
        "AM ≥ GM", 
        "det(adj(A)) = det(A)^(n-1)"
    ],
    coordinate: [
        "Distance = √((x₂-x1)² + (y₂-y1)²)", 
        "Tangent to Parabola: y = mx + a/m"
    ],
    vectors3d: [
        "a · b = |a||b| cos(θ)", 
        "|a × b| = |a||b| sin(θ)", 
        "Shortest Dist = |(a₂-a₁) · (b₁×b₂)| / |b₁×b₂|"
    ]
};