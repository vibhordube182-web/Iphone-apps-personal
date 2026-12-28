/* "Kyun?" lessons and missions for the Numbers strand. */
(function (root) {
  const GY = root.GY;

  GY.lesson("place-value", {
    why: {
      hook: "How can just ten digits write any number, even the number of people in your whole country?",
      story: "When you pay someone ₹5,000 by phone, one extra zero turns it into ₹50,000. The digit 5 has not changed at all. Only its place has moved, and that makes it ten times bigger. The place-value system with zero that we use today grew up in India and later travelled around the world.",
      uses: [
        { icon: "📱", who: "Anyone paying by UPI", how: "Checks the number of zeros before pressing Pay, because one extra zero means ten times the money." },
        { icon: "🏦", who: "Bank cashiers", how: "Read amounts in thousands and lakhs, and make sure the figures match the words on a cheque." },
        { icon: "🚆", who: "Railway staff", how: "Read train numbers and ticket numbers digit by digit, because swapping two digits points to something else." },
      ],
      calculator: "A calculator shows exactly what you type. It cannot tell that you meant ₹5,000 and typed ₹50,000. Only someone who understands places notices that the number is far too big.",
    },
    think: {
      q: "Meena's father wants to send ₹2,500 for a school trip. The screen shows ₹25,000. What should he notice?",
      options: ["It is fine, because it starts with 2 and 5", "It is ten times too big, so he must remove one zero", "It is only ₹10 more than he wanted"],
      answer: 1,
      explain: "In 25,000 the 2 sits in the ten thousands place, not the thousands place. Every digit has moved one place left, so the amount is ten times ₹2,500.",
    },
    because: {
      title: "Why does moving a digit one place make it ten times bigger?",
      points: [
        "We count in bundles of ten. 10 ones make 1 ten, 10 tens make 1 hundred, 10 hundreds make 1 thousand.",
        "So each place is worth exactly ten of the place on its right. A 3 is worth 3, then 30, then 300 as it moves left.",
        "Zero holds an empty place. In 305 it keeps the 3 in the hundreds place. Without it you would read 35.",
      ],
    },
    lab: { type: "placevalue", number: 352418, tryThis: [
      "Make the biggest number you can with these sliders. What happens if you then add one more?",
      "Set only the Lakhs slider to 1 and all others to 0. How many zeros follow the 1?",
      "Make 3,05,007. Which places are being held by zeros?",
    ] },
  });

  GY.lesson("compare-numbers", {
    why: {
      hook: "Is 999 really smaller than 1,000, when it has all those big 9s?",
      story: "Two shops sell the same bicycle. One asks ₹4,899 and the other asks ₹5,100. Both prices have four digits, so you must look at the thousands first. 4 thousands is less than 5 thousands, so the first shop is cheaper, even though 899 looks much bigger than 100.",
      uses: [
        { icon: "🏏", who: "Cricket scorers", how: "Compare totals to decide who won and how many runs a team still needs." },
        { icon: "🛒", who: "Families shopping", how: "Compare prices from different shops before spending money." },
        { icon: "🌾", who: "Farmers", how: "Compare the rates offered at two markets before deciding where to sell a crop." },
      ],
      calculator: "A calculator can subtract two numbers, but you must decide which two numbers are fair to compare. A price for 5 kg and a price for 2 kg cannot be compared just by seeing which is bigger.",
    },
    think: {
      q: "Shop A sells 1 kg of rice for ₹60. Shop B sells a 5 kg bag for ₹280. Ravi says Shop A is cheaper because 60 is smaller than 280. What is wrong?",
      options: ["Nothing, 60 is smaller than 280", "He should compare the price of the same amount of rice", "He should add the two prices first"],
      answer: 1,
      explain: "5 kg at Shop A costs 5 × ₹60 = ₹300. Shop B asks ₹280 for the same 5 kg, so Shop B is cheaper.",
    },
    because: {
      title: "Why do we compare from the left?",
      points: [
        "The leftmost digit sits in the biggest place, so it matters the most.",
        "Compare 4,999 with 5,000. The first has only 4 thousands. All the rest, 999, is still less than one more thousand.",
        "So a number with more digits (and no zeros in front) is bigger: the smallest 4-digit number, 1,000, beats the biggest 3-digit number, 999.",
      ],
    },
    lab: { type: "placevalue", number: 4999, tryThis: [
      "Start at 4,999. Make a bigger number by changing only the Thousands slider by one step.",
      "Using the digits 7, 0, 2 and 5 once each, make the biggest number. Then make the smallest one that does not start with 0.",
      "Make 1,000 and then 0999. Which is bigger, and by how much?",
    ] },
  });

  GY.lesson("rounding", {
    why: {
      hook: "Why would anyone want a wrong answer on purpose?",
      story: "Your mother is at the market with ₹500. Her things cost ₹198, ₹147 and ₹204. Before reaching the counter she thinks: about 200, about 150, about 200, so about 550. She knows at once that the money is not enough, without any paper or phone.",
      uses: [
        { icon: "🍛", who: "Wedding cooks", how: "Plan food for about 500 guests, because nobody can know the exact number in advance." },
        { icon: "📰", who: "News reporters", how: "Say a crowd was about 40,000, which is easier to picture than an exact count." },
        { icon: "🚌", who: "Trip organisers", how: "Estimate the total cost to decide quickly whether a plan is affordable." },
      ],
      calculator: "A calculator happily shows 58,212 when the real answer should be near 6,000, if you pressed a wrong key. Your estimate is the alarm bell that catches this.",
    },
    think: {
      q: "A calculator says 49 × 21 = 10,290. What is the quickest way to check it?",
      options: ["Trust it, calculators are always right", "Estimate 50 × 20 = 1,000, so the answer looks far too big", "Add 49 and 21"],
      answer: 1,
      explain: "49 × 21 is close to 50 × 20 = 1,000. The real answer is 1,029. Someone typed an extra zero.",
    },
    because: {
      title: "Why does 5 go up when we round?",
      points: [
        "Rounding to the nearest ten means asking which ten is closer. 43 is 3 away from 40 and 7 away from 50, so it goes to 40.",
        "Digits 1 to 4 are closer to the lower ten. Digits 6 to 9 are closer to the higher ten.",
        "45 is exactly in the middle, 5 from each side. We agree to send it up, so that everyone gets the same answer.",
      ],
      visual: GY.svg.numberLine(40, 50, 1, [{ v: 43, label: "43" }, { v: 48, label: "48" }], 5),
    },
    lab: { type: "jumps", min: 40, max: 50, start: 43, jump: -3, tryThis: [
      "Start at 47. Find the jump that reaches 40 and the jump that reaches 50. Which is shorter?",
      "Find the one starting number whose jumps to 40 and to 50 are the same length.",
    ] },
  });

  GY.lesson("roman-numerals", {
    why: {
      hook: "Why do some clocks and book chapters use letters like XII instead of 12?",
      story: "Old buildings often have the year carved in Roman letters. A stone marked MCMXLVII says 1947, the year India became independent. If you can read the code, the stone talks to you.",
      uses: [
        { icon: "🕰️", who: "Clock makers", how: "Many clock faces show the hours from I to XII." },
        { icon: "📚", who: "Book makers", how: "Number volumes, chapters and the first few pages with Roman numerals." },
        { icon: "👑", who: "Historians", how: "Read names of rulers such as George VI and dates carved on old monuments." },
      ],
      calculator: "A school calculator has no Roman keys. You have to decode the letters yourself and notice whether a small letter is being added or taken away.",
    },
    think: {
      q: "A clock shows its hands at IX and you must catch a bus at 9. Your friend says IX means 11. Who is right?",
      options: ["The friend: I and X make 11", "Neither: IX means 19", "IX is 9, because I before X is taken away"],
      answer: 2,
      explain: "I is written before X, so we subtract: 10 − 1 = 9. Eleven is XI, with the I after the X.",
    },
    because: {
      title: "Why does the order of letters matter?",
      points: [
        "Romans added letters from big to small: XVI is 10 + 5 + 1 = 16.",
        "Writing IIII is long, so a small letter placed before a bigger one means take it away: IV is 5 − 1 = 4.",
        "Only I, X and C are used this way. XL is 40 and XC is 90.",
        "A letter keeps its value wherever it goes, and there is no zero. That is why sums are much harder than with our digits.",
      ],
    },
    lab: { type: "roman", n: 14, tryThis: [
      "Slide from 1 upwards. At which number does a letter first appear in front of a bigger one?",
      "Which number from 1 to 40 needs the most letters?",
      "Compare 49 and 51. Which letters do they use, and where?",
    ] },
  });

  GY.lesson("add-subtract", {
    why: {
      hook: "If a calculator can add, why do people still need to know when to add and when to subtract?",
      story: "A train coach has 72 berths. At one station 25 passengers get down and 18 get in. The ticket checker has to know which number to take away and which to add to find the empty berths. The buttons will not choose for him.",
      uses: [
        { icon: "☕", who: "Chai sellers", how: "Work out change in their head while the next customer is already waiting." },
        { icon: "🏏", who: "Batters", how: "Subtract their score from the target to know how many runs are still needed." },
        { icon: "🏠", who: "Families", how: "Track what is left from the month's money after rent, food and fees." },
      ],
      calculator: "A calculator cannot read a story. It does not know whether 'left', 'more than' or 'altogether' means add or subtract, or whether your answer makes sense.",
    },
    think: {
      q: "Your bill is ₹63. You give ₹100. The shopkeeper gives back ₹47. What do you say?",
      options: ["The change should be ₹37, so he has given ₹10 extra", "The change is correct", "The change should be ₹43"],
      answer: 0,
      explain: "63 + 37 = 100. Counting up: 7 rupees takes you to 70, then 30 more to 100. So ₹47 is ₹10 too much.",
    },
    because: {
      title: "Why does carrying work?",
      points: [
        "In 47 + 35, the ones give 7 + 5 = 12.",
        "12 ones are the same as 1 ten and 2 ones. The ones place can hold only one digit, so the 1 ten moves to the tens.",
        "Now the tens are 4 + 3 + 1 = 8. The answer is 82. Borrowing is the reverse: you open one ten into ten ones.",
      ],
    },
    lab: { type: "jumps", min: 0, max: 50, start: 28, jump: 9, tryThis: [
      "Start at 28 and jump by 10, then by 9. Use this to explain a shortcut for adding 9.",
      "Start at 34. Which jump takes you to 27? Write it as a subtraction.",
    ] },
  });

  GY.lesson("multiplication", {
    why: {
      hook: "Why learn to multiply when you could just keep adding, or ask a calculator?",
      story: "A farmer wants 24 rows of mango saplings with 15 in each row. He must order the saplings before planting even one. One multiplication tells him he needs 360, without drawing or counting them.",
      uses: [
        { icon: "🥛", who: "Dairy workers", how: "Multiply litres by the rate per litre to work out what each family owes." },
        { icon: "🧱", who: "Builders", how: "Multiply rows by tiles in a row to know how many tiles to buy." },
        { icon: "🎭", who: "Hall managers", how: "Multiply rows by seats to know how many tickets can be sold." },
      ],
      calculator: "A calculator can multiply 24 × 15, but it cannot tell you that equal rows call for multiplication, or that you should buy a few spare saplings.",
    },
    think: {
      q: "There are 8 rows of chairs with 12 in each row, plus 5 chairs on the stage. Which sum counts all the chairs?",
      options: ["8 + 12 + 5", "8 × 12 × 5", "8 × 12 + 5"],
      answer: 2,
      explain: "The rows are equal groups, so multiply: 8 × 12 = 96. The stage chairs are just extra, so add them: 101.",
    },
    because: {
      title: "Why can we multiply tens and ones separately?",
      points: [
        "14 × 6 means 14 rows of 6 things.",
        "Split the rows into 10 rows and 4 rows. Nothing is added or lost.",
        "10 × 6 = 60 and 4 × 6 = 24, so 14 × 6 = 84. Long multiplication does exactly this split.",
      ],
      visual: GY.svg.wrap(320, 110, '<rect x="10" y="10" width="200" height="70" class="soft"/><rect x="210" y="10" width="80" height="70" class="accent"/>' + GY.svg.txt(110, 50, "10 × 6 = 60") + GY.svg.txt(250, 50, "4 × 6 = 24") + GY.svg.txt(150, 100, "together: 14 × 6 = 84"), "multiplication split into two rectangles"),
    },
    lab: { type: "area", w: 12, h: 7, tryThis: [
      "Count the tiles for 12 by 7. Then set 10 by 7 and 2 by 7. Do the two counts add up to it?",
      "Set 8 by 5, then 5 by 8. What changes and what stays the same?",
      "Find two different floors with exactly 24 tiles.",
    ] },
  });

  GY.lesson("division", {
    why: {
      hook: "If 50 ÷ 12 is 4.1666..., how many vans should 50 children take, at 12 seats a van?",
      story: "A class of 50 is going to a museum in vans that seat 12. Four vans hold only 48 children, so two would be left standing at the gate. The school needs 5 vans. The division is the same, but the real answer depends on what you are dividing.",
      uses: [
        { icon: "🍬", who: "Sweet shops", how: "Divide a batch of laddoos into boxes and see how many are left over." },
        { icon: "🚌", who: "School trip planners", how: "Divide children by seats, then round up so nobody is left behind." },
        { icon: "🤝", who: "Friends", how: "Split the cost of a shared treat fairly." },
      ],
      calculator: "A calculator shows 4.1666667. It cannot decide whether you need 5 vans, can fill only 4 full boxes, or have 2 things left over.",
    },
    think: {
      q: "You have 50 laddoos and boxes that hold exactly 12. How many full boxes can you sell?",
      options: ["5", "4", "4.17"],
      answer: 1,
      explain: "4 × 12 = 48, with 2 laddoos left. A fifth box would not be full, so only 4 full boxes can be sold.",
    },
    because: {
      title: "Why do we check division by multiplying?",
      points: [
        "17 ÷ 5 asks how many groups of 5 fit inside 17.",
        "3 groups use 15, and 2 are left. So 17 = 5 × 3 + 2.",
        "The remainder must be smaller than 5. If 5 or more were left, you could make another group.",
      ],
      visual: GY.svg.dots(3, 5),
    },
    lab: { type: "array", n: 29, r: 4, tryThis: [
      "Put 29 laddoos in 4 rows. How big is the gap? How many laddoos are needed to fill it?",
      "Keep 4 rows and add laddoos one at a time. How often does the gap disappear?",
    ] },
  });

  GY.lesson("order-of-operations", {
    why: {
      hook: "Can the same sum have two answers on two different calculators?",
      story: "Type 2 + 3 × 4 into many simple calculators, one key after another, and you get 20. A scientific calculator shows 14. The scientific one follows the agreed rule: multiply first. Without one shared rule, two people could read the same bill and ask for different money.",
      uses: [
        { icon: "🧾", who: "Shop billing staff", how: "Multiply price by quantity for each item before adding the items together." },
        { icon: "💻", who: "Programmers", how: "Write formulas knowing which step the computer will do first, and add brackets to change it." },
        { icon: "📊", who: "Spreadsheet users", how: "Put brackets in the right place so that totals and averages come out correctly." },
      ],
      calculator: "A simple calculator just works from left to right as you press. You have to know which part to work out first, and where brackets belong.",
    },
    think: {
      q: "You buy 1 notebook for ₹40 and 3 pens for ₹10 each. Which sum gives the right bill?",
      options: ["40 + 3 × 10", "(40 + 3) × 10", "40 × 3 + 10"],
      answer: 0,
      explain: "Only the pens are multiplied: 3 × 10 = 30, and then 40 + 30 = 70. With brackets around 40 + 3 you would pay ₹430.",
    },
    because: {
      title: "Why is multiplication done before addition?",
      points: [
        "3 × 4 is a short way of writing 4 + 4 + 4.",
        "So 2 + 3 × 4 really means 2 + 4 + 4 + 4, which is 14.",
        "Brackets are the way to say 'do this first': (2 + 3) × 4 means 4 groups of 5, which is 20.",
      ],
    },
    lab: { type: "pattern", start: 30, step: 15, label: "Kilometres travelled", tryThis: [
      "An auto charges ₹30 for the first km and ₹15 for each extra km. Set 4 km and work out 30 + 15 × 3 yourself before reading it.",
      "If you wrongly added 30 + 15 first and then multiplied by 3, what would you pay? Compare with the lab.",
    ] },
  });

  GY.lesson("factors-multiples", {
    why: {
      hook: "Why can 24 chairs be arranged in so many neat ways, but 23 chairs cannot?",
      story: "For a school function, 24 chairs can stand in 2 rows of 12, 3 rows of 8 or 4 rows of 6. With 23 chairs, every try leaves a gap unless they form one long line. The factors of a number are a list of all the neat arrangements it allows.",
      uses: [
        { icon: "📦", who: "Packers", how: "Choose box layouts where bottles or sweets fit with no empty slot." },
        { icon: "💃", who: "Dance teachers", how: "Arrange dancers in equal rows for a performance." },
        { icon: "📅", who: "Planners", how: "Use multiples to know on which days something that repeats every 7 days will come again." },
      ],
      calculator: "A calculator can test one division at a time. You need to know which numbers are worth testing, and when you have found them all.",
    },
    think: {
      q: "36 players must stand in equal rows, with more than 1 row and more than 1 player in each. Which plan cannot work?",
      options: ["4 rows", "9 rows", "8 rows"],
      answer: 2,
      explain: "36 ÷ 8 = 4 with 4 left over, so 8 is not a factor of 36. Both 4 and 9 divide it exactly.",
    },
    because: {
      title: "Why do factors come in pairs?",
      points: [
        "A rectangle of 12 dots can have 3 rows of 4. So 3 and 4 are both factors, found together.",
        "The pairs for 12 are 1 × 12, 2 × 6 and 3 × 4.",
        "A square number has one pair made of twins, like 4 × 4 = 16. So it has an odd number of factors: 1, 2, 4, 8, 16.",
      ],
      visual: GY.svg.dots(3, 4),
    },
    lab: { type: "array", n: 24, r: 3, tryThis: [
      "Keep 24 laddoos and try every row number. Which ones leave no gap?",
      "Find a number up to 48 with exactly 3 factors. What is special about it?",
      "Which number up to 48 can you find with the longest list of factors?",
    ] },
  });

  GY.lesson("primes", {
    why: {
      hook: "Why do some insects wait exactly 13 or 17 years underground before coming out?",
      story: "In North America some cicadas live underground and come out together every 13 or 17 years. Both are prime numbers. Many scientists think this makes it harder for an enemy with a shorter life cycle, such as 2, 3 or 4 years, to keep meeting them.",
      uses: [
        { icon: "🔐", who: "Secure websites and apps", how: "Many methods that lock up secret messages are built using very large prime numbers." },
        { icon: "⚙️", who: "Gear designers", how: "Often choose tooth counts with no common factor, so the same two teeth do not keep meeting and wearing out." },
        { icon: "🧮", who: "Mathematicians", how: "Treat primes as building blocks, since every whole number above 1 is a prime or a product of primes." },
      ],
      calculator: "A basic calculator has no 'is it prime?' button. You must decide which divisors to try and know when you can safely stop.",
    },
    think: {
      q: "To check whether 97 is prime, Asha plans to divide it by every number from 2 to 96. What is the smarter plan?",
      options: ["Just see that it ends in 7, so it must be prime", "Try only the primes 2, 3, 5 and 7", "Try only even numbers"],
      answer: 1,
      explain: "11 × 11 = 121 is already more than 97. Any factor pair must have one number below 11. None of 2, 3, 5 or 7 divides 97, so it is prime. Ending in 7 proves nothing: 27 is not prime.",
    },
    because: {
      title: "Why can we stop checking early?",
      points: [
        "Factors come in pairs: for 36 they are 2 × 18, 3 × 12, 4 × 9 and 6 × 6.",
        "In every pair, one number is 6 or less, because two numbers both bigger than 6 would multiply to more than 36.",
        "So if nothing small divides a number, nothing big can either. Then it is prime.",
      ],
    },
    lab: { type: "array", n: 13, r: 2, tryThis: [
      "With 13 laddoos, try every row number. Which ones leave no gap?",
      "2 and 3 are primes that are next-door neighbours. Can you find another such pair? Why not?",
      "Slide from 20 to 30 laddoos. Which of these numbers are prime?",
    ] },
  });

  GY.lesson("hcf-lcm", {
    why: {
      hook: "Two lights blink at different speeds. When will they flash together again?",
      story: "For Diwali, one string of lights blinks every 4 seconds and another every 6 seconds. Switch them on together and they flash together again after 12 seconds, then after 24. That 12 is the lowest common multiple. You can predict it before plugging anything in.",
      uses: [
        { icon: "🚏", who: "Timetable makers", how: "Use the LCM to find when two buses that leave at different gaps will leave together again." },
        { icon: "🎁", who: "Gift packers", how: "Use the HCF to make the largest number of identical packets with nothing left over." },
        { icon: "🪵", who: "Carpenters", how: "Use the HCF to cut planks of different lengths into equal pieces that are as long as possible." },
      ],
      calculator: "A school calculator may multiply and divide, but you must first decide whether the problem asks for the biggest share (HCF) or the next meeting time (LCM).",
    },
    think: {
      q: "You have 18 pencils and 24 erasers. You want the most identical kits with nothing left over. What should you find?",
      options: ["The HCF of 18 and 24, which is 6", "The LCM of 18 and 24, which is 72", "The sum 18 + 24, which is 42"],
      answer: 0,
      explain: "The number of kits must divide both 18 and 24. The biggest such number is 6, giving 3 pencils and 4 erasers per kit.",
    },
    because: {
      title: "Why do prime factors give the HCF and LCM?",
      points: [
        "12 = 2 × 2 × 3 and 18 = 2 × 3 × 3.",
        "A number dividing both can use only the primes they share: one 2 and one 3. So the HCF is 6.",
        "A multiple of both must contain everything each one needs: two 2s and two 3s. So the LCM is 36.",
      ],
    },
    lab: { type: "array", n: 18, r: 3, tryThis: [
      "Note the factors of 18, then of 24. What is the biggest number on both lists?",
      "Find the smallest number of laddoos that fits both 4 rows and 6 rows with no gap.",
    ] },
  });

  GY.lesson("divisibility", {
    why: {
      hook: "How does a billing machine know that it has read a barcode wrongly?",
      story: "The long number under many barcodes ends with a special check digit. The machine multiplies the digits by 1, 3, 1, 3 and so on, and adds up the results. For a correct 13-digit code, the total divides exactly by 10. If one digit is misread, the total no longer does.",
      uses: [
        { icon: "📚", who: "Libraries and bookshops", how: "The 13-digit book number (ISBN) uses a divide-by-10 check to catch typing mistakes." },
        { icon: "🍱", who: "Caterers", how: "See at once whether a number of sweets can fill boxes of 3 or 9 with none left." },
        { icon: "✏️", who: "Students", how: "Spot common factors quickly when simplifying fractions." },
      ],
      calculator: "A calculator can do the division, but it did not invent the check. People used divisibility ideas to design codes that notice mistakes.",
    },
    think: {
      q: "A shopkeeper has 4,356 sweets and boxes of 9. Without long division, how can you tell if any will be left over?",
      options: ["Look at the last digit, 6", "Look at the last two digits, 56", "Add the digits: 4 + 3 + 5 + 6 = 18, which divides by 9"],
      answer: 2,
      explain: "A number divides by 9 exactly when the sum of its digits does. 18 is 2 × 9, so no sweets are left over.",
    },
    because: {
      title: "Why does adding the digits test for 9?",
      points: [
        "10 is 9 + 1, and 100 is 99 + 1. Each leaves 1 extra after taking out 9s.",
        "So 234 = 2 × 99 + 3 × 9 + (2 + 3 + 4).",
        "The first two parts always divide by 9. Only the digit sum, 9 here, is left to check.",
      ],
    },
    lab: { type: "array", n: 27, r: 3, tryThis: [
      "Keep 3 rows. Find five numbers with no gap, and add the digits of each. What do you notice?",
      "Now keep 9 rows. Which numbers up to 48 leave no gap? Check their digit sums.",
      "Keep 5 rows. What can the last digit of a number with no gap be?",
    ] },
  });

  GY.lesson("number-patterns", {
    why: {
      hook: "Can you know what the 100th shape in a pattern needs without building the first 99?",
      story: "Make a row of squares with matchsticks. One square needs 4 sticks, and each new square needs only 3 more. For 100 squares you need 4 + 3 × 99 = 301 sticks. A rule lets you jump straight to the answer.",
      uses: [
        { icon: "🏟️", who: "Stadium planners", how: "Count seats when each row has a fixed number more than the row in front." },
        { icon: "🐷", who: "Savers", how: "Work out how much a piggy bank will hold if the same amount is added every week." },
        { icon: "💻", who: "Programmers", how: "Turn a repeating pattern into a rule, so the computer can do the repeating." },
      ],
      calculator: "A calculator can work out 4 + 3 × 99, but it cannot look at your matchsticks and discover that rule. Finding it is your job.",
    },
    think: {
      q: "A pattern starts 2, 4, 8. Rahul says the next number is surely 10. What is the best reply?",
      options: ["He is right, patterns always add 2", "Check every step: 2 to 4 to 8 is doubling, so 16 fits better", "Any number at all fits equally well"],
      answer: 1,
      explain: "Adding 2 explains the step from 2 to 4 but not from 4 to 8. A good rule must explain all the steps you can see.",
    },
    because: {
      title: "Why is it 3 × 99 and not 3 × 100?",
      points: [
        "The first square uses 4 sticks. That is the start.",
        "The 2nd square adds 3 once. The 3rd square means 3 has been added twice.",
        "So the 100th square means 3 has been added 99 times: always one less than the term number.",
      ],
      visual: GY.svg.wrap(160, 60, '<path d="M10 10H145V50H10Z M55 10V50 M100 10V50" class="ink none"/>', "three matchstick squares in a row"),
    },
    lab: { type: "pattern", start: 4, step: 3, label: "Number of squares", tryThis: [
      "Guess the sticks for 10 squares before you slide there.",
      "Find how many squares use exactly 40 sticks.",
    ] },
  });

  GY.lesson("squares-roots", {
    why: {
      hook: "If you know the area of a square garden, how do you find how long its sides are?",
      story: "A gardener has enough grass seed for 144 square metres and wants a square lawn. He needs a side that multiplies by itself to give 144. That side is 12 metres. Finding it is called taking a square root.",
      uses: [
        { icon: "🧱", who: "Tile layers", how: "Know that a square patch with 8 tiles on each side needs 64 tiles." },
        { icon: "📐", who: "Builders", how: "Use squares and square roots to find slant lengths, such as the length of a ramp." },
        { icon: "🖼️", who: "Designers", how: "Find the side of a square poster or screen icon from its area." },
      ],
      calculator: "A calculator has a root button, but it cannot tell you that fencing needs the side while grass needs the area. Choosing is up to you.",
    },
    think: {
      q: "A square plot has an area of 400 m². How much fence goes all around it?",
      options: ["100 m", "1,600 m", "80 m"],
      answer: 2,
      explain: "The side is the square root of 400, which is 20 m. Four sides make 80 m. Dividing 400 by 4 gives 100, but 400 is an area, not the length of the fence.",
    },
    because: {
      title: "Why are the gaps between squares odd numbers?",
      points: [
        "Squares go 1, 4, 9, 16. The gaps are 3, 5, 7.",
        "To grow a 3 × 3 square into 4 × 4, add 3 tiles on one side, 3 on the other, and 1 in the corner: 7 tiles.",
        "Two equal strips make an even number, and the corner adds 1. So the gap is always odd.",
      ],
      visual: GY.svg.dots(4, 4),
    },
    lab: { type: "area", w: 3, h: 3, tryThis: [
      "Make squares of side 3, 4, 5 and 6. How many new tiles are added each time?",
      "Build floors of 36 tiles: 4 by 9 and 6 by 6. Which one needs less fence?",
    ] },
  });

  GY.lesson("cubes-roots", {
    why: {
      hook: "If you double every side of a box, does it hold double?",
      story: "A small cube box of side 10 cm holds 1 litre. Make each side 20 cm and it holds 8 litres, not 2. The box grew in length, width and height all at once. This surprises many grown-ups.",
      uses: [
        { icon: "📦", who: "Packers", how: "Work out how many small cubes fit inside a bigger cube-shaped carton." },
        { icon: "🚰", who: "Tank makers", how: "Find how long each side of a cube-shaped tank must be to hold a certain amount of water." },
        { icon: "🧊", who: "Game and toy designers", how: "Count the small blocks needed to build a larger cube puzzle." },
      ],
      calculator: "A calculator multiplies what you give it. If you think a doubled box holds double, it will not warn you that you have the wrong idea.",
    },
    think: {
      q: "A shop sells a cube of jaggery with side 3 cm for ₹10, and one with side 6 cm for ₹60. Which gives more jaggery for each rupee?",
      options: ["The 6 cm cube", "The 3 cm cube", "Both give the same"],
      answer: 0,
      explain: "The small cube is 27 cubic cm, so ₹60 buys 6 of them: 162 cubic cm. The big cube is 216 cubic cm for the same ₹60.",
    },
    because: {
      title: "Why does doubling the side give eight times the space?",
      points: [
        "A cube of side 1 holds 1 small block.",
        "With side 2 there are 2 blocks along the length, 2 along the width and 2 along the height.",
        "That is 2 × 2 × 2 = 8. A cube root goes backwards: the cube root of 8 is 2.",
      ],
    },
    lab: { type: "cuboid", l: 2, w: 2, h: 2, tryThis: [
      "Count the cubes in a 2 × 2 × 2 and then a 4 × 4 × 4. How many times bigger is the second?",
      "Build a cube that uses exactly 125 small cubes. What is its side?",
      "Ramanujan noticed that 1729 = 1³ + 12³ = 9³ + 10³. Build a 1 × 1 × 1 and check its count, then work out the other three cubes yourself.",
    ] },
  });

  GY.lesson("exponents", {
    why: {
      hook: "How can folding one sheet of paper make more than a thousand layers?",
      story: "Fold a sheet once and you have 2 layers. Fold again for 4, then 8, then 16. After 10 folds there would be 1,024 layers, though real paper gets too thick to fold long before that. Things that keep doubling grow far faster than our guesses.",
      uses: [
        { icon: "💾", who: "Computer engineers", how: "Count storage in powers of 2, such as 2 to the power 10, which is 1,024." },
        { icon: "🔭", who: "Space scientists", how: "Write huge distances using powers of 10, so they need not write long rows of zeros." },
        { icon: "🩺", who: "Doctors and health workers", how: "Watch for infections that can multiply again and again, which is why early action matters." },
      ],
      calculator: "A calculator can find 2 to the power 20, but it will not warn you that a small-looking doubling offer is actually enormous. You have to spot that it is a power.",
    },
    think: {
      q: "Pick one: ₹1,000 every day for 20 days, or ₹1 on day one that doubles every day for 20 days. Which gives more in total?",
      options: ["₹1,000 every day", "Both give about the same", "The doubling ₹1"],
      answer: 2,
      explain: "The first gives ₹20,000. The doubling money adds up to 2 to the power 20, minus 1, which is ₹10,48,575: more than ten lakh.",
    },
    because: {
      title: "Why do we add the powers when we multiply?",
      points: [
        "2³ means 2 × 2 × 2, and 2⁴ means 2 × 2 × 2 × 2.",
        "Multiply them and you have seven 2s in a row. So 2³ × 2⁴ = 2⁷.",
        "This works when the base is the same. 2³ × 5⁴ cannot be joined like this.",
      ],
    },
    lab: { type: "pattern", op: "mul", start: 2, step: 2, label: "Number of folds", tryThis: [
      "Guess the layers after 10 folds, then slide to check.",
      "Find the first fold that gives more than 100 layers.",
      "Compare the layers for 3 folds, 4 folds and 7 folds. Can you multiply two of them to get the third?",
    ] },
  });

  GY.lesson("integers-intro", {
    why: {
      hook: "What number comes after you count all the way down past zero?",
      story: "In Dras, in Ladakh, winter nights can be colder than minus 20 degrees Celsius. Zero is not the bottom of the thermometer. It is just the point where water freezes, and there is plenty of cold below it.",
      uses: [
        { icon: "🌡️", who: "Weather scientists", how: "Record temperatures above and below zero." },
        { icon: "🛗", who: "Lift makers", how: "Mark basement floors below the ground floor as −1, −2 and so on." },
        { icon: "🌾", who: "Farmers in Kuttanad, Kerala", how: "Grow rice on land below sea level, a height that can be written with a minus sign." },
      ],
      calculator: "A calculator can show a minus sign, but it cannot tell you what it means: colder, deeper, or money that you owe.",
    },
    think: {
      q: "One freezer shows −18 °C and another shows −5 °C. Which should you use to keep ice cream harder?",
      options: ["The one at −5 °C, because 5 is smaller than 18", "The one at −18 °C, because it is colder", "Both are equally cold"],
      answer: 1,
      explain: "−18 is further below zero than −5, so it is colder. With negative numbers, the bigger-looking digits mean a smaller number.",
    },
    because: {
      title: "Why is −8 smaller than −3?",
      points: [
        "On a number line, numbers get smaller as you move left.",
        "−8 is 8 steps left of zero, while −3 is only 3 steps left.",
        "Think of money: owing ₹8 leaves you worse off than owing ₹3.",
      ],
      visual: GY.svg.numberLine(-10, 4, 1, [{ v: -8, label: "−8" }, { v: -3, label: "−3" }], 2),
    },
    lab: { type: "jumps", min: -10, max: 10, start: 2, jump: -5, tryThis: [
      "Start at 2 and find the jump that lands on −3.",
      "Start at −6 and jump to zero. How far is −6 from zero?",
    ] },
  });

  GY.lesson("integer-add", {
    why: {
      hook: "Can taking something away ever make you richer?",
      story: "Kabir owes his sister ₹20, so for him that is like −20. She says, 'Forget ₹5 of it.' A debt has been taken away, and Kabir is now better off: he is at −15. Subtracting a negative really does move you up.",
      uses: [
        { icon: "🚀", who: "Rocket teams", how: "Count time before launch as minus, such as T minus 10 seconds, and time after it as plus." },
        { icon: "🏔️", who: "Trekkers", how: "Work out how far the temperature will fall below zero by night." },
        { icon: "⚽", who: "Sports tables", how: "Show goal difference as plus or minus to separate teams with equal points." },
      ],
      calculator: "A calculator needs you to type the correct signs. Deciding whether a change is up or down, gain or loss, has to happen in your head first.",
    },
    think: {
      q: "It was −4 °C in the morning and 7 °C at noon. Which sum gives how much warmer it became?",
      options: ["7 + (−4)", "7 − 4", "7 − (−4)"],
      answer: 2,
      explain: "Change is new minus old: 7 − (−4) = 11 degrees. It climbs 4 degrees to reach zero and 7 more after that.",
    },
    because: {
      title: "Why is subtracting a negative the same as adding?",
      points: [
        "Subtraction asks for the gap: 3 − (−2) asks how far it is to go from −2 up to 3.",
        "From −2 it is 2 steps to zero, then 3 steps to 3. That is 5 steps.",
        "So 3 − (−2) = 3 + 2 = 5.",
      ],
      visual: GY.svg.numberLine(-4, 4, 1, [{ v: -2, label: "from" }, { v: 3, label: "to" }]),
    },
    lab: { type: "jumps", min: -10, max: 10, start: -4, jump: 7, tryThis: [
      "Start at −4 and jump by 7. Then start at 7 and jump by −4. Why do you land on the same spot?",
      "Start at any number, jump by 6, then think: which jump brings you back?",
      "Find three different start-and-jump pairs that land on −2.",
    ] },
  });

  GY.lesson("integer-multiply", {
    why: {
      hook: "How can two minuses multiply to make a plus?",
      story: "A tank is losing 3 litres of water every minute, so its change is −3 per minute. Two minutes ago is time −2. Back then it had 6 litres more than now. So (−3) × (−2) = +6, and the strange rule tells a true story.",
      uses: [
        { icon: "🧊", who: "Cold store workers", how: "Work out the total change when the temperature falls by the same amount each hour." },
        { icon: "🤿", who: "Divers", how: "Find how deep they will be after going down a fixed number of metres each minute." },
        { icon: "📈", who: "Game makers and programmers", how: "Use signs to handle direction, so that reversing a backward motion moves a character forward." },
      ],
      calculator: "A calculator gives the sign, but not the reason. If you type the wrong sign for a fall or for 'ago', it cannot notice that your answer is backwards.",
    },
    think: {
      q: "A diver goes down 4 m every minute. Which shows her change in height after 3 minutes?",
      options: ["(−4) × 3 = −12", "4 × 3 = 12", "(−4) + 3 = −1"],
      answer: 0,
      explain: "Going down is a negative change, and it happens 3 times: (−4) × 3 = −12 m.",
    },
    because: {
      title: "Why does minus times minus give plus?",
      points: [
        "Look at the pattern: (−3) × 2 = −6, (−3) × 1 = −3, (−3) × 0 = 0.",
        "Each time the second number drops by 1, the answer goes up by 3.",
        "Keep the pattern going: (−3) × (−1) = 3 and (−3) × (−2) = 6.",
      ],
    },
    lab: { type: "pattern", start: -6, step: 3, label: "Step number", tryThis: [
      "Steps 1, 2 and 3 are (−3) × 2, (−3) × 1 and (−3) × 0. Predict step 4, which is (−3) × (−1).",
      "Which multiplication by −3 do you think step 8 stands for? Check its answer.",
    ] },
  });

  GY.mission({
    id: "num-mela", title: "Run the mela stall", icon: "🎪", blurb: "You and three friends run a nimbu paani stall. Plan the cups, count the money and share it fairly.",
    grades: [5, 6], skills: ["multiplication", "add-subtract", "order-of-operations", "division"],
    scenes: [
      { text: "The school mela is tomorrow. Your team buys paper cups that come in packs of 24, and you pick up 6 packs.", q: "How many glasses of nimbu paani can you serve, one in each cup?",
        options: ["30", "144", "124"], answer: 1, explain: "6 equal packs of 24 is 6 × 24 = 144 cups." },
      { text: "You decide to make enough for all 144 cups. Lemons, sugar and ice cost ₹7 for each glass.", q: "How much money do you need for the ingredients?",
        options: ["₹1,008", "₹151", "₹868"], answer: 0, explain: "144 × 7 = 1,008. A quick check: 150 × 7 = 1,050, so about a thousand makes sense." },
      { text: "The stall costs ₹200 to rent and the ingredients cost ₹1,008. You sell 130 glasses at ₹15 each.", q: "Which sum gives your profit?",
        options: ["(130 − 1008 − 200) × 15", "130 × 15 − 1008 + 200", "130 × 15 − 1008 − 200"], answer: 2, explain: "Money earned is 130 × 15 = 1,950. Take away both costs: 1,950 − 1,008 − 200 = 742." },
      { text: "Your profit is ₹742. The four of you share it equally in whole rupees.", q: "What does each person get, and what is left?",
        options: ["₹180 each, nothing left", "₹185 each, ₹2 left", "₹186 each, nothing left"], answer: 1, explain: "4 × 185 = 740, and 742 − 740 = 2. So ₹2 is left over." },
      { text: "Selling was so much fun that next time you plan for 200 glasses. Cups still come only in packs of 24.", q: "How many packs must you buy?",
        options: ["8", "9", "10"], answer: 1, explain: "8 packs give only 192 cups, which is 8 short. 9 packs give 216, so 9 is the fewest that is enough." },
    ],
  });

  GY.mission({
    id: "num-snowcamp", title: "Night at the snow camp", icon: "🏕️", blurb: "Your trekking team is camping high in the mountains. Read the thermometer and keep everyone warm.",
    grades: [6, 7], skills: ["integers-intro", "integer-add", "integer-multiply"],
    scenes: [
      { text: "Your team reaches camp in the evening. The thermometer shows 4 °C. By 8 pm it has fallen by 9 degrees.", q: "What does it show at 8 pm?",
        visual: GY.svg.numberLine(-10, 6, 1, [{ v: 4, label: "evening" }], 2), options: ["5 °C", "−5 °C", "−13 °C"], answer: 1, explain: "4 − 9 = −5. It drops 4 degrees to reach zero and 5 more below it." },
      { text: "It is −5 °C at 8 pm. The forecast says it will fall 3 degrees every hour until midnight.", q: "What will the temperature be at midnight?",
        options: ["−17 °C", "−8 °C", "7 °C"], answer: 0, explain: "From 8 pm to midnight is 4 hours. The change is 4 × (−3) = −12, and −5 + (−12) = −17." },
      { text: "Midnight will be −17 °C. You have three sleeping bags, each marked with the coldest temperature it is made for.", q: "Which is the warmest choice that is enough, without carrying more than needed?",
        options: ["The −10 °C bag", "The −15 °C bag", "The −20 °C bag"], answer: 2, explain: "−17 is colder than −10 and −15. Only the −20 °C bag is made for a night this cold." },
      { text: "Everyone sleeps well. At 6 am it is still −17 °C, and then the sun warms the camp by 3 degrees every hour. Your water bottle outside is frozen.", q: "What is the first full hour when the air is above 0 °C?",
        options: ["11 am", "12 noon", "10 am"], answer: 1, explain: "After 5 hours, at 11 am, it is −17 + 15 = −2 °C. After 6 hours, at noon, it is −17 + 18 = 1 °C." },
      { text: "It is 1 °C at noon. Clouds roll in, and by 4 pm the thermometer shows −11 °C. It fell by the same amount each hour.", q: "What was the change in each hour?",
        options: ["−3 °C", "+3 °C", "−12 °C"], answer: 0, explain: "The total change is −11 − 1 = −12 degrees over 4 hours, and (−12) ÷ 4 = −3. Time to get the warm bags out again." },
    ],
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
