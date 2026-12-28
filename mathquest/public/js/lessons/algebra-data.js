/* "Why?" lessons and missions for algebra, data and measurement. */
(function (root) {
  const GY = root.GY;
  const { wrap, txt } = GY.svg;
  const line = (x1, y1, x2, y2, cls = "ink") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const box = (x, y, w, h, cls) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}"/>`;

  GY.lesson("algebra-expressions", {
    why: {
      hook: "How can a game add up your score when nobody knows yet how many coins you will collect?",
      story: "You are making a game where each coin gives 10 points and each star gives 50. You cannot know how many coins a player will grab. So you write one rule, 10c + 50s, and the game uses it for every player. The letters hold the places for numbers that arrive later.",
      uses: [
        { icon: "🎮", who: "Game makers", how: "They write score rules with letters, so one line of code works for every player." },
        { icon: "🧵", who: "Tailors", how: "If each school shirt needs m metres of cloth, 40 shirts need 40m metres, whatever the size turns out to be." },
        { icon: "🍱", who: "Tiffin services", how: "A monthly bill can be 70d + 100: ₹70 for each day d, plus a ₹100 delivery charge." },
      ],
      calculator: "A calculator works only after you give it numbers. It cannot look at your game or your tiffin bill and invent the rule, or decide what each letter should stand for.",
    },
    think: {
      q: "A cycle stand charges ₹20 to enter and then ₹5 for every hour. You want one rule that works for any number of hours h. Which is it?",
      options: ["25h", "20h + 5", "20 + 5h", "20 + 5 + h"],
      answer: 2,
      explain: "The ₹20 is paid only once. The ₹5 repeats every hour, so it is multiplied by h.",
    },
    because: {
      title: "Why can we add 3x + 4x, but not 3x + 4?",
      points: [
        "3x means three boxes, and every box holds the same number x.",
        "Three boxes and four more boxes make seven boxes, whatever is inside: 3x + 4x = 7x.",
        "The 4 in 3x + 4 is four loose ones, not four boxes. If x is 10, then 3x + 4 is 34, but 7x is 70.",
      ],
      visual: wrap(300, 70, [0, 1, 2].map((i) => box(10 + i * 40, 20, 34, 34, "fill") + txt(27 + i * 40, 66, "x")).join("") + txt(148, 42, "+") + [0, 1, 2, 3].map((i) => `<circle cx="${175 + i * 22}" cy="37" r="8" class="accent"/>`).join(""), "three boxes and four loose ones"),
    },
    lab: {
      type: "pattern", start: 4, step: 3, label: "Squares in a row",
      tryThis: [
        "Matchstick squares joined in a row: 1 square needs 4 sticks. Slide to 2, 3 and 4. How many new sticks does each extra square need?",
        "Guess the sticks for 10 squares before you slide there. Is it the same as 3 × 10 + 1?",
        "The slider stops at 30. Use your rule 3n + 1 to find the sticks for 100 squares.",
      ],
    },
  });

  GY.lesson("substitution", {
    why: {
      hook: "How does one formula tell the distance for a bus, a cycle and a snail?",
      story: "A formula is a rule with empty seats. Distance = speed × time has a seat for the speed and a seat for the time. Put in 40 km/h and 3 hours and it answers 120 km. Put in other numbers and the same rule answers a new question.",
      uses: [
        { icon: "🚆", who: "Travel apps", how: "They put your distance and speed into a rule to estimate when you will arrive." },
        { icon: "💡", who: "Electricity billing", how: "The units you used are put into the price rule to work out your bill." },
        { icon: "📋", who: "Spreadsheet users", how: "A shopkeeper writes one formula and it is filled in with each item's price and quantity." },
      ],
      calculator: "A calculator can multiply 40 by 3. It does not know which formula fits your question, or which number belongs in which seat.",
    },
    think: {
      q: "A taxi fare is 50 + 12k rupees for k kilometres. Ravi travels 5 km and says the fare is (50 + 12) × 5 = ₹310. What should he do?",
      options: ["Put 5 in place of k only: 50 + 12 × 5 = ₹110", "Keep ₹310, because everything gets multiplied by 5", "Add all the numbers: 50 + 12 + 5 = ₹67"],
      answer: 0,
      explain: "Only the ₹12 is charged for each kilometre. The ₹50 is paid once, so 5 takes the seat of k and nothing else.",
    },
    because: {
      title: "Why do we multiply before adding in 50 + 12k?",
      points: [
        "12k is short for k lots of 12: one lot for each kilometre.",
        "For 5 km that is 12 + 12 + 12 + 12 + 12 = 60.",
        "The 50 is a single starting charge, so it is added just once: 50 + 60 = 110.",
      ],
    },
    lab: {
      type: "speed", speed: 40, time: 3,
      tryThis: [
        "Keep the speed at 40 and double the time from 3 to 6 hours. What happens to the distance?",
        "Find three different pairs of speed and time that each give 240 km.",
        "Which goes farther: 60 km/h for 2 hours or 30 km/h for 5 hours? Guess first, then test.",
      ],
    },
  });

  GY.lesson("linear-equations", {
    why: {
      hook: "Can you find a number that nobody has told you?",
      story: "Your cousin buys 3 identical kites and a ₹40 roll of string, and pays ₹100. She forgot the price of one kite. You can still find it: 3x + 40 = 100. An equation is a way of writing down what you do know, so that it leads you to what you do not.",
      uses: [
        { icon: "📱", who: "App makers", how: "They work out how many users must buy a ₹50 upgrade to cover their costs." },
        { icon: "👩‍🍳", who: "Caterers", how: "From a fixed budget and the cost per plate, they find how many guests can be fed." },
        { icon: "🏺", who: "Potters and craft sellers", how: "They find how many diyas to sell to earn back the cost of clay and paint and reach a target." },
      ],
      calculator: "A calculator cannot read a story and turn it into an equation. It cannot decide what x stands for, or notice that a kite price of −₹20 makes no sense.",
    },
    think: {
      q: "Asha has ₹90 in her piggy bank and adds the same amount every week. After 6 weeks she has ₹240. Which equation finds the weekly amount w?",
      options: ["90w + 6 = 240", "6w + 90 = 240", "6w = 240 + 90", "w + 6 + 90 = 240"],
      answer: 1,
      explain: "She adds w six times, which is 6w, on top of the ₹90 already there. Solving gives w = 25.",
    },
    because: {
      title: "Why must we do the same to both sides?",
      points: [
        "The = sign says both sides weigh exactly the same, like a level balance.",
        "Take something from only one side and that side gets lighter, so the = is no longer true.",
        "Take the same from both sides and it stays level. You now have a simpler true sentence about the same x.",
        "Keep going until x sits alone. Whatever balances it is the answer.",
      ],
    },
    lab: {
      type: "balance", a: 3, b: 4, x: 5,
      tryThis: [
        "Press “Take 1 from left only” once and watch the scale. Then press “Start again”.",
        "Press “Share both sides equally” while the loose weights are still there. Why does nothing happen? What must you clear first?",
        "Get one x alone: use “Take 1 from both sides” until no loose weights are left on the left, then share. Check that 3 × your answer + 4 = 19.",
      ],
    },
  });

  GY.lesson("inequalities", {
    why: {
      hook: "What if the answer to a question is not one number, but many?",
      story: "A small lift says: not more than 400 kg. It does not ask for exactly 400 kg. A load of 150 kg is fine, 399 kg is fine, and 401 kg is not. Limits like “at most” and “at least” are written with inequalities.",
      uses: [
        { icon: "🌉", who: "Bridge engineers", how: "They set the greatest load a bridge is allowed to carry." },
        { icon: "🎢", who: "Ride operators", how: "A ride may allow only children whose height is at least a marked line." },
        { icon: "👛", who: "Anyone with a budget", how: "With ₹500 for snacks, the total spent must be less than or equal to ₹500." },
      ],
      calculator: "A calculator gives one result for one sum. It cannot tell you that a whole range of choices works, or whether the limit itself is allowed.",
    },
    think: {
      q: "You have ₹100. Samosas cost ₹15 each. Which sentence shows how many samosas s you can buy?",
      options: ["15s ≥ 100", "15s = 100", "15s ≤ 100"],
      answer: 2,
      explain: "You may spend up to ₹100 but no more. So s can be 0, 1, 2, 3, 4, 5 or 6. Seven samosas would cost ₹105.",
    },
    because: {
      title: "Why does the sign flip when we multiply by a negative number?",
      points: [
        "2 is less than 5, so 2 sits to the left of 5 on the number line.",
        "Multiplying by −1 sends each number to the opposite side of zero: 2 goes to −2 and 5 goes to −5.",
        "Now −5 is farther left than −2, so −2 > −5. The order has swapped, like a mirror image.",
      ],
      visual: GY.svg.numberLine(-6, 6, 1, [{ v: -5, label: "−5" }, { v: -2, label: "−2" }, { v: 2, label: "2" }, { v: 5, label: "5" }]),
    },
    lab: {
      type: "area", w: 5, h: 3,
      tryThis: [
        "You have at most 20 m of fence. Keep the breadth at 3 m. What is the longest length you can use?",
        "Find three more gardens with a fence of 20 m or less. Is there only one right answer?",
        "Among gardens that need exactly 20 m of fence, hunt for the one with the biggest area.",
      ],
    },
  });

  GY.lesson("identities", {
    why: {
      hook: "Can you work out 103 × 97 in your head, faster than a friend can type it?",
      story: "103 is 100 + 3 and 97 is 100 − 3. A pattern called an identity says the product is 100² − 3². That is 10000 − 9 = 9991. The same pattern works for every such pair, because it is true for all numbers.",
      uses: [
        { icon: "🧠", who: "Quick mental calculators", how: "They turn 52² into 2500 + 200 + 4 = 2704." },
        { icon: "🏗️", who: "Designers", how: "They work out the new area when a square room or tile is made a bit longer on each side." },
        { icon: "💻", who: "Programmers", how: "They replace a long calculation with a shorter one that always gives the same result." },
      ],
      calculator: "A calculator can check one pair of numbers at a time. It cannot show that a pattern is true for every number, or spot the shortcut hiding in a problem.",
    },
    think: {
      q: "A square park of side 20 m is made 2 m longer and 2 m wider. Ali says the area grows by 2 × 2 = 4 m². What is the real increase?",
      options: ["4 m²", "84 m²", "80 m²", "44 m²"],
      answer: 1,
      explain: "22² − 20² = 484 − 400 = 84. There are two strips of 20 × 2 = 40 m² each, and a 4 m² corner.",
    },
    because: {
      title: "Why is (a + b)² more than a² + b²?",
      points: [
        "(a + b)² is the area of a big square whose side is a + b.",
        "Cut it along the joins: you get a square a × a and a square b × b.",
        "Two rectangles, each a × b, are left over. So (a + b)² = a² + 2ab + b².",
      ],
    },
    lab: {
      type: "identity", a: 6, b: 3,
      tryThis: [
        "Make a = 10 and b = 3. Read off 13² from the four pieces.",
        "Make a and b both 5. What do you notice about the four pieces?",
        "Keep a = 8 and raise b one step at a time. Which pieces grow, and which stays the same?",
      ],
    },
  });

  GY.lesson("factorisation", {
    why: {
      hook: "Why is it easy to multiply two numbers but hard to work backwards?",
      story: "Multiply 13 × 17 and you get 221 quickly. But if someone gives you only 221, you have to hunt for the two numbers. With numbers hundreds of digits long, that hunt is so hard that a widely used method of locking online messages, called RSA, depends on it.",
      uses: [
        { icon: "🔐", who: "Security experts", how: "They build locks for data around the difficulty of factorising very large numbers." },
        { icon: "🎁", who: "Event planners", how: "To pack 24 pens and 36 pencils into identical kits, they find the common factor: 12 kits." },
        { icon: "🧱", who: "Tile layers", how: "They find which rows and columns will use every tile with no gap." },
      ],
      calculator: "A basic calculator multiplies at once but has no button that shows how an expression splits into factors. You have to see what the parts share.",
    },
    think: {
      q: "You have 18 mango and 30 orange toffees. Every packet must be the same, with nothing left over, and you want as many packets as possible. How many?",
      options: ["6 packets", "3 packets", "48 packets", "2 packets"],
      answer: 0,
      explain: "6 is the biggest number that divides both 18 and 30. In algebra style: 18 + 30 = 6(3 + 5).",
    },
    because: {
      title: "Why can we take out a common factor?",
      points: [
        "6x + 9 means six boxes of x and nine loose ones.",
        "Both can be shared into 3 equal groups: each group gets 2 boxes and 3 ones.",
        "Three equal groups of (2x + 3) is 3(2x + 3). Nothing was added or lost, only rearranged.",
      ],
    },
    lab: {
      type: "array", n: 24, r: 4, max: 48,
      tryThis: [
        "Arrange 24 laddoos in every number of rows that leaves no gap. How many ways did you find?",
        "Try 12 laddoos, then 18. What is the biggest number of rows that works for both?",
        "That number of rows lets you write 12 + 18 as 6 × (2 + 3). Find one for 16 + 24.",
      ],
    },
  });

  GY.lesson("sets", {
    why: {
      hook: "If 4 friends like cricket and 3 like chess, why might there be fewer than 7 friends?",
      story: "Someone who likes both gets counted twice if you just add. A coach who orders one snack box for each name on two team lists may order too many. Sets help you sort people into groups and count each person only once.",
      uses: [
        { icon: "🔍", who: "Search tools", how: "Searching for “red” and “cotton” shows only the items that belong to both groups." },
        { icon: "🏫", who: "Teachers", how: "They find who joined the music club, the art club, both or neither." },
        { icon: "🩸", who: "Blood banks", how: "Blood groups are sorted by which markers, A, B or both, are present or absent." },
      ],
      calculator: "A calculator adds 4 and 3 to get 7. It has no idea that some names are on both lists. Only you can check who overlaps.",
    },
    think: {
      q: "In a group, 10 children play kho-kho, 8 play kabaddi and 3 of them play both. How many play at least one of the two?",
      options: ["18", "21", "15"],
      answer: 2,
      explain: "10 + 8 = 18 counts the 3 children who play both twice. Subtract them once: 18 − 3 = 15.",
    },
    because: {
      title: "Why do we subtract the overlap?",
      points: [
        "Counting set A counts everyone in A, including those in the middle.",
        "Counting set B counts the middle people a second time.",
        "Taking away the middle once leaves every person counted exactly once.",
      ],
      visual: wrap(260, 130, `<circle cx="100" cy="65" r="55" class="soft" opacity=".6"/><circle cx="160" cy="65" r="55" class="soft" opacity=".6"/>` + txt(70, 70, "once") + txt(130, 70, "twice") + txt(190, 70, "once"), "two overlapping circles"),
    },
    lab: {
      type: "sets", names: ["Cricket", "Chess"],
      tryThis: [
        "Tap names until 3 children are in Cricket only and 2 are in Chess only. What does “Either” show?",
        "Now move one child into “Both”. Count the Cricket circle and the Chess circle. Why is their total more than “Either”?",
        "Can you make “Both” 2, “Neither” 1 and “Either” 5?",
      ],
    },
  });

  GY.lesson("pictograph-bar", {
    why: {
      hook: "Why draw a picture of numbers when you already have the numbers?",
      story: "Your class votes for a trip: 14 for the zoo, 9 for the museum, 17 for the fort and 6 for the lake. In a long list of votes, the winner hides. Draw four bars and you can see it at a glance.",
      uses: [
        { icon: "🏏", who: "Cricket broadcasters", how: "Bars of runs in each over show when the scoring was fast or slow." },
        { icon: "🛒", who: "Shop owners", how: "A chart of sales shows which items to stock more of." },
        { icon: "💧", who: "Housing societies", how: "Bars of monthly water use show which month needs attention." },
      ],
      calculator: "A calculator can total the votes. It cannot choose what to compare, draw a fair picture, or notice when a graph is trying to fool you.",
    },
    think: {
      q: "A poster shows two bars: Juice A sold 102 bottles and Juice B sold 98. The scale starts at 96, so A looks three times as tall. What is true?",
      options: ["A sold three times as much as B", "A sold only 4 more bottles than B", "B sold more than A"],
      answer: 1,
      explain: "A scale that does not start at zero stretches small gaps. Read the numbers: 102 − 98 = 4.",
    },
    because: {
      title: "Why should a bar graph start at zero?",
      points: [
        "We compare bars by their height, almost without reading the numbers.",
        "From zero, a bar twice as tall really means twice as much.",
        "Cut off the bottom and the heights no longer match the amounts.",
      ],
    },
    lab: {
      type: "data", labels: ["Zoo", "Museum", "Fort", "Lake"], values: [14, 9, 17, 6], max: 20,
      tryThis: [
        "Make the Lake win the vote with as few extra votes as you can.",
        "Make the Zoo bar exactly twice as tall as the Museum bar.",
        "Set all four bars equal to 5, then to 20. Why does the picture look the same? Read the numbers on top.",
      ],
    },
  });

  GY.lesson("line-graphs", {
    why: {
      hook: "How can a few dots show that a fever is going away?",
      story: "Meera has a fever, and her temperature is noted every few hours. One reading says how she is at that moment. Join the readings with a line and you see the direction: climbing, steady or coming down.",
      uses: [
        { icon: "🩺", who: "Doctors and nurses", how: "A temperature chart shows whether a patient is getting better." },
        { icon: "🌦️", who: "Weather scientists", how: "They plot temperature over time to see how it changes." },
        { icon: "🌱", who: "Gardeners and students", how: "Plotting a plant's height each week shows when it grew fastest." },
      ],
      calculator: "A calculator can subtract two readings. It cannot show you the whole trend, or judge whether a guess about tomorrow is sensible.",
    },
    think: {
      q: "A plant was 4 cm in week 1, 7 cm in week 2, 12 cm in week 3 and 13 cm in week 4. When did it grow fastest?",
      options: ["Week 3 to week 4, because 13 is the biggest number", "Week 1 to week 2", "Week 2 to week 3"],
      answer: 2,
      explain: "Look at the rise, not the height: 3 cm, then 5 cm, then 1 cm. The steepest part of the line is weeks 2 to 3.",
    },
    because: {
      title: "Why does a steeper line mean faster change?",
      points: [
        "Going right along the graph means time is passing.",
        "Going up means the amount is increasing.",
        "A steep part rises a lot in the same stretch of time, so the change there is faster.",
      ],
      visual: wrap(260, 130, line(20, 115, 250, 115) + line(20, 10, 20, 115) + line(20, 100, 90, 82, "accent") + line(90, 82, 160, 26, "accent") + line(160, 26, 230, 20, "accent") + txt(108, 48, "steep") + txt(196, 40, "gentle"), "line graph with a steep part"),
    },
    lab: {
      type: "data", line: true, labels: ["6am", "9am", "12pm", "3pm", "6pm", "9pm"], values: [22, 26, 31, 34, 29, 25], max: 45,
      tryThis: [
        "These are temperatures in °C. Between which two times does it climb most steeply?",
        "Change the readings so the line only goes up all day.",
        "Make a day where it gets hottest at 12pm and then falls. How does the shape show it?",
      ],
    },
  });

  GY.lesson("mean-median-mode", {
    why: {
      hook: "Can one number stand for a whole list of numbers?",
      story: "Two batters each played five matches, and you must pick one for the final. Ten scores are a lot to hold in your head. A mean, median or mode sums up each list in one number, but each tells the story in a different way.",
      uses: [
        { icon: "🏏", who: "Cricket selectors", how: "A batting average helps compare players across many innings." },
        { icon: "👟", who: "Shoe sellers", how: "The mode, the size sold most often, tells them what to order more of." },
        { icon: "🏘️", who: "Planners", how: "A median income is not pulled far by a few very rich families." },
      ],
      calculator: "A calculator can add and divide. It cannot decide whether the mean, median or mode answers your question fairly.",
    },
    think: {
      q: "Five friends get pocket money of ₹50, ₹60, ₹60, ₹70 and ₹510. Which number best shows what a typical friend gets?",
      options: ["The median, ₹60", "The mean, ₹150", "The biggest, ₹510"],
      answer: 0,
      explain: "The total is ₹750, so the mean is ₹150, yet four of the five get far less. One large value pulls the mean. The median stays with the group.",
    },
    because: {
      title: "Why is the mean called a fair share?",
      points: [
        "Put all the amounts into one pile: that is adding them up.",
        "Share the pile equally: that is dividing by how many there are.",
        "So 2, 4 and 9 laddoos make 15, and three equal plates get 5 each.",
      ],
    },
    lab: {
      type: "data", labels: ["M1", "M2", "M3", "M4", "M5"], values: [4, 6, 5, 7, 8], max: 20,
      tryThis: [
        "These are runs in five matches. Raise M5 from 8 to 18. Which moves more, the mean or the median?",
        "Make all five bars 6. What happens to the mean, median and mode?",
        "Can you make a list where the mode is 2 but the mean is bigger than 8?",
      ],
    },
  });

  GY.lesson("probability", {
    why: {
      hook: "If nobody can know the future, what does “70% chance of rain” mean?",
      story: "You must decide whether to carry an umbrella. No one can promise rain or a dry day. But weather forecasters can say how likely rain is, and that helps you choose. Probability is a way to measure “maybe”.",
      uses: [
        { icon: "🌧️", who: "Weather forecasters", how: "They give the chance of rain so people can plan." },
        { icon: "🎲", who: "Game designers", how: "They decide how often a rare prize should appear." },
        { icon: "🧪", who: "Medicine researchers", how: "They check whether an improvement could easily have happened just by luck." },
      ],
      calculator: "A calculator can turn 3 out of 4 into 75%. It cannot tell you whether the outcomes are equally likely, or whether the risk is worth taking.",
    },
    think: {
      q: "A fair coin has landed heads 5 times in a row. What is the chance of heads on the next toss?",
      options: ["Very small, because tails is due", "1/2, the same as before", "Very big, because heads is on a winning run"],
      answer: 1,
      explain: "A coin has no memory. Each toss of a fair coin still has a 1 in 2 chance of heads.",
    },
    because: {
      title: "Why is the chance “wanted outcomes over all outcomes”?",
      points: [
        "In a well-mixed bag, every ball is equally likely to be picked.",
        "With 3 red balls and 1 blue, there are 4 equally likely picks, and 3 of them are red.",
        "So red should come about 3 times out of 4 over many draws, though a few draws can look quite different.",
      ],
    },
    lab: {
      type: "chance", red: 3, blue: 1,
      tryThis: [
        "Press “Draw 10 times” once. Is red exactly 75%? Then keep pressing “Draw 100 times” and watch the percentage.",
        "Make the chance of red exactly one half. Can you do it in more than one way?",
        "Make red impossible. Then make it very likely but not certain.",
      ],
    },
  });

  GY.lesson("length-units", {
    why: {
      hook: "Can a mix-up over units really lose a spacecraft?",
      story: "Yes. In 1999 NASA lost the Mars Climate Orbiter. One team's software gave thruster data in one system of units, and another team read it as a different system. The numbers looked fine, but they meant the wrong amounts.",
      uses: [
        { icon: "🪚", who: "Carpenters", how: "A shelf measured in centimetres must be cut correctly from a plank sold in metres." },
        { icon: "👗", who: "Tailors", how: "They add up small lengths in centimetres to know how many metres of cloth to buy." },
        { icon: "🗺️", who: "Trekkers", how: "They turn metres of trail into kilometres to plan the day." },
      ],
      calculator: "A calculator sees only numbers. It will happily add 2 metres to 30 centimetres and say 32, which is neither metres nor centimetres.",
    },
    think: {
      q: "You need a ribbon to go once around a gift: 85 cm. The shop sells it by the metre. Which length is enough, with the least waste?",
      options: ["85 m", "0.5 m", "1 m"],
      answer: 2,
      explain: "85 cm is 0.85 m. Half a metre is only 50 cm, and 85 m is a hundred times too long.",
    },
    because: {
      title: "Why does changing to a smaller unit give a bigger number?",
      points: [
        "A metre is made of 100 centimetres.",
        "Measure the same rope with a smaller unit and you need more of them.",
        "So metres to centimetres means × 100, and centimetres to metres means ÷ 100. The rope itself does not change.",
      ],
    },
    lab: {
      type: "units",
      tryThis: [
        "Set exactly 1 m. How many millimetres is that?",
        "Find your own height on the slider. Read it in metres.",
        "Set 250 cm. Then halve it. What do you get in metres?",
      ],
    },
  });

  GY.lesson("weight-capacity", {
    why: {
      hook: "Will the juice you bought really be enough for everyone at your party?",
      story: "You expect 12 friends and want each to get a 250 mL glass. The shop sells juice in 1 litre packs. You need 12 × 250 = 3000 mL, which is 3 packs. Changing between small and big units stops you buying far too little or too much.",
      uses: [
        { icon: "👩‍🍳", who: "Cooks", how: "They turn a recipe for 4 people into the kilograms needed for 100." },
        { icon: "💊", who: "Pharmacists and nurses", how: "Medicine amounts are measured carefully, often in milligrams or millilitres." },
        { icon: "🚚", who: "Delivery drivers", how: "They check that the total weight of the parcels is within what the vehicle may carry." },
      ],
      calculator: "A calculator cannot tell grams from kilograms, or see that an answer of 3000 kg of juice for a party is silly.",
    },
    think: {
      q: "Which is the better buy for the same rice: 500 g for ₹40, or 2 kg for ₹140? You will use all of it.",
      options: ["The 2 kg bag", "The 500 g bag, because ₹40 is less than ₹140", "Both cost the same per kilogram"],
      answer: 0,
      explain: "500 g for ₹40 is ₹80 per kg. 2 kg for ₹140 is ₹70 per kg.",
    },
    because: {
      title: "Why is 1 kg equal to 1000 g?",
      points: [
        "“Kilo” means a thousand, so a kilogram is a thousand grams.",
        "“Milli” means a thousandth, so 1000 milligrams make a gram and 1000 millilitres make a litre.",
        "Because the steps are powers of ten, converting only shifts the digits.",
      ],
    },
    lab: {
      type: "units", kind: "weight",
      tryThis: [
        "Set half a kilogram. How many grams is it?",
        "Four equal packets weigh 3 kg together. Set the weight of one packet.",
        "Start at 1250 g and add until you reach 2 kg. How much did you add?",
      ],
    },
  });

  GY.lesson("time", {
    why: {
      hook: "Why can't you subtract clock times like ordinary numbers?",
      story: "A train leaves at 9:50 and arrives at 11:10. Subtract 950 from 1110 and you get 160, but the trip is not 160 minutes. It is 80 minutes. Clocks count in sixties, not hundreds.",
      uses: [
        { icon: "🚉", who: "Railway planners", how: "Indian Railways timetables use the 24-hour clock, so morning and evening cannot be confused." },
        { icon: "📺", who: "Broadcasters", how: "They fit programmes and breaks into exact slots." },
        { icon: "🌏", who: "Families calling abroad", how: "They work out what time it is in another country before ringing." },
      ],
      calculator: "An ordinary calculator works in tens and hundreds. It does not know that an hour has 60 minutes, or when you need to leave home.",
    },
    think: {
      q: "School starts at 8:00. You need 25 minutes to get ready, then 20 minutes to travel. What is the latest time to wake up?",
      options: ["7:55", "7:15", "7:35", "8:45"],
      answer: 1,
      explain: "Work backwards: 25 + 20 = 45 minutes before 8:00 is 7:15.",
    },
    because: {
      title: "Why do we regroup in 60s?",
      points: [
        "One hour is 60 minutes, so 60 minutes make a new hour, just as 10 ones make a ten.",
        "From 9:50, 10 minutes takes you to 10:00.",
        "Then 1 hour 10 minutes more takes you to 11:10: 1 hour 20 minutes altogether.",
        "Counting in sixties is a very old idea: the ancient Babylonians used a base-60 number system.",
      ],
    },
    lab: {
      type: "clock", h: 9, m: 40,
      tryThis: [
        "A 45-minute class starts at 9:40. Move the clock to the time it ends.",
        "Set 3:00 and then 3:30. Where is the hour hand now? Why is it not still on 3?",
        "Find a time when the two hands make a right angle.",
      ],
    },
  });

  GY.mission({
    id: "alg-mela", title: "The Mystery of the Mela Cash Box", icon: "🍋",
    blurb: "Meera's lemonade stall forgot to count its glasses. Use the cash box to find out what happened.",
    grades: [6, 7, 8], skills: ["linear-equations", "substitution", "inequalities", "weight-capacity"],
    scenes: [
      { text: "Meera's class ran a nimbu paani stall at the school mela. They started with ₹200 in the cash box for change and sold each glass for ₹15. At closing time the box holds ₹950, but nobody counted the glasses.", q: "If n glasses were sold, which equation tells the story of the cash box?", options: ["15n = 950", "15n + 200 = 950", "200n + 15 = 950", "15n − 200 = 950"], answer: 1, explain: "The box holds the ₹200 they started with plus ₹15 for each glass." },
      { text: "The equation is ready: 15n + 200 = 950. The class teacher wants the number of glasses for her report.", q: "How many glasses were sold?", options: ["63", "77", "50"], answer: 2, explain: "Take 200 from both sides: 15n = 750. Divide both sides by 15: n = 50." },
      { text: "So 50 glasses were sold. Lemons, sugar, cups and ice had cost ₹400. Kabir says, “We collected ₹750 from sales, so we made ₹750!”", q: "The profit is 15n − 400. What is it for 50 glasses?", options: ["₹350", "₹750", "₹550"], answer: 0, explain: "15 × 50 − 400 = 750 − 400 = 350. The money spent must be taken away." },
      { text: "This time the profit was ₹350. For next month's mela the class wants a profit of at least ₹500, with the same price and the same ₹400 cost.", q: "Which numbers of glasses will reach the goal?", options: ["Exactly 34 glasses", "60 or fewer", "60 or more"], answer: 2, explain: "15n − 400 ≥ 500 gives 15n ≥ 900, so n ≥ 60." },
      { text: "The team now plans for at least 60 glasses. Each glass holds 200 mL, and their big pot holds 10 litres.", q: "Is one full pot enough for 60 glasses?", options: ["Yes, with 2 litres to spare", "No, they need 12 litres, so 2 litres more", "No, they need 120 litres"], answer: 1, explain: "60 × 200 mL = 12,000 mL = 12 L. That is 2 L more than the pot holds." },
    ],
  });

  GY.mission({
    id: "alg-trip", title: "The Great Class Trip", icon: "🚌",
    blurb: "You are in charge of the plan: the bus, the nature walk, the water and the bird count.",
    grades: [5, 6, 7], skills: ["time", "length-units", "weight-capacity", "mean-median-mode"],
    scenes: [
      { text: "Your class is visiting a nature park 90 km away. The bus leaves school at 7:45 in the morning and covers about 40 km each hour.", q: "When should you reach the park?", options: ["10:00", "9:45", "10:15"], answer: 0, explain: "90 km at 40 km per hour takes 2 and a quarter hours. 7:45 plus 2 h 15 min is 10:00." },
      { text: "You reach at 10:00. The bus must be back at school by 5:00 in the evening, and the return journey with traffic takes 2 h 30 min.", q: "How long can the class stay at the park, at the most?", options: ["7 hours", "4 h 30 min", "5 h 30 min"], answer: 1, explain: "The latest time to leave is 2:30 in the afternoon. From 10:00 to 2:30 is 4 h 30 min." },
      { text: "With 4 and a half hours in hand, the guide offers a walking loop of 800 m. Your group walks it 3 times.", q: "How far do you walk?", options: ["24 km", "0.24 km", "2.4 km"], answer: 2, explain: "3 × 800 m = 2400 m = 2.4 km." },
      { text: "Walking is thirsty work. There are 30 students, and each should have 500 mL of water for the walk. The water comes in 5 litre cans.", q: "How many cans must you carry?", options: ["3 cans", "15 cans", "2 cans"], answer: 0, explain: "30 × 500 mL = 15,000 mL = 15 L, which is 3 cans of 5 L." },
      { text: "After the walk, five groups report how many birds they saw: 6, 7, 8, 9 and 30. The last group happened to pass a whole flock at the lake.", q: "Which number best describes what a typical group saw?", options: ["The mean, 12", "The median, 8", "The largest, 30"], answer: 1, explain: "The mean is 60 ÷ 5 = 12, more than four of the five groups saw. The median, 8, is not pulled up by the one big flock." },
    ],
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
