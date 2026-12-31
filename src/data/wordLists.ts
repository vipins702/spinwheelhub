// Word lists for /random-noun-generator (nouns and adjectives).
//
// Source: written for SpinWheelHub from everyday English vocabulary. No outside word list
// was copied. Words are kept family-friendly, common enough for a classroom, and sorted
// into categories so the generator can filter them. Each category is either concrete
// (things you can see or touch) or abstract (ideas, feelings and qualities).

export type WordKind = 'noun' | 'adjective'

export interface WordCategory {
    id: string
    name: string
    kind: WordKind
    /** Nouns only: concrete things you can see or touch, or abstract ideas */
    type?: 'concrete' | 'abstract'
    words: string[]
}

const split = (s: string) => s.trim().split(/\s*,\s*/)

export const wordCategories: WordCategory[] = [
    // --- Nouns: concrete ---
    {
        id: 'animals', name: 'Animals', kind: 'noun', type: 'concrete',
        words: split('alligator, ant, bear, beaver, bee, butterfly, camel, cat, cheetah, chicken, cow, crab, crocodile, deer, dog, dolphin, donkey, duck, eagle, elephant, flamingo, fox, frog, giraffe, goat, goldfish, gorilla, hamster, hedgehog, hippo, horse, jellyfish, kangaroo, koala, ladybug, lion, lizard, llama, lobster, monkey, moose, mouse, octopus, ostrich, otter, owl, panda, parrot, peacock, penguin, pig, rabbit, raccoon, seal, shark, sheep, sloth, snail, snake, spider, squirrel, swan, tiger, turtle, walrus, whale, wolf, zebra'),
    },
    {
        id: 'food', name: 'Food', kind: 'noun', type: 'concrete',
        words: split('apple, avocado, bagel, banana, bread, broccoli, burger, burrito, butter, cake, carrot, cereal, cheese, cherry, chocolate, cookie, corn, cupcake, donut, dumpling, egg, grape, honey, ice cream, jam, lemon, mango, muffin, noodle, omelet, orange, pancake, pasta, peach, peanut, pear, pepper, pickle, pie, pineapple, pizza, popcorn, potato, pretzel, pumpkin, rice, salad, sandwich, sausage, soup, spaghetti, strawberry, sushi, taco, toast, tomato, waffle, watermelon, yogurt'),
    },
    {
        id: 'objects', name: 'Household objects', kind: 'noun', type: 'concrete',
        words: split('alarm clock, backpack, basket, bathtub, bed, bell, blanket, book, bottle, bowl, broom, bucket, button, calendar, camera, candle, chair, clock, comb, computer, couch, crayon, cup, curtain, desk, door, drawer, envelope, fan, fork, frying pan, glass, hammer, kettle, key, ladder, lamp, laptop, lock, magnet, mirror, mug, napkin, needle, notebook, oven, paintbrush, pencil, pillow, plate, radio, refrigerator, remote, rug, ruler, scissors, shelf, soap, sofa, spoon, stapler, suitcase, table, teapot, telephone, toothbrush, towel, umbrella, vase, wallet, window'),
    },
    {
        id: 'places', name: 'Places', kind: 'noun', type: 'concrete',
        words: split('airport, apartment, aquarium, bakery, bank, barn, beach, bridge, cafe, castle, cave, church, cinema, city, classroom, desert, farm, forest, garage, garden, gym, harbor, hospital, hotel, island, jungle, kitchen, library, lighthouse, market, mountain, museum, office, palace, park, playground, restaurant, school, stadium, station, street, supermarket, temple, theater, tower, town, tunnel, university, village, zoo'),
    },
    {
        id: 'nature', name: 'Nature and weather', kind: 'noun', type: 'concrete',
        words: split('acorn, branch, breeze, canyon, cliff, cloud, comet, coral, dew, earthquake, feather, flower, fog, glacier, grass, hail, hill, iceberg, lake, leaf, lightning, meadow, moon, mud, ocean, pebble, planet, pond, rain, rainbow, river, rock, root, sand, seed, shell, sky, snow, snowflake, star, storm, stream, sun, sunset, thunder, tornado, tree, valley, volcano, waterfall, wave, wind'),
    },
    {
        id: 'people', name: 'People and jobs', kind: 'noun', type: 'concrete',
        words: split('actor, architect, artist, astronaut, athlete, author, baby, baker, barber, builder, captain, carpenter, chef, child, coach, dancer, dentist, detective, doctor, driver, engineer, explorer, farmer, firefighter, friend, gardener, grandmother, grandfather, inventor, judge, king, librarian, lifeguard, mechanic, musician, neighbor, nurse, painter, pilot, plumber, poet, police officer, queen, sailor, scientist, singer, soldier, student, teacher, tourist, veterinarian, waiter, writer'),
    },
    {
        id: 'vehicles', name: 'Vehicles and transport', kind: 'noun', type: 'concrete',
        words: split('airplane, ambulance, bicycle, boat, bulldozer, bus, canoe, car, cable car, fire truck, ferry, golf cart, helicopter, hot air balloon, jeep, kayak, motorcycle, rocket, sailboat, scooter, skateboard, sled, spaceship, submarine, subway, taxi, tractor, train, tram, truck, van, wagon, yacht'),
    },
    {
        id: 'clothing', name: 'Clothing', kind: 'noun', type: 'concrete',
        words: split('apron, belt, boot, bracelet, cap, cape, coat, dress, earring, glove, hat, helmet, hoodie, jacket, jeans, mitten, necklace, pajamas, raincoat, ring, sandal, scarf, shirt, shoe, shorts, skirt, slipper, sneaker, sock, sunglasses, sweater, swimsuit, tie, uniform, vest, watch'),
    },
    {
        id: 'toys', name: 'Toys, games and sports', kind: 'noun', type: 'concrete',
        words: split('ball, balloon, bat, board game, bubble, card, chess, dice, doll, drum, frisbee, guitar, jigsaw, jump rope, kite, marble, net, puppet, puzzle, racket, robot, scooter, slide, swing, teddy bear, trampoline, trophy, whistle, yo-yo'),
    },
    // --- Nouns: abstract ---
    {
        id: 'feelings', name: 'Feelings', kind: 'noun', type: 'abstract',
        words: split('anger, anxiety, boredom, calm, confidence, confusion, courage, curiosity, delight, disappointment, embarrassment, envy, excitement, fear, frustration, gratitude, grief, guilt, happiness, hope, joy, jealousy, loneliness, love, nervousness, pride, regret, relief, sadness, shame, shock, surprise, sympathy, trust, wonder, worry'),
    },
    {
        id: 'ideas', name: 'Ideas and qualities', kind: 'noun', type: 'abstract',
        words: split('ability, adventure, balance, beauty, bravery, chance, change, charity, comfort, democracy, dream, education, energy, equality, faith, freedom, friendship, generosity, goodness, honesty, humor, imagination, intelligence, justice, kindness, knowledge, laughter, leadership, liberty, loyalty, luck, memory, mercy, patience, peace, power, respect, safety, silence, skill, strength, success, talent, truth, wisdom'),
    },
    {
        id: 'time', name: 'Time and events', kind: 'noun', type: 'abstract',
        words: split('afternoon, anniversary, autumn, birthday, celebration, century, childhood, contest, dawn, deadline, decade, evening, festival, future, game, holiday, hour, journey, lesson, midnight, minute, moment, month, morning, night, parade, party, past, present, season, spring, summer, vacation, wedding, week, weekend, winter, year'),
    },
    // --- Adjectives ---
    {
        id: 'colors', name: 'Colors', kind: 'adjective',
        words: split('amber, beige, black, blue, bronze, brown, crimson, cyan, golden, gray, green, indigo, ivory, lavender, lilac, magenta, maroon, navy, olive, orange, pink, purple, red, rosy, scarlet, silver, teal, turquoise, violet, white, yellow'),
    },
    {
        id: 'size', name: 'Size and shape', kind: 'adjective',
        words: split('big, broad, chubby, circular, colossal, crooked, curved, deep, enormous, flat, gigantic, huge, immense, large, little, long, massive, miniature, narrow, oval, petite, round, shallow, short, skinny, slim, small, square, steep, straight, tall, thick, thin, tiny, triangular, wide'),
    },
    {
        id: 'feelings-adj', name: 'Feelings and mood', kind: 'adjective',
        words: split('afraid, angry, anxious, ashamed, bored, calm, cheerful, confused, content, curious, delighted, eager, excited, frightened, furious, glad, gloomy, grateful, grumpy, happy, hopeful, jealous, jolly, lonely, merry, nervous, peaceful, proud, relaxed, relieved, sad, scared, sleepy, surprised, thrilled, upset, worried'),
    },
    {
        id: 'personality', name: 'Personality', kind: 'adjective',
        words: split('adventurous, ambitious, bold, bossy, brave, careful, caring, charming, clever, clumsy, creative, friendly, funny, generous, gentle, honest, humble, kind, lazy, loyal, mischievous, modest, patient, playful, polite, quiet, rude, selfish, shy, silly, sincere, smart, stubborn, talkative, thoughtful, wise, witty'),
    },
    {
        id: 'texture', name: 'Texture and touch', kind: 'adjective',
        words: split('bumpy, chilly, cold, cool, crisp, damp, dry, dusty, fluffy, fuzzy, greasy, hairy, hard, hot, icy, lumpy, prickly, rough, rubbery, sandy, sharp, silky, slimy, slippery, smooth, soft, soggy, solid, spiky, sticky, velvety, warm, wet, wooly'),
    },
    {
        id: 'taste', name: 'Taste and smell', kind: 'adjective',
        words: split('bitter, bland, buttery, cheesy, creamy, crunchy, delicious, fishy, fragrant, fresh, fruity, juicy, minty, nutty, rotten, salty, savory, smoky, sour, spicy, stale, sugary, sweet, tangy, tart, tasty, zesty'),
    },
    {
        id: 'sound', name: 'Sound', kind: 'adjective',
        words: split('booming, buzzing, crackling, deafening, faint, gentle, hissing, hoarse, howling, hushed, loud, melodic, mellow, muffled, musical, noisy, piercing, quiet, raspy, rhythmic, ringing, screeching, shrill, silent, soft, squeaky, thunderous, whispering'),
    },
    {
        id: 'appearance', name: 'Appearance', kind: 'adjective',
        words: split('adorable, attractive, bright, clean, colorful, cute, dark, dazzling, dirty, dull, elegant, fancy, faded, glamorous, gleaming, glossy, handsome, messy, muddy, neat, old-fashioned, pale, plain, pretty, shiny, sparkling, spotless, spotted, striped, tidy, ugly, vivid'),
    },
    {
        id: 'time-adj', name: 'Time and age', kind: 'adjective',
        words: split('ancient, annual, brief, daily, early, endless, eternal, fast, future, historic, instant, late, modern, new, nightly, old, prompt, quick, rapid, recent, slow, sudden, swift, temporary, weekly, young'),
    },
    {
        id: 'quality', name: 'Opinion and quality', kind: 'adjective',
        words: split('amazing, awful, bad, brilliant, cheap, dangerous, difficult, easy, excellent, expensive, fabulous, famous, fantastic, good, great, horrible, important, impossible, interesting, magical, marvelous, mysterious, ordinary, perfect, powerful, rare, simple, strange, terrible, useful, valuable, weird, wonderful'),
    },
]

export const nounCategories = wordCategories.filter(c => c.kind === 'noun')
export const adjectiveCategories = wordCategories.filter(c => c.kind === 'adjective')

const unique = (lists: string[][]) => Array.from(new Set(lists.flat()))
export const nounCount = unique(nounCategories.map(c => c.words)).length
export const adjectiveCount = unique(adjectiveCategories.map(c => c.words)).length
