import type { ContentSection } from './teamGeneratorContent'

// Body copy for /random-noun-generator. Links use the [text](/path) shorthand from RichText.

export const nounIntro = (nouns: number, adjectives: number) =>
    `A random noun generator picks nouns at random from a list of ${nouns} everyday words, sorted into categories such as animals, food, objects and places. Switch to adjective mode for ${adjectives} describing words. Choose concrete or abstract nouns and how many you want, then copy them for writing prompts, games and lessons.`

export const nounHowTo = [
    'Choose Nouns or Adjectives at the top of the tool.',
    'Tick the categories you want. In noun mode you can also limit the list to concrete nouns (things you can touch) or abstract nouns (ideas and feelings).',
    'Pick how many words to generate, from 1 to 20.',
    'Press Generate. Words you have already been given are left out until the list runs out, so you keep getting fresh ones.',
    'Press Copy all to copy the words, one per line, ready to paste into a document, a game or a slide.',
]

export const nounFeatures = [
    ['Nouns and adjectives', 'One switch moves between naming words and describing words, each with its own categories.'],
    ['Categories', 'Animals, food, household objects, places, nature, jobs, vehicles, clothing, toys, feelings, ideas and time for nouns; colors, size, mood, personality, texture, taste, sound and more for adjectives.'],
    ['Concrete or abstract', 'Ask for things you can see and touch, or for ideas like courage and freedom.'],
    ['1 to 20 at once', 'Get a single word for a quick prompt or a whole list for a game.'],
    ['No repeats', 'Words are not repeated until you have seen the whole list.'],
    ['Adjective and noun pairs', 'Tick one box to put a random adjective in front of each noun, like "fluffy volcano" or "curious teapot".'],
] as const

export const nounSections: ContentSection[] = [
    {
        heading: 'What is a noun, and what is an adjective?',
        paragraphs: [
            'A **noun** is a word that names something: a person (teacher), a place (beach), a thing (umbrella) or an idea (freedom). Nouns you can see, hear or touch are called **concrete nouns**. Nouns for feelings, qualities and ideas, such as joy, honesty or luck, are called **abstract nouns**.',
            'An **adjective** describes a noun. It tells you what kind, which one or how many: a tiny umbrella, a noisy beach, a patient teacher. Most adjectives come before the noun in English, and you can stack them, as in "a small, shiny, red balloon".',
            'Every word in this generator is a common, family-friendly English word, so the lists are safe for a classroom and easy for younger writers.',
        ],
    },
    {
        heading: 'Random adjective generator',
        paragraphs: [
            'Switch the tool to Adjectives and it works as a random adjective generator, with its own categories: colors, size and shape, feelings and mood, personality, texture, taste and smell, sound, appearance, time and age, and opinion words. You get the same controls as for nouns: 1 to 20 words at a time, no repeats until the list runs out, and Copy all.',
            'Random adjectives are useful on their own for describing-word lessons, character sketches ("a stubborn, witty, clumsy detective") and improv games. In noun mode, tick the adjective box to pair each noun with a random adjective instead.',
        ],
    },
    {
        heading: 'Ways to use random nouns and adjectives',
        paragraphs: [
            '**Writing prompts.** Generate three nouns and write a short story that uses all of them. "Lighthouse, pancake, detective" will get a story going faster than a blank page ever will. Tick the adjective box for odd pairs that make good titles.',
            '**Drawing practice.** Pick one noun and one adjective and draw the result: a grumpy cactus, a sparkling submarine. For more ready-made ideas, try the [drawing ideas wheel](/wheel/drawing-ideas).',
            '**Word games.** Random nouns make quick rounds of [Pictionary](/wheel/pictionary-words) and [charades](/wheel/charades), and work for word association, 20 questions and "describe it without saying it" games.',
            '**Grammar lessons.** Teachers can generate ten words and ask students to sort them into concrete and abstract nouns, or to add an adjective to each one. Mixing nouns and adjectives in one list and asking which is which works well as a starter.',
            '**Names and brainstorming.** Two random words can name a band, a team, a project or a game character. Need a starting letter instead? Spin the [random letter wheel](/wheel/random-letter).',
        ],
    },
    {
        heading: 'Tips for better results',
        paragraphs: [
            '**Narrow the categories for younger children.** Animals, food and toys give words that every child knows. Abstract nouns and personality adjectives suit older students.',
            '**Use fewer words for creative tasks.** Three to five words is the sweet spot for a story prompt. Twenty words is better for sorting and vocabulary games.',
            '**Keep the strange combinations.** If an adjective and noun pair sounds odd, that is often the most interesting prompt in the list.',
            '**Copy before you generate again.** A new list replaces the old one, so press Copy all first if you want to keep it.',
        ],
    },
]

export const nounFaqs = [
    { q: 'How many words does the random noun generator have?', a: 'Several hundred nouns and a few hundred adjectives, all common English words. The exact counts and every word are listed further down the page.' },
    { q: 'What is the difference between concrete and abstract nouns?', a: 'Concrete nouns name things you can see, hear, smell, taste or touch, such as a dog or a drum. Abstract nouns name ideas, feelings and qualities, such as courage, peace or luck.' },
    { q: 'Can I generate random adjectives too?', a: 'Yes. Switch the tool to Adjectives to get random describing words, sorted into categories such as colors, size, feelings, texture and sound.' },
    { q: 'Will I get the same word twice?', a: 'Not until you have seen every word in your selection. Then the list starts again from the beginning.' },
    { q: 'Where do the words come from?', a: 'The lists were written for SpinWheelHub from everyday English vocabulary. No outside word list was copied, and every word is family friendly.' },
    { q: 'Is the random noun generator free?', a: 'Yes. It is free, needs no sign-up and works on phones, tablets and computers.' },
]
