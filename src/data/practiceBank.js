/* =========================================================================
   100 DISTINCT PYTHON LISTS QUESTIONS (10 WORLDS x 10 UNIQUE QUESTIONS)
   Progressing: Easy (W1-W3) -> Medium (W4-W7) -> Hard (W8-W10)
   ========================================================================= */

export function toSpokenPython(text) {
  return String(text)
    .replace(/\.append\(([^)]*)\)/g, ' dot append $1')
    .replace(/\.insert\(([^)]*)\)/g, ' dot insert $1')
    .replace(/\.remove\(([^)]*)\)/g, ' dot remove $1')
    .replace(/\.pop\(([^)]*)\)/g, ' dot pop $1')
    .replace(/\.sort\(([^)]*)\)/g, ' dot sort $1')
    .replace(/\.reverse\(\)/g, ' dot reverse')
    .replace(/\blen\(([^)]*)\)/g, 'length of $1')
    .replace(/\bprint\(([^)]*)\)/g, 'print $1')
    .replace(/\[\]/g, 'empty brackets')
    .replace(/==/g, 'double equals')
    .replace(/=/g, ' equals ')
    .replace(/"([^"]*)"/g, 'quotes $1 quotes')
    .replace(/'([^']*)'/g, 'quotes $1 quotes')
    .replace(/\s+/g, ' ')
    .trim();
}

const RAW_WORLDS_QUESTIONS = [
  // ================= WORLD 0 (EASY): BRACKET BAY — Creating Lists & Basics =================
  [
    {
      prompt: "Which brackets are used to create a Python list?",
      hint: "Look at the flat-edged brackets on your keyboard next to P.",
      options: ["Square brackets [ ]", "Curly braces { }", "Parentheses ( )", "Angle brackets < >"],
      correctIndex: 0,
      diagramData: { varName: "lineup", valueDisplay: '["Nova", "Byte"]', codeLines: ['lineup = ["Nova", "Byte"]'] },
      explanation: "Python lists are always wrapped in square brackets [ ]."
    },
    {
      prompt: "How do you create an empty list in Byte's Lineup Lab?",
      hint: "Use square brackets with nothing inside.",
      options: ["items = []", "items = ()", "items = {}", "items = empty"],
      correctIndex: 0,
      diagramData: { varName: "items", valueDisplay: "[]", codeLines: ["items = []"] },
      explanation: "An empty pair of square brackets [] creates an empty list with 0 items."
    },
    {
      prompt: "What separates each item inside a Python list?",
      hint: "Look between 10, 20, and 30 in nums = [10, 20, 30].",
      options: ["A comma (,)", "A semicolon (;)", "A colon (:)", "A period (.)"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30]"] },
      explanation: "Items in a Python list are separated by commas."
    },
    {
      prompt: "Can a single Python list hold different data types like strings and numbers together?",
      hint: "Think about ['Byte', 5, True].",
      options: ["Yes, lists can mix types", "No, only numbers", "No, only strings", "Only if you use ( )"],
      correctIndex: 0,
      diagramData: { codeLines: ['bot = ["Byte", 5, True]'] },
      explanation: "Python lists are flexible and can hold strings, ints, floats, Booleans, and even other lists!"
    },
    {
      prompt: "What does type([1, 2, 3]) return in Python?",
      hint: "What data structure uses square brackets?",
      options: ["<class 'list'>", "<class 'int'>", "<class 'str'>", "<class 'tuple'>"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [1, 2, 3]", "print(type(nums))"] },
      explanation: "Square brackets create a list, so type() reports <class 'list'>."
    },
    {
      prompt: "Which line creates a valid list of three scores?",
      hint: "Check for square brackets and commas.",
      options: ["scores = [10, 20, 30]", "scores = (10, 20, 30)", "scores = [10 20 30]", "scores = {10, 20, 30}"],
      correctIndex: 0,
      diagramData: { codeLines: ["# Store 10, 20, 30 in a list"] },
      explanation: "scores = [10, 20, 30] uses square brackets and commas between items."
    },
    {
      prompt: "Are Python lists ordered (meaning items stay in the order you put them)?",
      hint: "In Byte's Lineup Lab, Seat 0, Seat 1, Seat 2 keep their exact order.",
      options: ["Yes, lists keep their exact order", "No, Python scrambles them", "Only for numbers", "Only when sorted"],
      correctIndex: 0,
      diagramData: { codeLines: ['bots = ["A", "B", "C"]', "print(bots)"] },
      explanation: "Lists are ordered sequences—items stay in the exact order they are placed."
    },
    {
      prompt: "Can a Python list contain duplicate (repeated) values like [5, 5, 8]?",
      hint: "Two robots in a lineup can have the same score!",
      options: ["Yes, duplicates are allowed", "No, duplicates cause an error", "Python deletes duplicates", "Only for strings"],
      correctIndex: 0,
      diagramData: { codeLines: ["rolls = [5, 5, 8]", "print(rolls)"] },
      explanation: "Python lists allow duplicate values because each item sits at its own index."
    },
    {
      prompt: "What is printed by: print([4, 8, 12])?",
      hint: "Printing a list shows the whole list with its brackets.",
      options: ["[4, 8, 12]", "4 8 12", "24", "3"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [4, 8, 12]", "print(nums)"] },
      explanation: "print(nums) displays the entire list: [4, 8, 12]."
    },
    {
      prompt: "How many items are in the list pets = ['cat', 'dog', 'owl', 'fox']?",
      hint: "Count the comma-separated items inside the brackets.",
      options: ["4", "3", "5", "0"],
      correctIndex: 0,
      diagramData: { codeLines: ["pets = ['cat', 'dog', 'owl', 'fox']"] },
      explanation: "There are 4 items: 'cat', 'dog', 'owl', and 'fox'."
    }
  ],

  // ================= WORLD 1 (EASY): ZERO-INDEX ZONE — Positive Indexing =================
  [
    {
      prompt: "In Python, what index number does the VERY FIRST item in a list have?",
      hint: "Python starts counting seats at 0, not 1!",
      options: ["0", "1", "-1", "2"],
      correctIndex: 0,
      diagramData: { codeLines: ['crew = ["Nova", "Pixel", "Byte"]', "print(crew[0])"] },
      explanation: "Python uses zero-based indexing, so the first item is always at index 0."
    },
    {
      prompt: "What does bots[0] print if bots = ['Nova', 'Pixel', 'Dash']?",
      hint: "Index 0 is the very first item in the lineup.",
      options: ["Nova", "Pixel", "Dash", "0"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['Nova', 'Pixel', 'Dash']", "print(bots[0])"] },
      explanation: "Index 0 points to the first item, 'Nova'."
    },
    {
      prompt: "What does nums[2] print if nums = [10, 20, 30, 40]?",
      hint: "Count from 0: 10 is [0], 20 is [1], 30 is [2].",
      options: ["30", "20", "40", "10"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30, 40]", "print(nums[2])"] },
      explanation: "Index 0 is 10, index 1 is 20, and index 2 is 30."
    },
    {
      prompt: "If colors = ['red', 'blue', 'green'], which expression gets 'blue'?",
      hint: "'red' is at 0, so 'blue' is right next to it.",
      options: ["colors[1]", "colors[2]", "colors[0]", "colors(1)"],
      correctIndex: 0,
      diagramData: { codeLines: ["colors = ['red', 'blue', 'green']"] },
      explanation: "'blue' is the second item, which is at index 1: colors[1]."
    },
    {
      prompt: "What happens if you run items[5] on a list with only 3 items?",
      hint: "There is no Seat 5 in a 3-seat lineup!",
      options: ["IndexError", "It prints None", "It prints the last item", "It adds 5"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["items = ['a', 'b', 'c']", "print(items[5])"] },
      explanation: "Asking for an index that doesn't exist raises an IndexError."
    },
    {
      prompt: "If scores = [100, 250, 500], what is scores[0] + scores[1]?",
      hint: "scores[0] is 100 and scores[1] is 250.",
      options: ["350", "100250", "750", "600"],
      correctIndex: 0,
      diagramData: { codeLines: ["scores = [100, 250, 500]", "print(scores[0] + scores[1])"] },
      explanation: "100 + 250 equals 350."
    },
    {
      prompt: "Which index gets 'Byte' from team = ['Kai', 'Mia', 'Leo', 'Byte']?",
      hint: "Count 0, 1, 2, 3 from the left.",
      options: ["3", "4", "2", "1"],
      correctIndex: 0,
      diagramData: { codeLines: ["team = ['Kai', 'Mia', 'Leo', 'Byte']"] },
      explanation: "'Kai'=0, 'Mia'=1, 'Leo'=2, 'Byte'=3."
    },
    {
      prompt: "What is printed by: letters = ['A', 'B', 'C', 'D']; print(letters[1])?",
      hint: "Index 1 is the second item.",
      options: ["B", "A", "C", "D"],
      correctIndex: 0,
      diagramData: { codeLines: ["letters = ['A', 'B', 'C', 'D']", "print(letters[1])"] },
      explanation: "letters[0] is 'A', so letters[1] is 'B'."
    },
    {
      prompt: "For a list of 6 items, what is the largest positive index?",
      hint: "Start at 0: 0, 1, 2, 3, 4, ...",
      options: ["5", "6", "7", "4"],
      correctIndex: 0,
      diagramData: { codeLines: ["# 6 items: seats 0, 1, 2, 3, 4, ?"] },
      explanation: "Because indexing starts at 0, 6 items use indices 0 through 5."
    },
    {
      prompt: "What does gear[3] print if gear = ['helm', 'boots', 'cape', 'jet']?",
      hint: "Count 0, 1, 2, 3.",
      options: ["jet", "cape", "boots", "IndexError"],
      correctIndex: 0,
      diagramData: { codeLines: ["gear = ['helm', 'boots', 'cape', 'jet']", "print(gear[3])"] },
      explanation: "Index 3 is the 4th item, 'jet'."
    }
  ],

  // ================= WORLD 2 (EASY): NEGATIVE INDEX NEBULA =================
  [
    {
      prompt: "What does index -1 ALWAYS give you in a non-empty Python list?",
      hint: "Negative indices count backwards from the end!",
      options: ["The last item", "The first item", "An error", "The middle item"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['Nova', 'Pixel', 'Byte']", "print(bots[-1])"] },
      explanation: "Index -1 always points to the very last item in the list."
    },
    {
      prompt: "What does nums[-1] print if nums = [5, 10, 15, 20]?",
      hint: "-1 is the last item on the right.",
      options: ["20", "5", "15", "-1"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [5, 10, 15, 20]", "print(nums[-1])"] },
      explanation: "nums[-1] is the last item, 20."
    },
    {
      prompt: "What does nums[-2] print if nums = [5, 10, 15, 20]?",
      hint: "-1 is 20, so -2 is one step to the left!",
      options: ["15", "10", "20", "5"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [5, 10, 15, 20]", "print(nums[-2])"] },
      explanation: "Counting backwards: -1 is 20, and -2 is 15."
    },
    {
      prompt: "If fruits = ['apple', 'mango', 'kiwi'], which index gets 'apple' using negative indexing?",
      hint: "'kiwi' is -1, 'mango' is -2, so 'apple' is...",
      options: ["fruits[-3]", "fruits[-1]", "fruits[-2]", "fruits[-0]"],
      correctIndex: 0,
      diagramData: { codeLines: ["fruits = ['apple', 'mango', 'kiwi']"] },
      explanation: "Counting backwards from -1: 'kiwi'=-1, 'mango'=-2, 'apple'=-3."
    },
    {
      prompt: "What is printed by: stars = ['Sun', 'Vega', 'Sirius']; print(stars[-2])?",
      hint: "-1 is 'Sirius', -2 is one before it.",
      options: ["Vega", "Sirius", "Sun", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["stars = ['Sun', 'Vega', 'Sirius']", "print(stars[-2])"] },
      explanation: "stars[-2] is the second-to-last item, 'Vega'."
    },
    {
      prompt: "In x = [10, 20, 30], which two expressions give the SAME item 30?",
      hint: "30 is at positive index 2 and at the very end.",
      options: ["x[2] and x[-1]", "x[3] and x[-1]", "x[2] and x[-2]", "x[1] and x[-1]"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = [10, 20, 30]"] },
      explanation: "30 is at index 2 from the start and index -1 from the end."
    },
    {
      prompt: "What happens if you run x[-4] when x = [10, 20, 30]?",
      hint: "There are only 3 items: -1, -2, -3.",
      options: ["IndexError", "It prints 10", "It prints 30", "It wraps around to 20"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["x = [10, 20, 30]", "print(x[-4])"] },
      explanation: "A 3-item list only has negative indices -1, -2, and -3. -4 causes an IndexError."
    },
    {
      prompt: "What is the result of: nums = [2, 4, 6, 8]; print(nums[0] + nums[-1])?",
      hint: "nums[0] is 2 and nums[-1] is 8.",
      options: ["10", "6", "12", "4"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [2, 4, 6, 8]", "print(nums[0] + nums[-1])"] },
      explanation: "2 (first) + 8 (last) = 10."
    },
    {
      prompt: "Which negative index gets 'C' from letters = ['A', 'B', 'C', 'D']?",
      hint: "'D' is -1, so 'C' is one step left.",
      options: ["-2", "-1", "-3", "-4"],
      correctIndex: 0,
      diagramData: { codeLines: ["letters = ['A', 'B', 'C', 'D']"] },
      explanation: "'D' is -1, and 'C' is -2."
    },
    {
      prompt: "If bag = ['key'], what does bag[-1] print?",
      hint: "Even with 1 item, -1 is the last (and only) item!",
      options: ["key", "IndexError", "[]", "None"],
      correctIndex: 0,
      diagramData: { codeLines: ["bag = ['key']", "print(bag[-1])"] },
      explanation: "In a 1-item list, both bag[0] and bag[-1] return 'key'."
    }
  ],

  // ================= WORLD 3 (MEDIUM): SLICE STATION — Slicing Lists =================
  [
    {
      prompt: "What does nums[1:3] return if nums = [10, 20, 30, 40, 50]?",
      hint: "Slicing [start:stop] includes start (1) and STOPS BEFORE stop (3)!",
      options: ["[20, 30]", "[20, 30, 40]", "[10, 20, 30]", "[30, 40]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30, 40, 50]", "print(nums[1:3])"] },
      explanation: "nums[1:3] takes indices 1 and 2 (stopping before 3), giving [20, 30]."
    },
    {
      prompt: "What does letters[:2] return if letters = ['a', 'b', 'c', 'd']?",
      hint: "Leaving start blank starts from index 0!",
      options: ["['a', 'b']", "['a', 'b', 'c']", "['c', 'd']", "['b', 'c']"],
      correctIndex: 0,
      diagramData: { codeLines: ["letters = ['a', 'b', 'c', 'd']", "print(letters[:2])"] },
      explanation: "letters[:2] is the same as letters[0:2], returning indices 0 and 1: ['a', 'b']."
    },
    {
      prompt: "What does letters[2:] return if letters = ['a', 'b', 'c', 'd']?",
      hint: "Leaving stop blank goes all the way to the end!",
      options: ["['c', 'd']", "['a', 'b']", "['b', 'c', 'd']", "['c']"],
      correctIndex: 0,
      diagramData: { codeLines: ["letters = ['a', 'b', 'c', 'd']", "print(letters[2:])"] },
      explanation: "letters[2:] starts at index 2 ('c') and goes to the end: ['c', 'd']."
    },
    {
      prompt: "In Python slicing list[start:stop], is the stop index included?",
      hint: "Remember: start is IN, stop is OUT!",
      options: ["No, it stops just before stop", "Yes, both are included", "Only for negative numbers", "Only if the list has ints"],
      correctIndex: 0,
      diagramData: { codeLines: ["# list[start:stop]"] },
      explanation: "In Python slicing, start is inclusive and stop is exclusive."
    },
    {
      prompt: "What does items[:] return?",
      hint: "Both start and stop are blank—from beginning to end!",
      options: ["A full copy of the list", "An empty list []", "Only the first item", "A SyntaxError"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = [1, 2, 3]", "copy = items[:]"] },
      explanation: "items[:] slices from start to end, creating a shallow copy of the whole list."
    },
    {
      prompt: "What does x[0:1] return if x = ['Byte', 'Nova', 'Pixel']?",
      hint: "Slicing ALWAYS returns a list, even with 1 item!",
      options: ["['Byte']", "'Byte'", "['Byte', 'Nova']", "[]"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = ['Byte', 'Nova', 'Pixel']", "print(x[0:1])"] },
      explanation: "Slicing a list always returns a new list, so x[0:1] returns ['Byte']."
    },
    {
      prompt: "What does nums[-2:] return if nums = [10, 20, 30, 40]?",
      hint: "Start at index -2 (30) and go to the end.",
      options: ["[30, 40]", "[10, 20]", "[20, 30]", "[40, 30]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30, 40]", "print(nums[-2:])"] },
      explanation: "nums[-2:] starts 2 from the end and slices to the end: [30, 40]."
    },
    {
      prompt: "What does nums[:-1] return if nums = [10, 20, 30, 40]?",
      hint: "Start at 0 and stop BEFORE the last item (-1).",
      options: ["[10, 20, 30]", "[40]", "[20, 30, 40]", "[10, 20]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30, 40]", "print(nums[:-1])"] },
      explanation: "nums[:-1] gives every item except the last one: [10, 20, 30]."
    },
    {
      prompt: "What does nums[::2] return if nums = [0, 1, 2, 3, 4, 5]?",
      hint: "The third number (2) is the step—every 2nd item!",
      options: ["[0, 2, 4]", "[1, 3, 5]", "[0, 1, 2]", "[2, 4]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [0, 1, 2, 3, 4, 5]", "print(nums[::2])"] },
      explanation: "Step 2 picks indices 0, 2, and 4, giving [0, 2, 4]."
    },
    {
      prompt: "What does nums[::-1] do to a list?",
      hint: "Step -1 walks backwards from end to start!",
      options: ["Returns a reversed copy of the list", "Deletes the last item", "Sorts alphabetically", "Causes an error"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [1, 2, 3]", "print(nums[::-1])"] },
      explanation: "A step of -1 slices backwards, returning [3, 2, 1]."
    }
  ],

  // ================= WORLD 4 (MEDIUM): MUTATE DOCK — Mutability & len() =================
  [
    {
      prompt: "What does it mean that Python lists are 'mutable'?",
      hint: "Can you swap out an item inside an existing list?",
      options: ["You can change items in place", "Lists cannot be changed", "Lists only hold numbers", "Lists disappear after printing"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['A', 'B']", "bots[1] = 'Z'"] },
      explanation: "Mutable means changeable—you can modify, add, or remove items in the same list."
    },
    {
      prompt: "What is bots after: bots = ['Nova', 'Pixel', 'Dash']; bots[1] = 'Byte'?",
      hint: "Index 1 ('Pixel') gets replaced with 'Byte'.",
      options: ["['Nova', 'Byte', 'Dash']", "['Byte', 'Pixel', 'Dash']", "['Nova', 'Pixel', 'Byte']", "['Nova', 'Byte', 'Pixel', 'Dash']"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['Nova', 'Pixel', 'Dash']", "bots[1] = 'Byte'", "print(bots)"] },
      explanation: "bots[1] = 'Byte' replaces the item at index 1 ('Pixel') with 'Byte'."
    },
    {
      prompt: "What does len(['a', 'b', 'c', 'd']) return?",
      hint: "len() counts how many items are in the list.",
      options: ["4", "3", "5", "abcd"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = ['a', 'b', 'c', 'd']", "print(len(items))"] },
      explanation: "len() returns the total number of items in the list, which is 4."
    },
    {
      prompt: "What does len([]) return?",
      hint: "How many items are in an empty list?",
      options: ["0", "1", "None", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["empty = []", "print(len(empty))"] },
      explanation: "An empty list has 0 items, so len([]) is 0."
    },
    {
      prompt: "What is nums after: nums = [5, 10, 15]; nums[-1] = 99?",
      hint: "-1 is the last seat (15).",
      options: ["[5, 10, 99]", "[99, 10, 15]", "[5, 99, 15]", "[5, 10, 15, 99]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [5, 10, 15]", "nums[-1] = 99", "print(nums)"] },
      explanation: "nums[-1] = 99 updates the last item from 15 to 99."
    },
    {
      prompt: "What does nums[0] = nums[0] + 5 do if nums = [10, 20]?",
      hint: "10 + 5 = 15 goes back into seat 0.",
      options: ["Changes nums to [15, 20]", "Changes nums to [10, 25]", "Adds 5 to the end", "Causes an error"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20]", "nums[0] = nums[0] + 5"] },
      explanation: "nums[0] reads 10, adds 5 to get 15, and stores 15 back into nums[0]."
    },
    {
      prompt: "If items = ['x', 'y', 'z'], what is items[len(items) - 1]?",
      hint: "len(items) is 3, so 3 - 1 = 2.",
      options: ["'z'", "'y'", "'x'", "IndexError"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = ['x', 'y', 'z']", "print(items[len(items) - 1])"] },
      explanation: "len(items) - 1 is 2, which is the last item 'z'."
    },
    {
      prompt: "What is printed by: a = [1, 2]; b = [3, 4]; print(a + b)?",
      hint: "Using + on two lists joins them into one lineup!",
      options: ["[1, 2, 3, 4]", "[4, 6]", "10", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["a = [1, 2]", "b = [3, 4]", "print(a + b)"] },
      explanation: "The + operator concatenates (joins) two lists: [1, 2, 3, 4]."
    },
    {
      prompt: "What is printed by: print(['Hi'] * 3)?",
      hint: "Multiplying a list by 3 repeats its items 3 times.",
      options: ["['Hi', 'Hi', 'Hi']", "['Hi3']", "['Hi', 3]", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["print(['Hi'] * 3)"] },
      explanation: "['Hi'] * 3 repeats the item 3 times: ['Hi', 'Hi', 'Hi']."
    },
    {
      prompt: "What is x after: x = [1, 2, 3, 4]; x[1:3] = [20, 30]?",
      hint: "Indices 1 and 2 (2 and 3) are replaced by 20 and 30.",
      options: ["[1, 20, 30, 4]", "[1, 20, 30, 3, 4]", "[20, 30, 3, 4]", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = [1, 2, 3, 4]", "x[1:3] = [20, 30]", "print(x)"] },
      explanation: "Slice assignment replaces indices 1 and 2 with [20, 30], giving [1, 20, 30, 4]."
    }
  ],

  // ================= WORLD 5 (MEDIUM): APPEND & INSERT FORGE =================
  [
    {
      prompt: "Where does .append(item) always add the new item?",
      hint: "Think of joining the back of the lineup!",
      options: ["At the end of the list", "At index 0", "In the middle", "In alphabetical order"],
      correctIndex: 0,
      diagramData: { codeLines: ["line = ['A', 'B']", "line.append('C')"] },
      explanation: ".append() always adds a single item to the very end of the list."
    },
    {
      prompt: "What is line after: line = [1, 2]; line.append(3)?",
      hint: "3 joins the end of [1, 2].",
      options: ["[1, 2, 3]", "[3, 1, 2]", "[1, 3, 2]", "[1, 2]"],
      correctIndex: 0,
      diagramData: { codeLines: ["line = [1, 2]", "line.append(3)", "print(line)"] },
      explanation: "line.append(3) adds 3 to the end, making [1, 2, 3]."
    },
    {
      prompt: "What does line.insert(0, 'Byte') do to line = ['Nova', 'Pixel']?",
      hint: "insert(index, value) puts the value at that exact index!",
      options: ["['Byte', 'Nova', 'Pixel']", "['Nova', 'Pixel', 'Byte']", "['Byte', 'Pixel']", "['Nova', 'Byte', 'Pixel']"],
      correctIndex: 0,
      diagramData: { codeLines: ["line = ['Nova', 'Pixel']", "line.insert(0, 'Byte')", "print(line)"] },
      explanation: ".insert(0, 'Byte') places 'Byte' at index 0 and shifts the others right."
    },
    {
      prompt: "What is nums after: nums = [10, 30, 40]; nums.insert(1, 20)?",
      hint: "20 is inserted at seat 1, pushing 30 and 40 right.",
      options: ["[10, 20, 30, 40]", "[20, 10, 30, 40]", "[10, 20, 40]", "[10, 30, 20, 40]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 30, 40]", "nums.insert(1, 20)", "print(nums)"] },
      explanation: "Inserting 20 at index 1 puts it between 10 and 30."
    },
    {
      prompt: "What is the length of bag after: bag = []; bag.append('gem'); bag.append('key')?",
      hint: "Start with 0 items, then append twice.",
      options: ["2", "1", "0", "3"],
      correctIndex: 0,
      diagramData: { codeLines: ["bag = []", "bag.append('gem')", "bag.append('key')", "print(len(bag))"] },
      explanation: "Two .append() calls add 2 items to the empty list, so len(bag) is 2."
    },
    {
      prompt: "What is the difference between .append() and .insert()?",
      hint: "One always goes to the end; the other lets you pick the index.",
      options: [".append() adds to the end; .insert() adds at a chosen index", ".insert() only works on numbers", ".append() replaces index 0", "They are identical"],
      correctIndex: 0,
      diagramData: { codeLines: ["a.append('x')", "a.insert(1, 'x')"] },
      explanation: ".append(x) adds to the end, while .insert(i, x) places x at index i."
    },
    {
      prompt: "What happens if you run x = [1, 2]; x.append([3, 4])?",
      hint: "append() adds [3, 4] as ONE single item at the end!",
      options: ["[1, 2, [3, 4]]", "[1, 2, 3, 4]", "[3, 4, 1, 2]", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = [1, 2]", "x.append([3, 4])", "print(x)"] },
      explanation: ".append() adds its argument as one element, creating a nested list [1, 2, [3, 4]]."
    },
    {
      prompt: "Which method adds ALL items from another list individually onto the end?",
      hint: "It 'extends' the list with another list's items.",
      options: [".extend()", ".insert()", ".pop()", ".len()"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = [1, 2]", "x.extend([3, 4])  # [1, 2, 3, 4]"] },
      explanation: ".extend([3, 4]) unpacks 3 and 4 and adds each to the end of x."
    },
    {
      prompt: "What is wrong with writing: nums = nums.append(5)?",
      hint: ".append() modifies the list in place and returns None!",
      options: ["nums becomes None because .append() returns None", "5 is too small", "append needs two arguments", "Nothing is wrong"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["nums = [1, 2]", "nums = nums.append(5)"] },
      explanation: ".append() updates the list directly and returns None, so assigning it overwrites nums with None."
    },
    {
      prompt: "What is bots after: bots = ['A', 'C']; bots.insert(1, 'B'); bots.append('D')?",
      hint: "First 'B' goes at index 1, then 'D' goes at the end.",
      options: ["['A', 'B', 'C', 'D']", "['B', 'A', 'C', 'D']", "['A', 'C', 'B', 'D']", "['D', 'A', 'B', 'C']"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['A', 'C']", "bots.insert(1, 'B')", "bots.append('D')"] },
      explanation: "After insert(1, 'B') -> ['A', 'B', 'C']. After append('D') -> ['A', 'B', 'C', 'D']."
    }
  ],

  // ================= WORLD 6 (MEDIUM): POP & REMOVE REACTOR =================
  [
    {
      prompt: "What does items.pop() (with empty parentheses) remove?",
      hint: "By default, .pop() pops off the back of the lineup!",
      options: ["The last item", "The first item", "All items", "Nothing"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = ['A', 'B', 'C']", "items.pop()"] },
      explanation: ".pop() without an index removes and returns the last item in the list."
    },
    {
      prompt: "What is printed by: nums = [10, 20, 30]; x = nums.pop(); print(x)?",
      hint: ".pop() returns the item it removed!",
      options: ["30", "[10, 20]", "10", "None"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 20, 30]", "x = nums.pop()", "print(x)"] },
      explanation: "nums.pop() removes 30 and returns it, so x holds 30."
    },
    {
      prompt: "What is bots after: bots = ['Nova', 'Pixel', 'Dash']; bots.pop(0)?",
      hint: "Passing 0 to .pop(0) removes the item at index 0!",
      options: ["['Pixel', 'Dash']", "['Nova', 'Pixel']", "['Nova', 'Dash']", "['Dash']"],
      correctIndex: 0,
      diagramData: { codeLines: ["bots = ['Nova', 'Pixel', 'Dash']", "bots.pop(0)", "print(bots)"] },
      explanation: "bots.pop(0) removes the item at index 0 ('Nova'), leaving ['Pixel', 'Dash']."
    },
    {
      prompt: "How does .remove(value) know what to delete?",
      hint: "You pass the VALUE itself, like .remove('bug'), not an index.",
      options: ["It removes the first matching value", "It removes by index number", "It removes the last item", "It clears the whole list"],
      correctIndex: 0,
      diagramData: { codeLines: ["pets = ['cat', 'dog', 'cat']", "pets.remove('cat')"] },
      explanation: ".remove(value) searches for the first item equal to value and removes it."
    },
    {
      prompt: "What is pets after: pets = ['cat', 'dog', 'cat']; pets.remove('cat')?",
      hint: ".remove() only removes the FIRST match!",
      options: ["['dog', 'cat']", "['dog']", "['cat', 'dog']", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["pets = ['cat', 'dog', 'cat']", "pets.remove('cat')", "print(pets)"] },
      explanation: "Only the first 'cat' at index 0 is removed, leaving ['dog', 'cat']."
    },
    {
      prompt: "What happens if you call items.remove('ghost') when 'ghost' is NOT in items?",
      hint: "Python cannot remove a value that isn't there.",
      options: ["ValueError", "Nothing happens", "It removes the last item", "It returns False"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["items = ['key', 'map']", "items.remove('ghost')"] },
      explanation: "Calling .remove() with a value not in the list raises a ValueError."
    },
    {
      prompt: "Which method empties ALL items from a list at once?",
      hint: "Think of wiping a whiteboard clean.",
      options: [".clear()", ".pop()", ".remove()", ".sort()"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = [1, 2, 3]", "items.clear()  # []"] },
      explanation: ".clear() removes all elements, leaving an empty list []."
    },
    {
      prompt: "What is nums after: nums = [4, 8, 12, 16]; nums.pop(1); nums.pop()?",
      hint: "First pop(1) removes 8, then pop() removes 16.",
      options: ["[4, 12]", "[8, 12]", "[4, 8]", "[12, 16]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [4, 8, 12, 16]", "nums.pop(1)", "nums.pop()", "print(nums)"] },
      explanation: "pop(1) removes 8 -> [4, 12, 16]. pop() removes 16 -> [4, 12]."
    },
    {
      prompt: "What does del items[1] do if items = ['a', 'b', 'c']?",
      hint: "del deletes the item at index 1.",
      options: ["Removes 'b', leaving ['a', 'c']", "Deletes the whole list", "Removes 'a'", "Causes an error"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = ['a', 'b', 'c']", "del items[1]", "print(items)"] },
      explanation: "del items[1] deletes the element at index 1 ('b'), leaving ['a', 'c']."
    },
    {
      prompt: "What happens if you call [].pop() on an empty list?",
      hint: "There is nothing left to pop!",
      options: ["IndexError", "Returns None", "Returns []", "Returns 0"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["empty = []", "empty.pop()"] },
      explanation: "Popping from an empty list raises an IndexError."
    }
  ],

  // ================= WORLD 7 (HARD): SORT & REVERSE ORBIT =================
  [
    {
      prompt: "What is nums after: nums = [30, 10, 20]; nums.sort()?",
      hint: ".sort() arranges numbers from smallest to largest.",
      options: ["[10, 20, 30]", "[30, 20, 10]", "[20, 10, 30]", "[30, 10, 20]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [30, 10, 20]", "nums.sort()", "print(nums)"] },
      explanation: ".sort() sorts the list in place in ascending order: [10, 20, 30]."
    },
    {
      prompt: "How do you sort a list of numbers from LARGEST to SMALLEST?",
      hint: "Pass reverse=True inside .sort().",
      options: ["nums.sort(reverse=True)", "nums.sort(big=True)", "nums.reverse()", "nums.sort(-1)"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [10, 50, 20]", "nums.sort(reverse=True)"] },
      explanation: "nums.sort(reverse=True) sorts in descending order: [50, 20, 10]."
    },
    {
      prompt: "What does words.sort() do to words = ['zebra', 'ant', 'cat']?",
      hint: "Strings sort in A-to-Z alphabetical order!",
      options: ["['ant', 'cat', 'zebra']", "['zebra', 'cat', 'ant']", "['cat', 'ant', 'zebra']", "TypeError"],
      correctIndex: 0,
      diagramData: { codeLines: ["words = ['zebra', 'ant', 'cat']", "words.sort()", "print(words)"] },
      explanation: "Strings are sorted alphabetically: ['ant', 'cat', 'zebra']."
    },
    {
      prompt: "What is x after: x = [3, 1, 2]; x.reverse()?",
      hint: ".reverse() flips the current order—it does NOT sort!",
      options: ["[2, 1, 3]", "[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]"],
      correctIndex: 0,
      diagramData: { codeLines: ["x = [3, 1, 2]", "x.reverse()", "print(x)"] },
      explanation: ".reverse() simply reverses the existing order: [3, 1, 2] becomes [2, 1, 3]."
    },
    {
      prompt: "What does 'Byte' in ['Nova', 'Byte', 'Dash'] evaluate to?",
      hint: "The 'in' keyword checks if an item is inside the list.",
      options: ["True", "False", "1", "'Byte'"],
      correctIndex: 0,
      diagramData: { codeLines: ["crew = ['Nova', 'Byte', 'Dash']", "print('Byte' in crew)"] },
      explanation: "Because 'Byte' is in the list, 'Byte' in crew evaluates to True."
    },
    {
      prompt: "What does [1, 2, 1, 3, 1].count(1) return?",
      hint: ".count(x) counts how many times x appears in the list.",
      options: ["3", "1", "5", "2"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [1, 2, 1, 3, 1]", "print(nums.count(1))"] },
      explanation: "The number 1 appears 3 times in the list."
    },
    {
      prompt: "What does ['a', 'b', 'c'].index('b') return?",
      hint: ".index(x) finds the seat number of x.",
      options: ["1", "2", "0", "'b'"],
      correctIndex: 0,
      diagramData: { codeLines: ["letters = ['a', 'b', 'c']", "print(letters.index('b'))"] },
      explanation: "'b' is at index 1, so .index('b') returns 1."
    },
    {
      prompt: "What is the difference between nums.sort() and sorted(nums)?",
      hint: "One changes the original list; the other returns a new sorted list.",
      options: ["nums.sort() changes nums; sorted(nums) returns a new list", "sorted() only works on strings", "nums.sort() returns a new list", "They do the exact same thing"],
      correctIndex: 0,
      diagramData: { codeLines: ["b = sorted(a)  # a stays unchanged"] },
      explanation: ".sort() mutates the list in place, while sorted(list) returns a new sorted list."
    },
    {
      prompt: "What happens if you try to .sort() a mixed list like [1, 'two', 3]?",
      hint: "Python can't compare whether 1 is less than 'two'!",
      options: ["TypeError", "It puts numbers first", "It puts strings first", "Nothing happens"],
      correctIndex: 0,
      diagramData: { isInvalid: true, codeLines: ["mix = [1, 'two', 3]", "mix.sort()"] },
      explanation: "Python raises a TypeError when sorting incompatible types like int and str together."
    },
    {
      prompt: "What is printed by: nums = [4, 9, 2]; print(min(nums), max(nums), sum(nums))?",
      hint: "Smallest, largest, and total sum!",
      options: ["2 9 15", "9 2 15", "2 9 13", "4 2 15"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [4, 9, 2]", "print(min(nums), max(nums), sum(nums))"] },
      explanation: "min is 2, max is 9, and sum is 4 + 9 + 2 = 15."
    }
  ],

  // ================= WORLD 8 (HARD): LOOP & TRACE GALAXY =================
  [
    {
      prompt: "What does this loop print?\nfor bot in ['A', 'B']:\n    print(bot)",
      hint: "It visits 'A' first, then 'B'.",
      options: ["A then B on separate lines", "['A', 'B']", "0 then 1", "A B on one line only"],
      correctIndex: 0,
      diagramData: { codeLines: ["for bot in ['A', 'B']:", "    print(bot)"] },
      explanation: "A for-loop visits each element in order and prints 'A', then 'B'."
    },
    {
      prompt: "What is total after:\ntotal = 0\nfor n in [2, 4, 6]:\n    total += n",
      hint: "Add 2, then 4, then 6 to total.",
      options: ["12", "6", "24", "0"],
      correctIndex: 0,
      diagramData: { codeLines: ["total = 0", "for n in [2, 4, 6]:", "    total += n", "print(total)"] },
      explanation: "0 + 2 + 4 + 6 = 12."
    },
    {
      prompt: "What does range(len(items)) produce when items = ['x', 'y', 'z']?",
      hint: "len(items) is 3, so range(3) produces 0, 1, 2.",
      options: ["0, 1, 2", "1, 2, 3", "'x', 'y', 'z'", "0, 1, 2, 3"],
      correctIndex: 0,
      diagramData: { codeLines: ["items = ['x', 'y', 'z']", "for i in range(len(items)):", "    print(i)"] },
      explanation: "range(3) generates the valid indices 0, 1, and 2."
    },
    {
      prompt: "What is out after:\nout = []\nfor n in [1, 2, 3]:\n    out.append(n * 2)",
      hint: "Each number is doubled and appended to out.",
      options: ["[2, 4, 6]", "[1, 2, 3]", "[2, 2, 2]", "[6]"],
      correctIndex: 0,
      diagramData: { codeLines: ["out = []", "for n in [1, 2, 3]:", "    out.append(n * 2)"] },
      explanation: "1*2=2, 2*2=4, 3*2=6, so out becomes [2, 4, 6]."
    },
    {
      prompt: "What is count after:\ncount = 0\nfor n in [5, 12, 3, 20]:\n    if n > 10:\n        count += 1",
      hint: "Count how many numbers are strictly greater than 10.",
      options: ["2", "4", "32", "1"],
      correctIndex: 0,
      diagramData: { codeLines: ["count = 0", "for n in [5, 12, 3, 20]:", "    if n > 10:", "        count += 1"] },
      explanation: "Only 12 and 20 are > 10, so count becomes 2."
    },
    {
      prompt: "What is nums after:\nnums = [1, 2, 3]\nfor i in range(len(nums)):\n    nums[i] = nums[i] + 10",
      hint: "Every item in nums is increased by 10 in place.",
      options: ["[11, 12, 13]", "[1, 2, 3, 10]", "[10, 10, 10]", "[1, 2, 13]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [1, 2, 3]", "for i in range(len(nums)):", "    nums[i] = nums[i] + 10"] },
      explanation: "Looping by index updates each element: [11, 12, 13]."
    },
    {
      prompt: "What does list(range(1, 5)) create?",
      hint: "range(1, 5) starts at 1 and stops BEFORE 5.",
      options: ["[1, 2, 3, 4]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[2, 3, 4, 5]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = list(range(1, 5))", "print(nums)"] },
      explanation: "range(1, 5) generates 1, 2, 3, 4."
    },
    {
      prompt: "What is printed by:\nwords = ['hi', 'byte']\nfor w in words:\n    print(w.upper())",
      hint: ".upper() turns each string into ALL CAPS.",
      options: ["HI then BYTE", "hi then byte", "['HI', 'BYTE']", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["words = ['hi', 'byte']", "for w in words:", "    print(w.upper())"] },
      explanation: "It prints 'HI' on the first line and 'BYTE' on the second line."
    },
    {
      prompt: "What is res after:\nres = []\nfor x in [10, 20, 30]:\n    res.insert(0, x)",
      hint: "Inserting each item at index 0 reverses the order!",
      options: ["[30, 20, 10]", "[10, 20, 30]", "[30]", "[10, 30, 20]"],
      correctIndex: 0,
      diagramData: { codeLines: ["res = []", "for x in [10, 20, 30]:", "    res.insert(0, x)"] },
      explanation: "[10] -> [20, 10] -> [30, 20, 10]."
    },
    {
      prompt: "What is printed by:\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
      hint: "b = a makes BOTH names point to the SAME list box!",
      options: ["[1, 2, 3, 4]", "[1, 2, 3]", "[4]", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["a = [1, 2, 3]", "b = a", "b.append(4)", "print(a)"] },
      explanation: "b and a point to the exact same list object, so appending to b also changes a."
    }
  ],

  // ================= WORLD 9 (HARD): LINEUP MASTER CITADEL — Nested Lists & Comprehensions =================
  [
    {
      prompt: "What does grid[0][1] return if grid = [[1, 2], [3, 4]]?",
      hint: "grid[0] is [1, 2], and index [1] of that is...",
      options: ["2", "1", "3", "4"],
      correctIndex: 0,
      diagramData: { codeLines: ["grid = [[1, 2], [3, 4]]", "print(grid[0][1])"] },
      explanation: "grid[0] is the first inner list [1, 2], and its index 1 is 2."
    },
    {
      prompt: "What does grid[1][0] return if grid = [['a', 'b'], ['c', 'd']]?",
      hint: "grid[1] is the second inner list ['c', 'd'].",
      options: ["'c'", "'a'", "'b'", "'d'"],
      correctIndex: 0,
      diagramData: { codeLines: ["grid = [['a', 'b'], ['c', 'd']]", "print(grid[1][0])"] },
      explanation: "grid[1] is ['c', 'd'], and index 0 of that is 'c'."
    },
    {
      prompt: "What does the list comprehension [x * 2 for x in [1, 2, 3]] create?",
      hint: "It builds a list by multiplying each x by 2.",
      options: ["[2, 4, 6]", "[1, 2, 3]", "[1, 4, 9]", "[2, 3, 4]"],
      correctIndex: 0,
      diagramData: { codeLines: ["doubled = [x * 2 for x in [1, 2, 3]]", "print(doubled)"] },
      explanation: "1*2=2, 2*2=4, 3*2=6, producing [2, 4, 6]."
    },
    {
      prompt: "What does [x for x in [1, 2, 3, 4] if x % 2 == 0] produce?",
      hint: "x % 2 == 0 keeps only even numbers!",
      options: ["[2, 4]", "[1, 3]", "[1, 2, 3, 4]", "[0, 2, 4]"],
      correctIndex: 0,
      diagramData: { codeLines: ["evens = [x for x in [1, 2, 3, 4] if x % 2 == 0]"] },
      explanation: "Only 2 and 4 are even, so it creates [2, 4]."
    },
    {
      prompt: "What is printed by: a = [1, 2, 3]; b = a.copy(); b.append(9); print(a)?",
      hint: ".copy() makes a separate list box!",
      options: ["[1, 2, 3]", "[1, 2, 3, 9]", "[9]", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["a = [1, 2, 3]", "b = a.copy()", "b.append(9)", "print(a)"] },
      explanation: "Because .copy() creates a new list, changing b does not affect a."
    },
    {
      prompt: "What is len([[1, 2, 3], [4, 5]])?",
      hint: "Count how many top-level items (inner lists) are inside the outer list.",
      options: ["2", "5", "3", "6"],
      correctIndex: 0,
      diagramData: { codeLines: ["matrix = [[1, 2, 3], [4, 5]]", "print(len(matrix))"] },
      explanation: "The outer list has 2 items (each is an inner list), so len is 2."
    },
    {
      prompt: "What does [w[0] for w in ['Nova', 'Byte', 'Dash']] return?",
      hint: "w[0] is the first letter of each string.",
      options: ["['N', 'B', 'D']", "['Nova']", "['a', 'e', 'h']", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["initials = [w[0] for w in ['Nova', 'Byte', 'Dash']]"] },
      explanation: "Taking index 0 of each word gives ['N', 'B', 'D']."
    },
    {
      prompt: "What is nums after:\nnums = [5, 2, 8]\nnums.append(1)\nnums.sort()\nnums.pop(0)",
      hint: "Append 1 -> [5, 2, 8, 1] -> sort -> [1, 2, 5, 8] -> pop(0) removes 1.",
      options: ["[2, 5, 8]", "[1, 2, 5]", "[5, 2, 8]", "[1, 5, 8]"],
      correctIndex: 0,
      diagramData: { codeLines: ["nums = [5, 2, 8]", "nums.append(1)", "nums.sort()", "nums.pop(0)"] },
      explanation: "After sorting [1, 2, 5, 8], pop(0) removes 1, leaving [2, 5, 8]."
    },
    {
      prompt: "What does 'A,B,C'.split(',') return?",
      hint: ".split(',') breaks a string at commas into a list!",
      options: ["['A', 'B', 'C']", "'ABC'", "['A,B,C']", "('A', 'B', 'C')"],
      correctIndex: 0,
      diagramData: { codeLines: ["parts = 'A,B,C'.split(',')", "print(parts)"] },
      explanation: ".split(',') splits the string into the list ['A', 'B', 'C']."
    },
    {
      prompt: "What does '-'.join(['Byte', 'Lab', '14']) return?",
      hint: ".join() glues a list of strings together with '-' between them.",
      options: ["'Byte-Lab-14'", "['Byte-Lab-14']", "'Byte Lab 14'", "Error"],
      correctIndex: 0,
      diagramData: { codeLines: ["text = '-'.join(['Byte', 'Lab', '14'])", "print(text)"] },
      explanation: "'-'.join(...) joins the list items into the string 'Byte-Lab-14'."
    }
  ]
];

export const PRACTICE_QUESTION_BANK = RAW_WORLDS_QUESTIONS.map((worldList, worldIndex) =>
  worldList.map((q, qIndex) => {
    const num = worldIndex * 10 + qIndex + 1;
    const spokenPrompt = q.spokenPrompt || toSpokenPython(q.prompt);
    const spokenHint = q.spokenHint || toSpokenPython(q.hint);
    return {
      ...q,
      id: `q_${num}`,
      worldIndex,
      qIndex,
      audioKey: `pq_${num}`,
      hintAudioKey: `pq_${num}_hint`,
      spokenPrompt,
      spokenHint
    };
  })
);
