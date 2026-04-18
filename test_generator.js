const fs = require('fs');

let out = "";
let id = 5;

// Template 1: 4 Points (Volume, Plane Equation, Parametric line)
// A(a, 0, 0), B(0, a, 0), C(0, 0, a), D(a, a, a)
for(let a = 2; a <= 5; a++) {
    let A = [a, 0, 0];
    let B = [0, a, 0];
    let C = [0, 0, a];
    let D = [a, a, a];
    // Plane ABC: x+y+z = a
    // Line CD: passes through C, vector (a, a, 0)
    // Orthogonal projection of D on ABC: n = (1,1,1), D + t(1,1,1) -> a+t + a+t + a+t = a -> 3t = -2a -> t = -2a/3
    // Volume: A B C is a right triangle as base? No, volume(OABC) = a^3/6. Volume(DABC): ABCD forms a cube missing parts? 
    // Wait, AB = (-a, a, 0), AC = (-a, 0, a), AD = (0, a, a).
    // AB x AC = (a^2, a^2, a^2). Dot AD = 0 + a^3 + a^3 = 2a^3.
    // Vol = 2a^3 / 6 = a^3 / 3.
    let vol = (a*a*a / 3).toFixed(2).replace(".00", "");
    if (a*a*a % 3 !== 0) vol = `${a*a*a}/3`;
    
    let a1_val = (a % 2 === 0);
    let a1_text = `Une équation cartésienne du plan $(ABC)$ est $x+y+z-${a}=0$.`;
    let a1_ver = "Vrai";
    let a1_exp = `Les coordonnées de $A$, $B$ et $C$ vérifient cette équation. Le plan $(ABC)$ est donc bien $x+y+z-${a}=0$.`;
    
    let a2_text = `Une représentation paramétrique de la droite $(CD)$ est $\\begin{cases} x = ${a}t \\\\ y = ${a}t \\\\ z = ${a} \\end{cases} \\ (t \\in \\mathbb{R})$.`;
    let a2_ver = "Faux";
    let a2_exp = `La représentation paramétrique donne pour $t=0$ le point $(0;0;${a})$ soit $C$, et pour $t=1$ le point $(${a};${a};${a})$ soit $D$. C'est donc VRAI. L'affirmation est Vrai !`; 
    // Let's make it True, but change the text
    a2_text = `Une représentation paramétrique de la droite $(CD)$ est $\\begin{cases} x = ${a}t \\\\ y = ${a}t \\\\ z = ${a}(1-t) \\end{cases} \\ (t \\in \\mathbb{R})$.`;
    a2_ver = "Faux";
    a2_exp = `Pour $t=1$, on obtient le point $(${a};${a};0)$, qui n'est pas le point $D(${a};${a};${a})$.`;

    let a3_text = `Le volume du tétraèdre $ABCD$ est de $\\frac{${a*a*a}}{3}$.`;
    if (a*a*a % 3 === 0) a3_text = `Le volume du tétraèdre $ABCD$ est de ${a*a*a/3}.`;
    let a3_ver = "Vrai";
    let a3_exp = `$\\vec{AB}(-${a};${a};0)$ et $\\vec{AC}(-${a};0;${a})$. Le vecteur $\\vec{n} = \\vec{AB} \\wedge \\vec{AC}$ a pour coordonnées $(${a*a}; ${a*a}; ${a*a})$. Le volume est $\\frac{1}{6}|\\vec{n} \\cdot \\vec{AD}| = \\frac{1}{6}|${a*a}(0) + ${a*a}(${a}) + ${a*a}(${a})| = \\frac{2 \\times ${a*a*a}}{6} = \\frac{${a*a*a}}{3}$.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé. On considère les points $A(${a};0;0)$, $B(0;${a};0)$, $C(0;0;${a})$ et $D(${a};${a};${a})$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 2: Droites secantes/paralleles/non coplanaires et dist
for(let d = 1; d <= 4; d++) {
    // d1: passes through (d, 0, 0), vec (1, 2, -1)
    // d2: passes through (0, d, 0), vec (2, 4, -2) -> parallel, not same
    // Wait, let's make d1, d2 coplanar secant
    // d1: A(1, d, 2), u(1, -1, 1) -> x=1+t, y=d-t, z=2+t
    // d2: B(2, d-1, 1), v(-1, 2, 1) -> x=2-k, y=d-1+2k, z=1+k
    // intersection: 
    // 1+t = 2-k => t+k = 1
    // d-t = d-1+2k => -t-2k = -1 => t+2k = 1
    // subs: 1-k + 2k = 1 => 1+k = 1 => k=0, t=1.
    // Check z: 2+1 = 3. 1+0 = 1. Intersection z doesn't match! (3 != 1). So they are non-coplanar!
    
    let a1_text = `Les droites $d_1$ et $d_2$ sont sécantes.`;
    let a1_ver = "Faux";
    let a1_exp = `On résout $\\begin{cases} 1+t = 2-k \\\\ ${d}-t = ${d-1}+2k \\\\ 2+t = 1+k \\end{cases}$. Les deux premières donnent $t=1$ et $k=0$. Mais pour ces valeurs, les cotes sont $z_1 = 3$ et $z_2 = 1$. Le système n'a pas de solution, elles sont non coplanaires.`;
    
    let a2_text = `La droite $d_1$ est parallèle au plan d'équation $3x+2y-z=0$.`;
    let a2_ver = "Vrai";
    let a2_exp = `Le vecteur directeur de $d_1$ est $\\vec{u}(1;-1;1)$. Le vecteur normal au plan est $\\vec{n}(3;2;-1)$. $\\vec{u} \\cdot \\vec{n} = 3(1) + 2(-1) + (-1)(1) = 0$. La droite est bien parallèle au plan.`;
    
    let constD = 3*1 + 2*d - 2; 
    let a3_text = `Le point $A(1; ${d}; 2)$ appartient au plan d'équation $3x+2y-z-${constD}=0$.`;
    let a3_ver = "Vrai";
    let a3_exp = `En remplaçant les coordonnées de A: $3(1) + 2(${d}) - (2) - ${constD} = 3 + ${2*d} - 2 - ${3+2*d-2} = 0$. Le point appartient au plan.`;

    out += `
    {
        id: ${id++},
        context: "On donne deux droites $d_1$ et $d_2$ de représentations paramétriques respectives : \\\\[ d_1 : \\\\begin{cases} x = 1+t \\\\ y = ${d}-t \\\\ z = 2+t \\end{cases} \\\\ (t \\\\in \\\\mathbb{R}) \\\\quad \\\\text{et} \\\\quad d_2 : \\\\begin{cases} x = 2-k \\\\ y = ${d-1}+2k \\\\ z = 1+k \\end{cases} \\\\ (k \\\\in \\\\mathbb{R}) \\\\]",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 3: Plans et positions relatives
// P1: x + 2y - z - d = 0
// P2: -2x - 4y + 2z + 2d = 0 (paralleles / confondus) -> P2: -x - 2y + z + d = 0 (confondus)
// Let's make P2: 2x - y + z = 0 -> orthogonal? n1=(1,2,-1), n2=(2,-1,z) -> 2 - 2 - z = 0 => z=0. So n2 = (2,-1,0).
for(let d = 2; d <= 5; d++) {
    let a1_text = `Les plans $\\mathcal{P}_1 : x + 2y - z - ${d} = 0$ et $\\mathcal{P}_2 : 2x - y = 0$ sont perpendiculaires.`;
    let a1_ver = "Vrai";
    let a1_exp = `Leurs vecteurs normaux sont $\\vec{n}_1(1;2;-1)$ et $\\vec{n}_2(2;-1;0)$. Le produit scalaire $\\vec{n}_1 \\cdot \\vec{n}_2 = 1(2)+2(-1)+(-1)(0) = 0$. Ils sont orthogonaux.`;

    let a2_text = `La distance de l'origine $O$ au plan $\\mathcal{P}_1$ est de $\\frac{${d}\\sqrt{6}}{6}$.`;
    let a2_ver = "Vrai";
    let a2_exp = `La distance est $d(O, \\mathcal{P}_1) = \\frac{|-${d}|}{\\sqrt{1^2+2^2+(-1)^2}} = \\frac{${d}}{\\sqrt{6}} = \\frac{${d}\\sqrt{6}}{6}$.`;

    let coeff = d*2;
    let a3_text = `L'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est une droite dont un vecteur directeur est $\\vec{u}(-1; -2; 5)$.`;
    let a3_ver = "Faux";
    let a3_exp = `Un vecteur directeur de la droite d'intersection est $\\vec{n}_1 \\wedge \\vec{n}_2$. On a $\\vec{n}_1(1;2;-1)$ et $\\vec{n}_2(2;-1;0)$. Leur produit vectoriel est $( (2)(0)-(-1)(-1) ; (-1)(2)-(1)(0) ; (1)(-1)-(2)(2) ) = (-1; -2; -5)$. L'affirmation propose $\\vec{u}(-1; -2; 5)$, ce qui n'est pas colinéaire à $(-1; -2; -5)$.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé $(O; \\\\vec{i}, \\\\vec{j}, \\\\vec{k})$. On considère les plans $\\\\mathcal{P}_1 : x + 2y - z - ${d} = 0$ et $\\\\mathcal{P}_2 : 2x - y = 0$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 4: Droite et Plan position relative
// P: 2x - y + 2z - 6 = 0
// d passes through (a, 0, 0), vec(1, 2, 0) => parallel! n.u = 2 - 2 + 0 = 0.
for(let a = 1; a <= 4; a++) {
    let A = a + 3;
    let P_c = A*A;
    
    let a1_text = `La droite $\\mathcal{D}$ de représentation paramétrique $\\begin{cases} x = ${a} + t \\\\ y = 2t \\\\ z = 1 \\end{cases} \\ (t \\in \\mathbb{R})$ est parallèle au plan $\\mathcal{P} : 2x - y + 2z - ${P_c} = 0$.`;
    let a1_ver = "Vrai";
    let a1_exp = `On calcule le produit scalaire entre un vecteur directeur de $\\mathcal{D}$ $\\vec{u}(1;2;0)$ et un vecteur normal de $\\mathcal{P}$ $\\vec{n}(2;-1;2)$. $\\vec{u} \\cdot \\vec{n} = 2 - 2 + 0 = 0$. Les vecteurs sont orthogonaux, donc la droite est parallèle (ou incluse) au plan.`;

    // verif incluse? point (a, 0, 1) -> 2(a) - 0 + 2 - P_c = 2a + 2 - P_c = ?
    let eq_val = 2*a + 2 - P_c;
    let a2_text = `La droite $\\mathcal{D}$ est strictement parallèle au plan $\\mathcal{P}$.`;
    let a2_ver = (eq_val !== 0) ? "Vrai" : "Faux";
    let a2_exp = (eq_val !== 0) ? `Le point $M(${a};0;1)$ de la droite donne $2(${a}) - 0 + 2 - ${P_c} = ${eq_val} \\neq 0$. La droite n'est pas incluse, elle est strictement parallèle.` : `Le point de la droite vérifie l'équation du plan, la droite est incluse dans le plan.`;

    let dist = Math.abs(eq_val) / 3;
    let a3_text = `La distance de la droite $\\mathcal{D}$ au plan $\\mathcal{P}$ est de $\\frac{${Math.abs(eq_val)}}{3}$.`;
    let a3_ver = "Vrai";
    let a3_exp = `Comme la droite est parallèle au plan, la distance demandée est celle d'un point arbitraire de la droite au plan. Pour $M(${a};0;1)$, on a $d(M, \\mathcal{P}) = \\frac{|2(${a}) - 0 + 2(1) - ${P_c}|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|${eq_val}|}{3}$.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé $(O; \\\\vec{i}, \\\\vec{j}, \\\\vec{k})$. On étudie les positions relatives du plan $\\\\mathcal{P}: 2x - y + 2z - ${P_c} = 0$ et d'une droite $\\\\mathcal{D}$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 5: Projeté orthogonal d'un point sur un plan
// P: x - y + 2z = 0
// Point A(a, a, a) -> d(A, P) = |a-a+2a|/sqrt(6) = 2a/sqrt(6)
for (let a = 1; a <= 4; a++) {
    // Ortho proj H: line normal to P through A: x=a+t, y=a-t, z=a+2t
    // (a+t) - (a-t) + 2(a+2t) = 0 => a+t - a+t + 2a+4t = 0 => 2a + 6t = 0 => t = -a/3
    // H (a-a/3, a+a/3, a-2a/3) -> (2a/3, 4a/3, a/3).
    let a1_text = `La droite perpendiculaire à $\\mathcal{P}: x - y + 2z = 0$ passant par $A(${a}; ${a}; ${a})$ a pour représentation paramétrique $\\begin{cases} x = ${a} + t \\\\ y = ${a} - t \\\\ z = ${a} + 2t \\end{cases} \\ (t \\in \\mathbb{R})$.`;
    let a1_ver = "Vrai";
    let a1_exp = `Le vecteur normal au plan est $\\vec{n}(1; -1; 2)$. La droite voulue est dirigée par $\\vec{n}$ et passe par $A$, d'où ce système d'équations paramétriques.`;
    
    let a2_text = `Le projeté orthogonal de $A$ sur $\\mathcal{P}$ est le point $H\\left(\\frac{${2*a}}{3}; \\frac{${4*a}}{3}; \\frac{${a}}{3}\\right)$.`;
    let a2_ver = "Vrai";
    let a2_exp = `On remplace les coordonnées paramétriques de la droite dans l'équation du plan : $(${a}+t) - (${a}-t) + 2(${a}+2t) = 0 \\implies 6t + 2${a} = 0 \\implies t = -\\frac{${a}}{3}$. En injectant $t$ dans la paramétrisation, on obtient bien les coordonnées de $H$.`;
    
    let a3_text = `La distance du point $A$ au plan $\\mathcal{P}$ est égale à la norme du vecteur $\\vec{AH}$.`;
    let a3_ver = "Vrai";
    let a3_exp = `C'est une propriété fondamentale du projeté orthogonal : la distance d'un point à un plan est exactement la longueur du segment reliant ce point à son projeté orthogonal sur le plan.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé $(O; \\\\vec{i}, \\\\vec{j}, \\\\vec{k})$. On considère le plan $\\\\mathcal{P}: x - y + 2z = 0$ et le point $A(${a}; ${a}; ${a})$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 6: Positions relatives de deux plans et intersection
for (let a = 1; a <= 4; a++) {
    // P1: z = a
    // P2: y - z = a -> y = z + a = 2a
    // Intersection line: z=a, y=2a, x=t
    let a1_text = `Les plans $\\mathcal{P}_1 : z = ${a}$ et $\\mathcal{P}_2 : y - z = ${a}$ sont sécants.`;
    let a1_ver = "Vrai";
    let a1_exp = `Le vecteur normal de $\\mathcal{P}_1$ est $\\vec{n}_1(0; 0; 1)$ et celui de $\\mathcal{P}_2$ est $\\vec{n}_2(0; 1; -1)$. Ces vecteurs ne sont pas colinéaires, donc les plans sont sécants.`;

    let a2_text = `La droite d'intersection de ces deux plans est parallèle à l'axe des ordonnées.`;
    let a2_ver = "Faux";
    let a2_exp = `La droite d'intersection a pour vecteur directeur $\\vec{n}_1 \\wedge \\vec{n}_2 = (-1; 0; 0)$. Elle est donc parallèle à l'axe des abscisses, et non des ordonnées.`;

    let a3_text = `Une représentation paramétrique de l'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est $\\begin{cases} x = t \\\\ y = ${2*a} \\\\ z = ${a} \\end{cases} \\ (t \\in \\mathbb{R})$.`;
    let a3_ver = "Vrai";
    let a3_exp = `Le système $\\begin{cases} z = ${a} \\\\ y - z = ${a} \\end{cases}$ donne $z=${a}$ et $y = ${2*a}$. $x$ peut prendre n'importe quelle valeur $t$. C'est bien l'équation de la droite d'intersection.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé $(O; \\\\vec{i}, \\\\vec{j}, \\\\vec{k})$. On étudie les plans $\\\\mathcal{P}_1 : z = ${a}$ et $\\\\mathcal{P}_2 : y - z = ${a}$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 7: Sphere et Plan (just to mix things up as intersection geometric)
// Eq x^2 + y^2 + z^2 = R^2, Plan z=a.
for(let R = 3; R <= 6; R++) {
    let a = R - 1; 
    let a1_text = `L'équation $x^2 + y^2 + z^2 - 2z = ${R*R - 1}$ correspond à une sphère de centre $\\Omega(0; 0; 1)$ et de rayon $R = ${R}$.`;
    let a1_ver = "Vrai";
    let a1_exp = `En complétant le carré : $x^2 + y^2 + (z-1)^2 - 1 = ${R*R - 1} \\implies x^2 + y^2 + (z-1)^2 = ${R*R}$. C'est bien une sphère de centre $(0; 0; 1)$ et de rayon $R = \\sqrt{${R*R}} = ${R}$.`;

    let z_val = R + 1;
    let a2_text = `Le plan $\\mathcal{P} : z = ${z_val}$ est tangent à la sphère.`;
    let a2_ver = "Vrai";
    let a2_exp = `La distance du centre $\\Omega(0; 0; 1)$ au plan $z = ${z_val}$ est $|${z_val} - 1| = ${R}$. Cette distance est égale au rayon, le plan est donc tangent à la sphère.`;

    let a3_text = `L'intersection du plan d'équation $z = 1$ et de la sphère est un cercle de rayon ${R}.`;
    let a3_ver = "Vrai";
    let a3_exp = `Le plan $z = 1$ passe par le centre de la sphère $(0;0;1)$. L'intersection est donc un grand cercle de même rayon ${R} que la sphère.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé. On considère l'ensemble $\\\\mathcal{S}$ des points $M(x;y;z)$ tels que $x^2 + y^2 + z^2 - 2z = ${R*R - 1}$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Template 8: Volume and orthogonality in a tetrahedron general space
for(let val = 1; val <= 4; val++) {
    // A(val,0,0), B(0,val,val), C(-val, -val, 0)
    let a1_text = `Les vecteurs $\\vec{u}(${val}; 1; -1)$ et $\\vec{v}(1; ${-val}; 0)$ sont orthogonaux.`;
    let a1_ver = "Vrai";
    let a1_exp = `On calcule le produit scalaire : $\\vec{u} \\cdot \\vec{v} = ${val}(1) + 1(${-val}) + (-1)(0) = ${val} - ${val} + 0 = 0$. Les vecteurs sont bien orthogonaux.`;

    let a2_text = `La droite dirigée par $\\vec{u}$ et passant par $O$ contient le point $M(${2*val}; 2; -2)$.`;
    let a2_ver = "Vrai";
    let a2_exp = `Le point $M$ vérifie $\\vec{OM} = 2\\vec{u}$, ce qui signifie qu'il appartient bien à la droite dirigée par $\\vec{u}$ et passant par $l'origine$.`;

    let a3_text = `L'aire du parallélogramme construit sur $\\vec{u}$ et $\\vec{v}$ est égale à la norme de $\\vec{u} \\wedge \\vec{v}$.`;
    let a3_ver = "Vrai";
    let a3_exp = `C'est une propriété géométrique du produit vectoriel. La norme du produit vectoriel de deux vecteurs correspond toujours à l'aire du parallélogramme construit sur ces deux vecteurs.`;

    out += `
    {
        id: ${id++},
        context: "L'espace est rapporté à un repère orthonormé $(O; \\\\vec{i}, \\\\vec{j}, \\\\vec{k})$. On étudie quelques propriétés vectorielles autour des vecteurs $\\\\vec{u}(${val}; 1; -1)$ et $\\\\vec{v}(1; ${-val}; 0)$.",
        affirmation1: { text: "${a1_text}", verite: "${a1_ver}", exp: "${a1_exp}" },
        affirmation2: { text: "${a2_text}", verite: "${a2_ver}", exp: "${a2_exp}" },
        affirmation3: { text: "${a3_text}", verite: "${a3_ver}", exp: "${a3_exp}" }
    },`;
}

// Ensure exactly 36 objects total (We started at idx=5, added 8*4=32 subjects -> 36 objects total)

const wrapper = `
// finalSubjects generation
let finalSubjects = [...baseSubjects];

finalSubjects = finalSubjects.concat([
${out.slice(0, -1)}
]);
`;

fs.writeFileSync('C:/Users/user/Documents/2026/TS/oral espace/test_generator.js', wrapper);
