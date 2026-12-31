import type { ContentSection } from './teamGeneratorContent'

// Body copy for /random-trivia-generator. Links use the [text](/path) shorthand from RichText.

export const triviaIntro =
    'A random trivia generator picks a trivia question from a bank of over 300, across ten categories including science, history, sports and movies. Choose categories and difficulty, read the question out, then flip the card to see the answer. Questions never repeat in a session, and scores are kept for up to four teams.'

export const triviaHowTo = [
    'Pick the categories you want, or leave them all switched on for a general knowledge mix.',
    'Choose a difficulty: easy, medium, hard, or any for a mix of all three.',
    'Set how many teams are playing. One team is fine for practising on your own.',
    'Read the question out loud, give everyone a moment, then press Reveal answer to flip the card.',
    'Press Got it or Missed it to score the question for the team whose turn it is. The turn passes to the next team.',
    'Press Next question for a new card. Skip moves on without scoring.',
]

export const triviaFeatures = [
    ['Over 300 original questions', 'Every question was written for this page, with answers that do not change from year to year.'],
    ['Ten categories', 'General knowledge, science, history, geography, sports, movies and TV, music, animals, food and drink, and books and art.'],
    ['Three difficulty levels', 'Easy questions suit kids and warm-up rounds. Hard ones will test a pub quiz regular.'],
    ['No repeats', 'Each question is drawn once per session, so nobody hears the same one twice until you start over.'],
    ['Team scoring', 'Up to four teams take turns automatically, with a running score for each.'],
    ['Works anywhere', 'Free, no sign-up, and it runs on a phone, a laptop or a classroom screen.'],
] as const

export const triviaSections: ContentSection[] = [
    {
        heading: 'Ways to use random trivia questions',
        paragraphs: [
            '**Family game night.** Put the trivia generator on the TV, split into two teams and play to ten points. Easy questions keep younger players in the game, and switching to hard for the last round gives the adults something to argue about.',
            '**Classrooms.** Use one category as a warm-up at the start of a lesson, or run a quick quiz on a Friday afternoon. Geography and science questions work well as a five-minute starter, and the team scores save you keeping a tally on the board.',
            '**Pub quizzes and parties.** A quizmaster can draw a round of ten from any category in seconds, without writing anything in advance. Turn off the categories your crowd hates and keep the ones they love.',
            '**Road trips and waiting rooms.** One person reads, everyone else answers. Nothing to set up, and the no-repeat rule means a long drive does not turn into the same ten questions on a loop.',
            '**Work meetings and icebreakers.** One question to start a team call gets people talking before the agenda does. Pair it with the [random team generator](/team-generator) to split a big group into quiz teams fairly.',
        ],
    },
    {
        heading: 'Tips for running a good trivia game',
        paragraphs: [
            '**Read the question twice.** People miss words the first time, especially in a noisy room. Reading it twice is fairer than repeating it for one team only.',
            '**Agree on how strict to be before you start.** Does "Washington" count for George Washington? Does "Leonardo" count for Leonardo da Vinci? Decide the rule once, out loud, and you avoid most arguments.',
            '**Mix difficulty by round, not by question.** Two easy rounds, two medium and one hard feels better than a random mix, because everyone knows what kind of round they are in.',
            '**Give a time limit.** Fifteen to thirty seconds per question keeps the game moving. Answers given after the card is flipped do not count.',
            '**Let a different person read each round.** It keeps the quizmaster in the game and stops one person running the whole evening.',
        ],
    },
    {
        heading: 'How the trivia question generator picks questions',
        paragraphs: [
            'Each time you press Next question, the trivia question generator takes every question that matches your categories and difficulty, removes the ones already drawn in this session, and picks one at random using your browser\'s random number generator. Every remaining question has the same chance.',
            'When you have seen every question in your selection, the page tells you and offers to start again. Changing the categories or difficulty keeps your score and your history, so you can move from easy to hard without hearing an old question again.',
            'The questions stay in your browser. Nothing you answer is sent anywhere, and there is no account to create.',
            'Want to settle who goes first? Spin the [yes or no wheel](/wheel/yes-no) or flip a [coin](/wheel/coin-flip). For party games with no right answer, try the [random question wheel](/wheel/random-question) or [truth or dare](/wheel/truth-or-dare).',
        ],
    },
]

export const triviaFaqs = [
    { q: 'How many questions are in the random trivia generator?', a: 'Over 300, split across ten categories and three difficulty levels. The exact count for each category is listed in the question bank further down the page.' },
    { q: 'Do questions repeat?', a: 'Not in the same session. Each question is drawn once. When you have seen them all, the page offers to start again with the full bank.' },
    { q: 'Can I play with teams?', a: 'Yes. Choose up to four teams. Turns pass from one team to the next automatically, and each team has its own score.' },
    { q: 'Are the trivia questions good for kids?', a: 'Yes. Choose Easy for younger players. All the questions are family friendly, and categories like animals and food work well for children.' },
    { q: 'Are the answers checked?', a: 'Yes. The questions were written for this page and checked against reliable sources. Answers that need a qualifier include it, for example the marathon distance in both miles and kilometres.' },
    { q: 'Is the random trivia generator free?', a: 'Yes. It is free, needs no sign-up and works in any modern browser.' },
]
