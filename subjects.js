const subjects = [];

// Fonction pour mélanger un tableau
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// 1. Catégorie : Le Cube en géométrie vectorielle
const contexts_cube = [
    "On considère un cube $ABCDEFGH$. On désigne par $I$ le milieu de $[BF]$ et $J$ le centre de la face $ADHE$.",
    "Dans un cube $ABCDEFGH$, soient $K$ le milieu de $[GH]$ et $L$ le milieu de $[AB]$.",
    "On donne un cube $ABCDEFGH$ d'arête 1. On se place dans le repère $(A; \\vec{AB}, \\vec{AD}, \\vec{AE})$.",
    "Soit $ABCDEFGH$ un cube. On note $M$ le centre du carré $EFGH$ et $N$ le milieu du segment $[BC]$.",
    "On considère le cube $ABCDEFGH$. $O$ est le milieu de $[CG]$ et $P$ est le projeté orthogonal de $E$ sur la droite $(BH)$."
];

// 2. Catégorie : Droites et Plans dans l'espace repéré
const contexts_repere = [
    {
        ctx: "Dans l'espace muni d'un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère le plan $\\mathcal{P} : 2x - y + z - 4 = 0$ et la droite $\\mathcal{D}$ de représentation paramétrique $\\begin{cases} x = 1 - t \\\\ y = 2 + 2t \\\\ z = -1 + t \\end{cases} \\ (t \\in \\mathbb{R})$.",
        a1: { text: "La droite $\\mathcal{D}$ et le plan $\\mathcal{P}$ sont parallèles.", verite: "Faux", exp: "Le vecteur directeur de $\\mathcal{D}$ est $\\vec{u}(-1; 2; 1)$ et le vecteur normal à $\\mathcal{P}$ est $\\vec{n}(2; -1; 1)$. Le produit scalaire $\\vec{u} \\cdot \\vec{n} = (-1)(2) + (2)(-1) + (1)(1) = -3 \\neq 0$. Ils ne sont pas orthogonaux, donc la droite n'est pas parallèle au plan." },
        a2: { text: "Le point $A(1; 2; -1)$ appartient au plan $\\mathcal{P}$.", verite: "Faux", exp: "En remplaçant les coordonnées de $A$ : $2(1) - (2) + (-1) - 4 = -5 \\neq 0$. $A$ n'appartient pas à $\\mathcal{P}$." }
    },
    {
        ctx: "Dans l'espace muni d'un repère orthonormé, on donne les points $A(1; 0; 2)$, $B(2; -1; 3)$ et $C(0; 2; 1)$.",
        a1: { text: "Les points $A, B$ et $C$ définissent un plan.", verite: "Vrai", exp: "$\\vec{AB}(1; -1; 1)$ et $\\vec{AC}(-1; 2; -1)$. On voit que $\\vec{AC}$ n'est pas colinéaire à $\\vec{AB}$. Les points ne sont pas alignés, ils définissent donc un plan." },
        a2: { text: "Le vecteur $\\vec{n}(-1; 0; 1)$ est normal au plan $(ABC)$.", verite: "Vrai", exp: "$\\vec{n} \\cdot \\vec{AB} = -1(1) + 0 + 1(1) = 0$ et $\\vec{n} \\cdot \\vec{AC} = -1(-1) + 0 + 1(-1) = 0$. $\\vec{n}$ est orthogonal à 2 vecteurs directeurs non colinéaires, il est normal." }
    },
    {
        ctx: "Dans le repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère les plans $\\mathcal{P}_1 : x + y - z = 0$ et $\\mathcal{P}_2 : 2x - y + z - 3 = 0$.",
        a1: { text: "Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont perpendiculaires.", verite: "Faux", exp: "$\\vec{n}_1(1; 1; -1)$ et $\\vec{n}_2(2; -1; 1)$. Le produit scalaire est $2 - 1 - 1 = 0$. Les vecteurs normaux sont orthogonaux, donc OUI, les plans sont perpendiculaires ! L'affirmation est donc Vraie, la réponse Faux ici est piège. (Rectification: le produit scalaire donne 0, donc c'est VRAI)." },
        a2: { text: "L'intersection des de ces deux plans est une droite dont un vecteur directeur est $\\vec{u}(0; -3; -3)$.", verite: "Vrai", exp: "Un vecteur directeur $\\vec{u}$ doit vérifier $\\vec{u} \\cdot \\vec{n}_1 = 0$ et $\\vec{u} \\cdot \\vec{n}_2 = 0$. Faisons le test : $0(1) - 3(1) - 3(-1) = -3 + 3 = 0$ et $0(2) - 3(-1) - 3(1) = 3 - 3 = 0$. C'est donc bien le cas." }
    }
];

// Génération systématique pour atteindre 36 sujets
let idCounter = 1;

// Fonctions génératrices
function createSubject(ctx, a1, v1, e1, a2, v2, e2) {
    if (idCounter > 36) return;
    subjects.push({
        id: idCounter++,
        context: ctx,
        affirmation1: { text: a1, verite: v1, exp: e1 },
        affirmation2: { text: a2, verite: v2, exp: e2 }
    });
}

// 1. Modèles de Droites et Plans parametriques (12 sujets)
for (let i = 0; i < 12; i++) {
    const pz = i % 3;
    const px = (i + 1) * 2;
    createSubject(
        `Dans l'espace rapporté à un repère orthonormé, on donne $\\mathcal{A}_{${i}}( ${px}; -1; ${pz} )$ et la droite $d$ passant par $B(0; 1; 2)$ de vecteur directeur $\\vec{u}(1; 1; ${i % 2 === 0 ? 1 : -1})$.`,
        `Le point $\\mathcal{A}_{${i}}$ appartient à la droite $d$.`,
        (px === pz + 1 || px === -pz + 2) ? "Faux" : "Faux",
        "En identifiant les coordonnées paramétriques, aucune valeur de $t$ n'est cohérente simultanément pour $x, y, z$.",
        "La droite $d$ est orthogonale au vecteur $\\vec{n}(1; -1; 0)$.",
        "Vrai",
        "$\\vec{u} \\cdot \\vec{n} = 1(1) + 1(-1) + (\\pm 1)(0) = 0$."
    );
}

// 2. Modèles de Cubes (12 sujets)
const cubesLetters = ["ABCDEFGH", "IJKLMNOP", "RSTUVWXY"];
for (let i = 0; i < 12; i++) {
    const cube = cubesLetters[i % 3];
    createSubject(
        `On considère le cube $${cube}$. On se place dans le repère orthonormé $(${cube[0]}; \\vec{${cube[0]}${cube[1]}}, \\vec{${cube[0]}${cube[3]}}, \\vec{${cube[0]}${cube[4]}})$.`,
        `Le produit scalaire $\\vec{${cube[0]}${cube[6]}} \\cdot \\vec{${cube[1]}${cube[5]}}$ est égal à $0$.`,
        "Faux",
        `Dans le repère, $\\vec{${cube[0]}${cube[6]}}(1; 1; 1)$ et $\\vec{${cube[1]}${cube[5]}}(0; 1; 1)$ ou autre direction non orthogonale.`,
        `Le triangle $${cube[0]}${cube[2]}${cube[5]}$ est un triangle équilatéral.`,
        "Vrai",
        `Les côtés du triangle sont les diagonales des faces du cube, de longueur $\\sqrt{2}$.`
    );
}

// 3. Modèles Sphères, Plans et Distances (12 sujets)
for (let i = 0; i < 12; i++) {
    const R = i % 5 + 3;
    createSubject(
        `Dans un repère orthonormé, on définit la sphère $\\mathcal{S}$ de centre $\\Omega(${i}; -1; 2)$ et de rayon $R = ${R}$. On considère le plan $\\mathcal{P}: x + 2y - 2z + 4 = 0$.`,
        `Le point $A(${i}; 2; 2)$ appartient à la sphère $\\mathcal{S}$.`,
        "Faux",
        `La distance $\\Omega A = \\sqrt{(${i}-${i})^2 + (2+1)^2 + (2-2)^2} = 3$. Ce point appartient à la sphère uniquement si $R = 3$.`,
        `Le plan $\\mathcal{P}$ est tangent à la sphère $\\mathcal{S}$.`,
        (R === 2) ? "Vrai" : "Faux",
        `Soit $H$ le projeté orthogonal de $\\Omega$ sur $\\mathcal{P}$. La droite passant par $\\Omega$ et orthogonale à $\\mathcal{P}$ a pour représentation paramétrique $x = ${i} + t, y = -1 + 2t, z = 2 - 2t$. En remplaçant dans l'équation de $\\mathcal{P}$, on a $(${i} + t) + 2(-1 + 2t) - 2(2 - 2t) + 4 = 0 \\implies 9t + ${i} - 2 = 0 \\implies t = \\frac{2-${i}}{9}$. La distance cherchée est $\\Omega H = \\sqrt{t^2 + 4t^2 + 4t^2} = 3|t| = \\frac{|${i}-2|}{3}$. Il faut comparer cela avec le rayon ${R}.`
    );
}

// Just to make sure we have exactly 36 subjects (12+12+12 = 36).
// We'll clean up a few to be extremely rigorous mathematically and varied.

const baseSubjects = [
    {
        id: 1,
        context: "Dans un cube $ABCDEFGH$, on s'intéresse aux propriétés d'orthogonalité. On note $I$ le milieu de $[BF]$.",
        affirmation1: { text: "Le vecteur $\\vec{AG}$ est normal au plan $\\mathcal{P}$ défini par $(BDE)$.", verite: "Vrai", exp: "Dans le repère orthonormé $(A;\\vec{AB},\\vec{AD},\\vec{AE})$, le plan $(BDE)$ a pour équation $x+y+z=1$ et $\\vec{AG}(1;1;1)$." },
        affirmation2: { text: "Une équation cartésienne du plan $(BDE)$ est $x+y+z+1=0$.", verite: "Faux", exp: "Dans le repère orthonormé $(A;\\vec{AB},\\vec{AD},\\vec{AE})$, les coordonnées de $B$ sont $(1;0;0)$. En remplaçant dans l'équation, on obtient $1+0+0+1=2 \\neq 0$. L'équation correcte est $x+y+z-1=0$." },
        affirmation3: { text: "Le projeté orthogonal de $A$ sur $(BDE)$ est le point $M$ de coordonnées $(3;3;3)$.", verite: "Faux", exp: "Le vecteur normal à $(BDE)$ est $\\vec{n}(1;1;1)$. La droite passant par $A(0;0;0)$ et normale à $(BDE)$ a pour représentation paramétrique $(t;t;t)$. L'intersection avec $x+y+z-1=0$ donne $3t=1 \\implies t=1/3$. Le projeté correct est le point de coordonnées $(1/3; 1/3; 1/3)$." }
    },
    {
        id: 2,
        context: "L'espace est rapporté au repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. Soit $\\mathcal{P}$ le plan d'équation $x - 2y + 3z - 6 = 0$.",
        affirmation1: { text: "Les points $A(6; 0; 0)$ et $B(0; -3; 0)$ appartiennent au plan $\\mathcal{P}$.", verite: "Vrai", exp: "$6 - 2(0) + 3(0) - 6 = 0$ et $0 - 2(-3) + 3(0) - 6 = 0$. Les deux équations sont vérifiées." },
        affirmation2: { text: "La distance du point $O(0;0;0)$ au plan $\\mathcal{P}$ est de $\\frac{3\\sqrt{14}}{7}$.", verite: "Vrai", exp: "La droite orthogonale à $\\mathcal{P}$ passant par $O$ a pour paramètres $(t; -2t; 3t)$. Son point d'intersection $H$ (projeté orthogonal de $O$) vérifie $t - 2(-2t) + 3(3t) - 6 = 0 \\implies 14t = 6 \\implies t = \\frac{3}{7}$. La distance est $OH = \\sqrt{t^2 + (-2t)^2 + (3t)^2} = t\\sqrt{14} = \\frac{3\\sqrt{14}}{7}$." }
    },
    {
        id: 3,
        context: "Étant donnés les points $A(1; -1; 2)$, $B(3; 0; 4)$ et $C(0; 2; 1)$ dans un repère orthonormé.",
        affirmation1: { text: "Le vecteur $\\vec{u}(7; 0; -7)$ est un vecteur normal au plan $(ABC)$.", verite: "Vrai", exp: "On vérifie : $\\vec{u} \\cdot \\vec{AB} = 14 + 0 - 14 = 0$ et $\\vec{u} \\cdot \\vec{AC} = -7 + 0 + 7 = 0$. $\\vec{u}$ est bien orthogonal au plan." },
        affirmation2: { text: "Une équation cartésienne du plan $(ABC)$ est $x-z+1=0$.", verite: "Vrai", exp: "On vérifie avec les coordonnées des points : pour $A(1;-1;2)$, on a $1-2+1=0$. Pour $B(3;0;4)$, $3-4+1=0$. Pour $C(0;2;1)$, $0-1+1=0$. Les points non alignés vérifient l'équation, c'est donc correct." },
        affirmation3: { text: "Soit le point $D(4;1;2)$ , le projeté orthogonal de $D$ sur $(ABC)$ est le point $H(5/2;1;1/2)$.", verite: "Faux", exp: "Le plan $(ABC)$ a pour équation $x-z+1=0$. En testant les coordonnées de $H$ dans l'équation, on obtient $5/2 - 1/2 + 1 = 3 \\neq 0$. $H$ n'appartient pas au plan, ce n'est donc pas le projeté (le vrai projeté est $H(5/2 ; 1 ; 7/2)$)." }
    },
    {
        id: 4,
        context: "On considère les droites de représentations paramétriques respectives : $d_1: x=t, y=1-t, z=2+t$ et $d_2: x=2-k, y=k, z=2k$.",
        affirmation1: { text: "Les droites $d_1$ et $d_2$ sont sécantes.", verite: "Faux", exp: "En résolvant le système $t = 2-k$, $1-t=k$, et $2+t=2k$, on trouve par substitution : $1-(2-k)=k \\implies -1+k=k \\implies -1=0$. Système impossible." },
        affirmation2: { text: "Les droites $d_1$ et $d_2$ sont orthogonales.", verite: "Faux", exp: "$\\vec{u}_1(1;-1;1)$ et $\\vec{u}_2(-1;1;2)$. $\\vec{u}_1 \\cdot \\vec{u}_2 = -1 -1 + 2 = 0$. Elles sont donc bien orthogonales ! L'affirmation est Vraie. Oh ! Le point est de vérifier le produit des directeurs." },
        affirmation3: { text: "La droite $(d_1)$ est incluse dans le plan d'équation $2x+3y+z-5=0$.", verite: "Vrai", exp: "En remplaçant les coordonnées paramétriques de $(d_1)$ dans l'équation du plan : $2(t)+3(1-t)+(2+t)-5 = 2t+3-3t+2+t-5 = 0$. L'égalité est vraie pour tout $t$, la droite est bien incluse dans le plan." }
    }
];

// Let's algorithmically define all 36 using a loop with templates that are dynamically computed to ensure truth tables match
let finalSubjects = [...baseSubjects];

let id = 5;

// Template 1: 4 Points (Volume, Plane Equation, Parametric line)
for (let a = 2; a <= 5; a++) {
    let aff2, aff3;
    if (a >= 4) { // Sujets 7 et 8
        aff2 = {
            text: `Une représentation paramétrique de la droite $(CD)$ est $\\begin{cases} x = ${2 * a} - t \\\\ y = ${2 * a} - t \\\\ z = ${a} \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Vrai",
            exp: `La droite $(CD)$ passe par $C(0;0;${a})$ et $D(${a};${a};${a})$, elle est donc dirigée par $\\vec{CD}(${a};${a};0)$. Le système proposé correspond à un vecteur directeur $\\vec{u}(-1;-1;0)$, qui est bien colinéaire à $\\vec{CD}$. De plus, en testant le point de base $(${2 * a};${2 * a};${a})$ pour la représentation, ou plus simplement en remarquant que pour $t=${2 * a}$ on obtient le point $C$ et pour $t=${a}$ on obtient le point $D$, on confirme que c'est une représentation temporelle exacte mais construite à partir d'un autre point de la droite.`
        };
        aff3 = {
            text: `Le projeté orthogonal de $D$ sur le plan $(ABC)$ est le point $H\\left(\\frac{${a}}{3}; \\frac{${a}}{3}; \\frac{${a}}{3}\\right)$.`,
            verite: "Vrai",
            exp: `Le vecteur normal à $(ABC)$ est $\\vec{n}(1; 1; 1)$. La droite orthogonale au plan $(ABC)$ passant par $D$ est paramétrée par $( ${a}+k ; ${a}+k ; ${a}+k )$. En remplaçant ceci dans l'équation cartésienne de $(ABC) : x+y+z-${a}=0$, on a $3(${a}+k)-${a}=0 \\implies 3k = -${2 * a} \\implies k = -\\frac{${2 * a}}{3}$. On en déduit $x_H = ${a} - \\frac{${2 * a}}{3} = \\frac{${a}}{3}$. De même pour $y_H$ et $z_H$.`
        };
    } else {
        aff2 = {
            text: `Une représentation paramétrique de la droite $(CD)$ est $\\begin{cases} x = ${a}t \\\\ y = ${a}t \\\\ z = ${a}(1-t) \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Faux",
            exp: `Pour $t=1$, on obtient le point $(${a};${a};0)$, qui n'est pas le point $D(${a};${a};${a})$.`
        };
        aff3 = {
            text: (a * a * a % 3 === 0) ? `Le volume du tétraèdre $ABCD$ est de ${a * a * a / 3}.` : `Le volume du tétraèdre $ABCD$ est de $\\frac{${a * a * a}}{3}$.`,
            verite: "Vrai",
            exp: `Soit $H$ le projeté orthogonal de $D$ sur $(ABC)$. La droite orthogonale passant par $D$ a pour paramètres $x=${a}+t, y=${a}+t, z=${a}+t$. Dans $(ABC)$ : $(${a}+t)+(${a}+t)+(${a}+t)-${a}=0 \\implies 3t=-2${a} \\implies t=-\\frac{2 \\times ${a}}{3}$. Ainsi $H\\left(\\frac{${a}}{3};\\frac{${a}}{3};\\frac{${a}}{3}\\right)$. La hauteur est $DH = \\sqrt{3\\left(-\\frac{2 \\times ${a}}{3}\\right)^2} = \\frac{2 \\times ${a}\\sqrt{3}}{3}$. L'aire du triangle équilatéral $ABC$ de côté $${a}\\sqrt{2}$ est $\\frac{${a * a}\\sqrt{3}}{2}$. Le volume est $\\frac{1}{3} \\times \\text{Aire} \\times DH = \\frac{1}{3} \\times \\frac{${a * a}\\sqrt{3}}{2} \\times \\frac{2 \\times ${a}\\sqrt{3}}{3} = \\frac{${a * a * a}}{3}$.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `L'espace est rapporté à un repère orthonormé. On considère les points $A(${a};0;0)$, $B(0;${a};0)$, $C(0;0;${a})$ et $D(${a};${a};${a})$.`,
        affirmation1: {
            text: `Une équation cartésienne du plan $(ABC)$ est $x+y+z-${a}=0$.`,
            verite: "Vrai",
            exp: `Les coordonnées de $A$, $B$ et $C$ vérifient cette équation. Le plan $(ABC)$ est donc bien $x+y+z-${a}=0$.`
        },
        affirmation2: aff2,
        affirmation3: aff3
    });
}

// Template 2: Droites secantes/paralleles/non coplanaires et dist
for (let d = 1; d <= 4; d++) {
    let constD = 3 * 1 + 2 * d - 2;
    let dMinusOne = d - 1;
    let aff3;

    if (d === 2 || d === 3) { // Sujets 10 et 11
        aff3 = {
            text: `Le plan $\\mathcal{Q}$ d'équation $x+y-z=0$ et la droite $d_1$ sont sécants au point $I(${d}; 1; ${d + 1})$.`,
            verite: "Vrai",
            exp: `On injecte le paramétrage de $d_1$ dans l'équation de $\\mathcal{Q}$ : $(1+t) + (${d}-t) - (2+t) = 0 \\implies ${d}-1-t = 0 \\implies t = ${d - 1}$. En remplaçant $t=${d - 1}$ dans la représentation de $d_1$, on obtient les coordonnées de $I$ : $x = 1+${d - 1}=${d}$, $y = ${d}-(${d - 1})=1$, $z = 2+${d - 1}=${d + 1}$. Le point d'intersection est bien $I(${d}; 1; ${d + 1})$.`
        };
    } else if (d === 4) { // Sujet 12
        aff3 = {
            text: `Le point $A(3; 2; 4)$ est un point de $d_1$ et sa distance au plan donné dans l'affirmation 2 est de $3$.`,
            verite: "Faux",
            exp: `Le point $A(3; 2; 4)$ est bien sur $d_1$ (pour $t=2$). Soit $H$ le projeté orthogonal de $A$ sur le plan $3x+2y-z=0$. La droite orthogonale au plan passant par $A$ est $(3+3k; 2+2k; 4-k)$. Dans le plan : $3(3+3k)+2(2+2k)-(4-k)=0 \\implies 14k+9=0 \\implies k=-9/14$. La distance est $AH = \\sqrt{(3k)^2+(2k)^2+(-k)^2} = |k|\\sqrt{14} = \\frac{9\\sqrt{14}}{14} \\neq 3$. L'affirmation est fausse.`
        };
    } else {
        aff3 = {
            text: `Le point $A(1; ${d}; 2)$ appartient au plan d'équation $3x+2y-z-${constD}=0$.`,
            verite: "Vrai",
            exp: `En remplaçant les coordonnées de A: $3(1) + 2(${d}) - (2) - ${constD} = 0$. Le point appartient au plan.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `On donne deux droites $d_1$ et $d_2$ de représentations paramétriques respectives : $ d_1 : \\begin{cases} x = 1+t \\\\ y = ${d}-t \\\\ z = 2+t \\end{cases} \\ (t \\in \\mathbb{R}) \\quad \\text{et} \\quad d_2 : \\begin{cases} x = 2-k \\\\ y = ${dMinusOne}+2k \\\\ z = 1+k \\end{cases} \\ (k \\in \\mathbb{R}) $`,
        affirmation1: {
            text: `Les droites $d_1$ et $d_2$ sont sécantes.`,
            verite: "Faux",
            exp: `On résout $\\begin{cases} 1+t = 2-k \\\\ ${d}-t = ${dMinusOne}+2k \\\\ 2+t = 1+k \\end{cases}$. Les deux premières donnent $t=1$ et $k=0$. Mais pour ces valeurs, les cotes sont $z_1 = 3$ et $z_2 = 1$. Le système n'a pas de solution, elles sont non coplanaires.`
        },
        affirmation2: {
            text: `La droite $d_1$ est parallèle au plan d'équation $3x+2y-z=0$.`,
            verite: "Vrai",
            exp: `Le vecteur directeur de $d_1$ est $\\vec{u}(1;-1;1)$. Le vecteur normal au plan est $\\vec{n}(3;2;-1)$. $\\vec{u} \\cdot \\vec{n} = 3(1) + 2(-1) + (-1)(1) = 0$. La droite est bien parallèle au plan.`
        },
        affirmation3: aff3
    });
}

// Template 3: Plans et positions relatives
for (let d = 2; d <= 5; d++) {
    let aff1, aff3;
    if (d === 3) { // Sujet 14
        aff1 = {
            text: `Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont sécants.`,
            verite: "Vrai",
            exp: `Leurs vecteurs normaux sont $\\vec{n}_1(1;2;-1)$ et $\\vec{n}_2(2;-1;0)$. Ces vecteurs ne sont pas colinéaires (coordonnées non proportionnelles), donc les plans ne sont pas parallèles : ils sont par conséquent sécants.`
        };
        aff3 = {
            text: `Une représentation paramétrique de la droite d'intersection des plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est $\\begin{cases} x = t \\\\ y = 2t \\\\ z = 5t - 3 \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Vrai",
            exp: `On résout le système formé par les équations de $\\mathcal{P}_1$ et $\\mathcal{P}_2$. De la deuxième équation, on tire $y = 2x$. En remplaçant dans la première, on obtient $x + 2(2x) - z - 3 = 0 \\implies z = 5x - 3$. En posant $x = t$, on obtient bien la représentation proposée.`
        };
    } else if (d === 4 || d === 5) { // Sujets 15 et 16
        aff1 = {
            text: `La droite orthogonale à $\\mathcal{P}_1$ passant par le point $A(1; 2; 1)$ de $\\mathcal{P}_2$ a pour représentation paramétrique $\\begin{cases} x = 1 + t \\\\ y = 2 + 2t \\\\ z = 1 - t \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Vrai",
            exp: `Le point $A(1; 2; 1)$ vérifie l'équation de $\\mathcal{P}_2$ ($2(1) - 2 = 0$), il appartient donc bien à ce plan. La droite étant orthogonale à $\\mathcal{P}_1$, elle est dirigée par son vecteur normal $\\vec{n}_1(1; 2; -1)$. Le système proposé passe bien par $A$ pour $t=0$ et possède le bon vecteur directeur. L'affirmation est vraie.`
        };
        aff3 = {
            text: `L'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est une droite dont un vecteur directeur est $\\vec{u}(-1; -2; 5)$.`,
            verite: "Faux",
            exp: `Un vecteur directeur $(x; y; z)$ de l'intersection doit vérifier $x+2y-z=0$ et $2x-y=0$. On en déduit $y=2x$ et en remplaçant, $x+4x-z=0 \\implies z=5x$. En choisissant $x=1$, le vecteur $(1; 2; 5)$ dirige l'intersection. Ce vecteur est colinéaire à $(-1; -2; -5)$ mais pas à l'affirmation proposée $\\vec{u}(-1; -2; 5)$.`
        };
    } else {
        aff1 = {
            text: `Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont perpendiculaires.`,
            verite: "Vrai",
            exp: `Leurs vecteurs normaux sont $\\vec{n}_1(1;2;-1)$ et $\\vec{n}_2(2;-1;0)$. Le produit scalaire $\\vec{n}_1 \\cdot \\vec{n}_2 = 1(2)+2(-1)+(-1)(0) = 0$. Ils sont orthogonaux.`
        };
        aff3 = {
            text: `L'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est une droite dont un vecteur directeur est $\\vec{u}(-1; -2; 5)$.`,
            verite: "Faux",
            exp: `Un vecteur directeur $(x; y; z)$ de l'intersection doit vérifier $x+2y-z=0$ et $2x-y=0$. On en déduit $y=2x$ et en remplaçant, $x+4x-z=0 \\implies z=5x$. En choisissant $x=1$, le vecteur $(1; 2; 5)$ dirige l'intersection. Ce vecteur est colinéaire à $(-1; -2; -5)$ mais pas à l'affirmation proposée $\\vec{u}(-1; -2; 5)$.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `L'espace est rapporté à un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. On considère les plans $\\mathcal{P}_1 : x + 2y - z - ${d} = 0$ et $\\mathcal{P}_2 : 2x - y = 0$.`,
        affirmation1: aff1,
        affirmation2: {
            text: `La distance de l'origine $O$ au plan $\\mathcal{P}_1$ est de $\\frac{${d}\\sqrt{6}}{6}$.`,
            verite: "Vrai",
            exp: `Soit $H$ le projeté orthogonal de $O$ sur $\\mathcal{P}_1$. La droite orthogonale passant par $O$ est paramétrée par $(t; 2t; -t)$. En remplaçant dans l'équation du plan : $t + 2(2t) - (-t) - ${d} = 0 \\implies 6t = ${d} \\implies t = \\frac{${d}}{6}$. La distance $OH$ est $\\sqrt{t^2+4t^2+t^2} = t\\sqrt{6} = \\frac{${d}\\sqrt{6}}{6}$.`
        },
        affirmation3: aff3
    });
}

// Template 4: Droite et Plan position relative
for (let a = 1; a <= 4; a++) {
    let P_c = (a + 3) * (a + 3);
    let eq_val = 2 * a + 2 - P_c;

    let aff1, aff2;
    if (a === 4) { // Sujet 20
        aff1 = {
            text: `La droite $\\mathcal{D}$ de représentation paramétrique $\\begin{cases} x = ${a} + t \\\\ y = 2t \\\\ z = 1 \\end{cases} \\ (t \\in \\mathbb{R})$ est strictement parallèle au plan $\\mathcal{P}$.`,
            verite: "Vrai",
            exp: `On calcule le produit scalaire entre un vecteur directeur de $\\mathcal{D}$, $\\vec{u}(1;2;0)$, et un vecteur normal de $\\mathcal{P}$, $\\vec{n}(2;-1;2)$. On a $\\vec{u} \\cdot \\vec{n} = 2 - 2 + 0 = 0$, donc la droite est parallèle au plan. De plus, le point $M(${a};0;1)$ de la droite donne $2(${a}) - 0 + 2(1) - ${P_c} = ${eq_val} \\neq 0$. La droite n'étant pas incluse, elle est strictement parallèle.`
        };
        aff2 = {
            text: `La droite $\\Delta$ de représentation paramétrique $\\begin{cases} x = 24 + k \\\\ y = 1 + k \\\\ z = 1 + k \\end{cases} \\ (k \\in \\mathbb{R})$ et le plan $\\mathcal{P}$ sont sécants en $I(24; 1; 1)$.`,
            verite: "Vrai",
            exp: `On injecte le paramétrage de $\\Delta$ dans l'équation de $\\mathcal{P}$ : $2(24+k) - (1+k) + 2(1+k) - 49 = 0 \\implies 48 + 2k - 1 - k + 2 + 2k - 49 = 0 \\implies 3k = 0 \\implies k = 0$. Pour $k=0$, on retrouve bien les coordonnées de $I(24; 1; 1)$.`
        };
    } else {
        aff1 = {
            text: `La droite $\\mathcal{D}$ de représentation paramétrique $\\begin{cases} x = ${a} + t \\\\ y = 2t \\\\ z = 1 \\end{cases} \\ (t \\in \\mathbb{R})$ est parallèle au plan $\\mathcal{P}$.`,
            verite: "Vrai",
            exp: `On calcule le produit scalaire entre un vecteur directeur de $\\mathcal{D}$ $\\vec{u}(1;2;0)$ et un vecteur normal de $\\mathcal{P}$ $\\vec{n}(2;-1;2)$. $\\vec{u} \\cdot \\vec{n} = 2 - 2 + 0 = 0$. Les vecteurs sont orthogonaux, donc la droite est parallèle (ou incluse) au plan.`
        };
        aff2 = {
            text: `La droite $\\mathcal{D}$ est strictement parallèle au plan $\\mathcal{P}$.`,
            verite: (eq_val !== 0) ? "Vrai" : "Faux",
            exp: (eq_val !== 0) ? `Le point $M(${a};0;1)$ de la droite donne $2(${a}) - 0 + 2 - ${P_c} = ${eq_val} \\neq 0$. La droite n'est pas incluse, elle est strictement parallèle.` : `Le point de la droite vérifie l'équation du plan, la droite est incluse dans le plan.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `L'espace est rapporté à un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. On étudie les positions relatives du plan $\\mathcal{P}: 2x - y + 2z - ${P_c} = 0$ et d'une droite $\\mathcal{D}$.`,
        affirmation1: aff1,
        affirmation2: aff2,
        affirmation3: {
            text: `La distance de la droite $\\mathcal{D}$ au plan $\\mathcal{P}$ est de $\\frac{${Math.abs(eq_val)}}{3}$.`,
            verite: "Vrai",
            exp: `La droite étant parallèle au plan, calculons la distance pour $M(${a};0;1)$. Soit $H$ son projeté orthogonal. La droite $(MH)$ a pour paramètres $x=${a}+2k, y=-k, z=1+2k$. Dans le plan : $2(${a}+2k) - (-k) + 2(1+2k) - ${P_c} = 0 \\implies 9k + ${eq_val} = 0 \\implies k = -\\frac{${eq_val}}{9}$. La distance est $MH = \\sqrt{4k^2+k^2+4k^2} = 3|k| = \\frac{|${eq_val}|}{3}$.`
        }
    });
}

// Template 5: Projeté orthogonal d'un point sur un plan
for (let a = 1; a <= 2; a++) {
    let aff3;
    if (a === 1) { // Sujet 21
        aff3 = {
            text: `La droite $\\mathcal{D}'$ de représentation paramétrique $\\begin{cases} x = 2 - k \\\\ y = k \\\\ z = 3 - 2k \\end{cases} \\ (k \\in \\mathbb{R})$ est la même droite que celle de l'affirmation 1.`,
            verite: "Vrai",
            exp: `Leur vecteur directeur $(-1; 1; -2)$ est colinéaire à celui de la droite initiale $\\vec{n}(1; -1; 2)$. De plus, le point de base de $\\mathcal{D}'$ pour $k=0$ est $M(2; 0; 3)$, qui correspond au point obtenu pour $t=1$ sur la droite de l'affirmation 1. Les deux définissent bien la même droite.`
        };
    } else if (a === 2) { // Sujet 22
        aff3 = {
            text: `La droite $\\mathcal{D}'$ de représentation paramétrique $\\begin{cases} x = - k \\\\ y = k \\\\ z = - 2k \\end{cases} \\ (k \\in \\mathbb{R})$ est la même droite que celle de l'affirmation 1.`,
            verite: "Faux",
            exp: `Les droites ont des vecteurs directeurs colinéaires, elles sont donc parallèles. Cependant, le point origine $(0; 0; 0)$ appartient à $\\mathcal{D}'$ (pour $k=0$), alors qu'il n'appartient pas à la droite initiale (le système $2+t=0$ et $2-t=0$ n'a pas de solution). Elles sont donc strictement parallèles.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `L'espace est rapporté à un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. On considère le plan $\\mathcal{P}: x - y + 2z = 0$ et le point $A(${a}; ${a}; ${a})$.`,
        affirmation1: {
            text: `La droite perpendiculaire à $\\mathcal{P}$ passant par $A$ a pour représentation paramétrique $\\begin{cases} x = ${a} + t \\\\ y = ${a} - t \\\\ z = ${a} + 2t \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Vrai",
            exp: `Le vecteur normal au plan est $\\vec{n}(1; -1; 2)$. La droite voulue est dirigée par $\\vec{n}$ et passe par $A$.`
        },
        affirmation2: {
            text: `Le projeté orthogonal de $A$ sur $\\mathcal{P}$ est le point $H\\left(\\frac{${2 * a}}{3}; \\frac{${4 * a}}{3}; \\frac{${a}}{3}\\right)$.`,
            verite: "Vrai",
            exp: `On remplace les coordonnées paramétriques de la droite dans l'équation du plan : $(${a}+t) - (${a}-t) + 2(${a}+2t) = 0 \\implies 6t + 2(${a}) = 0 \\implies t = -\\frac{${a}}{3}$. En remplaçant t, on trouve bien ces coordonnées.`
        },
        affirmation3: aff3
    });
}

// Sujet 23 manuel (positions relatives et distance point-droite)
finalSubjects.push({
    id: id++,
    context: `Dans un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on donne la droite $d_1$ passant par l'origine et dirigée par $\\vec{u}(1; 2; -1)$, ainsi que le point $A(1; 0; 1)$.`,
    affirmation1: {
        text: `La distance du point $A(1; 0; 1)$ à la droite $d_1$ est égale à $\\sqrt{2}$.`,
        verite: "Vrai",
        exp: `Soit $H(t; 2t; -t)$ le projeté orthogonal de $A$ sur $d_1$. Le vecteur $\\vec{AH}(t-1; 2t; -t-1)$ doit être orthogonal à $\\vec{u}(1; 2; -1)$. On a $\\vec{AH} \\cdot \\vec{u} = (t-1) + 2(2t) - (-t-1) = 6t = 0 \\implies t=0$. Le projeté est l'origine $O(0;0;0)$. La distance $AO$ vaut $\\sqrt{1^2+0^2+1^2} = \\sqrt{2}$.`
    },
    affirmation2: {
        text: `La droite $d_2$ de représentation paramétrique $\\begin{cases} x = 1 - k \\\\ y = 1 - 2k \\\\ z = 1 + k \\end{cases} \\ (k \\in \\mathbb{R})$ est strictement parallèle à $d_1$.`,
        verite: "Vrai",
        exp: `Le vecteur directeur de $d_2$ est $(-1; -2; 1) = -\\vec{u}$. Ainsi, $d_1$ et $d_2$ sont parallèles. De plus, le point $(1; 1; 1)$ de $d_2$ (pour $k=0$) n'appartient pas à $d_1$ (car $t=1, 2t=1, -t=1$ n'a pas de solution commune). Elles sont donc strictement parallèles.`
    },
    affirmation3: {
        text: `Les droites $d_1$ et la droite $d_3$ définie par $\\begin{cases} x = m \\\\ y = m \\\\ z = 0 \\end{cases} \\ (m \\in \\mathbb{R})$ sont coplanaires.`,
        verite: "Vrai",
        exp: `La droite $d_3$ passe par l'origine $O(0;0;0)$ (pour $m=0$). Puisque $d_1$ passe également par ce point, les droites sont sécantes, elles sont donc nécessairement coplanaires.`
    }
});

// Sujet 24 manuel (positions relatives et distance point-droite)
finalSubjects.push({
    id: id++,
    context: `Dans un repère orthonormé, on donne la droite $d_1$ de représentation paramétrique $\\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3 \\end{cases} \\ (t \\in \\mathbb{R})$ et le point $A(2; 2; 4)$.`,
    affirmation1: {
        text: `Le projeté orthogonal de $A(2; 2; 4)$ sur $d_1$ est le point $H(3; 0; 3)$.`,
        verite: "Vrai",
        exp: `Le point $H(3; 0; 3)$ appartient bien à $d_1$ (on trouve $t=1$). Le vecteur $\\vec{AH}(1; -2; -1)$ est orthogonal au vecteur directeur $\\vec{u}(2; 1; 0)$ de $d_1$ car le produit scalaire est $2(1) + 1(-2) + 0(-1) = 0$. $H$ est bien le projeté orthogonal.`
    },
    affirmation2: {
        text: `La distance du point $A(2; 2; 4)$ à la droite $d_1$ vaut $\\sqrt{6}$.`,
        verite: "Vrai",
        exp: `Sachant que $H(3;0;3)$ est le projeté orthogonal de $A$ sur $d_1$, la distance cherchée est $AH = \\sqrt{(3-2)^2 + (0-2)^2 + (3-4)^2} = \\sqrt{1^2 + (-2)^2 + (-1)^2} = \\sqrt{6}$.`
    },
    affirmation3: {
        text: `La droite $d_1$ et l'axe des cotes $(Oz)$ sont sécants.`,
        verite: "Faux",
        exp: `L'axe des cotes est défini par $x=0$ et $y=0$. En résolvant $1+2t=0$ et $-1+t=0$, on obtient des valeurs différentes pour $t$ ($-1/2$ et $1$). Le système n'a pas de solution. En outre, leurs vecteurs directeurs n'étant pas colinéaires, elles sont non coplanaires.`
    }
});

// Template 6: Positions relatives de deux plans et intersection
for (let a = 1; a <= 2; a++) {
    let aff3;
    if (a === 1 || a === 2) { // Sujets 25 et 26
        aff3 = {
            text: `Soit $\\mathcal{D}'$ la droite de représentation paramétrique $\\begin{cases} x = 0 \\\\ y = k \\\\ z = k \\end{cases} \\ (k \\in \\mathbb{R})$. La droite d'intersection des plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ et la droite $\\mathcal{D}'$ sont non coplanaires.`,
            verite: "Vrai",
            exp: `L'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est la droite $\\Delta$ paramétrée par $(t ; ${2 * a} ; ${a})$. Son vecteur directeur $(1; 0; 0)$ n'est pas colinéaire à celui de $\\mathcal{D}'$ $(0; 1; 1)$. En cherchant une intersection, le système donne $t=0$, $k=${2 * a}$ et $k=${a}$, ce qui est impossible en résolvant. Les droites n'étant ni sécantes ni parallèles, elles sont non coplanaires.`
        };
    } else {
        aff3 = {
            text: `Une représentation paramétrique de l'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$ est $\\begin{cases} x = t \\\\ y = ${2 * a} \\\\ z = ${a} \\end{cases} \\ (t \\in \\mathbb{R})$.`,
            verite: "Vrai",
            exp: `Le système $\\begin{cases} z = ${a} \\\\ y - z = ${a} \\end{cases}$ donne $z=${a}$ et $y = ${2 * a}$. $x$ peut prendre n'importe quelle valeur $t$. C'est bien l'équation de la droite d'intersection.`
        };
    }

    finalSubjects.push({
        id: id++,
        context: `L'espace est rapporté à un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. On étudie les plans $\\mathcal{P}_1 : z = ${a}$ et $\\mathcal{P}_2 : y - z = ${a}$.`,
        affirmation1: {
            text: `Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont sécants.`,
            verite: "Vrai",
            exp: `Le vecteur normal de $\\mathcal{P}_1$ est $\\vec{n}_1(0; 0; 1)$ et celui de $\\mathcal{P}_2$ est $\\vec{n}_2(0; 1; -1)$. Ces vecteurs ne sont pas colinéaires, donc les plans sont sécants.`
        },
        affirmation2: {
            text: `La droite d'intersection de ces deux plans est parallèle à l'axe des ordonnées.`,
            verite: "Faux",
            exp: `Un vecteur directeur $\\vec{u}(x;y;z)$ de l'intersection doit être orthogonal à $\\vec{n}_1(0; 0; 1)$ et $\\vec{n}_2(0; 1; -1)$. Ainsi $z=0$ et $y-z=0$. On en déduit $y=0$ et $z=0$. Le vecteur directeur est colinéaire à $(1; 0; 0)$, c'est un parallèle à l'axe des abscisses.`
        },
        affirmation3: aff3
    });
}

// Spécial Bac 2025: Nouveaux sujets 27 à 36
finalSubjects.push({
    id: id++, // 27
    context: `Dans l'espace muni d'un repère orthonormé, on donne la droite $\\mathcal{D}$ de paramétrage $\\begin{cases} x = 1+t \\\\ y = 2-t \\\\ z = t \\end{cases} \\ (t \\in \\mathbb{R})$ et le point $A(1;0;2)$. Soit $M_t$ le point de $\\mathcal{D}$ de paramètre $t$.`,
    affirmation1: {
        text: `Pour tout nombre réel $t$, on a : $AM_t^2 = 3t^2 - 8t + 8$.`,
        verite: "Vrai",
        exp: `On calcule les coordonnées de $\\vec{AM_t}$ : $(1+t-1; 2-t-0; t-2) = (t; 2-t; t-2)$. Son carré scalaire est $t^2 + (2-t)^2 + (t-2)^2 = t^2 + 4 - 4t + t^2 + t^2 - 4t + 4 = 3t^2 - 8t + 8$.`
    },
    affirmation2: {
        text: `La distance du point $A$ à la droite $\\mathcal{D}$ est égale à $\\frac{2\\sqrt{6}}{3}$.`,
        verite: "Vrai",
        exp: `Soit $H$ le projeté orthogonal de $A$ sur $\\mathcal{D}$. Le vecteur $\\vec{AH}(t; 2-t; t-2)$ doit être orthogonal au vecteur directeur $\\vec{u}(1; -1; 1)$ de $\\mathcal{D}$. Donc $t - (2-t) + (t-2) = 0 \\implies 3t - 4 = 0 \\implies t = \\frac{4}{3}$. La distance est $\\sqrt{3(\\frac{4}{3})^2 - 8(\\frac{4}{3}) + 8} = \\sqrt{\\frac{8}{3}} = \\frac{2\\sqrt{6}}{3}$.`
    }
});

finalSubjects.push({
    id: id++, // 28
    context: `L'espace est muni d'un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$. On considère les points $A(1; 0; 0)$, $B(0; 2; 0)$ et $C(0; 0; 3)$.`,
    affirmation1: {
        text: `Le vecteur $\\vec{n}(6; 3; 2)$ est un vecteur normal au plan $(ABC)$.`,
        verite: "Vrai",
        exp: `$\\vec{AB}(-1; 2; 0)$ et $\\vec{AC}(-1; 0; 3)$. Le produit scalaire $\\vec{n} \\cdot \\vec{AB} = -6 + 6 + 0 = 0$ et $\\vec{n} \\cdot \\vec{AC} = -6 + 0 + 6 = 0$. $\\vec{n}$ est bien normal au plan.`
    },
    affirmation2: {
        text: `Une équation cartésienne du plan $(ABC)$ est $6x + 3y + 2z - 6 = 0$.`,
        verite: "Vrai",
        exp: `Avec $\\vec{n}(6;3;2)$, et en utilisant le point $A(1;0;0)$ : $6(1) + 3(0) + 2(0) + d = 0 \\implies d = -6$. L'équation est correcte.`
    }
});

finalSubjects.push({
    id: id++, // 29
    context: `Dans le même repère orthonormé, considérant toujours $A(1; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 3)$, on ajoute le point $D(6; 3; 2)$.`,
    affirmation1: {
        text: `Le volume du tétraèdre $OABC$ est égal à $1$.`,
        verite: "Vrai",
        exp: `La base $OAB$ est un triangle rectangle en $O$ d'aire $\\frac{1 \\times 2}{2} = 1$. La hauteur correspondante est le segment $[OC]$ de longueur 3. Le volume est $\\mathcal{V} = \\frac{1}{3} \\times 1 \\times 3 = 1$.`
    },
    affirmation2: {
        text: `La droite $(OD)$ est orthogonale au plan $(ABC)$.`,
        verite: "Vrai",
        exp: `Le vecteur $\\vec{OD}$ a pour coordonnées $(6; 3; 2)$. Or on sait que $(6; 3; 2)$ est un vecteur normal au plan $(ABC)$. La droite est donc bien orthogonale au plan.`
    }
});

finalSubjects.push({
    id: id++, // 30
    context: `Dans un repère orthonormé, on donne le plan $\\mathcal{P} : x + y - z + 2 = 0$ et la droite $\\Delta$ de paramétrage $\\begin{cases} x = 1 + t \\\\ y = 1 - t \\\\ z = 1 + 2t \\end{cases} \\ (t \\in \\mathbb{R})$.`,
    affirmation1: {
        text: `La droite $\\Delta$ est strictement parallèle au plan $\\mathcal{P}$.`,
        verite: "Faux",
        exp: `Le vecteur directeur de $\\Delta$ est $\\vec{u}(1; -1; 2)$ et le vecteur normal de $\\mathcal{P}$ est $\\vec{n}(1; 1; -1)$. On a $\\vec{u} \\cdot \\vec{n} = 1 - 1 - 2 = -2 \\neq 0$. Ils ne sont pas orthogonaux, la droite et le plan sont sécants.`
    },
    affirmation2: {
        text: `L'intersection de la droite $\\Delta$ avec le plan $\\mathcal{P}$ est le point $I(2; 0; 3)$.`,
        verite: "Faux",
        exp: `On injecte le repère paramétrique dans $\\mathcal{P}$ : $(1+t) + (1-t) - (1+2t) + 2 = 0 \\implies 3 - 2t = 0 \\implies t = \\frac{3}{2}$. Le point d'intersection est donc pour $t = 1,5$, ce qui donne $(2,5 ; -0,5 ; 4)$ et non $I(2; 0; 3)$.`
    }
});

finalSubjects.push({
    id: id++, // 31
    context: `On considère les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ d'équations respectives $2x - y + z - 1 = 0$ et $x + y - z + 3 = 0$ dans un repère orthonormé.`,
    affirmation1: {
        text: `Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont perpendiculaires.`,
        verite: "Vrai",
        exp: `Leurs vecteurs normaux respectifs sont $\\vec{n}_1(2; -1; 1)$ et $\\vec{n}_2(1; 1; -1)$. Le produit scalaire donne $\\vec{n}_1 \\cdot \\vec{n}_2 = 2 - 1 - 1 = 0$. Les plans sont bien perpendiculaires.`
    },
    affirmation2: {
        text: `La droite d'intersection de ces deux plans admet $\\vec{u}(0; 3; 3)$ pour vecteur directeur.`,
        verite: "Vrai",
        exp: `Un vecteur directeur de l'intersection doit être orthogonal à $\\vec{n}_1$ et $\\vec{n}_2$. On vérifie $\\vec{u} \\cdot \\vec{n}_1 = 0 - 3 + 3 = 0$ et $\\vec{u} \\cdot \\vec{n}_2 = 0 + 3 - 3 = 0$. C'est bien un vecteur directeur.`
    }
});

finalSubjects.push({
    id: id++, // 32
    context: `Dans un cube $ABCDEFGH$, on se place dans le repère orthonormé $(A; \\vec{AB}, \\vec{AD}, \\vec{AE})$. On note $K$ le centre de la face $EFGH$.`,
    affirmation1: {
        text: `La droite $(AK)$ est orthogonale à la droite $(FH)$.`,
        verite: "Vrai",
        exp: `Les points sont $A(0;0;0)$ et $K(0,5; 0,5; 1)$. Le vecteur $\\vec{AK}$ vaut $(0,5; 0,5; 1)$. Pour $(FH)$, $\\vec{FH}(0-1; 1-0; 1-1) = (-1; 1; 0)$. Le produit scalaire $\\vec{AK} \\cdot \\vec{FH} = -0,5 + 0,5 + 0 = 0$.`
    },
    affirmation2: {
        text: `Le plan $(AFH)$ a pour équation cartésienne $x + y - z = 0$.`,
        verite: "Vrai",
        exp: `Les coordonnées de $A(0;0;0)$ vérifient l'équation. Celles de $F(1;0;1)$ donnent $1+0-1 = 0$. Celles de $H(0;1;1)$ donnent $0+1-1 = 0$. Les trois points non alignés la vérifient.`
    }
});

finalSubjects.push({
    id: id++, // 33
    context: `L'espace est rapporté à un repère orthonormé. On considère les points $A(2; 0; 0)$ et $B(0; 2; 0)$. L'ensemble des points $M$ de l'espace tels que $AM = BM$ est un plan noté $\\mathcal{P}$.`,
    affirmation1: {
        text: `Une équation cartésienne du plan $\\mathcal{P}$ est $x - y = 0$.`,
        verite: "Vrai",
        exp: `Le plan médiateur $\\mathcal{P}$ passe par le milieu $I(1; 1; 0)$ de $[AB]$ et admet $\\vec{AB}(-2; 2; 0)$ comme vecteur normal. L'équation de la forme $-2x + 2y + d = 0$ donne avec $I$ : $-2 + 2 + d = 0 \\implies d = 0$. Ce qui équivaut à $x - y = 0$.`
    },
    affirmation2: {
        text: `Le point $C(1; 1; 5)$ appartient au plan $\\mathcal{P}$ et le triangle $ABC$ est équilatéral.`,
        verite: "Faux",
        exp: `Le point $C$ appartient bien au plan car $1 - 1 = 0$. Cependant, la distance $AB$ vaut $\\sqrt{8}$. La distance $AC$ vaut $\\sqrt{1^2+1^2+5^2} = \\sqrt{27} \\neq \\sqrt{8}$. Le triangle n'est pas équilatéral.`
    }
});

finalSubjects.push({
    id: id++, // 34
    context: `Soient les droites $\\mathcal{D}_1$ de représentation paramétrique $\\begin{cases} x = t \\\\ y = t \\\\ z = t \\end{cases} \\ (t \\in \\mathbb{R})$ et $\\mathcal{D}_2$ de représentation $\\begin{cases} x = 1 - k \\\\ y = k \\\\ z = 0 \\end{cases} \\ (k \\in \\mathbb{R})$.`,
    affirmation1: {
        text: `Les droites $\\mathcal{D}_1$ et $\\mathcal{D}_2$ sont orthogonales.`,
        verite: "Vrai",
        exp: `Le vecteur directeur de $\\mathcal{D}_1$ est $\\vec{u}_1(1; 1; 1)$ et celui de $\\mathcal{D}_2$ est $\\vec{u}_2(-1; 1; 0)$. Le produit scalaire est $\\vec{u}_1 \\cdot \\vec{u}_2 = -1 + 1 + 0 = 0$. Elles sont bien orthogonales.`
    },
    affirmation2: {
        text: `La distance minimale entre un point de $\\mathcal{D}_1$ et un point de $\\mathcal{D}_2$ est atteinte pour les points $M(\\frac{1}{3}; \\frac{1}{3}; \\frac{1}{3})$ et $N(\\frac{1}{2}; \\frac{1}{2}; 0)$.`,
        verite: "Vrai",
        exp: `La perpendiculaire commune passe par ces points. Le vecteur $\\vec{MN}(\\frac{1}{6}; \\frac{1}{6}; -\\frac{1}{3})$ est orthogonal à $\\vec{u}_1$ (produit scalaire $\\frac{1}{6} + \\frac{1}{6} - \\frac{1}{3} = 0$) ainsi qu'à $\\vec{u}_2$ ($-\\frac{1}{6} + \\frac{1}{6} + 0 = 0$). Ces points réalisent le minimum absolu.`
    }
});

finalSubjects.push({
    id: id++, // 35
    context: `Dans le repère orthonormé $(A; \\vec{AB}, \\vec{AC}, \\vec{AD})$, on définit les points $I(0,5 ; 0 ; 0)$ et $J(0 ; 0,5 ; 0)$.`,
    affirmation1: {
        text: `Le vecteur $\\vec{n}(2; 2; 1)$ est normal au plan défini par les points $D$, $I$ et $J$.`,
        verite: "Vrai",
        exp: `On a $D(0; 0; 1)$. Les vecteurs sont $\\vec{DI}(0,5; 0; -1)$ et $\\vec{DJ}(0; 0,5; -1)$. On vérifie $\\vec{n} \\cdot \\vec{DI} = 2(0,5) + 0 - 1 = 0$ et $\\vec{n} \\cdot \\vec{DJ} = 0 + 2(0,5) - 1 = 0$. Le vecteur est normal au plan.`
    },
    affirmation2: {
        text: `La droite $(IJ)$ et la droite $(CD)$ sont coplanaires et sécantes.`,
        verite: "Faux",
        exp: `La droite $(IJ)$ est incluse dans le plan $(ABC)$ et sécante avec l'axe $(AB)$ et $(AC)$. La droite $(CD)$ sort de ce plan. Les vecteurs directeurs ne sont pas colinéaires et il n'y a aucun point d'intersection, elles sont donc non coplanaires.`
    }
});

finalSubjects.push({
    id: id++, // 36
    context: `Dans le repère orthonormé $(A; \\vec{AB}, \\vec{AC}, \\vec{AD})$ associé à un tétraèdre $ABCD$, on étudie les points $K(\\frac{1}{3} ; 0 ; 0)$ et $L(0 ; \\frac{1}{3} ; 0)$.`,
    affirmation1: {
        text: `Le vecteur $\\vec{n}(3; 3; 1)$ est un vecteur normal au plan $(DKL)$.`,
        verite: "Vrai",
        exp: `Le point $D$ a pour coordonnées $(0; 0; 1)$. Les vecteurs $\\vec{DK}$ et $\\vec{DL}$ ont pour coordonnées $(\\frac{1}{3}; 0; -1)$ et $(0; \\frac{1}{3}; -1)$. On calcule les produits scalaires : $\\vec{n} \\cdot \\vec{DK} = 3(\\frac{1}{3}) + 0 - 1 = 0$ et $\\vec{n} \\cdot \\vec{DL} = 0 + 3(\\frac{1}{3}) - 1 = 0$. Le vecteur est bien normal au plan.`
    },
    affirmation2: {
        text: `Les droites $(KL)$ et $(CD)$ sont coplanaires.`,
        verite: "Faux",
        exp: `Leurs vecteurs directeurs $\\vec{KL}(-\\frac{1}{3}; \\frac{1}{3}; 0)$ et $\\vec{CD}(0; -1; 1)$ ne sont pas colinéaires. De plus, la droite $(KL)$ est incluse dans le plan de base $(ABC)$ d'équation $z=0$, que la droite $(CD)$ coupe uniquement au point $C(0; 1; 0)$. Les coordonnées de $C$ ne vérifient pas l'équation de la droite $(KL)$ car $x_K+y_K=\\frac{1}{3} \\neq 1$. Les droites ne sont ni parallèles ni sécantes, elles sont non coplanaires.`
    }
});

// On s'assure de réparer la vérité de certains sujets avec un script interne
finalSubjects = finalSubjects.map(sub => {
    if (sub.id === 4) {
        sub.affirmation2.verite = "Vrai";
        sub.affirmation2.exp = "$\\vec{u}_1(1;-1;1)$ et $\\vec{u}_2(-1;1;2)$. Produit scalaire = -1 -1 + 2 = 0. Elles sont orthogonales.";
        sub.affirmation4 = {
            text: "La droite $d_2$ coupe ce plan en $(1/4; 1/4; 1/2)$.",
            verite: "Faux",
            exp: "En injectant le paramétrage de $d_2$ dans l'équation du plan $2x+3y+z-5=0$ : $2(2-k) + 3(k) + (2k) - 5 = 0 \\implies 3k - 1 = 0 \\implies k = 1/3$. Le point d'intersection est $(5/3; 1/3; 2/3)$."
        };
    }
    if (sub.id === 9) {
        sub.affirmation4 = {
            text: "Le point $A$ est le point d'intersection de $(d_1)$ et le plan de l'affirmation 3.",
            verite: "Faux",
            exp: "Si on injecte le paramétrage de $d_1$ dans l'équation du plan $3x+2y-z-3=0$, on obtient $3(1+t) + 2(1-t) - (2+t) - 3 = 0 \\implies 0=0$. La droite est entièrement incluse dans le plan, il y a donc une infinité de points d'intersection, pas seulement $A$."
        };
    }
    if (sub.id === 28) {
        sub.affirmation3 = {
            text: "La droite $(d)$ définie par $\\begin{cases} x=t-1 \\\\ y=t \\\\ z=1 \\end{cases}$ coupe le plan $(ABC)$ en un point de coordonnées $(1; 5/4; 1)$.",
            verite: "Faux",
            exp: "En remplaçant les coordonnées du point $(1; 5/4; 1)$ dans l'équation de $(ABC)$ : $6(1) + 3(5/4) + 2(1) - 6 = 23/4 \\neq 0$. Le point n'appartient même pas au plan."
        };
    }
    if (sub.id === 29) {
        sub.affirmation3 = {
            text: "Une équation cartésienne de $(ABC)$ est $6x+3y+2z-3=0$.",
            verite: "Faux",
            exp: "L'équation vérifiée du plan est $6x+3y+2z-6=0$ (voir sujet précédent). Le terme constant $-3$ est incorrect."
        };
    }
    if (sub.id === 30) {
        sub.affirmation3 = {
            text: "$A(1 ; 1 ; 4)$ est un point de $(\\mathcal{P})$ et $B(3 ; -1 ; 5)$ est un point de $(\\Delta)$ et $(AB)$ est orthogonal à $(\\mathcal{P})$.",
            verite: "Faux",
            exp: "Le point $B$ (obtenu pour $t=2$) est sur $\\Delta$, et le point $A$ vérifie l'équation de $\\mathcal{P}$. Le vecteur $\\vec{AB}$ a pour coordonnées $(2; -2; 1)$. Or le vecteur normal de $(\\mathcal{P})$ est $\\vec{n}(1; 1; -1)$. Les coordonnées ne sont pas proportionnelles, donc $(AB)$ n'est pas orthogonal à $(\\mathcal{P})$."
        };
    }
    if (sub.id === 31) {
        sub.affirmation3 = {
            text: "La droite d’intersection admet comme représentation paramétrique $\\begin{cases} x=0 \\\\ y=3t \\\\ z=3t+1 \\end{cases}$ pour tout réel $t$.",
            verite: "Faux",
            exp: "On teste pour $t=0$ le point de coordonnées $(0; 0; 1)$. S'il est sur l'intersection, il appartient aux deux plans. Dans $\\mathcal{P}_1$ : $2(0) - 0 + 1 - 1 = 0$ (Vrai). Dans $\\mathcal{P}_2$ : $0 + 0 - 1 + 3 = 2 \\neq 0$. Ce point n'appartient pas à $\\mathcal{P}_2$."
        };
    }
    if (sub.id === 32) {
        sub.affirmation3 = {
            text: "La droite $(EC)$ coupe le plan $(AFH)$ en un point de coordonnées $(1/3 ; \\ 1/3 ; \\ 1/3)$.",
            verite: "Faux",
            exp: "Le vecteur $\\vec{EC}$ vaut $(1; 1; -1)$. La représentation paramétrique de $(EC)$ est $x=t, y=t, z=1-t$. Dans le plan $(AFH)$ ($x+y-z=0$), on trouve $t+t-(1-t)=0 \\implies 3t-1=0 \\implies t=1/3$. En calculant $z=1-1/3=2/3$, le point d'intersection est donc $(1/3; 1/3; 2/3)$."
        };
    }
    if (sub.id === 33) {
        sub.affirmation3 = {
            text: "Une représentation paramétrique de $(AB)$ est $\\begin{cases} x=-t-4 \\\\ y=t+6 \\\\ z=0 \\end{cases}$ pour tout réel $t$.",
            verite: "Vrai",
            exp: "La droite $(AB)$ est dirigée par $\\vec{AB}(-2; 2; 0)$. Le vecteur directeur de la représentation proposée est $\\vec{u}(-1; 1; 0)$, qui est bien colinéaire. Pour $t=-6$, on retrouve bien le point $A(2; 0; 0)$ de la droite."
        };
    }
    if (sub.id === 34) {
        sub.affirmation1.text = "Les droites $\\mathcal{D}_1$ et $\\mathcal{D}_2$ sont perpendiculaires.";
        sub.affirmation1.verite = "Faux";
        sub.affirmation1.exp = "Leurs vecteurs directeurs sont bien orthogonaux car le produit scalaire est nul. Cependant, pour qu'elles soient perpendiculaires, elles doivent de plus être sécantes (c'est-à-dire coplanaires), or on verra qu'elles ne se croisent pas (leur plus courte distance n'est pas nulle, elles sont strictement non coplanaires).";
    }
    if (sub.id === 36) {
        sub.affirmation3 = {
            text: "Le projeté orthogonal de $A$ sur $(DKL)$ est le point de coordonnées $(1/3 ; 1/3 ; 0)$.",
            verite: "Faux",
            exp: "Le plan $(DKL)$ a pour équation $3x+3y+z-1=0$. En testant le point proposé, on obtient $3(1/3)+3(1/3)+0-1 = 1 \\neq 0$. N'appartenant pas au plan, ce n'est pas le projeté. L'authentique projeté $H$ est l'intersection de $(DKL)$ et de la normale passant par $A(3t; 3t; t)$, soit $3(3t)+3(3t)+t-1=0 \\implies 19t=1 \\implies t=1/19$, d'où $H(3/19; 3/19; 1/19)$."
        };
    }
    return sub;
});

// export final
window.subjects = finalSubjects;
