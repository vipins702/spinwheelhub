import { tools } from './tools'
import { photo, toHtml, type PageText } from './calcContent/types'
import { everydayPages } from './calcContent/everyday'
import { moneyPages } from './calcContent/money'
import { mathPages } from './calcContent/math'
import { scienceGamePages } from './calcContent/scienceGames'

const figure = (id: number, alt: string, caption: string) =>
  `<figure><img src="${photo(id, 900)}" alt="${alt}" loading="lazy" width="900" height="600" /><figcaption>${caption}</figcaption></figure>`

export interface Calculator {
  path: string
  name: string
  h1: string
  intro: string
  seoTitle: string
  description: string
  keywords: string
  image: string
  imageAlt: string
  content: string
  faqs: { q: string; a: string }[]
}

export const tipCalculator: Calculator = {
  path: '/tip-calculator',
  name: 'Tip Calculator',
  h1: 'Tip Calculator with Bill Split and "Who Pays?" Wheel',
  intro: 'Slide to set the tip, split the bill, or let the wheel pick who pays.',
  seoTitle: 'Tip Calculator: Split the Bill and Spin Who Pays | SpinWheelHub',
  description: 'Free tip calculator with sliders. Work out the tip, split the bill per person and spin a wheel to decide who pays or how much to tip.',
  keywords: 'tip calculator, split bill calculator, tip split calculator, how much to tip, who pays wheel',
  image: photo(5242826),
  imageAlt: 'Two friends looking at a restaurant bill together',
  content: `
<h2>How to use this tip calculator</h2>
<ol>
<li>Enter the bill amount, or drag the slider.</li>
<li>Choose a tip percentage with the slider or the quick buttons.</li>
<li>Set how many people are sharing.</li>
<li>Read the tip, the total and what each person pays.</li>
</ol>
<p>The numbers change as you move, so you can try 18% against 20% and see the difference before you pay.</p>

<h2>How the tip is worked out</h2>
<p>The sum has three small steps.</p>
<ul>
<li><strong>Tip</strong> = bill x tip percentage divided by 100</li>
<li><strong>Total</strong> = bill + tip</li>
<li><strong>Each person</strong> = total divided by the number of people</li>
</ul>
<p>Here is an example. Your bill is $86.40 and you tip 20%. The tip is $17.28, so the total is $103.68. Split between four friends, each pays $25.92.</p>
<p>Add the tip first and split second. If you split the bill and then forget the tip on your own share, the server gets less than the table meant to give.</p>
<p>When a total does not divide evenly, this calculator rounds each share up by a cent so the bill is always covered. Turn on <strong>round up</strong> to make each share a whole dollar, which is handy with cash.</p>

<h2>A shortcut for doing it in your head</h2>
<p>Move the decimal point one place to the left to find 10%. On $64.00, 10% is $6.40. Double it for 20%, which is $12.80. For 15%, take the 10% and add half of it again: $6.40 plus $3.20 is $9.60. This is close enough to check any receipt quickly.</p>

<h2>How much should you tip in the United States?</h2>
<p>Tipping is a custom, not a fixed rule, and it changes from place to place. These ranges are common.</p>
<ul>
<li><strong>Sit down restaurant:</strong> 15% to 20%, more for excellent service.</li>
<li><strong>Bartender:</strong> $1 to $2 a drink, or about 15% to 20% of the tab.</li>
<li><strong>Food delivery:</strong> 15% to 20%, with a few dollars as a minimum.</li>
<li><strong>Taxi or ride:</strong> 10% to 20%.</li>
<li><strong>Haircut or salon:</strong> 15% to 20%.</li>
<li><strong>Hotel housekeeping:</strong> many people leave $2 to $5 a night.</li>
<li><strong>Counter service:</strong> optional.</li>
</ul>
<p>In many other countries tips are smaller, already included or not expected at all. Check before you travel.</p>
${figure(7680361, 'A dollar bill next to paper receipts', 'Read the receipt first. Some places have already added a service charge.')}

<h2>Before tax or after tax?</h2>
<p>Many people tip on the amount before sales tax, because tax is not part of the service. Others tip on the final total because it is quicker. Both are accepted. If you want the first way, type the subtotal from your receipt into the bill box.</p>

<h2>Check for an automatic tip</h2>
<p>Large groups often have a gratuity added for them, usually for six people or more. Look for words like "gratuity", "service charge" or "tip included". If it is already there, you do not need to add it again, though you can leave extra if you wish. A service charge does not always go to the server, so ask if that matters to you.</p>

<h2>Spin to decide who pays</h2>
<p>Sometimes nobody wants to do sums. Type your names into the wheel above, one per line, and spin. The person it lands on pays. Every slice is the same size, so everyone has the same chance.</p>
<p>A kinder version: spin to choose who pays the tip while the group splits the food. Or switch the wheel to "Pick the tip" and let it choose between 15% and 25%. Agree on the rule before you spin.</p>
<p>There is also a ready made <a href="/wheel/who-pays-dinner">who pays wheel</a>, and a <a href="/wheel/what-for-dinner">dinner wheel</a> for the harder question of where to eat.</p>

<h2>Splitting fairly when orders differ</h2>
<p>An equal split is fine when everyone ate about the same. If one person had a salad and another had steak and two cocktails, split by order instead. Add up each person's items, then use this calculator once for each with the same tip percentage and one person. Tax and any shared starter can be divided equally.</p>
<p>Say it early. "Shall we split by what we had?" is easy to ask before ordering and awkward to ask after.</p>

<h2>Common mistakes</h2>
<ul>
<li>Tipping twice because a service charge was missed.</li>
<li>Dividing the bill before adding the tip.</li>
<li>Forgetting the person who left early. Ask them to send their share.</li>
<li>Paying a discounted bill and tipping on the discounted price. Many diners tip on the price before the discount, since the server did the same work.</li>
</ul>
<h2>Tip examples at a glance</h2>
<p>These quick figures help you check a result or guess before the bill arrives.</p>
<ul>
<li><strong>$25 bill:</strong> 15% is $3.75, 18% is $4.50 and 20% is $5.00.</li>
<li><strong>$40 bill:</strong> 15% is $6.00, 18% is $7.20 and 20% is $8.00.</li>
<li><strong>$75 bill:</strong> 15% is $11.25, 18% is $13.50 and 20% is $15.00.</li>
<li><strong>$120 bill:</strong> 15% is $18.00, 18% is $21.60 and 20% is $24.00.</li>
</ul>

<h2>Paying when you split</h2>
<p>Ask the server early if the table wants separate checks. Many places can do it if they know before the order goes in, and some cannot do it at all. If one person pays by card, the others can send their share straight away using a payment app, while the amount is still on the screen. Writing "you owe me" for later is how money gets forgotten.</p>
<p>With cash, turn on round up and collect the whole dollar amounts. The small extra can go to the server, or to whoever had to do the sums.</p>
`,
  faqs: [
    { q: 'What is a 20% tip on $50?', a: '$10, for a total of $60.' },
    { q: 'How do I split a bill with tip?', a: 'Add the tip to the bill, then divide by the number of people.' },
    { q: 'Does the calculator save my bill?', a: 'No. The numbers stay on your screen and are not stored.' },
    { q: 'Can I use it for other currencies?', a: 'Yes. The maths is the same. Only the symbol shown is a dollar sign.' }
  ]
}

export const gradeCalculator: Calculator = {
  path: '/final-grade-calculator',
  name: 'Final Grade Calculator',
  h1: 'Final Grade Calculator: What Do I Need on My Final?',
  intro: 'Move three sliders and see the score you need, with a level meter from easy to impossible.',
  seoTitle: 'Final Grade Calculator: What Do I Need on My Final? | SpinWheelHub',
  description: 'Free final grade calculator. Enter your current grade, the grade you want and the final exam weight to see exactly what you need to score.',
  keywords: 'final grade calculator, final exam calculator, what do i need on my final, grade calculator',
  image: photo(6683892),
  imageAlt: 'Student writing an exam at a desk in a classroom',
  content: `
<h2>How to use the calculator</h2>
<ol>
<li><strong>Current grade:</strong> your grade in the class before the final.</li>
<li><strong>Grade you want:</strong> the overall grade you hope to finish with.</li>
<li><strong>Final exam weight:</strong> how much the final counts, as a percentage.</li>
</ol>
<p>Your current grade is usually in the online gradebook. The weight is in the syllabus, often under "grading". If you cannot find it, ask your teacher, because a wrong weight gives a wrong answer.</p>

<h2>The formula</h2>
<p>The calculator uses one line of maths:</p>
<p><strong>Needed = (goal - current x (1 - weight)) / weight</strong></p>
<p>Write the weight as a decimal, so 30% becomes 0.30.</p>
<p>Example: you have 82%, the final is worth 30% and you want 85% overall. The work you have already done is worth 82 x 0.70 = 57.4 points. You need 85 - 57.4 = 27.6 more. Divide 27.6 by 0.30 and you need <strong>92%</strong> on the final.</p>
<p>With the same numbers, a goal of 80% needs about 75.4%. A goal of 90% needs about 108.7%, which is more than a normal exam offers. The best you could finish with is 87.4%.</p>

<h2>What the level meter means</h2>
<ul>
<li><strong>Already secured:</strong> you reach your goal even with a zero. Check your class rules, because some require you to sit the final or pass it.</li>
<li><strong>Easy:</strong> you need 60% or less.</li>
<li><strong>Very doable:</strong> up to 75%.</li>
<li><strong>Work for it:</strong> up to 90%.</li>
<li><strong>Boss level:</strong> between 90% and 100%.</li>
<li><strong>Out of reach:</strong> over 100%. Aim for the next grade down, or ask about extra credit.</li>
</ul>
<p>The labels are just a friendly guide. A 75 in one subject can be harder than a 95 in another.</p>
${figure(8085257, 'Student studying with books and a laptop in a library', 'Knowing your target helps you decide how much time each subject needs.')}

<h2>Planning your study time</h2>
<p>If you have several finals, run the calculator once for each class and write the numbers down. Give the most time to the classes where the score you need is high but still possible. A class where you only need 40% still deserves a review, but not most of your week.</p>
<p>Then break each subject into small topics. Put them into the study wheel above and spin to choose what to work on next. It stops you from always revising the part you already like. Work for 25 minutes, take a 5 minute break, then spin again.</p>

<h2>If your class uses points</h2>
<p>Some classes add up points instead of percentages. Find the share of the final first. If the whole course is 500 points and the final is 100 points, the weight is 100 / 500 = 20%. Your current grade is the points you earned divided by the points offered so far.</p>

<h2>Things that can change the answer</h2>
<ul>
<li><strong>Dropped scores:</strong> some teachers remove your lowest quiz at the end, which raises your current grade.</li>
<li><strong>Curves:</strong> a curved exam can lift everyone's score. Do not count on it.</li>
<li><strong>Missing work:</strong> assignments not yet marked may still move your grade.</li>
<li><strong>Rounding:</strong> some classes round 89.5 up to 90 and some do not.</li>
<li><strong>Minimum rules:</strong> a few courses fail anyone who scores below a set mark on the final, whatever their average.</li>
</ul>

<h2>Grade you will get from a score</h2>
<p>Already have a guess about how the exam will go? Use the second slider, "If I score". It shows the overall grade you would finish with. Try a realistic score, a good day and a bad day. Seeing all three usually makes the exam feel less frightening.</p>

<h2>Staying calm before the exam</h2>
<p>A number on a screen is a plan, not a verdict. Sleep matters more than one extra late hour. Look at old quizzes first, because teachers often ask about the same ideas. If a result feels out of reach, talk to your teacher early. They may point you to review sessions or explain options you did not know about.</p>
<p>Teachers can use the <a href="/class-spinner">class spinner</a> for review questions, and you will find more ideas in <a href="/blog/student-engagement-activities">classroom activities with a spin wheel</a>.</p>
<h2>Three worked examples</h2>
<p><strong>Protecting a good grade.</strong> Maria has 92%, the final is worth 20% and she wants to stay at 90%. She needs (90 - 92 x 0.80) / 0.20 = 82%.</p>
<p><strong>Pulling a grade up.</strong> Dev has 68%, the final is worth 40% and he wants a 75%. He needs (75 - 68 x 0.60) / 0.40 = 85.5%. A strong exam can move his grade a lot because it carries so much weight.</p>
<p><strong>Just passing.</strong> Lee has 74%, the final is worth 25% and the pass mark is 60%. Lee needs (60 - 74 x 0.75) / 0.25 = 18%. The class is very likely passed, though a minimum exam score may still apply.</p>

<h2>Why the weight matters so much</h2>
<p>A final worth 10% can only nudge your grade. A final worth 50% can change it completely, in either direction. If you score 20 points above your current grade on a 10% final, your grade rises by 2 points. On a 50% final, the same result lifts it by 10. Check the weight before you decide how worried to be.</p>

<h2>Talking to your teacher</h2>
<p>Bring the numbers with you. "I have 68 and I am hoping to reach 75, so I need about 86 on the final. What should I focus on?" is a question a teacher can answer well. It shows you have thought about it, and it often leads to better advice than "how do I do better?".</p>
`,
  faqs: [
    { q: 'What do I need on my final to get an A?', a: 'Set "grade you want" to 90, or to your class cutoff for an A, and read the result.' },
    { q: 'What if the answer is over 100%?', a: 'The final alone cannot reach that goal. Check for extra credit or choose the next grade down.' },
    { q: 'Is this the same as my official grade?', a: 'No. It is an estimate. Your school and teacher decide the official grade.' },
    { q: 'Are my grades saved?', a: 'No. Nothing you enter is sent or stored.' }
  ]
}

export const netherCalculator: Calculator = {
  path: '/nether-portal-calculator',
  name: 'Nether Portal Calculator',
  h1: 'Nether Portal Calculator for Minecraft',
  intro: 'Turn Overworld coordinates into Nether coordinates (and back), then check whether two portals will link.',
  seoTitle: 'Nether Portal Calculator: Overworld to Nether Coords | SpinWheelHub',
  description: 'Free Nether portal calculator for Minecraft Java and Bedrock. Convert coordinates between the Overworld and Nether and check that portals will link.',
  keywords: 'nether portal calculator, nether coordinates calculator, overworld to nether, minecraft portal linking',
  image: photo(9072282),
  imageAlt: 'People playing games on computers with headsets',
  content: `
<h2>How to use the calculator</h2>
<ol>
<li>Choose where you are now: Overworld or Nether.</li>
<li>Type your X, Y and Z coordinates.</li>
<li>Read the coordinates for the matching portal in the other dimension.</li>
<li>Build your second portal there, or as close as you can.</li>
</ol>
<p>To see coordinates in Java Edition, press F3. In Bedrock Edition, turn on "Show Coordinates" in the world settings.</p>

<h2>The 8 to 1 rule</h2>
<p>One block of travel in the Nether equals eight blocks in the Overworld. This applies to <strong>X and Z only</strong>. Y, your height, stays the same.</p>
<ul>
<li><strong>Overworld to Nether:</strong> divide X and Z by 8, rounding down.</li>
<li><strong>Nether to Overworld:</strong> multiply X and Z by 8.</li>
</ul>
<p>Example: your Overworld portal is at X 800, Z -400. Your Nether portal belongs at X 100, Z -50. Go the other way, from Nether X 100, Z -50, and you arrive back at Overworld X 800, Z -400.</p>
<p>Negative numbers trip people up. Rounding down means -100 / 8 = -12.5 becomes -13, not -12.</p>

<h2>Why portals link to the wrong place</h2>
<p>When you step through, the game works out the matching point, then looks for an existing portal near it. If it finds one, you go there, even if it is not the one you expected. If it finds none, it makes a new portal.</p>
<p>How far it looks depends on where you are going:</p>
<ul>
<li><strong>Java Edition, arriving in the Nether:</strong> 16 blocks.</li>
<li><strong>Java Edition, arriving in the Overworld:</strong> 128 blocks.</li>
<li><strong>Bedrock Edition:</strong> 128 blocks in both.</li>
</ul>
<p>When more than one portal is inside that area, the game picks the one closest in a straight line, and height counts too. That is why a portal high above can lose to one that looks farther away on the map.</p>
<p>These figures come from the <a href="https://minecraft.wiki/w/Nether_portal" target="_blank" rel="noopener">Minecraft Wiki</a>. Game updates can change behavior, so check there if something seems off.</p>
${figure(7862521, 'Player at a desktop computer in a dim room', 'Write your coordinates down before you step through.')}

<h2>How to link two portals properly</h2>
<ol>
<li>Build the Overworld portal and note its coordinates.</li>
<li>Run them through the calculator.</li>
<li>Go to the Nether by any route and travel to those coordinates.</li>
<li>Build the Nether portal there at a similar height.</li>
<li>Light it and walk through both directions to test.</li>
</ol>
<p>If you came out somewhere else, break the portal the game made and build your own at the calculated spot. Then test again.</p>

<h2>Building a Nether highway</h2>
<p>Because of the 8 to 1 rule, a tunnel in the Nether is a fast way to travel. A village 2,000 blocks away in the Overworld is only 250 blocks away in the Nether. Keep the path covered to stay safe from ghasts, avoid lava lakes and mark each branch with signs.</p>

<h2>More than one portal</h2>
<p>If you have several bases, keep their Nether portals well apart. In Java Edition, two Overworld portals closer than about 128 blocks can end up sharing one exit. Use the link checker above: enter where you built the second portal, and it tells you whether that spot is inside the search area.</p>

<h2>Quick safety checklist</h2>
<ul>
<li>Bring a spare flint and steel. A ghast can put your portal out.</li>
<li>Wear at least one piece of gold armor if you expect piglins.</li>
<li>Do not sleep in the Nether. Beds explode there.</li>
<li>Carry blocks to bridge gaps and build a small shelter around the portal.</li>
<li>Take a note of both sets of coordinates.</li>
</ul>

<h2>Bored of planning? Spin a build</h2>
<p>The wheel on this page picks your next Nether project, from a highway to a gold farm. Edit the list to match your world. For more game choices, try the <a href="/wheel/roblox-game-picker">game picker wheel</a> or make your own on the <a href="/custom-wheel-of-names">custom wheel</a>.</p>
<p><em>This is a fan made tool and is not connected to Mojang or Microsoft.</em></p>
<h2>Worked examples</h2>
<ul>
<li><strong>Base near spawn:</strong> Overworld X 240, Z 96 becomes Nether X 30, Z 12.</li>
<li><strong>Far village:</strong> Overworld X 4,000, Z -2,400 becomes Nether X 500, Z -300.</li>
<li><strong>Negative area:</strong> Overworld X -1,234, Z -5 becomes Nether X -155, Z -1.</li>
<li><strong>Coming back:</strong> Nether X -40, Z 75 leads to Overworld X -320, Z 600.</li>
</ul>

<h2>Choosing a height in the Nether</h2>
<p>The calculator keeps your Y value, but you do not have to copy it exactly. The Nether has a bedrock roof and large lava seas low down, so pick a safe spot. Because the game measures the straight line distance between portals, a large height gap matters when two portals compete. If you have only one portal in the area, a different height is rarely a problem.</p>
<p>If the calculated spot is inside solid netherrack, dig out a small room first. If it hangs over lava, build a platform with a solid block such as cobblestone, then add low walls before you light the frame.</p>

<h2>Keep a portal notebook</h2>
<p>On a server with friends, a shared list saves a lot of confusion. For each portal, note the name, the Overworld coordinates, the Nether coordinates and who built it. Put a sign next to each Nether portal too. When someone adds a new one, run the check above against the closest existing portal before building.</p>
`,
  faqs: [
    { q: 'Do I divide the Y coordinate by 8?', a: 'No. Only X and Z are divided. Y stays the same.' },
    { q: 'Does this work for Bedrock Edition?', a: 'Yes. The 8 to 1 rule is the same. The search distance differs, so choose Bedrock in the tool.' },
    { q: 'Why did the game create a new portal?', a: 'No portal was inside the search area near the matching point.' },
    { q: 'Do I need exact coordinates?', a: 'Getting within a few blocks is normally enough if no other portal is nearby.' }
  ]
}

const fromText = (p: PageText): Calculator => ({
  path: p.path, h1: p.h1, intro: p.intro, seoTitle: p.seoTitle, description: p.description, keywords: p.keywords,
  name: tools.find(t => t.path === p.path)!.name,
  image: photo(p.hero[0]), imageAlt: p.hero[1],
  content: toHtml(p.body),
  faqs: p.faqs.map(([q, a]) => ({ q, a }))
})

export const calculators = [tipCalculator, gradeCalculator, netherCalculator, ...[...everydayPages, ...moneyPages, ...mathPages, ...scienceGamePages].map(fromText)]
