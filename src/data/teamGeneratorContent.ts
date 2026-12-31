export interface ContentSection {
    heading: string
    paragraphs: string[]
}

// Body copy for /team-generator.
//
// Written for a person who is standing in front of a group right now and needs to split
// them, not for a search engine. Specific numbers, a real opinion about team sizes, and
// an honest section about what random selection cannot do. Links use the [text](/path)
// shorthand handled by components/RichText.
export const teamGeneratorSections: ContentSection[] = [
    {
        heading: 'How the split actually works',
        paragraphs: [
            'Paste your names, pick how many teams you want, and press Generate Teams. Under the hood the list runs through a Fisher–Yates shuffle using your browser\'s own random number generator, and then the names are dealt out one at a time — first name to Team A, second to Team B, third to Team A, and round again until the list runs out.',
            'Dealing round-robin like that is what keeps team sizes honest. With 23 players and 4 teams you get 6, 6, 6 and 5. You will never get three teams of seven and one of two, which is exactly what happens when someone tries to split a group by hand at the start of a session.',
            'The choice matters more than it sounds. If you sorted people into teams one team at a time — first seven names go to Team A, next seven to Team B — you would get the same sizes, but the split would follow the order of your list. Whoever typed the register alphabetically would end up with all the A-to-F surnames on one side. Shuffling first and dealing second removes both the order effect and the size problem at the same time.',
            'Nothing is uploaded. All of this happens in the page, in your browser. You can turn your wifi off after it loads and it still works, which is a decent test of that claim if you want one.',
        ],
    },
    {
        heading: 'How many teams should you make?',
        paragraphs: [
            'This is the question the tool does not answer for you, so here is a rule that holds up in practice.',
            '**For discussion, use 3 to 5 people per group.** Below three, a quiet group has nothing to hide behind and the discussion stalls. Above five, one person usually stops talking entirely. A class of 30 works best as six tables of five, or ten pairs if you want everyone to speak.',
            '**For practical work — a lab, a build task, a cookery station — use 2 to 3.** Everyone needs a job, and with more people than jobs someone stands and watches. Pairs are the safest choice when the equipment is limited.',
            '**For sports, use the size the sport itself dictates.** Five-a-side needs five per side, not four or six. Enter the people-per-team count rather than the number of teams, and the generator will tell you how many sides you can fill. Leftover players are the thing to plan for: with 17 players and 5-a-side, you get three full teams and two substitutes, which is exactly enough for a rotation.',
            '**For icebreakers and workshops, use 4.** Big enough that nobody has to carry the conversation, small enough that everyone introduces themselves in a reasonable time.',
            'One more thing worth knowing: if you switch to "People per team" and the numbers do not divide evenly, leftover people are added to existing teams rather than being left to form a short team of one or two. Nobody ends up alone.',
        ],
    },
    {
        heading: 'What random selection cannot do for you',
        paragraphs: [
            'A random split is fair on count and blind on everything else. That is the point, and it is also its limit.',
            'If you are splitting a group where skill matters — a tournament, a coding challenge, a pub quiz — a purely random draw will sometimes produce one team that is obviously stronger, and the session is worse for it. Random selection guarantees that nobody can accuse you of rigging it. It does not guarantee a close game.',
            'The honest options are these. Accept the variance: over several rounds it evens out, and the losing team has a fair grievance that is nobody\'s fault. Or seed it yourself: pick your strongest players first, then use the generator on everyone else, and deal the seeded players in one per team. Or rotate teams between rounds so no group is stuck together.',
            'What you should not do is reroll until you get a split you like. Once people have seen the draw, rerolling to avoid one particular pairing reads as cheating, even when you are only trying to help. If you want the option to reroll, decide that rule before the first draw, out loud.',
            'The same applies to friendship groups. Random means some people get split from their friends. For a one-off fun activity that is fine. For a long project it is worth saying up front that you are deliberately mixing people, so it does not read as punishment.',
        ],
    },
    {
        heading: 'Spin wheel team generator: when people need to see it happen',
        paragraphs: [
            'There is a version of this where nobody argues, and it involves a projector. Press "Spin the wheel instead" and each spin draws one name and drops it into the next team, in view of the room.',
            'It is slower than the instant split, and that is the point. Watching your own name land on a team settles the question in a way that a revealed list does not. Hand the spin to a different person each time and the whole room takes part in the draw rather than being told the result.',
            'It works well for classrooms on a smartboard, for a livestream where viewers need to see the draw happen, and for any group where someone has already complained that the teams were fixed before you started.',
        ],
    },
    {
        heading: 'Random team names',
        paragraphs: [
            '"Team 1" and "Team 2" flatten a room. Tick "Give teams fun names" and each side gets something like Thunder Ducks against Taco Titans, which does more for a group\'s willingness to take part than any amount of encouragement from the front.',
            'The name list is deliberately safe for school and work environments. Nothing in it will need explaining to a head teacher or a manager, and reshuffling gives you a fresh set rather than the same handful repeated.',
            'If you are running a longer competition, give teams their own name once and reuse it across rounds. People start referring to "the Waffle Warriors" instead of "the blue team", and a small amount of identity does a surprising amount for how hard people try.',
        ],
    },
    {
        heading: 'Classrooms: groups, lab partners and the odd number',
        paragraphs: [
            'Teachers are the heaviest users of this tool, and the requests are predictable. Study groups for a project. Lab partners. Tables for a seating plan. A fresh mix each lesson so the same four children do not always work together.',
            'Paste your class list once. It saves in this browser, so it is there next lesson without retyping, and reshuffling takes one click. For pairs, switch to "People per team" and enter 2. An odd number of students gets one group of three rather than somebody working alone.',
            'A practical tip from how this gets used: paste the list in a stable order and reshuffle at the start of the lesson, rather than pasting a different order each time. It keeps the saved list usable and makes it obvious to the class that the draw is fresh.',
            'If you want to call on one student rather than form groups, that is a different job. The [class spinner](/class-spinner) keeps a running list and calls on students without repeating, which is a better fit for questioning than splitting.',
        ],
    },
    {
        heading: 'Work: breakout rooms, workshops and hackathons',
        paragraphs: [
            'Remote meetings have made this a weekly task. Nine people on a call, four breakout rooms, and someone has to decide who goes where without it looking like a decision.',
            'A random split is the correct answer for icebreakers, workshop tables and hackathon teams, precisely because it prevents the same five people from forming a clique in every session. It is also the only split that survives being questioned, because there is nothing to question.',
            'Tick "Pick a random captain" and each team gets a leader marked with a crown. It is a small feature with an outsized effect on breakouts: a named person is far more likely to speak first, which is the whole problem a breakout room is trying to solve.',
            'Copy the results or download them as a CSV if you need to put the split in a calendar invite or a shared doc.',
        ],
    },
    {
        heading: 'Sports: making the draw public',
        paragraphs: [
            'Picking sides for five-a-side, basketball, or a lunchtime game is the oldest argument in sport. The captain-picking method is slow, humiliating for whoever goes last, and reliably produces lopsided teams because captains pick in order of friendship.',
            'A random draw is faster and leaves no one picked last, because nobody is picked at all. Run it on a phone in front of everyone. If a team looks too strong, run another round rather than redrafting by hand.',
            'For anything longer than a single session, track the teams. The same group rarely stays fair twice in a row, and rotating a couple of players between rounds keeps it competitive without anyone needing to arbitrate.',
        ],
    },
]

// FAQs sit under the body copy. Same questions as before, plus the ones people actually
// arrive with that the page was not answering.
export const teamGeneratorFaqs = [
    { q: 'How does the random team generator work?', a: 'Enter one name per line, choose how many teams you want (or how many people per team), and press Generate Teams. The names are shuffled with the Fisher–Yates method using your browser\'s random number generator, then dealt out one at a time, so team sizes never differ by more than one person and every arrangement is equally likely.' },
    { q: 'Can it make random team names too?', a: 'Yes. Tick "Give teams fun names" and each team gets a random name such as Rocket Pandas or Waffle Warriors. Shuffle again for a new set. The names are safe for school and work.' },
    { q: 'Can I spin a wheel to pick the teams?', a: 'Yes. Press "Spin the wheel instead". Each spin draws one name and drops it into the next team, so everyone can watch the draw happen. It works well on a projector or a shared screen.' },
    { q: 'Are the teams balanced?', a: 'Team sizes are balanced: no team will ever have more than one person more than another. Skill is not taken into account, because the split is completely random. If you need balanced skill, seed your strongest players into separate teams first, then let the generator split everyone else.' },
    { q: 'How many teams should I make?', a: 'For discussion, 3 to 5 people per group. For practical work with limited equipment, 2 to 3. For sport, use whatever the sport needs per side. For icebreakers, 4 is a good default.' },
    { q: 'What is the difference between a random team generator and a random group generator?', a: 'They are the same tool. Teachers usually call them groups and coaches call them teams. Split a class into study groups or a party into game teams in exactly the same way.' },
    { q: 'Can I pick a captain or leader for each team?', a: 'Yes. Tick "Pick a random captain" and one person in each team is chosen at random and marked with a crown.' },
    { q: 'What happens if the names do not divide evenly?', a: 'In "People per team" mode, leftover people join existing teams rather than forming a short team, so nobody ends up alone. In "Number of teams" mode, some teams simply get one more person than others.' },
    { q: 'Is there a limit on the number of names?', a: 'No hard limit. You can split a few names or a few hundred, into as many teams as you have people.' },
    { q: 'Is my list of names saved or sent anywhere?', a: 'Your list is never uploaded. Teams are made in your browser, and the list is remembered only in this browser so it is still there next time. Press Clear to remove it.' },
    { q: 'Can I import a class list?', a: 'Yes. Press Import and choose a .txt file with one name per line, or a .csv file exported from a spreadsheet. A .csv uses its first column. You can also paste names separated by commas and press Tidy.' },
]
