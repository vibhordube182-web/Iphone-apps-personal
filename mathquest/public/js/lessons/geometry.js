/* "Why?" lessons and missions for Geometry and Measurement. */
(function (root) {
  const GY = root.GY;
  const { wrap, txt } = GY.svg;

  /* ---------- small drawing helpers ---------- */
  const line = (x1, y1, x2, y2, cls = "ink", extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${extra}/>`;
  const poly = (points, cls = "soft") => `<polygon points="${points}" class="${cls}"/>`;
  const dashed = 'stroke-dasharray="5 4"';

  const crossing = wrap(300, 150,
    line(30, 75, 270, 75) + line(90, 140, 210, 10, "accent") +
    txt(178, 65, "a") + txt(137, 62, "b") + txt(122, 94, "c"), "two straight lines crossing");

  const triangleProof = wrap(320, 170,
    poly("50,140 270,140 190,40") + line(30, 40, 290, 40, "accent", dashed) +
    txt(78, 134, "A") + txt(245, 134, "B") + txt(158, 56, "A") + txt(188, 68, "C") + txt(220, 56, "B"),
    "a triangle with a line through its top corner, parallel to its base");

  const splitQuad = wrap(300, 170,
    poly("40,140 250,150 220,30 80,20") + line(40, 140, 220, 30, "accent") +
    txt(105, 70, "180°") + txt(195, 115, "180°"), "a four-sided shape cut into two triangles");

  const slices = (() => {
    let s = "";
    for (let i = 0; i < 10; i++) {
      const x = 20 + i * 26;
      s += poly(`${x},120 ${x + 26},120 ${x + 13},50`, "fill") + poly(`${x + 13},50 ${x + 39},50 ${x + 26},120`, "soft");
    }
    return wrap(320, 160, s + txt(150, 145, "half the edge = πr") + txt(305, 95, "r"), "circle slices placed side by side, tips up and tips down");
  })();

  const slide = wrap(320, 140,
    poly("40,110 80,30 80,110", "accent") + poly("80,30 250,30 210,110 80,110") +
    poly("210,110 250,30 250,110", "empty") + line(80, 30, 80, 110, "ink", dashed) +
    txt(145, 132, "base") + txt(100, 75, "h"), "cutting a triangle off one end of a parallelogram and moving it to the other end");

  /* ---------- lessons ---------- */
  GY.lesson("angle-types", {
    why: {
      hook: "How can a skateboard trick be called a “360”?",
      story: "A wheelchair ramp climbs from the road to a shop door. If the ramp makes a small angle with the ground, a person can roll up it comfortably. Make the angle much bigger and the chair becomes very hard to push and may roll back. The builder has to choose the angle before pouring any cement.",
      uses: [
        { icon: "♿", who: "Ramp builders", how: "They keep the angle small so that wheels can climb safely." },
        { icon: "✈️", who: "Pilots", how: "They are told which direction to turn to as an angle measured in degrees." },
        { icon: "🪚", who: "Carpenters", how: "They check that table corners are right angles, so the table fits neatly against a wall." },
      ],
      calculator: "A calculator can add degrees, but it cannot look at a ramp or a corner and tell you whether it is too steep or not square. You have to see the angle, name it and estimate it.",
    },
    think: {
      q: "You face the classroom board. You turn right by one right angle, then again, then again. Which single turn would leave you facing the same way?",
      options: ["One right angle to the right", "One right angle to the left", "A half turn", "No turn at all"],
      answer: 1,
      explain: "Three right angles make 270° to the right. A full turn is 360°, so you are only 90° short of where you began. Turning 90° to the left gets you to the same place, much faster.",
    },
    because: {
      title: "Why is a right angle exactly 90°?",
      points: [
        "People chose to cut one full turn into 360 equal steps, and called each step a degree.",
        "360 is a handy choice because it divides exactly by 2, 3, 4, 5, 6, 8, 9, 10 and 12.",
        "A right angle is a quarter of a full turn, and 360 ÷ 4 = 90.",
        "Two right angles make a half turn, which is 180° and looks like a straight line.",
      ],
    },
    lab: { type: "angle", deg: 45, tryThis: [
      "Make a quarter turn, a half turn and a full turn. What number do you see each time?",
      "Move up from 80° one step at a time. At which number does the name stop being “acute”, and when does it become “obtuse”?",
      "Find the first setting that is called “reflex”. What is special about the angle just before it?",
    ] },
  });

  GY.lesson("angle-pairs", {
    why: {
      hook: "Can you know the size of an angle without ever measuring it?",
      story: "Open a pair of scissors and look at the two openings, one near your fingers and one near the blades. Open the handles wider and the blades open wider by exactly the same amount. So a tailor controls the angle of the cut just by moving a hand. This happens wherever two straight things cross.",
      uses: [
        { icon: "✂️", who: "Tailors", how: "The angle at the handles is matched by the angle at the blades." },
        { icon: "🪚", who: "Carpenters", how: "When they cut one end of a plank at an angle, the leftover piece has the partner angle that completes 180°." },
        { icon: "🗺️", who: "Road planners", how: "Where two straight roads cross, measuring one corner tells them all four." },
      ],
      calculator: "A calculator can do 180 − 65, but it cannot tell you whether two angles add to 90°, add to 180° or are simply equal. You must read that from the picture.",
    },
    think: {
      q: "Two straight roads cross. You can measure only one of the four corners, and it is 70°. What are the other three?",
      options: ["70°, 70° and 70°", "20°, 70° and 20°", "110°, 70° and 110°", "You need to measure one more corner"],
      answer: 2,
      explain: "A corner next to 70° sits with it on a straight road, so it is 180° − 70° = 110°. The corner opposite 70° is also 70°. One measurement gives all four.",
    },
    because: {
      title: "Why are vertically opposite angles equal?",
      points: [
        "In the picture, a and b lie together on a straight line, so a + b = 180°.",
        "b and c also lie together on a straight line, so c + b = 180°.",
        "a and c both need the very same b to reach 180°.",
        "So a and c must be equal.",
      ],
      visual: crossing,
    },
    lab: { type: "angle-pair", deg: 50, tryThis: [
      "Move the arm until the two angles are equal. What size is each one?",
      "Make one angle twice as big as the other. There are two places to find it.",
      "Make the left angle grow by 10°. What happens to the other one, and why?",
    ] },
  });

  GY.lesson("parallel-lines", {
    why: {
      hook: "How do you paint two lines that never meet, even if they go on and on?",
      story: "The two rails of a straight railway track must stay the same distance apart, or the train's wheels would not sit on them. Workers cannot walk to the far end of forever to check whether the rails meet. Instead they can check right where they stand, using a line that crosses both.",
      uses: [
        { icon: "🛤️", who: "Track engineers", how: "They keep the two rails parallel so that every pair of wheels fits all along the way." },
        { icon: "🅿️", who: "Parking painters", how: "Slanting bay lines are drawn at the same angle to the kerb, so every bay is parallel." },
        { icon: "📐", who: "Draughtspersons", how: "They slide a set square along a ruler to draw one parallel line after another." },
      ],
      calculator: "A calculator cannot tell whether two lines in front of you are parallel. You need to know which angles to measure and what they should be.",
    },
    think: {
      q: "A painter draws two bay lines from a straight kerb. Measured on the same side of each line, one makes 60° with the kerb and the other 65°. What will happen?",
      options: ["The lines are parallel because both angles are acute", "They are parallel because 5° is too small to matter", "The lines are not parallel and will meet if extended far enough", "Nobody can tell without measuring the whole length"],
      answer: 2,
      explain: "These are corresponding angles. They are equal only when the lines are parallel. Here they differ, so the lines slowly close in on each other and would meet if drawn long enough.",
    },
    because: {
      title: "Why are the same angles repeated at both crossings?",
      points: [
        "Parallel lines point in exactly the same direction.",
        "Slide the top crossing down along the slanting line. The top line lands right on the bottom line, without any turning.",
        "So the angles at the two crossings match. These are the corresponding angles.",
        "Alternate angles are then equal too, because vertically opposite angles are equal.",
      ],
    },
    lab: { type: "parallel", deg: 60, tryThis: [
      "Tilt the crossing road until all eight angles look the same. What is that angle?",
      "Set 40°. How many different angle sizes can you find, and what do they add up to?",
      "Tilt it to 120°. Which earlier setting gives the same pair of numbers?",
    ] },
  });

  GY.lesson("triangles", {
    why: {
      hook: "Why are there so many triangles inside bridges and roofs?",
      story: "Join four sticks with pins to make a square, then push one corner. It leans over and becomes a slanted shape, though no stick has bent or broken. Now pin one more stick across it, from corner to corner. Suddenly it will not move, because you have turned it into two triangles.",
      uses: [
        { icon: "🌉", who: "Bridge builders", how: "Steel bars joined in triangles keep their shape when heavy loads cross." },
        { icon: "🏠", who: "Roof makers", how: "Triangle frames hold up sloping roofs without sagging sideways." },
        { icon: "🚲", who: "Cycle designers", how: "The main frame of a cycle is built around triangles to stay stiff and light." },
      ],
      calculator: "A calculator can subtract two angles from 180, but it cannot decide where to put a bar so that a shaky frame becomes firm. It also will not warn you that three given lengths can never close up.",
    },
    think: {
      q: "You have sticks of 10 cm and 4 cm, and want a triangle. Which third stick will work?",
      options: ["5 cm", "8 cm", "14 cm", "20 cm"],
      answer: 1,
      explain: "Any two sides together must be longer than the third. With 5 cm, 4 + 5 = 9 cannot reach across 10. With 14 cm, 10 + 4 only just lies flat. 8 cm works, since 4 + 8 = 12 is more than 10.",
    },
    because: {
      title: "Why do the angles of a triangle add to 180°?",
      points: [
        "Draw a line through the top corner, parallel to the base.",
        "The new angle on the left of the top is equal to angle A, because they are alternate angles.",
        "In the same way, the new angle on the right is equal to angle B.",
        "Now A, C and B sit side by side on a straight line, so together they make 180°.",
      ],
      visual: triangleProof,
    },
    lab: { type: "triangle", tryThis: [
      "Make all three angles equal. What do you notice about the sides?",
      "Make the left angle 90°. What do the other two add up to, however you change the right angle?",
      "Try to get two obtuse angles. Set the left angle to 100° and push the right angle up. What stops you?",
    ] },
  });

  GY.lesson("congruence", {
    why: {
      hook: "How can a new part fit your cycle when the maker has never seen your cycle?",
      story: "A factory makes thousands of spare parts that must each fit exactly where an old one was. Two shapes that match perfectly, in both shape and size, are called congruent. Nobody can place every new part on top of the original to check. So they check a few well-chosen lengths and angles instead.",
      uses: [
        { icon: "🔧", who: "Spare part makers", how: "Each new piece must be an exact match for the one it replaces." },
        { icon: "🧱", who: "Tile layers", how: "Identical tiles fit together with no surprise gaps." },
        { icon: "📱", who: "Screen guard cutters", how: "The guard must copy the size and shape of the phone's screen." },
      ],
      calculator: "A calculator cannot tell you which measurements are enough to copy a shape. Three angles sound like plenty of information, yet they do not fix the size at all.",
    },
    think: {
      q: "Your friend must cut a triangle of cardboard exactly like yours. You can send only three measurements on the phone. Which set is safe?",
      options: ["All three angles", "Two sides and the angle between them", "The area and two angles that you do not name", "One side and one angle"],
      answer: 1,
      explain: "Two sides and the angle between them (SAS) allow only one triangle. Three angles allow a tiny copy or a giant copy, and one side with one angle allows many different triangles.",
    },
    because: {
      title: "Why does SAS fix a triangle completely?",
      points: [
        "Draw the angle first. Its two arms now point in fixed directions.",
        "Mark the given length along each arm. That fixes two more points exactly.",
        "Only one straight line joins those two points, so the third side has no freedom left.",
        "Anyone who follows the same steps gets a triangle that fits on yours, perhaps after flipping it over.",
      ],
    },
    lab: { type: "triangle", a: 50, b: 70, tryThis: [
      "Set left 50° and right 70°. Sketch it small, then sketch it large. Same angles, but are they congruent?",
      "Swap the two angles to left 70° and right 50°. Is the new triangle a mirror image of the old one?",
      "Set the left and right angles equal. Does the triangle look the same when flipped?",
    ] },
  });

  GY.lesson("quadrilaterals", {
    why: {
      hook: "How can you check that a door frame is a true rectangle using only a tape?",
      story: "A carpenter nails together a frame with opposite sides equal. It may still be leaning a little, too little for the eye to notice, and then the door will jam. So the carpenter measures both diagonals, corner to corner. If the two are equal, the corners are right angles.",
      uses: [
        { icon: "🚪", who: "Carpenters", how: "Equal diagonals show that a frame with equal opposite sides is a rectangle." },
        { icon: "🪁", who: "Kite makers", how: "They tie two sticks at right angles to give the kite a balanced shape." },
        { icon: "🏗️", who: "Lift platform designers", how: "Crossed and hinged bars form parallelograms that stay level while rising." },
      ],
      calculator: "A calculator does not know a square from a leaning rhombus. Both can have four equal sides, so you must know which property to check.",
    },
    think: {
      q: "Meera measures all four sides of a floor tile and each is 30 cm. She says it must be a square. Is she right?",
      options: ["Yes, four equal sides always make a square", "Yes, because 30 × 4 = 120", "No, it could be a rhombus, so she must also check a corner", "No, a square cannot have sides of 30 cm"],
      answer: 2,
      explain: "A rhombus also has four equal sides, but its corners can be slanted. If even one corner of this rhombus is 90°, all of them are, and it is a square.",
    },
    because: {
      title: "Why do the angles of a quadrilateral add to 360°?",
      points: [
        "Draw one diagonal. The four-sided shape splits into two triangles.",
        "The corners of the two triangles together make up exactly the corners of the quadrilateral.",
        "Each triangle holds 180°, so the total is 180° + 180° = 360°.",
      ],
      visual: splitQuad,
    },
    lab: { type: "polygon", n: 4, tryThis: [
      "With 4 sides, how many triangles are inside? What do the angles add to?",
      "Add one side at a time. By how much does the angle total jump each time?",
      "Find the shape whose angles add to 720°. How many sides does it have?",
    ] },
  });

  GY.lesson("shapes-2d", {
    why: {
      hook: "Why do bees build six-sided rooms and not round ones?",
      story: "A honeycomb is made of wax, and making wax takes a bee a lot of food and effort. Round rooms would leave gaps between them. Hexagons fit together with no gaps at all, and each wall is shared by two rooms. For rooms of equal size, a hexagon pattern needs less wall than any other.",
      uses: [
        { icon: "🐝", who: "Honey bees", how: "Their six-sided cells pack tightly and save wax." },
        { icon: "🛑", who: "Road sign makers", how: "Different shapes, such as triangles and octagons, let drivers know a sign's job at a glance." },
        { icon: "🧱", who: "Floor designers", how: "They choose shapes whose corners fill the space around a point exactly." },
      ],
      calculator: "A calculator cannot choose a shape for you. It will not say whether your tile will leave holes in the floor unless you know which angles to add.",
    },
    think: {
      q: "Which one of these tile shapes, all with equal sides and equal angles, will leave gaps if used alone?",
      options: ["Triangle", "Square", "Hexagon", "Pentagon"],
      answer: 3,
      explain: "Corners meeting at a point must add to 360°. Triangles give six 60° corners, squares four 90° corners, hexagons three 120° corners. A regular pentagon has 108° corners, and 360 is not a multiple of 108.",
    },
    because: {
      title: "Why is the angle total (sides − 2) × 180°?",
      points: [
        "Pick one corner and draw lines from it to all the other corners that are not its neighbours.",
        "The shape is now cut into triangles.",
        "A shape with n sides always gives n − 2 triangles.",
        "Each triangle holds 180°, so the total is (n − 2) × 180°.",
      ],
    },
    lab: { type: "polygon", n: 5, tryThis: [
      "Set 6 sides. Divide the total by 6 to find one corner. How many such corners fill 360°?",
      "Try the same for 8 sides. Why can octagons not cover a floor by themselves?",
      "Go up to 10 sides. Which familiar shape is the polygon starting to look like?",
    ] },
  });

  GY.lesson("circles", {
    why: {
      hook: "Why are wheels round and not square?",
      story: "Every point on the edge of a circle is the same distance from its centre. So the axle of a rolling wheel stays at one steady height and the ride is smooth. A square wheel would lift the cart and drop it again, four times in every turn. That one distance, the radius, decides almost everything about a circle.",
      uses: [
        { icon: "🛞", who: "Wheel makers", how: "The radius tells how far a vehicle moves in one turn of the wheel." },
        { icon: "🕳️", who: "Manhole designers", how: "A round lid cannot slip down its own slightly smaller round hole, however you turn it." },
        { icon: "🫓", who: "Cooks", how: "A roti that is a little wider needs much more dough than you might guess." },
      ],
      calculator: "A calculator can multiply by 3.14, but it cannot tell you whether your problem is about going around the circle or covering the inside, or whether you were given the radius or the diameter.",
    },
    think: {
      q: "You want to stitch lace along the edge of a round table cover. What do you need to find?",
      options: ["The area", "The circumference", "Only the radius", "The diameter doubled"],
      answer: 1,
      explain: "Lace goes around the edge, so you need the circumference, 2 × π × radius. Area would help if you were buying cloth to cover the inside.",
    },
    because: {
      title: "Why is the area of a circle πr²?",
      points: [
        "Every circle is a bigger or smaller copy of every other one, so edge ÷ diameter is always the same number. We call it π, about 3.14.",
        "So the whole edge is 2πr.",
        "Cut a circle into thin slices and place them side by side, tips up and tips down. They make a shape very close to a parallelogram.",
        "Its base is half the edge, πr, and its height is r. So the area is πr × r = πr².",
      ],
      visual: slices,
    },
    lab: { type: "circle", r: 3, tryThis: [
      "Divide the edge by the diameter for radius 5, then for radius 10. Do you get the same number?",
      "Go from radius 2 to radius 4. The edge doubles. What happens to the area?",
      "Find a radius where the edge is a longer number than the area. Then find one where the area wins.",
    ] },
  });

  GY.lesson("constructions", {
    why: {
      hook: "How can you draw a perfect six-sided flower without measuring a single angle?",
      story: "Draw a circle with a compass. Keep the compass open the same amount, put its point on the circle and mark off a step, then another. After exactly six steps you land back where you began. Rangoli artists can use the same trick with a peg and a string to space a design evenly.",
      uses: [
        { icon: "🌸", who: "Rangoli artists", how: "A peg and string work like a compass to draw circles and equal petals." },
        { icon: "👷", who: "Masons", how: "Stretched ropes mark equal distances and square corners on the ground." },
        { icon: "🧰", who: "Metal workers", how: "They mark a plate with compass-like dividers before cutting or drilling it." },
      ],
      calculator: "A calculator can give you numbers, but it cannot draw. A construction is a plan: which point first, which width on the compass, and where the arcs must cross.",
    },
    think: {
      q: "Two houses need a water tap that is the same distance from both. Where could the tap go?",
      options: ["Anywhere on the line that cuts the path between the houses in half at right angles", "Only exactly halfway between the houses", "Anywhere on a circle around one house", "Nowhere, unless the houses are very close"],
      answer: 0,
      explain: "The halfway point works, but it is not the only one. Every point on the perpendicular bisector is equally far from both houses. A compass lets you draw that line with two pairs of arcs.",
    },
    because: {
      title: "Why do exactly six compass steps fit around a circle?",
      points: [
        "Join the centre to two marks next to each other.",
        "Two sides of that triangle are radii, and the third is your compass step, which is also the radius.",
        "All three sides are equal, so each angle is 60°.",
        "360° ÷ 60° = 6, so six triangles fill the circle with nothing left over.",
      ],
    },
    lab: { type: "circle", r: 5, tryThis: [
      "Set radius 5. A real compass opened to 5 cm would draw this. How wide is the circle from side to side?",
      "Set radius 7. Six compass steps make a hexagon of what total length? Compare it with the edge shown.",
      "Find the radius for a circle 12 cm across.",
    ] },
  });

  GY.lesson("symmetry", {
    why: {
      hook: "Why can you cut a whole paper heart with just half a drawing?",
      story: "Fold a sheet of paper and draw half a heart against the fold. Cut once, open it, and both halves match exactly. The fold is a line of symmetry: whatever is on one side is mirrored on the other. A designer who spots it has to do only half the work.",
      uses: [
        { icon: "🌺", who: "Rangoli and mehndi artists", how: "They repeat one part by mirroring or turning it to fill a balanced design." },
        { icon: "✈️", who: "Aircraft designers", how: "Matching left and right wings help a plane fly evenly." },
        { icon: "🧵", who: "Tailors", how: "They fold cloth and cut both halves of a shirt together." },
      ],
      calculator: "A calculator cannot look at a pattern and find its mirror line, or imagine what a folded and cut paper will look like when opened.",
    },
    think: {
      q: "You fold a square paper in half, then in half again into a smaller square. You snip off the corner where all the folds meet. What do you see on opening it?",
      options: ["Four holes near the corners", "One hole in the middle", "Two holes side by side", "No change at all"],
      answer: 1,
      explain: "The folded corner is the centre of the sheet. The snip is mirrored in both folds, and the four mirrored pieces join into one hole in the middle.",
    },
    because: {
      title: "Why is a rectangle's diagonal not a line of symmetry?",
      points: [
        "A mirror line must let one half fold exactly onto the other.",
        "A diagonal does cut a long rectangle into two equal triangles.",
        "But when you fold along it, the free corner does not land on the opposite corner. It sticks out.",
        "The lines through the middles of opposite sides do work, so such a rectangle has 2 lines of symmetry.",
      ],
    },
    lab: { type: "polygon", n: 3, tryThis: [
      "Set 4 sides. Draw the square and find all its mirror lines. Does your count match?",
      "Compare sides with lines of symmetry from 3 to 10. What rule do you see for these regular shapes?",
      "Set 5 sides. Does any mirror line go from one corner to another corner, or only from a corner to the middle of a side?",
    ] },
  });

  GY.lesson("solids-3d", {
    why: {
      hook: "How does a flat sheet of cardboard become a box?",
      story: "Open up an empty sweet box carefully and lay it flat. You get one odd-looking shape, called a net, with flaps here and there. The factory prints and cuts it flat, so that lots of them can be stacked and sent cheaply. Someone had to work out that flat shape before a single box existed.",
      uses: [
        { icon: "📦", who: "Packaging designers", how: "They draw nets that fold into boxes without gaps or overlapping walls." },
        { icon: "🏛️", who: "Architects", how: "They draw top and front views so builders can picture a solid building." },
        { icon: "⛺", who: "Tent makers", how: "They cut flat cloth into shapes that join into a solid tent." },
      ],
      calculator: "A calculator cannot fold a net in your head. It cannot tell you which squares will meet or whether two faces will land on top of each other.",
    },
    think: {
      q: "You want to make a cube from card. Which arrangement of six squares will not fold into one?",
      options: ["A cross shape, like a plus sign with one long arm", "A row of 4 with one square above and one below", "All 6 squares in one straight row", "A staircase of 3 pairs of squares"],
      answer: 2,
      explain: "In a straight row, the fifth square folds back on top of the first, and so does the sixth on the second. The sides wrap round and round, but the top and bottom stay open.",
    },
    because: {
      title: "Why does a cube have 12 edges and not 24?",
      points: [
        "A cube has 6 square faces, and each square has 4 sides. That counts 24 sides.",
        "Every edge of the cube is where two faces meet, so each was counted twice: 24 ÷ 2 = 12 edges.",
        "Three faces meet at every corner, so there are 24 ÷ 3 = 8 corners.",
        "Check: faces + corners − edges = 6 + 8 − 12 = 2.",
      ],
    },
    lab: { type: "cuboid", l: 3, w: 3, h: 3, tryThis: [
      "Make a 2 × 2 × 2 cube. How many squares of paper wrap it, and how many on each of the 6 faces?",
      "Build 8 cubes in a single line (8 × 1 × 1). Does it need more or less paper than the 2 × 2 × 2 cube?",
      "Change only the height and watch which faces get bigger.",
    ] },
  });

  GY.lesson("pythagoras", {
    why: {
      hook: "Can a rope make a perfectly square corner?",
      story: "Masons can mark a square corner with just a measuring tape. They measure 3 units along one wall line and 4 units along the other. If the slanting gap between those marks is exactly 5 units, the corner is a right angle. In India, Baudhayana's Sulba Sutra described this link between the sides and diagonal of a rectangle more than two thousand years ago.",
      uses: [
        { icon: "👷", who: "Masons", how: "The 3-4-5 check tells them whether two walls meet squarely." },
        { icon: "🪜", who: "Electricians and painters", how: "They work out how long a ladder must be to reach a height." },
        { icon: "📺", who: "Screen makers", how: "A screen's size is its diagonal, which follows from its width and height." },
      ],
      calculator: "A calculator can find a square root, but it cannot see the right-angled triangle hiding in a ladder, a wall or a doorway, or decide which side is the longest.",
    },
    think: {
      q: "A thin square board is 2.2 m on each side. A doorway is 1 m wide and 2 m high. Can the board go through?",
      options: ["No, 2.2 m is more than both the width and the height", "Yes, if it is tilted along the diagonal of the doorway", "Only if the door is 2.2 m wide", "No, because 1 + 2 = 3 is not equal to 2.2"],
      answer: 1,
      explain: "The diagonal of the doorway has length √(1² + 2²) = √5, which is about 2.24 m. That is just more than 2.2 m, so the thin board slips through when tilted.",
    },
    because: {
      title: "Why does a² + b² = c²?",
      points: [
        "Take a big square of side a + b and place four copies of the right triangle in its corners.",
        "The empty space in the middle is a tilted square of side c, so its area is c².",
        "Now slide the same four triangles into two rectangles. The empty space becomes two squares, of areas a² and b².",
        "The big square and the triangles have not changed, so the empty space is the same: a² + b² = c².",
      ],
    },
    lab: { type: "pythagoras", tryThis: [
      "Set sides 3 and 4. Add the two small squares. How long is the slant side?",
      "Find another pair of sides that gives a whole number for the slant side.",
      "Make both sides equal. Can you ever get a whole number for the slant side here?",
    ] },
  });

  GY.lesson("perimeter", {
    why: {
      hook: "How much wire do you need to keep goats out of a vegetable patch?",
      story: "A farmer wants a fence around a patch that is 12 m long and 8 m wide. Buy too little wire and there is a gap for the goats. Buy too much and money is wasted. Walking once around the edge is what tells the farmer the right length, and that length is the perimeter.",
      uses: [
        { icon: "🐐", who: "Farmers", how: "They find the length of fencing needed to go all round a field." },
        { icon: "🖼️", who: "Frame makers", how: "They cut wood to go around all four edges of a picture." },
        { icon: "🏃", who: "Runners", how: "The distance round a ground tells them how many laps to run." },
      ],
      calculator: "A calculator adds what you type. It cannot know that one side is a house wall that needs no fence, or that the gate should be left out.",
    },
    think: {
      q: "A garden is 10 m long and 6 m wide. One long side is the wall of a house. How much fence is needed for the other sides?",
      options: ["32 m", "60 m", "22 m", "16 m"],
      answer: 2,
      explain: "Only three sides need fence: one long side and two short sides, 10 + 6 + 6 = 22 m. The formula for a whole rectangle would give 32 m and waste 10 m.",
    },
    because: {
      title: "Why is the perimeter of a rectangle 2 × (length + breadth)?",
      points: [
        "Walk around it: you cover length, breadth, length, breadth.",
        "Opposite sides of a rectangle are equal, so you have walked two lengths and two breadths.",
        "That is the same as doing one length and one breadth, twice.",
      ],
    },
    lab: { type: "area", w: 6, h: 2, tryThis: [
      "Find three different rectangles with a fence of 16 m. Do they hold the same number of tiles?",
      "Make 12 tiles in two ways: 12 × 1 and 4 × 3. Which needs less fence?",
      "With a fence of 20 m, which length and breadth give the most tiles?",
    ] },
  });

  GY.lesson("area-rect", {
    why: {
      hook: "How can a shopkeeper know how many tiles you need without laying any?",
      story: "Your family wants new tiles for a room. The shop is far from home, so nobody can try the tiles on the floor first. With just the length and breadth of the room, you can count exactly how many square spaces must be covered. That amount of surface is the area.",
      uses: [
        { icon: "🧱", who: "Tile layers", how: "They work out how many tiles cover a floor before buying." },
        { icon: "🎨", who: "Painters", how: "The area of a wall tells them how much paint to bring." },
        { icon: "🌾", who: "Farmers", how: "The area of a field helps decide how much seed to sow." },
      ],
      calculator: "A calculator can multiply 4 by 3, but it cannot decide whether you need area or perimeter, or notice that one side is in metres and the other in centimetres.",
    },
    think: {
      q: "Two rooms each need a skirting strip of 20 m around them. One is 9 m × 1 m, the other 5 m × 5 m. Which needs more floor tiles?",
      options: ["Both need the same, since the strip is the same", "The 9 m × 1 m room, since it is longer", "The 5 m × 5 m room", "It cannot be worked out"],
      answer: 2,
      explain: "The long thin room has area 9 m², while the square room has 25 m². The same distance around can hold very different amounts of floor.",
    },
    because: {
      title: "Why is the area of a rectangle length × breadth?",
      points: [
        "Area means the number of unit squares that cover the shape.",
        "In a room 5 m long, one strip along the length holds 5 squares of 1 m each.",
        "If the breadth is 3 m, there are 3 such strips.",
        "So there are 3 groups of 5, which is 5 × 3 = 15 squares.",
      ],
    },
    lab: { type: "area", w: 5, h: 3, tryThis: [
      "Make a floor with exactly 24 tiles. How many different rectangles can you find?",
      "Double the length only. What happens to the area?",
      "Now double both length and breadth. Is the area doubled, or more than that?",
    ] },
  });

  GY.lesson("area-shapes", {
    why: {
      hook: "How do you measure a field that is not a neat rectangle?",
      story: "Real plots of land are often slanted, pointed or oddly bent. You cannot fill them neatly with squares and count. But you can cut them into triangles, or move a piece from one end to the other. Then an awkward field turns into shapes you already know.",
      uses: [
        { icon: "🗺️", who: "Land surveyors", how: "They split a plot into triangles and add up the areas." },
        { icon: "⛵", who: "Sail makers", how: "The area of a triangular sail tells them how much cloth to cut." },
        { icon: "🪁", who: "Kite makers", how: "The two crossing sticks give the area of paper in a kite." },
      ],
      calculator: "A calculator cannot see which length is the true height. Type in the slanting side by mistake and it will happily give a wrong answer.",
    },
    think: {
      q: "A parallelogram plot has a base of 10 m, a slanting side of 6 m and a straight-across height of 5 m. What is its area?",
      options: ["50 m²", "60 m²", "32 m²", "25 m²"],
      answer: 0,
      explain: "Area is base × height, and the height must be at right angles to the base: 10 × 5 = 50 m². The 6 m slanting side is useful for fencing, not for area.",
    },
    because: {
      title: "Why is the area of a parallelogram base × height?",
      points: [
        "Cut the triangle off one end, straight down at right angles to the base.",
        "Slide it across to the other end. It fits exactly and makes a rectangle.",
        "Nothing was added or thrown away, so the area is base × height.",
        "A diagonal cuts a parallelogram into two identical triangles, so a triangle is half of base × height.",
      ],
      visual: slide,
    },
    lab: { type: "area", w: 8, h: 4, tryThis: [
      "Make an 8 by 4 rectangle. Imagine one diagonal. How many tiles' worth is each triangle?",
      "Picture a triangle with its base on the bottom edge and its tip on the top edge. Its area is half the tiles. Find a rectangle that gives such a triangle 9 m².",
      "Find two different rectangles that hide a triangle of area 12 m².",
    ] },
  });

  GY.lesson("volume", {
    why: {
      hook: "Will all the water in this tank last your family until tomorrow evening?",
      story: "A water tank on the roof is hard to look into, but you can measure its length, width and height. From these you can find how much space is inside. A cube just 10 cm on each side holds one whole litre. So the size of the tank tells you how many litres you have.",
      uses: [
        { icon: "🚰", who: "Plumbers", how: "They choose a tank big enough for a family's daily water." },
        { icon: "🚚", who: "Movers", how: "They check how many cartons will go into a truck." },
        { icon: "🐠", who: "Aquarium keepers", how: "They find how much water a fish tank holds." },
      ],
      calculator: "A calculator cannot tell whether your answer is sensible. If it says a lunch box holds 500 litres because you mixed up units, only you can catch it.",
    },
    think: {
      q: "Box A is 10 cm × 10 cm × 10 cm. Box B is 20 cm × 10 cm × 4 cm and looks much longer. Which holds more?",
      options: ["Box B, because it is longer", "Both hold the same", "Box A", "It depends on what you put inside"],
      answer: 2,
      explain: "Box A holds 10 × 10 × 10 = 1000 cm³. Box B holds 20 × 10 × 4 = 800 cm³. One long side can fool the eye, so multiply all three.",
    },
    because: {
      title: "Why is volume length × width × height?",
      points: [
        "Volume counts how many unit cubes fill a space.",
        "Cover the floor of the box with one layer of cubes: there are length × width of them.",
        "Stack layers until you reach the top. The number of layers is the height.",
        "So the total is length × width × height.",
      ],
    },
    lab: { type: "cuboid", l: 2, w: 2, h: 2, tryThis: [
      "Start with 2 × 2 × 2, then make 4 × 4 × 4. You doubled the edges. How many times as many cubes are there?",
      "Make three different boxes that each hold 24 cubes.",
      "Out of your 24-cube boxes, which needs the least wrapping paper?",
    ] },
  });

  GY.lesson("maps-coordinates", {
    why: {
      hook: "How can two numbers point to one exact spot?",
      story: "In a cinema hall, “row 5, seat 8” takes you straight to your own chair among hundreds. Just saying “row 5” leaves you with a whole line of seats to choose from. Maps use the same idea: one number for how far across and another for how far up.",
      uses: [
        { icon: "🛰️", who: "Phone map apps", how: "They store your position as two numbers, called latitude and longitude." },
        { icon: "♟️", who: "Chess players", how: "A letter and a number name every square, so a game can be written down." },
        { icon: "🚒", who: "Rescue teams", how: "A grid reference on a map tells the whole team which spot to reach." },
      ],
      calculator: "A calculator cannot read a map. It cannot tell which number means across and which means up, or which way you should walk first.",
    },
    think: {
      q: "Treasure is buried at (2, 6): 2 steps east and then 6 steps north. Kabir digs at (6, 2). What went wrong?",
      options: ["Nothing, the two points are the same", "He swapped the order of the numbers", "He should have added them to get 8", "He started from the wrong day's map"],
      answer: 1,
      explain: "The first number always tells how far east and the second how far north. (6, 2) is 6 east and 2 north, a completely different place.",
    },
    because: {
      title: "Why does the order of the two numbers matter?",
      points: [
        "Each number measures in its own direction: the first across, the second up.",
        "Everyone agrees on this order, so a point written by one person is read correctly by another.",
        "Swapping them changes which direction gets the bigger walk, so you usually reach a different spot.",
        "Only when both numbers are equal, like (4, 4), does swapping change nothing.",
      ],
    },
    lab: { type: "grid", x: 2, y: 6, tryThis: [
      "Put the treasure at (2, 6) and then at (6, 2). How far apart do they look?",
      "Find a point where swapping the numbers leaves the treasure in the same place.",
      "Keep steps east at 4 and change only steps north. What path does the treasure follow?",
    ] },
  });

  /* ---------- missions ---------- */
  GY.mission({
    id: "geo-room",
    title: "Design your dream room",
    icon: "🛏️",
    blurb: "An empty room, a new floor and a glowing light strip. Plan it all before anyone buys a thing.",
    grades: [5, 6],
    skills: ["area-rect", "perimeter"],
    scenes: [
      { text: "Great news: the spare room is yours! It is a rectangle, 4 m long and 3 m wide. First you want a new floor.", visual: GY.svg.rect("4 m", "3 m", 4 / 3), q: "How much floor must be covered?", options: ["7 m²", "14 m²", "12 m²", "24 m²"], answer: 2, explain: "The floor is a surface, so find the area: 4 × 3 = 12 m². The number 14 is the distance around the room." },
      { text: "Your floor is 12 m². You pick square tiles that are 50 cm on each side.", q: "How many tiles will cover the floor exactly?", options: ["48", "24", "12", "600"], answer: 0, explain: "Two tiles fit along each metre, so a 1 m square takes 2 × 2 = 4 tiles. Then 12 × 4 = 48 tiles." },
      { text: "You need 48 tiles, but the shop sells them only in boxes of 10.", q: "How many boxes should you buy?", options: ["4", "4.8", "48", "5"], answer: 3, explain: "4 boxes give only 40 tiles, so you need 5 boxes. That is 50 tiles, with 2 spare in case one cracks." },
      { text: "The floor looks lovely. Now for a light strip along the bottom of all the walls, except across the 1 m wide doorway.", q: "How long must the light strip be?", options: ["14 m", "13 m", "11 m", "15 m"], answer: 1, explain: "All round the room is 2 × (4 + 3) = 14 m. Leave out the 1 m doorway: 14 − 1 = 13 m." },
      { text: "Last comes the furniture: a bed 2 m long and 1 m wide, and a study desk 1 m long and 50 cm wide. You want as much play space as possible left on your 12 m² floor.", q: "How much floor is still free?", options: ["9.5 m²", "9 m²", "8.5 m²", "2.5 m²"], answer: 0, explain: "The bed covers 2 × 1 = 2 m². The desk covers 1 × 0.5 = 0.5 m². Free floor is 12 − 2 − 0.5 = 9.5 m². Your room is ready!" },
    ],
  });

  GY.mission({
    id: "geo-park",
    title: "Build the colony park",
    icon: "🌳",
    blurb: "An empty plot is waiting. Lay the path, dig the pond and get exactly enough grass seed.",
    grades: [7, 8],
    skills: ["pythagoras", "circles", "area-shapes"],
    scenes: [
      { text: "Your colony has an empty rectangular plot, 40 m long and 30 m wide, and you are in charge of the plan. First, a line of stepping stones will run straight from one corner to the opposite corner.", visual: GY.svg.rect("40 m", "30 m", 4 / 3), q: "How long is the stepping stone path?", options: ["70 m", "50 m", "35 m", "1200 m"], answer: 1, explain: "The path is the longest side of a right triangle: √(40² + 30²) = √2500 = 50 m. It saves 20 m compared with walking along two edges." },
      { text: "On one side of the path there is room for a round pond with a radius of 7 m. Take π as 22/7.", q: "How much ground will the pond cover?", options: ["44 m²", "49 m²", "154 m²", "616 m²"], answer: 2, explain: "Area = πr² = 22/7 × 7 × 7 = 154 m². The number 44 is the distance around the pond, in metres." },
      { text: "The pond needs a safety fence all round its edge, with one post every 2 m.", q: "How many posts are needed?", options: ["22", "77", "7", "44"], answer: 0, explain: "The edge is 2 × 22/7 × 7 = 44 m. On a closed loop, the number of posts equals the number of gaps: 44 ÷ 2 = 22." },
      { text: "Next comes a triangular flower bed with a base of 10 m and a height of 6 m. It does not overlap the pond.", q: "What is the area of the flower bed?", options: ["60 m²", "16 m²", "32 m²", "30 m²"], answer: 3, explain: "A triangle is half of base × height: ½ × 10 × 6 = 30 m²." },
      { text: "Everything else on the 40 m × 30 m plot will be grass. Ignore the thin line of stepping stones. Remember the 154 m² pond and the 30 m² flower bed.", q: "One packet of seed covers 50 m². How many packets should you buy?", options: ["20", "21", "24", "1016"], answer: 1, explain: "Grass area is 1200 − 154 − 30 = 1016 m². Then 1016 ÷ 50 = 20.32, so 20 packets are not quite enough. Buy 21 and open the park!" },
    ],
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
