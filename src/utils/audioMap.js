import { PRACTICE_QUESTION_BANK } from '../data/practiceBank.js';

/* =========================================================================
   AUDIO MAP — Complete Mapping for All Phases, Simulation Guidance/Hints,
   and All 100 Practice Questions + 100 Hints (Module 14: Lists)
   ========================================================================= */

const BASE_AUDIO_ENTRIES = {
  wonder_1: {
    text: "In Byte's Lineup Lab, how does Python line up 100 items under one variable name? Why does the first seat start at zero instead of one, and how can a list grow, shrink, and sort itself?",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Welcome to Byte's Lineup Lab! Instead of making ten separate variables, Byte packs everything into one Python list using square brackets and commas.",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "Every seat in Byte's lineup has an index! Python starts counting from zero on the left. Want the very last item without counting? Use negative index minus one!",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "Need a group of items at once? Use a slice like crew one colon three! Python starts at index one and stops right before index three. Start is in, stop is out!",
    style: "statement",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "Python lists are mutable! That means you can swap an item right inside its seat using its index, like crew one equals Turbo. The list updates in place!",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "New robots arriving? Use dot append to add an item to the very end of the list, or dot insert with an index to place an item at any seat!",
    style: "emphasis",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "Time to clear a seat? Dot remove deletes the first matching value, while dot pop removes by seat index and hands the removed item back to you!",
    style: "emphasis",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "Need your lineup organized? Dot sort orders numbers or strings, length counts the seats, and a for loop visits every item in the list one by one!",
    style: "encouragement",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Awesome work! Byte's Lineup Lab is ready. Step into our three Simulation Stations with six hands-on labs to build, sort, debug, and trace Python lists!",
    style: "celebration",
    file: "/assets/audio/story_8.mp3"
  },

  // Simulation Guidance for all 6 Activities
  sim_act_slots: {
    text: "Lineup Index Slot Challenge! Drag or tap each value card into its matching positive or negative index seat.",
    style: "encouragement",
    file: "/assets/audio/sim_act_slots.mp3"
  },
  sim_act_builder: {
    text: "Live List Lineup Builder! Use append, insert, pop, sort, and reverse buttons to build and transform Byte's live Python list!",
    style: "encouragement",
    file: "/assets/audio/sim_act_builder.mp3"
  },
  sim_act_sort: {
    text: "List Method Sorter! Drag or tap each Python list tool into the right pod: Add Items, Remove Items, Order and Measure, or Index and Slice.",
    style: "statement",
    file: "/assets/audio/sim_act_sort.mp3"
  },
  sim_act_detective: {
    text: "List Clue Detective! Inspect each mystery Python list snippet and choose the exact result. Tap Inspect Clue if you need help!",
    style: "question",
    file: "/assets/audio/sim_act_detective.mp3"
  },
  sim_act_fix: {
    text: "Fix the List Bug! Each snippet has a bug like wrong brackets, off-by-one index, or assigning dot append. Pick the clean fix or type your own!",
    style: "question",
    file: "/assets/audio/sim_act_fix.mp3"
  },
  sim_act_output: {
    text: "Guess the List Output! Trace the Python list code step by step and predict what print will show in the terminal!",
    style: "question",
    file: "/assets/audio/sim_act_output.mp3"
  },

  // Simulation Hints
  sim_hint_slots: {
    text: "Hint: Index zero is always the first seat, and index minus one is always the very last seat!",
    style: "thinking",
    file: "/assets/audio/sim_hint_slots.mp3"
  },
  sim_hint_builder: {
    text: "Hint: Watch the live seat badges and code box as you append, insert, pop, or sort to complete each mission goal.",
    style: "thinking",
    file: "/assets/audio/sim_hint_builder.mp3"
  },
  sim_hint_sort: {
    text: "Hint: Append and insert grow the list, pop and remove shrink it, sort and length order or measure it, and brackets read seats.",
    style: "thinking",
    file: "/assets/audio/sim_hint_sort.mp3"
  },
  sim_hint_detective: {
    text: "Hint: Remember that slicing stops before the stop index, and negative indices count backwards from minus one!",
    style: "thinking",
    file: "/assets/audio/sim_hint_detective.mp3"
  },
  sim_hint_fix: {
    text: "Hint: Lists use square brackets, indices start at zero, and dot append updates the list in place without assignment.",
    style: "thinking",
    file: "/assets/audio/sim_hint_fix.mp3"
  },
  sim_hint_output: {
    text: "Hint: Trace each line from top to bottom and keep track of how each method changes the seats!",
    style: "thinking",
    file: "/assets/audio/sim_hint_output.mp3"
  },

  // Short feedback cues
  cue_correct: {
    text: "Awesome job! That's right!",
    style: "celebration",
    file: "/assets/audio/cue_correct.mp3"
  },
  cue_try_again: {
    text: "Not quite! Check the clue and try again.",
    style: "encouragement",
    file: "/assets/audio/cue_try_again.mp3"
  },

  reflect_1: {
    text: "Fantastic work in Byte's Lineup Lab! In your own words, explain how Python lists store, index, slice, and update items.",
    style: "thinking",
    file: "/assets/audio/reflect_1.mp3"
  },
  celebrate_1: {
    text: "Congratulations! Byte's Lineup Lab is complete and you have mastered Python lists!",
    style: "celebration",
    file: "/assets/audio/celebrate_1.mp3"
  }
};

// Automatically register all 100 unique Practice Question narrations & 100 Hints
const PRACTICE_AUDIO_ENTRIES = {};
for (const worldList of PRACTICE_QUESTION_BANK) {
  for (const q of worldList) {
    PRACTICE_AUDIO_ENTRIES[q.audioKey] = {
      text: q.spokenPrompt,
      style: "question",
      file: `/assets/audio/${q.audioKey}.mp3`
    };
    PRACTICE_AUDIO_ENTRIES[q.hintAudioKey] = {
      text: `Hint: ${q.spokenHint}`,
      style: "thinking",
      file: `/assets/audio/${q.hintAudioKey}.mp3`
    };
  }
}

export const AUDIO_MAP = {
  ...BASE_AUDIO_ENTRIES,
  ...PRACTICE_AUDIO_ENTRIES
};
