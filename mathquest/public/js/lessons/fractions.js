/* "Why?" lessons and missions for fractions, decimals, rational numbers, money, ratio and speed. */
(function (root) {
  const GY = root.GY;
  const { frac } = GY.math;
  const bar = (n, d) => GY.svg.fractionBar(n, d);

  GY.lesson("fraction-basics", {
    why: {
      hook: "Why is a quarter of an hour 15, but a quarter of a rupee 25?",
      story: `Ask for a quarter of an hour and you wait 15 minutes. Ask for a quarter kilo of jalebi and you get 250 grams. A quarter of a rupee is 25 paise. The word is the same, but the amount changes, because a fraction is always a part <i>of something</i>.`,
      uses: [
        { icon: "🕒", who: "Anyone reading a clock", how: "Half past and quarter past are fractions of one full turn of the minute hand." },
        { icon: "🥘", who: "Cooks", how: `A recipe may ask for ${frac(3, 4)} of a cup, so the cook must know what the whole cup is.` },
        { icon: "🎵", who: "Musicians", how: "They split one beat into equal halves and quarters to keep a rhythm steady." },
      ],
      calculator: "A calculator can turn 3 ÷ 4 into 0.75. It cannot tell you what the whole is: three quarters of a small roti or of a giant one. You have to decide that, and check that the parts are really equal.",
    },
    think: {
      q: `Kabir offers you ${frac(1, 4)} of his big pizza or ${frac(1, 3)} of his tiny pizza. Which gives you more food?`,
      options: [`Always ${frac(1, 3)}, because one third is more than one quarter`, "It depends on the sizes of the two pizzas", `Always ${frac(1, 4)}, because 4 is more than 3`],
      answer: 1,
      explain: `${frac(1, 3)} beats ${frac(1, 4)} only when both are parts of the <b>same</b> whole. A quarter of a big pizza can easily be more than a third of a tiny one.`,
    },
    because: {
      title: "Why does a bigger bottom number mean a smaller piece?",
      points: [
        "The bottom number says how many equal pieces one whole is cut into.",
        "Share one roti among 2 children and each gets a big half. Share the same roti among 8 and each gets a small piece.",
        `More sharers means smaller shares, so ${frac(1, 8)} is less than ${frac(1, 2)}, even though 8 is more than 2.`,
      ],
      visual: bar(1, 2) + bar(1, 8),
    },
    lab: { type: "fraction", d: 4, n: 1, tryThis: [
      "Keep Take at 1 and slide Cut into from 2 up to 12. What happens to the size of your piece?",
      "Find three different settings that all shade exactly half.",
      "Make the whole circle shaded. What do you notice about the two numbers?",
    ] },
  });

  GY.lesson("equivalent-fractions", {
    why: {
      hook: "Can two different numbers really be the same amount?",
      story: `Your recipe needs ${frac(1, 2)} cup of milk, but the half cup has gone missing. You find only a ${frac(1, 4)} cup. Fill it twice and the kheer is saved, because ${frac(2, 4)} is exactly the same amount as ${frac(1, 2)}.`,
      uses: [
        { icon: "⚖️", who: "Shopkeepers", how: "Two 250 g packets can stand in for one half kilo." },
        { icon: "📏", who: "Carpenters", how: `On a ruler or tape, ${frac(5, 10)} of a centimetre and half a centimetre are the same mark.` },
        { icon: "🏏", who: "Cricket fans", how: "3 overs out of 6 and 10 overs out of 20 both mean the innings is half done." },
      ],
      calculator: "A calculator can show that 2 ÷ 4 and 1 ÷ 2 both give 0.5. It will not pick the useful form for you, such as quarters when a quarter cup is all you have.",
    },
    think: {
      q: `Meera ate ${frac(3, 6)} of a chocolate bar. Rohan ate ${frac(4, 8)} of a bar of the same size. Rohan says he ate more because he ate more pieces. Is he right?`,
      options: ["Yes, 4 pieces are more than 3 pieces", "No, Meera ate more because her bar had fewer pieces", "No, they both ate exactly half"],
      answer: 2,
      explain: `Rohan has more pieces, but each of his pieces is smaller. ${frac(3, 6)} and ${frac(4, 8)} are both ${frac(1, 2)}.`,
    },
    because: {
      title: "Why can we multiply top and bottom by the same number?",
      points: [
        `Start with ${frac(2, 3)}: 3 equal parts, 2 of them shaded.`,
        "Now cut every part into 4 smaller parts. You have 3 × 4 = 12 parts, and 2 × 4 = 8 of them are shaded.",
        `You only made more cuts. The shaded amount did not move, so ${frac(2, 3)} = ${frac(8, 12)}.`,
      ],
      visual: bar(2, 3) + bar(8, 12),
    },
    lab: { type: "fraction-compare", a: 1, b: 2, c: 1, d: 4, tryThis: [
      "Keep bar A at 1 out of 2. With Parts B at 4, move Top B until the sign shows =.",
      "Now find a match for half using 10 parts, and then using 12 parts.",
      "Set bar A to 2 out of 3. Which numbers of parts, up to 12, let bar B match it exactly?",
    ] },
  });

  GY.lesson("fraction-add", {
    why: {
      hook: `Why is ${frac(1, 2)} + ${frac(1, 3)} not ${frac(2, 5)}?`,
      story: `Thousands of years ago, scribes in Egypt wrote most fractions by adding up "one over something" pieces. For three quarters, they could write ${frac(1, 2)} + ${frac(1, 4)}. You do the same when you pour half a litre and then a quarter litre into one jug. To know the total, the pieces must be counted in the same size.`,
      uses: [
        { icon: "🧁", who: "Bakers", how: "They add part cups of flour, cocoa and sugar to check that everything fits in the bowl." },
        { icon: "🪚", who: "Carpenters", how: "They add the thickness of boards measured in halves and quarters." },
        { icon: "⏰", who: "You, planning an evening", how: `${frac(1, 2)} hour of homework and ${frac(1, 4)} hour of reading make ${frac(3, 4)} of an hour.` },
      ],
      calculator: "A basic calculator gives a long decimal for 1 ÷ 2 + 1 ÷ 3. It will not tell you whether the food fits in a 1 cup bowl unless you know what to type and how to read the answer.",
    },
    think: {
      q: `Diya says ${frac(1, 2)} + ${frac(1, 3)} = ${frac(2, 5)}. Without working it out fully, how can you tell she is wrong?`,
      options: [`${frac(2, 5)} is less than ${frac(1, 2)}, but adding something to ${frac(1, 2)} must give more than ${frac(1, 2)}`, "The answer to an addition can never be a fraction", "The bottom number of an answer must always be 6"],
      answer: 0,
      explain: `${frac(2, 5)} is smaller than half. If you start with half a roti and get more, you cannot end with less than half. The correct total is ${frac(5, 6)}.`,
    },
    because: {
      title: "Why must the bottom numbers match?",
      points: [
        "The bottom number is the size of the piece. A half and a third are different sizes, so counting them together as 2 pieces tells you nothing about the amount.",
        `Cut both into sixths: ${frac(1, 2)} is ${frac(3, 6)} and ${frac(1, 3)} is ${frac(2, 6)}.`,
        `Now every piece is the same size. 3 sixths and 2 sixths make 5 sixths: ${frac(5, 6)}.`,
      ],
      visual: bar(3, 6) + bar(2, 6) + bar(5, 6),
    },
    lab: { type: "fraction-add", a: 1, b: 2, c: 1, d: 3, tryThis: [
      "Add 1 out of 4 and 1 out of 6. How many equal pieces are needed? Is it 24, or fewer?",
      "Find two fractions that together fill exactly one whole, using different bottom numbers.",
      "Add 5 out of 6 and 1 out of 2. What happens when the total is more than one whole?",
    ] },
  });

  GY.lesson("fraction-multiply", {
    why: {
      hook: "How can multiplying make something smaller?",
      story: `A farmer keeps ${frac(2, 3)} of her field for vegetables. She plants tomatoes on ${frac(1, 2)} of that vegetable patch. To order the right number of seedlings, she needs to know what part of the whole field has tomatoes. A half <i>of</i> two thirds is a multiplication, and the answer is smaller than what she started with.`,
      uses: [
        { icon: "🥣", who: "Cooks", how: `Making half a recipe that needs ${frac(3, 4)} cup of rice means finding ${frac(1, 2)} of ${frac(3, 4)}.` },
        { icon: "🌾", who: "Farmers", how: "They find the part of a part of their land to plan seeds and water." },
        { icon: "🗺️", who: "Travellers", how: `If ${frac(3, 4)} of a trip is by train and you sleep for ${frac(1, 3)} of the train ride, you can find how much of the trip you slept.` },
      ],
      calculator: "A calculator can multiply, but it cannot read the word 'of' in your problem. You must notice that 'half of what is left' means multiply, not subtract.",
    },
    think: {
      q: `A jug is ${frac(3, 4)} full. You drink ${frac(1, 3)} of the juice in it. How do you find what part of the <b>whole jug</b> you drank?`,
      options: [`Subtract: ${frac(3, 4)} − ${frac(1, 3)}`, `Add: ${frac(3, 4)} + ${frac(1, 3)}`, `Multiply: ${frac(1, 3)} × ${frac(3, 4)}`],
      answer: 2,
      explain: `You drank a third <i>of the juice</i>, not a third of the jug. So it is ${frac(1, 3)} × ${frac(3, 4)} = ${frac(1, 4)} of the jug.`,
    },
    because: {
      title: "Why do we multiply top by top and bottom by bottom?",
      points: [
        `To find ${frac(1, 2)} of ${frac(2, 3)}, draw a rectangle. Cut it into 3 columns and shade 2.`,
        "Now cut it into 2 rows and keep 1. The rectangle has 3 × 2 = 6 small boxes. That is the bottom number.",
        `The boxes that are both shaded and kept number 2 × 1 = 2. That is the top number. So the answer is ${frac(2, 6)}, which is ${frac(1, 3)}.`,
      ],
    },
    lab: { type: "fraction-grid", a: 2, b: 3, c: 1, d: 2, tryThis: [
      "Make half of a half. How much of the whole box is dark?",
      "Find 3 out of 4 of 2 out of 3. Count the dark boxes and all the boxes.",
      "Swap the Across and Down fractions. Does the dark part change in size?",
    ] },
  });

  GY.lesson("fraction-divide", {
    why: {
      hook: "How can dividing give a bigger number than you started with?",
      story: `You have 3 litres of nimbu pani and each glass holds ${frac(1, 4)} litre. How many friends can get a glass? Each litre fills 4 glasses, so 3 litres fill 12. You divided 3 by ${frac(1, 4)} and got 12, because dividing asks how many times one amount fits into another.`,
      uses: [
        { icon: "💊", who: "Pharmacists", how: "They work out how many small doses a bottle of medicine holds." },
        { icon: "🧵", who: "Tailors", how: `They check how many pieces of ${frac(3, 4)} metre can be cut from a roll of cloth.` },
        { icon: "🍬", who: "Sweet shops", how: `They find how many ${frac(1, 4)} kg boxes can be packed from a tray of barfi.` },
      ],
      calculator: "A calculator will divide whichever way round you type it. Only you can decide what is being cut up and what size each piece is, and whether a leftover part counts.",
    },
    think: {
      q: `A ribbon is 2 metres long. Each badge needs ${frac(1, 5)} metre. Before calculating, which answer makes sense for the number of badges?`,
      options: ["10, because 5 badges come from each metre", `${frac(2, 5)}, because we multiply 2 by ${frac(1, 5)}`, "7, because 2 + 5 = 7"],
      answer: 0,
      explain: `One metre holds five pieces of ${frac(1, 5)} metre, so two metres hold ten. That is 2 ÷ ${frac(1, 5)} = 10.`,
    },
    because: {
      title: "Why do we flip and multiply?",
      points: [
        `How many ${frac(1, 4)}s fit in 1? Exactly 4. So in 3 wholes there are 3 × 4 = 12. Dividing by ${frac(1, 4)} is the same as multiplying by 4.`,
        `Now divide 3 by ${frac(3, 4)}. Each piece is 3 times as big as ${frac(1, 4)}, so only a third as many fit.`,
        `So we multiply by 4 and then divide by 3: 3 × ${frac(4, 3)} = 4. That is exactly "flip and multiply".`,
      ],
      visual: bar(1, 4) + bar(3, 4),
    },
    lab: { type: "fraction-compare", a: 3, b: 4, c: 1, d: 8, tryThis: [
      `Bar A shows ${frac(3, 4)}. Keep Parts B at 8 and raise Top B until they match. How many eighths fit in ${frac(3, 4)}?`,
      `Now use Parts B = 12. How many twelfths fit in ${frac(3, 4)}?`,
      `Set bar A to 1 out of 1 and bar B to 1 out of 5. How many times must B's piece be taken to match one whole?`,
    ] },
  });

  GY.lesson("decimals-basics", {
    why: {
      hook: "Why does 4.3 overs in cricket not mean four and three tenths?",
      story: `A scoreboard shows 4.3 overs. It means 4 full overs and 3 balls, and an over has 6 balls, not 10. In money and measurement the point works differently: ₹4.30 is 4 rupees and 30 paise. To read any number with a dot, you must know what the places after it stand for.`,
      uses: [
        { icon: "🏃", who: "Race timers", how: "Big sprint races are timed to hundredths of a second, so runners who look level can be placed." },
        { icon: "🌡️", who: "Doctors", how: "A thermometer reading like 37.0 or 38.4 shows tenths of a degree." },
        { icon: "⛽", who: "Fuel stations", how: "The meter shows parts of a litre, so you pay for exactly what goes into the tank." },
      ],
      calculator: "A calculator shows 1.5 and 1.05 without any fuss. It will not warn you that they are very different heights, or that 4.3 overs is not an ordinary decimal.",
    },
    think: {
      q: "A team bowls 3.4 overs, then 2.3 more overs (6 balls make an over). What should the scoreboard show?",
      options: ["5.7 overs", "6.1 overs", "5.1 overs"],
      answer: 1,
      explain: "3 overs 4 balls plus 2 overs 3 balls is 5 overs 7 balls. Six of those balls make one more over, giving 6 overs and 1 ball. A calculator would say 5.7.",
    },
    because: {
      title: "Why is 0.5 bigger than 0.45?",
      points: [
        "Each place to the right is worth ten times less: tenths, then hundredths, then thousandths.",
        "0.5 is 5 tenths. One tenth is 10 hundredths, so 0.5 is 50 hundredths.",
        "0.45 is 45 hundredths. 50 is more than 45, so 0.5 is bigger, even though 45 looks bigger than 5.",
      ],
    },
    lab: { type: "units", kind: "length", tryThis: [
      "Set 150 cm and note the metres. Then set 105 cm. Why does the zero matter so much?",
      "Find the number of centimetres that makes exactly 2.5 m.",
      "Slide to 50 cm. How is it written in metres, and what fraction of a metre is that?",
    ] },
  });

  GY.lesson("decimal-add", {
    why: {
      hook: "How do four runners' times become one team time?",
      story: `In a relay race, each runner covers one part of the track. Suppose their times are 14.2, 13.85, 14.05 and 13.9 seconds. The team's total is 56 seconds. Add the digits in the wrong places, and a winning team could look like it lost.`,
      uses: [
        { icon: "🧾", who: "Shoppers", how: "They add prices with paise, or weights like 1.25 kg and 0.5 kg." },
        { icon: "🏊", who: "Sports scorers", how: "They add and compare times measured in parts of a second." },
        { icon: "🧵", who: "Tailors", how: "They add 2.25 m for a kurta and 1.5 m for pyjamas before buying cloth." },
      ],
      calculator: "A calculator adds whatever you type. If you miss one item or type 1.5 for 1.05, it happily gives a wrong total. A quick estimate in your head is how you catch it.",
    },
    think: {
      q: "Ishaan writes 4.5 + 0.25 = 0.70. What went wrong?",
      options: ["He should have multiplied instead", "Nothing, 0.70 is correct", "He lined up the last digits instead of the decimal points"],
      answer: 2,
      explain: "The answer must be bigger than 4.5, so 0.70 cannot be right. Line up the points: 4.50 + 0.25 = 4.75.",
    },
    because: {
      title: "Why must the decimal points line up?",
      points: [
        "You can only add things of the same kind: ones with ones, tenths with tenths.",
        "4.5 has 4 ones and 5 tenths. 0.25 has 2 tenths and 5 hundredths.",
        "Lining up the points puts each kind in its own column: 4 ones, 7 tenths, 5 hundredths = 4.75.",
      ],
    },
    lab: { type: "units", kind: "weight", tryThis: [
      "Start at 1250 g (1.25 kg). Slide up by 750 g more. What is 1.25 + 0.75?",
      "Set 500 g, then add another 50 g. Is the answer 0.55 kg or 0.10 kg?",
      "From 3 kg, take away 0.4 kg using the slider. What is left?",
    ] },
  });

  GY.lesson("decimal-multiply", {
    why: {
      hook: "What happens if a tiny dot lands in the wrong place?",
      story: `Move a decimal point one place and a number becomes ten times bigger or ten times smaller. That is why a nurse checks the point carefully before giving medicine. A shop bill works the same way: 2.5 kg of mangoes at ₹80 a kg is ₹200, not ₹20 and not ₹2,000.`,
      uses: [
        { icon: "🥭", who: "Fruit sellers", how: "They multiply a weight like 1.75 kg by the price of one kilo." },
        { icon: "🧱", who: "Builders", how: "They multiply lengths like 3.5 m and 2.4 m to find how much floor to tile." },
        { icon: "💱", who: "Travellers", how: "They multiply an exchange rate with paise in it to change money." },
      ],
      calculator: "A calculator places the point correctly only for the numbers you actually typed. Estimating first (2.5 × 80 is about 200) tells you at once if a key was pressed wrongly.",
    },
    think: {
      q: "A bill says 2.5 kg of rice at ₹48 per kg costs ₹1,200. What is the best thing to say?",
      options: ["The point has slipped: about 2 and a half times ₹50 is near ₹125, so it should be ₹120", "It is correct, because 25 × 48 = 1,200", "It is too low, it should be ₹12,000"],
      answer: 0,
      explain: "2 kg alone costs ₹96 and 3 kg costs ₹144, so 2.5 kg must lie between them. It is ₹120.",
    },
    because: {
      title: "Why do we count the decimal places?",
      points: [
        "1.2 is 12 tenths and 0.3 is 3 tenths.",
        "A tenth of a tenth is a hundredth. So 12 tenths × 3 tenths = 36 hundredths.",
        "36 hundredths is written 0.36. One place from each number gives two places in the answer.",
      ],
    },
    lab: { type: "area", tenths: true, w: 12, h: 3, tryThis: [
      "Make 1.2 × 0.3. Count the tiny squares. Each is one hundredth, so what is the answer?",
      "Make 0.5 × 0.5. Is the answer bigger or smaller than 0.5?",
      "Set both to 10 tenths. This is 1 × 1. How many tiny squares make one whole?",
    ] },
  });

  GY.lesson("rational-numbers", {
    why: {
      hook: "Can a number be both a fraction and below zero?",
      story: `On a winter night in Ladakh, the temperature can fall far below zero. Say it is −2 °C at dusk and it drops by another two and a half degrees. The new reading, −4.5 °C, is a negative number with a fraction part. Rational numbers let us name every such in-between value.`,
      uses: [
        { icon: "🌡️", who: "Weather watchers", how: `They record temperatures such as −${frac(7, 2)} °C, which is −3.5 °C.` },
        { icon: "🤿", who: "Divers", how: "A depth of seven and a half metres below the surface can be written as −7.5 m." },
        { icon: "📒", who: "Accountants", how: "Money owed, including paise, can be written with a minus sign." },
      ],
      calculator: "A calculator can give −3.5, but it cannot decide whether 'below', 'owed' or 'dropped' in your problem means minus. It also shows only a cut-off decimal for a number like one third.",
    },
    think: {
      q: `At 6 am one town is at −${frac(5, 2)} °C and another is at −${frac(9, 4)} °C. Which town is colder?`,
      options: [`The one at −${frac(9, 4)}, because 9 is more than 5`, `The one at −${frac(5, 2)}, because it is further below zero`, "Both are equally cold"],
      answer: 1,
      explain: `−${frac(5, 2)} = −2.5 and −${frac(9, 4)} = −2.25. On the number line −2.5 is further left, so it is colder.`,
    },
    because: {
      title: "Why is minus three quarters smaller than minus one quarter?",
      points: [
        "Think of owing money. Owing three quarters of a rupee is 75 paise. Owing one quarter is 25 paise.",
        "The more you owe, the less you really have.",
        `So −${frac(3, 4)} is smaller than −${frac(1, 4)}, even though 3 is bigger than 1. On a number line it sits further to the left.`,
      ],
      visual: GY.svg.numberLine(-1, 1, 0.25, [{ v: -0.75, label: "A" }, { v: -0.25, label: "B" }], 4),
    },
    lab: { type: "jumps", den: 4, start: -3, jump: 5, tryThis: [
      `Each step is one quarter. Start at −${frac(3, 4)} and jump by ${frac(5, 4)}. Where do you land?`,
      `Start at ${frac(1, 2)} and jump back by ${frac(3, 2)}. Are you above or below zero, and by how much?`,
      "Put the start slider at −5 and find a jump that lands exactly on 0. What do you notice about the two numbers?",
    ] },
  });

  GY.lesson("percentage", {
    why: {
      hook: "Is 18 marks ever better than 34 marks?",
      story: `Asha scores 18 out of 25. Binu scores 34 out of 50. Binu has many more marks, yet Asha did better: she got 72 out of every 100, and he got 68. Percentages put different totals on the same scale of 100, so they can be compared fairly.`,
      uses: [
        { icon: "🏏", who: "Cricket fans", how: "A batter's strike rate tells how many runs would come from 100 balls." },
        { icon: "🔋", who: "Phone users", how: "The battery shows 40% whether the battery inside is big or small." },
        { icon: "🏷️", who: "Shoppers", how: "They work out what '30% off' really takes off the price." },
      ],
      calculator: "A calculator can find 20% of 500. It cannot tell you 20% <i>of what</i>: the old price, the new price or the total bill. Choosing that is the real work.",
    },
    think: {
      q: "Shop A sells a ₹1,000 bag at 30% off. Shop B sells the same bag at 20% off and then 10% off the new price. Which is cheaper?",
      options: ["Both cost the same, since 20 + 10 = 30", "Shop B", "Shop A"],
      answer: 2,
      explain: "Shop A charges ₹700. Shop B charges ₹800 first, then takes 10% of ₹800 (₹80) off, giving ₹720.",
    },
    because: {
      title: "Why does 'multiply and divide by 100' work?",
      points: [
        "'Per cent' means for every hundred. So 20% of ₹350 means ₹20 out of every ₹100.",
        "First find 1%, which is one hundredth: 350 ÷ 100 = ₹3.50.",
        "20% is twenty of those: 20 × 3.50 = ₹70.",
      ],
    },
    lab: { type: "shop", mode: "discount", tryThis: [
      "Compare 10% off a ₹500 item with 5% off a ₹1,000 item. Which saves more rupees?",
      "Put the price at ₹800. Which discount makes you pay exactly ₹600?",
      "Set 50% off, then double the price tag. What happens to the amount you save?",
    ] },
  });

  GY.lesson("profit-loss", {
    why: {
      hook: "Can a shopkeeper add 20%, give 20% off, and still lose money?",
      story: `A shopkeeper buys a school bag for ₹500. He puts a price of ₹600 on it, which is 20% more. Then he offers 20% off. The bag now sells for ₹480, so he loses ₹20. The two 20s are taken from different amounts.`,
      uses: [
        { icon: "🥤", who: "Stall owners", how: "They add up what each glass costs to make before fixing its price." },
        { icon: "🌾", who: "Farmers", how: "They compare money from the harvest with money spent on seeds, water and work." },
        { icon: "🛒", who: "Smart buyers", how: "They check whether a big 'sale' price is really lower than the usual price." },
      ],
      calculator: "A calculator can subtract cost from selling price. It will not remember the hidden costs, like transport and packing, or spot that '20% up, 20% down' does not bring you back to the start.",
    },
    think: {
      q: "Tara buys lemons and sugar for ₹200, pays ₹50 for paper cups, and sells all the drinks for ₹300. What is her profit?",
      options: ["₹50", "₹100", "₹300"],
      answer: 0,
      explain: "Her total cost is ₹200 + ₹50 = ₹250. Profit is ₹300 − ₹250 = ₹50. Leaving out the cups would make her think she earned more than she did.",
    },
    because: {
      title: "Why is profit % worked out on the cost price?",
      points: [
        "Profit % asks: for every ₹100 you put in, how much extra came back?",
        "Buy for ₹50 and sell for ₹60: ₹10 extra on ₹50 is like ₹20 on ₹100, so 20%.",
        "Buy for ₹500 and sell for ₹510: also ₹10 extra, but only ₹2 on each ₹100, so 2%. The same rupees can be a great deal or a tiny one.",
      ],
    },
    lab: { type: "shop", mode: "profit", price: 400, sell: 500, tryThis: [
      "Buy for ₹400 and sell for ₹500. Then buy for ₹500 and sell for ₹400. Are the two percentages the same? Why not?",
      "Make a ₹200 profit with a cost of ₹400, then with a cost of ₹1,000. Which has the bigger profit %?",
      "Find a selling price that gives exactly 50% profit on a cost of ₹600.",
    ] },
  });

  GY.lesson("simple-interest", {
    why: {
      hook: "Is '2% only' always cheap?",
      story: `Someone offers to lend money at "only 2%". But if it is 2% every <i>month</i>, that is 24% in a year with simple interest. On ₹10,000 you would pay ₹2,400 extra for one year. A loan at 18% a year sounds bigger but costs ₹1,800.`,
      uses: [
        { icon: "🏦", who: "Banks", how: "They charge interest on money they lend and pay interest on money saved with them." },
        { icon: "🚜", who: "Farmers", how: "Before borrowing for seeds, they work out how much must be paid back after the harvest." },
        { icon: "👨‍👩‍👧", who: "Families", how: "They compare loan offers before buying a scooter or a fridge." },
      ],
      calculator: "A calculator can multiply P, R and T. It will not ask whether the rate is per month or per year, or whether the time is in months. Missing that changes the answer many times over.",
    },
    think: {
      q: "You need to borrow ₹10,000 for one year. Which offer costs the least interest (simple interest)?",
      options: ["2% per month", "18% per year", "₹200 every month"],
      answer: 1,
      explain: "2% a month is ₹200 a month, or ₹2,400 a year. The third offer is also ₹2,400 a year. 18% a year is only ₹1,800.",
    },
    because: {
      title: "Why is simple interest P × R × T ÷ 100?",
      points: [
        "At 5% a year, every ₹100 earns ₹5 in one year.",
        "₹2,000 is twenty hundreds, so it earns 20 × ₹5 = ₹100 each year. That is P × R ÷ 100.",
        "Simple interest is the same every year, so for 3 years it is 3 × ₹100 = ₹300. That brings in T.",
      ],
    },
    lab: { type: "shop", mode: "interest", price: 10000, rate: 5, years: 2, tryThis: [
      "Watch the Simple bar with ₹10,000 at 5%. How much does it grow for each extra year?",
      "Double the rate but halve the years. Does the simple amount stay the same?",
      "Find a rate and time that turn ₹10,000 into ₹20,000 with simple interest.",
    ] },
  });

  GY.lesson("compound-interest", {
    why: {
      hook: "Can your money earn money, and then that money earn more?",
      story: `Put ₹10,000 where it grows by 8% every year, and leave it alone. With simple interest, after 9 years you have ₹17,200. With compound interest, you have about ₹19,990, almost double. The extra comes from interest earning its own interest.`,
      uses: [
        { icon: "🐖", who: "Savers", how: "They see why money saved early has more time to grow." },
        { icon: "💳", who: "Borrowers", how: "Unpaid loans can grow faster and faster when interest is added to interest." },
        { icon: "🦠", who: "Scientists", how: "Things that grow by a share of their current size, like bacteria with enough food, follow the same kind of pattern." },
      ],
      calculator: "A calculator can do each year's multiplication. It cannot tell you whether an offer is simple or compound, how often interest is added, or which offer suits the number of years you have.",
    },
    think: {
      q: "For ₹10,000 saved for 5 years, which gives more money at the end?",
      options: ["12% simple interest each year", "Both give exactly the same", "10% compound interest each year"],
      answer: 2,
      explain: "12% simple gives ₹10,000 + 5 × ₹1,200 = ₹16,000. 10% compound gives about ₹16,105. The lower rate wins here because its interest also earns interest.",
    },
    because: {
      title: "Why does compound interest grow faster?",
      points: [
        "Start with ₹1,000 at 10%. Year 1 earns ₹100, so you have ₹1,100.",
        "Year 2 earns 10% of ₹1,100, which is ₹110. The extra ₹10 is interest on last year's ₹100.",
        "Each year you multiply a bigger amount by the same 1.1, so the jumps keep getting bigger: ₹100, ₹110, ₹121.",
      ],
    },
    lab: { type: "shop", mode: "interest", price: 10000, rate: 10, years: 1, tryThis: [
      "With 1 year, compare Simple and Compound. Now move to 2 years. Where does the difference come from?",
      "At 8%, find the first year when the compound amount reaches about double the start.",
      "Set 10% and slide the years to 20. Which bar runs away, and by how much?",
    ] },
  });

  GY.lesson("ratio", {
    why: {
      hook: "Why does a bigger jug of nimbu pani sometimes taste wrong?",
      story: `Your nimbu pani is perfect with 1 spoon of lemon juice for 4 spoons of water. For a party you add 10 more spoons of each. Now it is terribly sour: 11 lemon to 14 water. To keep the taste, you must multiply both amounts, not add the same to both.`,
      uses: [
        { icon: "🎨", who: "Painters", how: "They mix colours in a fixed ratio so that a second tin matches the first." },
        { icon: "🏗️", who: "Masons", how: "They mix cement and sand in a set ratio so the mortar is strong." },
        { icon: "📺", who: "Screen designers", how: "They keep width and height in the same ratio so pictures do not look stretched." },
      ],
      calculator: "A calculator does not know that a mixture must stay in the same ratio. You have to decide to multiply both parts, and to use the same units for both.",
    },
    think: {
      q: "A paint shade uses 2 cups of blue for 3 cups of white. You have 6 cups of blue. How much white keeps the same shade?",
      options: ["7 cups, because you added 4 to the blue", "9 cups, because the blue became 3 times as much", "4 cups"],
      answer: 1,
      explain: "Blue went from 2 to 6, which is 3 times. White must also be 3 times: 3 × 3 = 9 cups.",
    },
    because: {
      title: "Why can we multiply both parts of a ratio?",
      points: [
        "1 lemon to 4 water makes one glass with a certain taste.",
        "Make 3 such glasses and pour them into one jug. You have 3 lemon and 12 water.",
        "Mixing identical glasses cannot change the taste, so 3 : 12 is the same ratio as 1 : 4.",
      ],
    },
    lab: { type: "ratio", names: ["lemon juice (spoons)", "water (spoons)"], a: 2, b: 5, tryThis: [
      "Make 3 batches. How much water goes with 6 spoons of lemon?",
      "Find the number of batches that uses 25 spoons of water. How much lemon is that?",
      "Compare the difference between water and lemon at 1 batch and at 6 batches. Does the difference stay the same? Does the taste?",
    ] },
  });

  GY.lesson("proportion", {
    why: {
      hook: "How can you measure a tall tree without climbing it?",
      story: `On a sunny day, stand a 1 metre stick upright on flat ground and measure its shadow. Say it is 1.5 metres. If a tree's shadow at the same time is 9 metres, the tree is 6 metres tall. Height and shadow stay in the same ratio for both.`,
      uses: [
        { icon: "🗺️", who: "Map readers", how: "If 1 cm on the map stands for 10 km, they find real distances from map lengths." },
        { icon: "🏛️", who: "Model makers", how: "They shrink every length of a building by the same ratio." },
        { icon: "🍛", who: "Wedding cooks", how: "They scale a recipe for 5 people up to one for 200." },
      ],
      calculator: "A calculator cannot choose which numbers belong together. Put the shadow where the height should go and it will give a confident, wrong tree.",
    },
    think: {
      q: "A 2 m pole has a 3 m shadow. At the same time, a building has a 30 m shadow. How tall is the building?",
      options: ["45 m", "31 m", "20 m"],
      answer: 2,
      explain: "Each height is 2 parts for every 3 parts of shadow. 30 m is 10 lots of 3, so the height is 10 lots of 2 = 20 m. Here the shadow is longer than the object, so 45 m cannot be right.",
    },
    because: {
      title: "Why are the cross products equal?",
      points: [
        `A proportion says two fractions are equal, such as ${frac(2, 3)} = ${frac(8, 12)}.`,
        `Give both the same bottom number, 3 × 12 = 36. They become ${frac("2 × 12", 36)} and ${frac("8 × 3", 36)}.`,
        "Equal fractions with equal bottoms must have equal tops: 2 × 12 = 8 × 3 = 24.",
      ],
    },
    lab: { type: "ratio", names: ["stick height (m)", "shadow (m)"], a: 2, b: 3, tryThis: [
      "Make the height 8 m. How long is the shadow?",
      "A tree casts a 15 m shadow. Move the slider to find its height.",
      "At 2 batches and 4 batches, multiply the first height by the second shadow, and the first shadow by the second height. Compare.",
    ] },
  });

  GY.lesson("unitary-method", {
    why: {
      hook: "Is the bigger packet always the better deal?",
      story: `One shop sells 200 g of biscuits for ₹30 and 500 g of the same biscuits for ₹80. The big pack looks like the saver. But 100 g costs ₹15 in the small pack and ₹16 in the big one. Finding the price of one equal amount shows the truth.`,
      uses: [
        { icon: "🛒", who: "Shoppers", how: "They compare the price of 100 g or one litre across packet sizes." },
        { icon: "⛽", who: "Drivers", how: "They find how far one litre takes them, then plan the fuel for a longer trip." },
        { icon: "🧑‍🍳", who: "Caterers", how: "They work out food for one guest, then multiply by the number of guests." },
      ],
      calculator: "A calculator will divide price by weight or weight by price. You must know which one you asked for: a smaller number is good for 'rupees per 100 g' but bad for 'grams per rupee'.",
    },
    think: {
      q: "Pack A: 4 pens for ₹60. Pack B: 6 pens for ₹84. You want the lower price for one pen. Which do you pick?",
      options: ["Pack B", "Pack A, because ₹60 is less than ₹84", "Both cost the same per pen"],
      answer: 0,
      explain: "A pen costs 60 ÷ 4 = ₹15 in Pack A and 84 ÷ 6 = ₹14 in Pack B.",
    },
    because: {
      title: "Why find the value of one first?",
      points: [
        "If 3 notebooks cost ₹90 and all are the same, each takes an equal share of the money: 90 ÷ 3 = ₹30.",
        "Once you know one, any number is just that many copies of it: 7 notebooks cost 7 × 30 = ₹210.",
        "'One' is a stepping stone that connects any two quantities.",
      ],
    },
    lab: { type: "ratio", names: ["notebooks", "money (each dot is ₹10)"], a: 1, b: 3, tryThis: [
      "One batch shows the value of one notebook. What does it cost?",
      "Move to 5 batches. Count the money dots. What do 5 notebooks cost?",
      "You have ₹120. How many notebooks can you buy?",
    ] },
  });

  GY.lesson("direct-inverse", {
    why: {
      hook: "If 1 pot of rice takes 20 minutes, do 3 pots take 60?",
      story: `Not if you have three stoves: all three pots can be ready in the same 20 minutes. But if 2 painters need 6 days for a wall, 4 painters working just as fast need only 3. Before any sum, you must ask how one quantity really changes when the other does.`,
      uses: [
        { icon: "👷", who: "Site managers", how: "They estimate how many workers are needed to finish on time." },
        { icon: "🚰", who: "Plumbers", how: "More equal taps fill a tank in less time." },
        { icon: "🚌", who: "Trip planners", how: "More friends sharing one hired bus means less money from each." },
      ],
      calculator: "This is the classic thing a calculator cannot do: decide whether to multiply or divide. It cannot know that more painters means fewer days, or that some things do not change at all.",
    },
    think: {
      q: "One towel dries in the sun in 2 hours. How long do 5 such towels take, spread out side by side in the same sun?",
      options: ["10 hours", "About 2 hours", "24 minutes"],
      answer: 1,
      explain: "Each towel gets its own sunshine, so they dry at the same time. This is neither direct nor inverse variation. Always check the story first.",
    },
    because: {
      title: "Why does x × y stay the same in inverse variation?",
      points: [
        "4 painters take 6 days. That is 4 × 6 = 24 days of one-person work.",
        "The wall does not change, so it always needs 24 painter-days.",
        "With 8 painters: 24 ÷ 8 = 3 days. In direct variation, like buying pens, it is the cost of one (y ÷ x) that stays the same.",
      ],
    },
    lab: { type: "workers", workers: 4, total: 24, tryThis: [
      "Note the days for 2 painters. Double the painters. What happens to the days?",
      "Find every painter count that gives a whole number of days.",
      "Go from 1 to 2 painters, then from 11 to 12. Which extra painter saves more time?",
    ] },
  });

  GY.lesson("speed-distance", {
    why: {
      hook: "How far away was that lightning?",
      story: `You see lightning almost at once, but sound travels much more slowly, about 1 kilometre every 3 seconds. Count the seconds until the thunder. If you count 6, the lightning was about 2 kilometres away. Speed and time together give you distance, with no measuring tape.`,
      uses: [
        { icon: "🚆", who: "Railway planners", how: "They work out arrival times so that trains do not need the same track at once." },
        { icon: "🚑", who: "Ambulance teams", how: "They estimate which route will reach a patient soonest." },
        { icon: "🚀", who: "Space scientists", how: "They predict where a spacecraft will be at a particular time." },
      ],
      calculator: "A calculator cannot tell you that the time is in minutes while the speed is in km per hour. It also cannot warn you that the average of two speeds is often not your average speed.",
    },
    think: {
      q: "A car goes 120 km to a town at 60 km/h and comes back at 40 km/h. What is its average speed for the whole trip?",
      options: ["50 km/h", "100 km/h", "48 km/h"],
      answer: 2,
      explain: "Going takes 2 hours and returning takes 3 hours. That is 240 km in 5 hours = 48 km/h. It is below 50 because the car spends longer at the slower speed.",
    },
    because: {
      title: "Why is distance = speed × time?",
      points: [
        "A speed of 40 km/h means 40 km is covered in each hour at that steady pace.",
        "In 3 hours you get three of those: 40 + 40 + 40 = 120 km. That is 40 × 3.",
        "Undo it to find the others: 120 ÷ 3 gives the speed, and 120 ÷ 40 gives the time.",
      ],
    },
    lab: { type: "speed", speed: 40, time: 3, tryThis: [
      "Find two other speed and time pairs that also cover 120 km.",
      "Double the speed and halve the time. What happens to the distance?",
      "A town is 300 km away and you have 5 hours. What steady speed do you need?",
    ] },
  });

  GY.mission({
    id: "frac-diya-stall", title: "The Diwali diya stall", icon: "🪔",
    blurb: "Buy plain diyas, paint them, price them and find out whether your stall really earned what you hoped.",
    grades: [7, 8], skills: ["unitary-method", "profit-loss", "percentage"],
    scenes: [
      { text: "You and Anaya are setting up a diya stall. A potter sells plain diyas at 20 for ₹100. You want 60 diyas.", q: "How much will the 60 plain diyas cost?", options: ["₹300", "₹600", "₹160"], answer: 0, explain: "60 is three lots of 20, so the cost is 3 × ₹100 = ₹300." },
      { text: "You pay the potter ₹300. Then you spend ₹120 on paint for all 60 diyas.", q: "What does one finished diya cost you?", options: ["₹5", "₹2", "₹7"], answer: 2, explain: "Total cost is ₹300 + ₹120 = ₹420. One diya costs 420 ÷ 60 = ₹7." },
      { text: "Each diya costs you ₹7. Anaya wants a profit of at least 50% on the cost.", q: "What is the lowest selling price per diya that does this?", options: ["₹7.50", "₹10.50", "₹57"], answer: 1, explain: "50% of ₹7 is ₹3.50. The price must be at least ₹7 + ₹3.50 = ₹10.50." },
      { text: "You put a price of ₹12 on each diya and offer 10% off. The lowest price you wanted was ₹10.50.", q: "Does the offer price still reach your goal?", options: ["No, it falls to ₹2", "No, it falls to ₹10", "Yes, it is ₹10.80"], answer: 2, explain: "10% of ₹12 is ₹1.20, so the price is ₹10.80. That is above ₹10.50." },
      { text: "You sell 50 diyas at ₹10.80 each. Late at night, you sell the last 10 at half of the ₹12 price. Your total cost was ₹420.", q: "Did the stall as a whole make 50% profit?", options: ["No, the profit is ₹180, which is less than half of ₹420", "Yes, because most diyas sold above ₹10.50", "No, the stall made a loss"], answer: 0, explain: "Sales are 50 × ₹10.80 + 10 × ₹6 = ₹540 + ₹60 = ₹600. Profit is ₹180, about 43%. For 50% you needed ₹210." },
    ],
  });

  GY.mission({
    id: "frac-kheer", title: "Kheer for a full house", icon: "🥣",
    blurb: "Nani's kheer recipe is for 4 people, but 12 are coming. Get the milk and the bowls right.",
    grades: [6, 7], skills: ["fraction-multiply", "fraction-add", "fraction-divide"],
    scenes: [
      { text: `Nani's kheer for 4 people needs ${frac(3, 4)} litre of milk. Today 12 people are coming to eat.`, q: "How much milk do you need?", options: [`${frac(3, 4)} litre`, `2${frac(1, 4)} litres`, "9 litres"], answer: 1, explain: `12 people is 3 times 4 people. 3 × ${frac(3, 4)} = ${frac(9, 4)} = 2${frac(1, 4)} litres.` },
      { text: `You need 2${frac(1, 4)} litres. In the fridge there are 1${frac(1, 2)} litres.`, q: "How much more milk do you need?", options: [`${frac(3, 4)} litre`, `1${frac(1, 4)} litres`, `${frac(1, 4)} litre`], answer: 0, explain: `${frac(9, 4)} − ${frac(6, 4)} = ${frac(3, 4)} litre.` },
      { text: `You are short by ${frac(3, 4)} litre. The shop sells milk only in ${frac(1, 2)} litre packets.`, q: "How many packets should you buy?", options: ["1", "3", "2"], answer: 2, explain: `1 packet gives only ${frac(1, 2)} litre, which is too little. 2 packets give 1 litre, leaving ${frac(1, 4)} litre spare.` },
      { text: `The kheer boils and thickens. You end up with 1${frac(1, 2)} litres of kheer. Each bowl holds ${frac(1, 8)} litre.`, q: "How many full bowls can you fill?", options: ["8", "12", "16"], answer: 1, explain: `${frac(3, 2)} ÷ ${frac(1, 8)} = ${frac(3, 2)} × 8 = 12. Exactly one bowl each.` },
      { text: `Just as you finish, 2 more cousins arrive. Now the 1${frac(1, 2)} litres must be shared equally by 14 people.`, q: "How much kheer does each person get?", options: [`${frac(3, 28)} litre`, `${frac(1, 8)} litre`, `${frac(1, 14)} litre`], answer: 0, explain: `${frac(3, 2)} ÷ 14 = ${frac(3, 28)} litre. That is a little less than ${frac(1, 8)} litre, so everyone gets a slightly smaller bowl.` },
    ],
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
