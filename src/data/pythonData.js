import { PRACTICE_QUESTION_BANK } from './practiceBank.js';

export { PRACTICE_QUESTION_BANK };

/* =========================================================================
   PYTHON LISTS DATA & QUESTION LOADER (MODULE 14: BYTE'S LINEUP LAB)
   ========================================================================= */

export const STORY_SLIDES = [
  {
    id: 1,
    title: "Welcome to Byte's Lineup Lab!",
    audioKey: "story_1",
    sceneEmoji: "🤖",
    sceneTag: "LAB GATE · [ ]",
    sceneBadge: 'crew = ["Nova", "Pixel", "Byte"]',
    sceneSub: "Square brackets [ ] line up items in exact order",
    body: "Byte's robot squad arrived at the Lineup Lab, but their gear is scattered! Instead of making 10 separate variables, Byte packs everything into ONE Python list using square brackets [ ] and commas.",
    quote: "A Python list is an ordered lineup inside [ ] brackets!",
    bubble: "One variable name, lots of numbered seats! Even [] makes an empty list!",
    codePeek: [
      'crew = ["Nova", "Pixel", "Byte"]',
      'empty_bag = []',
      'mixed = ["Byte", 14, True]'
    ]
  },
  {
    id: 2,
    title: "Indexing & Negative Indexing",
    audioKey: "story_2",
    sceneEmoji: "🔢",
    sceneTag: "SEAT NUMBERS · [0] & [-1]",
    sceneBadge: 'crew[0] -> "Nova" | crew[-1] -> "Byte"',
    sceneSub: "Positive seats start at 0; negative seats count from the end",
    body: "Every seat in Byte's lineup has an index! Python starts counting from 0 on the left (crew[0]). Want the very last robot without counting? Use negative index -1 (crew[-1])!",
    quote: "First seat = [0]  |  Last seat = [-1]",
    bubble: "Zero-based indexing trips up rookies—seat 0 is always first!",
    codePeek: [
      'crew = ["Nova", "Pixel", "Dash", "Byte"]',
      'print(crew[0])   # Nova',
      'print(crew[-1])  # Byte'
    ],
    interactiveTest: {
      prompt: 'Quick Check! In crew = ["Nova", "Pixel", "Byte"], what gives "Byte"?',
      options: [
        { label: "crew[-1]", valid: true, msg: '✅ Yes! Index -1 always grabs the last item ("Byte")!' },
        { label: "crew[3]", valid: false, msg: "❌ IndexError! With 3 items, seats are 0, 1, and 2." },
        { label: "crew[0]", valid: false, msg: '🔵 crew[0] is the first item, "Nova"!' }
      ]
    }
  },
  {
    id: 3,
    title: "Slicing Lists — Grabbing a Team Chunk",
    audioKey: "story_3",
    sceneEmoji: "🍰",
    sceneTag: "SLICE SCANNER · [start:stop]",
    sceneBadge: 'crew[1:3] -> ["Pixel", "Dash"]',
    sceneSub: "Start is IN, Stop is OUT (stops right before stop)",
    body: "Need a group of items at once? Use a slice like crew[1:3]! Python starts at index 1 and stops right BEFORE index 3. Leave start blank ([:2]) to start at 0, or leave stop blank ([2:]) to go to the end!",
    quote: "list[start:stop] -> start is IN, stop is OUT!",
    bubble: "Slicing ALWAYS hands back a brand-new list!",
    codePeek: [
      'crew = ["Nova", "Pixel", "Dash", "Byte"]',
      'print(crew[1:3])  # ["Pixel", "Dash"]',
      'print(crew[:2])   # ["Nova", "Pixel"]',
      'print(crew[2:])   # ["Dash", "Byte"]'
    ]
  },
  {
    id: 4,
    title: "Mutability — Swapping Seats In Place",
    audioKey: "story_4",
    sceneEmoji: "🔄",
    sceneTag: "SWAP BAY · MUTABLE",
    sceneBadge: 'crew[1] = "Turbo"',
    sceneSub: "Lists are mutable—you can change any seat directly!",
    body: "Unlike strings, Python lists are mutable! That means you can swap an item right inside its seat using its index, like crew[1] = \"Turbo\". The list updates in place without creating a new list!",
    quote: "Mutable = Changeable!  list[index] = new_value",
    bubble: "Pixel went on break, so Turbo stepped right into Seat 1!",
    codePeek: [
      'crew = ["Nova", "Pixel", "Dash"]',
      'crew[1] = "Turbo"',
      'print(crew)  # ["Nova", "Turbo", "Dash"]'
    ],
    interactiveTest: {
      prompt: 'Swap Seat! If nums = [10, 20, 30], what does nums[-1] = 99 produce?',
      options: [
        { label: "[10, 20, 99]", valid: true, msg: "✅ Spot on! -1 is the last seat, so 30 becomes 99." },
        { label: "[99, 20, 30]", valid: false, msg: "❌ -1 is the LAST seat, not seat 0!" },
        { label: "[10, 20, 30, 99]", valid: false, msg: "❌ Assigning to [-1] replaces 30, it doesn't append!" }
      ]
    }
  },
  {
    id: 5,
    title: "Growing the Lineup: .append() & .insert()",
    audioKey: "story_5",
    sceneEmoji: "➕",
    sceneTag: "ADDITION FORGE",
    sceneBadge: ".append(x)  |  .insert(i, x)",
    sceneSub: "Join the back of the line or cut into any seat",
    body: "New robots arriving? Use .append(item) to add an item to the very END of the list. Need to place someone at a specific seat? Use .insert(index, item) and everyone after shifts right!",
    quote: ".append(x) -> back of line  |  .insert(i, x) -> seat i",
    bubble: "Careful! Never write line = line.append(x) — .append() returns None!",
    codePeek: [
      'line = ["Nova", "Byte"]',
      'line.append("Zed")      # ["Nova", "Byte", "Zed"]',
      'line.insert(1, "Ada")   # ["Nova", "Ada", "Byte", "Zed"]'
    ]
  },
  {
    id: 6,
    title: "Shrinking the Lineup: .remove() & .pop()",
    audioKey: "story_6",
    sceneEmoji: "➖",
    sceneTag: "EXIT HATCH",
    sceneBadge: ".remove(val)  |  .pop(index)",
    sceneSub: "Remove by value OR pop off by seat number",
    body: "Time to clear a seat? .remove(value) hunts down the FIRST matching value and deletes it. .pop() pops off the LAST item (or .pop(i) pops seat i) and even hands the removed item back to you!",
    quote: ".remove(value) by name  |  .pop(index) by seat",
    bubble: "Think of .pop() like popping the toppring off a stack—it returns what popped!",
    codePeek: [
      'bots = ["Nova", "Bug", "Byte", "Dash"]',
      'bots.remove("Bug")   # removes "Bug"',
      'last = bots.pop()    # pops "Dash" into last',
      'first = bots.pop(0)  # pops "Nova" into first'
    ]
  },
  {
    id: 7,
    title: ".sort(), len(), and Looping Over Lists",
    audioKey: "story_7",
    sceneEmoji: "🔁",
    sceneTag: "SORT & LOOP ORBIT",
    sceneBadge: ".sort()  |  len(items)  |  for x in items:",
    sceneSub: "Order, measure, and visit every item in the lineup",
    body: "Need your lineup organized? .sort() puts numbers smallest-to-largest (or A-to-Z for strings), and .sort(reverse=True) flips it! Use len(items) to count seats, and a for-loop to visit every item one by one.",
    quote: "len(items) counts  |  .sort() orders  |  for x in items: loops",
    bubble: "Byte can inspect 1,000 items in 2 lines with a for-loop!",
    codePeek: [
      'scores = [30, 10, 20]',
      'scores.sort()           # [10, 20, 30]',
      'print(len(scores))      # 3',
      'for s in scores: print(s)'
    ],
    interactiveTest: {
      prompt: "Quick Check! What does len([5, 10, 15, 20]) return?",
      options: [
        { label: "4", valid: true, msg: "✅ Correct! There are 4 items in the list." },
        { label: "3", valid: false, msg: "❌ Highest index is 3, but len() counts total items (4)!" },
        { label: "20", valid: false, msg: "❌ 20 is the last value, not the length!" }
      ]
    }
  },
  {
    id: 8,
    title: "Byte's Lineup Lab Is Ready! Step Inside!",
    audioKey: "story_8",
    sceneEmoji: "🧪",
    sceneTag: "ALL SYSTEMS GO",
    sceneBadge: "6 Interactive List Labs Unlocked",
    sceneSub: "Build, sort, detect, debug, and trace Python lists!",
    body: "Awesome work! You now know how Python lists store, index, slice, mutate, sort, and loop over data. Step into our 3 Simulation Stations with 6 hands-on labs to put your list powers to the test!",
    quote: "6 Interactive Labs Wait Inside Byte's Lineup Lab!",
    bubble: "Let's build and debug real Python lineups together!"
  }
];

/* =========================================================================
   ACTIVITY 1: LINEUP INDEX SLOT CHALLENGE (4 Progressive Rounds)
   ========================================================================= */
export const LINEUP_SLOT_ROUNDS = [
  {
    id: 1,
    level: "Level 1 · Starter Seats",
    title: "Fill Byte's First Lineup",
    instruction: "Drag (or tap) each item into the matching index seat!",
    hint: "Index [0] is the first item, [1] is second, [2] is third!",
    listName: "crew",
    slots: [
      { varName: "crew[0]", expectedValue: '"Nova"', dataType: "str", clue: "First seat (index 0)" },
      { varName: "crew[1]", expectedValue: '"Pixel"', dataType: "str", clue: "Second seat (index 1)" },
      { varName: "crew[2]", expectedValue: '"Byte"', dataType: "str", clue: "Third seat (index 2)" }
    ],
    tokens: ['"Byte"', '"Nova"', '"Pixel"']
  },
  {
    id: 2,
    level: "Level 2 · Negative Seats",
    title: "Count Backwards From the End!",
    instruction: "Match each value to its positive or negative index seat!",
    hint: "[-1] is the very last item, [-2] is second-to-last, [0] is first!",
    listName: "scores",
    slots: [
      { varName: "scores[0]", expectedValue: "10", dataType: "int", clue: "First score in lineup" },
      { varName: "scores[1]", expectedValue: "25", dataType: "int", clue: "Middle score (index 1)" },
      { varName: "scores[-2]", expectedValue: "50", dataType: "int", clue: "Second from the end" },
      { varName: "scores[-1]", expectedValue: "99", dataType: "int", clue: "Very last score (-1)" }
    ],
    tokens: ["99", "10", "50", "25"]
  },
  {
    id: 3,
    level: "Level 3 · Mixed Lineup",
    title: "Pack Byte's Mixed Gear List",
    instruction: "Place each data type into its exact seat in Byte's gear list!",
    hint: "Check the clue on each seat: string name, int level, float battery, or bool ready!",
    listName: "gear",
    slots: [
      { varName: "gear[0]", expectedValue: '"Jetpack"', dataType: "str", clue: "Item name (str)" },
      { varName: "gear[1]", expectedValue: "4", dataType: "int", clue: "Power level (int)" },
      { varName: "gear[-2]", expectedValue: "9.5", dataType: "int", clue: "Fuel liters (float)" },
      { varName: "gear[-1]", expectedValue: "True", dataType: "add", clue: "Ready switch (bool)" }
    ],
    tokens: ["True", "4", '"Jetpack"', "9.5"]
  },
  {
    id: 4,
    level: "Level 4 · Slice & Length",
    title: "Master the Lineup Expressions",
    instruction: "Match each list expression to its exact result!",
    hint: "len([10,20,30,40]) is 4; [:2] takes the first 2; [-1] is the last!",
    listName: "nums",
    slots: [
      { varName: "len(nums)", expectedValue: "4", dataType: "int", clue: "Total items in [10, 20, 30, 40]" },
      { varName: "nums[:2]", expectedValue: "[10, 20]", dataType: "list", clue: "First 2 items slice" },
      { varName: "nums[2:]", expectedValue: "[30, 40]", dataType: "list", clue: "From index 2 to end" },
      { varName: "nums[-1]", expectedValue: "40", dataType: "int", clue: "Last item in nums" }
    ],
    tokens: ["[30, 40]", "4", "40", "[10, 20]"]
  }
];

/* =========================================================================
   ACTIVITY 3: LIST METHOD SORTER (2 Progressive Rounds, 8 Cards Each)
   ========================================================================= */
export const METHOD_SORTER_ROUNDS = [
  {
    id: 1,
    level: "Round 1 · Core Operations",
    title: "Sort List Tools Into the 4 Lab Pods",
    instruction: "Drag (or tap) each Python list tool into its matching category pod!",
    hint: "Add = .append/.insert | Remove = .pop/.remove | Order = .sort/.reverse/len | Access = [0]/[:2]",
    items: [
      { id: "m1", display: ".append(x)", type: "add", reason: ".append(x) adds x to the end of the list." },
      { id: "m2", display: ".insert(0, x)", type: "add", reason: ".insert(0, x) adds x at index 0." },
      { id: "m3", display: ".pop()", type: "remove", reason: ".pop() removes and returns the last item." },
      { id: "m4", display: ".remove(x)", type: "remove", reason: ".remove(x) deletes the first matching value x." },
      { id: "m5", display: ".sort()", type: "order", reason: ".sort() arranges the list in order." },
      { id: "m6", display: "len(items)", type: "order", reason: "len(items) measures how many items are in the list." },
      { id: "m7", display: "items[0]", type: "access", reason: "items[0] reads the first seat without changing the list." },
      { id: "m8", display: "items[1:3]", type: "access", reason: "items[1:3] slices out a chunk of seats." }
    ]
  },
  {
    id: 2,
    level: "Round 2 · Pro Lineup Tools",
    title: "Sort Advanced List Operations!",
    instruction: "Classify these trickier list expressions into the right pod!",
    hint: ".extend() grows, .clear()/del shrinks, .reverse()/.count() orders or counts, [-1]/[::-1] reads or slices.",
    items: [
      { id: "m9", display: ".extend([4,5])", type: "add", reason: ".extend() adds multiple items to the end." },
      { id: "m10", display: "a + b", type: "add", reason: "a + b joins two lists together." },
      { id: "m11", display: ".clear()", type: "remove", reason: ".clear() removes every item from the list." },
      { id: "m12", display: "del items[1]", type: "remove", reason: "del items[1] deletes the item at index 1." },
      { id: "m13", display: ".reverse()", type: "order", reason: ".reverse() flips the order of items in place." },
      { id: "m14", display: ".sort(reverse=True)", type: "order", reason: ".sort(reverse=True) orders items largest-to-smallest." },
      { id: "m15", display: "items[-1]", type: "access", reason: "items[-1] reads the last item in the list." },
      { id: "m16", display: "items[:-1]", type: "access", reason: "items[:-1] slices all items except the last one." }
    ]
  }
];

/* =========================================================================
   ACTIVITY 4: LIST CLUE DETECTIVE (6 Cases)
   ========================================================================= */
export const LIST_DETECTIVE_CASES = [
  {
    id: 1,
    clueTitle: "Case #1: Negative Seat",
    code: ['bots = ["Nova", "Pixel", "Dash", "Byte"]', "result = bots[-2]"],
    question: "What value is stored in result?",
    clue: "Count backwards from the end: -1 is 'Byte', so -2 is one step left!",
    answer: '"Dash"',
    options: ['"Dash"', '"Pixel"', '"Byte"', '"Nova"'],
    explanation: 'bots[-1] is "Byte", and bots[-2] is "Dash".'
  },
  {
    id: 2,
    clueTitle: "Case #2: Stop Is Excluded!",
    code: ["nums = [10, 20, 30, 40, 50]", "result = nums[1:4]"],
    question: "What list is stored in result?",
    clue: "Start at index 1 (20) and stop right BEFORE index 4 (50)!",
    answer: "[20, 30, 40]",
    options: ["[20, 30, 40]", "[20, 30, 40, 50]", "[10, 20, 30]", "[30, 40]"],
    explanation: "nums[1:4] includes indices 1, 2, and 3: [20, 30, 40]."
  },
  {
    id: 3,
    clueTitle: "Case #3: Popped Value",
    code: ['bag = ["key", "gem", "map"]', "found = bag.pop(1)"],
    question: "What is stored in found after .pop(1)?",
    clue: ".pop(1) removes and returns the item at index 1!",
    answer: '"gem"',
    options: ['"gem"', '"key"', '"map"', '["key", "map"]'],
    explanation: 'Index 1 is "gem", so bag.pop(1) returns "gem" into found.'
  },
  {
    id: 4,
    clueTitle: "Case #4: Nested Grid",
    code: ["grid = [[2, 4], [6, 8]]", "val = grid[1][0]"],
    question: "What number is in val?",
    clue: "grid[1] is the second inner list [6, 8]. Now take index [0] of [6, 8]!",
    answer: "6",
    options: ["6", "8", "2", "4"],
    explanation: "grid[1] is [6, 8], and its index 0 is 6."
  },
  {
    id: 5,
    clueTitle: "Case #5: Remove First Match",
    code: ["nums = [5, 2, 5, 8]", "nums.remove(5)"],
    question: "What does nums look like now?",
    clue: ".remove(5) deletes only the FIRST 5 it finds from the left!",
    answer: "[2, 5, 8]",
    options: ["[2, 5, 8]", "[2, 8]", "[5, 2, 8]", "[5, 5, 8]"],
    explanation: "Only the first 5 (at index 0) is removed, leaving [2, 5, 8]."
  },
  {
    id: 6,
    clueTitle: "Case #6: Reverse vs Sort",
    code: ["nums = [3, 1, 4]", "nums.reverse()"],
    question: "What is nums after .reverse()?",
    clue: ".reverse() flips the current order backwards—it does NOT sort smallest-to-largest!",
    answer: "[4, 1, 3]",
    options: ["[4, 1, 3]", "[1, 3, 4]", "[4, 3, 1]", "[3, 1, 4]"],
    explanation: "Flipping [3, 1, 4] backwards gives [4, 1, 3]."
  }
];

/* =========================================================================
   ACTIVITY 5: FIX THE LIST BUG (5 Interactive Debugging Challenges)
   ========================================================================= */
export const FIX_LIST_CHALLENGES = [
  {
    id: 1,
    difficulty: "Bug 1 · Bracket Mix-up",
    story: "Byte tried to make a list, but used parentheses ( ) instead of square brackets!",
    brokenCode: "scores = (10, 20, 30)\nscores.append(40)",
    errorMsg: "AttributeError: 'tuple' object has no attribute 'append'",
    hint: "Lists use square brackets [ ], not parentheses ( )!",
    options: [
      { label: "scores = [10, 20, 30]", correct: true, why: "Square brackets [ ] create a mutable Python list that supports .append()!" },
      { label: "scores = {10, 20, 30}", correct: false, why: "Curly braces { } create a set, not a list." },
      { label: "scores = [10 20 30]", correct: false, why: "List items must be separated by commas!" }
    ]
  },
  {
    id: 2,
    difficulty: "Bug 2 · Off-By-One Index",
    story: "Byte wants the LAST item of a 3-item list, but wrote index 3!",
    brokenCode: 'bots = ["Nova", "Pixel", "Byte"]\nprint(bots[3])',
    errorMsg: "IndexError: list index out of range",
    hint: "With 3 items, seats are 0, 1, 2 (or use -1 for the last item)!",
    options: [
      { label: "print(bots[-1])", correct: true, why: "bots[-1] (or bots[2]) safely gets the last item 'Byte'!" },
      { label: "print(bots[4])", correct: false, why: "Index 4 is even further out of range!" },
      { label: "print(bots[0])", correct: false, why: "bots[0] prints 'Nova' (the first item), not the last." }
    ]
  },
  {
    id: 3,
    difficulty: "Bug 3 · The .append() Trap",
    story: "Byte assigned nums.append(4) back to nums and wiped out the whole list!",
    brokenCode: "nums = [1, 2, 3]\nnums = nums.append(4)\nprint(nums)",
    errorMsg: "Output is None instead of [1, 2, 3, 4]!",
    hint: ".append() changes the list in place—don't assign it with nums = !",
    options: [
      { label: "nums.append(4)", correct: true, why: "Calling nums.append(4) directly updates nums in place to [1, 2, 3, 4]!" },
      { label: "nums = nums.sort()", correct: false, why: ".sort() also returns None!" },
      { label: "nums.append = 4", correct: false, why: "append is a method and needs parentheses: append(4)." }
    ]
  },
  {
    id: 4,
    difficulty: "Bug 4 · Wrong Remove Method",
    story: "Byte wants to remove the item at index 0 using .remove(0), but 0 isn't in the list!",
    brokenCode: 'crew = ["Nova", "Byte"]\ncrew.remove(0)',
    errorMsg: "ValueError: list.remove(x): x not in list",
    hint: ".remove() takes a VALUE, whereas .pop(0) removes by INDEX!",
    options: [
      { label: "crew.pop(0)", correct: true, why: ".pop(0) removes the item at index 0 ('Nova')!" },
      { label: 'crew.remove("0")', correct: false, why: '"0" is also not in crew!' },
      { label: "crew.pop()", correct: false, why: ".pop() with no index removes the LAST item ('Byte'), not index 0." }
    ]
  },
  {
    id: 5,
    difficulty: "Bug 5 · Mixed-Type Sort Crash",
    story: "Byte tried to .sort() a list with both strings and numbers!",
    brokenCode: 'items = [10, "Byte", 5]\nitems.sort()',
    errorMsg: "TypeError: '<' not supported between instances of 'str' and 'int'",
    hint: "All items in .sort() must be comparable—like all numbers or all strings!",
    options: [
      { label: "items = [10, 2, 5]", correct: true, why: "With all numbers, items.sort() cleanly sorts to [2, 5, 10]!" },
      { label: 'items = [10, "Byte", True]', correct: false, why: "Still mixes int and str, which causes TypeError!" },
      { label: "items.sort(0)", correct: false, why: ".sort() does not take a positional argument 0." }
    ]
  }
];

/* =========================================================================
   ACTIVITY 6: GUESS THE LIST OUTPUT (5 Trace Challenges)
   ========================================================================= */
export const LIST_OUTPUT_CHALLENGES = [
  {
    id: 1,
    difficulty: "Trace 1 · Append & Pop",
    code: [
      "nums = [10, 20]",
      "nums.append(30)",
      "nums.pop(0)",
      "print(nums)"
    ],
    terminalOutput: "[20, 30]",
    options: ["[20, 30]", "[10, 20]", "[30, 20]", "[10, 30]"],
    correctIndex: 0,
    hint: "append(30) -> [10, 20, 30]. Then pop(0) removes 10!",
    explanation: "After appending 30 and popping index 0 (10), nums is [20, 30]."
  },
  {
    id: 2,
    difficulty: "Trace 2 · Mutate & Slice",
    code: [
      'bots = ["A", "B", "C", "D"]',
      'bots[1] = "Z"',
      "print(bots[1:3])"
    ],
    terminalOutput: "['Z', 'C']",
    options: ["['Z', 'C']", "['B', 'C']", "['Z', 'C', 'D']", "['A', 'Z']"],
    correctIndex: 0,
    hint: "bots[1] becomes 'Z', so bots is ['A', 'Z', 'C', 'D']. Slice [1:3] takes seats 1 and 2!",
    explanation: "bots[1:3] slices indices 1 and 2 from the updated list: ['Z', 'C']."
  },
  {
    id: 3,
    difficulty: "Trace 3 · Insert & Length",
    code: [
      "x = [5, 15]",
      "x.insert(1, 10)",
      "x.append(20)",
      "print(len(x), x[-1])"
    ],
    terminalOutput: "4 20",
    options: ["4 20", "3 20", "4 15", "3 15"],
    correctIndex: 0,
    hint: "insert(1, 10) -> [5, 10, 15]. append(20) -> [5, 10, 15, 20]. Count length and last item!",
    explanation: "x has 4 items and its last item x[-1] is 20, so it prints 4 20."
  },
  {
    id: 4,
    difficulty: "Trace 4 · Sort & Pop",
    code: [
      "scores = [40, 10, 30, 20]",
      "scores.sort(reverse=True)",
      "top = scores.pop(0)",
      "print(top)"
    ],
    terminalOutput: "40",
    options: ["40", "10", "20", "[40, 30, 20, 10]"],
    correctIndex: 0,
    hint: "sort(reverse=True) puts largest first: [40, 30, 20, 10]. pop(0) grabs index 0!",
    explanation: "40 moves to index 0 after reverse sorting, and pop(0) returns 40."
  },
  {
    id: 5,
    difficulty: "Trace 5 · Loop Accumulator",
    code: [
      "out = []",
      "for n in [1, 2, 3]:",
      "    out.append(n + 10)",
      "print(out)"
    ],
    terminalOutput: "[11, 12, 13]",
    options: ["[11, 12, 13]", "[1, 2, 3, 10]", "[13]", "[10, 11, 12]"],
    correctIndex: 0,
    hint: "Each n (1, 2, 3) has 10 added and is appended to out!",
    explanation: "1+10=11, 2+10=12, 3+10=13 -> [11, 12, 13]."
  }
];

/* =========================================================================
   10 PRACTICE GALAXY WORLDS (Easy W1-W3 -> Medium W4-W7 -> Hard W8-W10)
   ========================================================================= */
export const PRACTICE_WORLDS = [
  { id: 1, name: "Bracket Bay", icon: "📋", range: "Easy" },
  { id: 2, name: "Zero-Index Zone", icon: "0️⃣", range: "Easy" },
  { id: 3, name: "Negative Nebula", icon: "🔙", range: "Easy" },
  { id: 4, name: "Slice Station", icon: "🍰", range: "Medium" },
  { id: 5, name: "Mutate Dock", icon: "🔄", range: "Medium" },
  { id: 6, name: "Append Forge", icon: "➕", range: "Medium" },
  { id: 7, name: "Pop Reactor", icon: "💥", range: "Medium" },
  { id: 8, name: "Sort Orbit", icon: "📊", range: "Hard" },
  { id: 9, name: "Loop Galaxy", icon: "🔁", range: "Hard" },
  { id: 10, name: "Lineup Citadel", icon: "👑", range: "Hard" }
];

export function makeQuestion(worldIndex = 0, qIndex = 0) {
  const world = PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0];
  const worldBank = PRACTICE_QUESTION_BANK[worldIndex] || PRACTICE_QUESTION_BANK[0];
  const item = worldBank[qIndex % worldBank.length];

  const correctAnswer = item.options[item.correctIndex];
  const shuffledOptions = [...item.options];
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
  }

  return {
    ...item,
    world,
    options: shuffledOptions,
    correctIndex: shuffledOptions.indexOf(correctAnswer)
  };
}
