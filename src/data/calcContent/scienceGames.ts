import type { PageText } from './types'

export const scienceGamePages: PageText[] = [
  {
    path: '/molar-mass-calculator',
    h1: 'Molecular Weight Calculator for Chemistry',
    intro: 'Type a chemical formula and see its molar mass, atom by atom.',
    seoTitle: 'Chemistry Weight Calculator: Molar Mass of Any Formula | SpinWheelHub',
    description: 'Free chemistry molecular weight calculator. Type any formula, with brackets or water, to get molar mass, percent of each element and moles.',
    keywords: 'chemistry weight calculator, molecular weight calculator, molar mass calculator, grams to moles, formula weight calculator',
    hero: [8917946, 'Glass flask filled with bright blue liquid'],
    body: `
## How to use the chemistry weight calculator
Type a formula the way it is written in your book. You do not need small numbers. H2O works for water.

- **Capital letters matter.** Every element starts with one. Co is cobalt, but CO is carbon and oxygen.
- **Brackets work.** Type Ca(OH)2 for calcium hydroxide.
- **Water crystals work.** Type CuSO4.5H2O with a dot in the middle.

You get the molar mass, the share of weight that comes from each element, and the number of moles in your sample.

## What molar mass means
Atoms are far too small to weigh one at a time. So chemists count them in huge groups called **moles**. One mole is about 602,000,000,000,000,000,000,000 particles.

The molar mass is the weight of one mole, in grams. For water it is 18.015 grams. So if you pour 18 grams of water into a glass, which is a little more than a tablespoon, you have about one mole of water molecules.

You may also hear **molecular weight** or **formula weight**. In class they give you the same number. Strictly, molecular weight is for one molecule and has no unit, or is given in atomic mass units, and molar mass is in grams per mole.

## How to work it out by hand
1. Count the atoms of each element.
2. Find each atomic weight on the periodic table.
3. Multiply the count by the weight.
4. Add everything together.

For glucose, C6H12O6:

- Carbon: 6 × 12.011 = 72.066
- Hydrogen: 12 × 1.008 = 12.096
- Oxygen: 6 × 15.999 = 95.994
- Total: 180.156 g/mol

The steps under the calculator do this for any formula you type, so you can compare them line by line with your own work.

!! 3912364 | Gloved hand using a precise laboratory scale | In the lab you weigh grams, and the molar mass turns them into moles.

## Counting atoms with brackets
The small number after a bracket multiplies everything inside it. In Ca(OH)2 there is 1 calcium, 2 oxygen and 2 hydrogen. In Al2(SO4)3 there are 2 aluminum, 3 sulfur and 12 oxygen, because 4 oxygen are taken 3 times.

This is where most marks are lost. If you are not sure, write the formula out in full: Ca, O, H, O, H.

For crystals that hold water, such as CuSO4·5H2O, the 5 in front counts five whole water molecules. That adds 10 hydrogen and 5 oxygen. The weight goes from about 159.6 without water to about 249.7 with it, so leaving the water out is a big mistake.

## From grams to moles and back
The two formulas you need:

- **Moles = grams ÷ molar mass**
- **Grams = moles × molar mass**

You have 10 grams of table salt, NaCl, with a molar mass of 58.44. Then 10 ÷ 58.44 = 0.171 moles.

You need 0.5 moles of salt for an experiment. Then 0.5 × 58.44 = 29.22 grams. Put that on the scale.

Moles matter because reactions happen between particles, not between grams. A recipe in chemistry says "two of these with one of those". The molar mass lets you turn that into something you can weigh.

## Percent of each element
The coloured bar shows how much of the weight comes from each element. In water, hydrogen has two atoms out of three but gives only about 11.19% of the weight. Oxygen gives the other 88.81%, because each oxygen atom is about sixteen times heavier.

Farmers use the same idea for fertilizer. Urea, CH4N2O, is about 46.6% nitrogen by weight. That is why the bag says 46.

## Making a solution
A one molar solution has one mole in every liter. To make 250 milliliters of a 0.2 molar salt solution:

1. Moles needed: 0.2 × 0.25 = 0.05.
2. Grams needed: 0.05 × 58.44 = 2.92.
3. Dissolve the salt in some of the water, then add water up to the 250 milliliter line.

Do not start with 250 milliliters and drop the salt in. The volume would end up slightly wrong.

## Why atomic weights are not whole numbers
Most elements are a mix of atoms with different weights, called isotopes. Chlorine is mostly chlorine 35 with some chlorine 37. The table shows the average, 35.45. No single chlorine atom weighs that much, just as no family has 2.4 children.

For elements that exist only as unstable atoms, such as technetium, the table shows the weight of a long lived isotope instead.

This page uses standard atomic weights rounded in the usual way. Your teacher's table may round differently, so a difference in the second decimal place is normal. Use the numbers from your own course in an exam.

## Common formulas
- Water, H2O: 18.015
- Carbon dioxide, CO2: 44.009
- Table salt, NaCl: 58.44
- Baking soda, NaHCO3: 84.006
- Table sugar, C12H22O11: 342.297
- Caffeine, C8H10N4O2: 194.19

## If you see an error
- "Not an element" usually means a wrong capital letter. NACL should be NaCl.
- "Bracket is not closed" means one bracket has no partner.
- Charges such as 2+ are not needed. Losing or gaining electrons changes the weight too little to matter here, so leave them out.

## Study tip
Make a [custom wheel](/custom-wheel-of-names) with ten formulas from your notes. Spin, work out the molar mass on paper, then check it here. For ratios between elements, the [ratio calculator](/ratio-calculator) helps you find the simplest whole numbers.
`,
    faqs: [
      ['What is the molar mass of water?', '18.015 grams per mole.'],
      ['Is molecular weight the same as molar mass?', 'The number is the same. Molar mass has the unit grams per mole.'],
      ['How do I turn grams into moles?', 'Divide the grams by the molar mass.'],
      ['Why does it say my element does not exist?', 'Check the capital letters. The first letter is large and the second is small, as in Na.']
    ]
  },
  {
    path: '/ag-ratio-calculator',
    h1: 'A/G Ratio Calculator: Albumin to Globulin',
    intro: 'Find the A/G ratio from two numbers on a blood test, and compare it with the range on your report.',
    seoTitle: 'A/G Ratio Calculator: Albumin Globulin Ratio | SpinWheelHub',
    description: 'Free A/G ratio calculator. Enter total protein and albumin from your blood test to get globulin and the albumin to globulin ratio, with steps.',
    keywords: 'a/g calculator, a/g ratio calculator, albumin globulin ratio, globulin calculator, total protein test',
    hero: [9629693, 'Gloved hand holding a blood sample tube in a laboratory'],
    body: `
## How to use the A/G calculator
You need two numbers from your blood test: **total protein** and **albumin**. They are often listed together in a comprehensive metabolic panel.

1. Choose the unit on your report. Most US labs use g/dL. Many other countries use g/L.
2. Enter the two numbers.
3. Type the normal range printed next to the A/G ratio on your own report.

You will see your globulin, your ratio, and where it sits compared with your lab's range.

## What the ratio compares
Your blood carries many proteins. They are counted in two groups.

**Albumin** is made by the liver. It keeps water inside the blood vessels and carries hormones, vitamins and medicines around the body.

**Globulins** are a mixed group. Some are made by the liver and some by the immune system. Antibodies, which fight infection, are globulins.

The A/G ratio shows how much albumin there is for each unit of globulin. A healthy person usually has a bit more albumin than globulin, so the ratio is normally a little over 1.

## The formula
Labs measure total protein and albumin. Globulin is normally worked out by taking one from the other.

- **Globulin = total protein − albumin**
- **A/G ratio = albumin ÷ globulin**

With a total protein of 7.2 and an albumin of 4.4, globulin is 2.8. Then 4.4 ÷ 2.8 = 1.57.

The ratio has no unit. It comes out the same in g/dL and g/L, as long as both numbers use the same one.

!! 7579831 | Doctor smiling while talking with a patient at a desk | Take the full report to your doctor. One number never tells the whole story.

## What is a normal A/G ratio?
There is no single range that every lab uses. Published ranges differ quite a lot, and many fall somewhere between about 1 and 2.5. Labs use different machines and methods, so each one prints its own range.

That is why this calculator asks for the range on **your** report. The numbers already in the boxes are only an example. Please change them.

## What a low ratio can mean
A low ratio happens when albumin is low, when globulin is high, or both. Doctors may think about:

- Long lasting inflammation or infection
- Liver problems, since the liver makes albumin
- Kidney problems that let albumin leak into the urine
- Autoimmune conditions
- Some blood conditions that raise one kind of antibody
- Not getting or absorbing enough protein

This is a list of things a doctor might check. It is not a list of things you have. Many people with a slightly low ratio are well, and the next test is normal.

## What a high ratio can mean
A high ratio usually comes from low globulin. It is seen less often. Doctors may look at how the immune system is making antibodies, at some inherited conditions, or at certain medicines. Being short of water when the blood was taken can raise the protein numbers too, although it often raises both.

## Why the parts matter more than the ratio
Two people can have the same ratio for very different reasons.

- Person one: albumin 4.5, globulin 3.0, ratio 1.5
- Person two: albumin 3.0, globulin 2.0, ratio 1.5

The ratio is the same. But person two has low albumin, which may need attention, while the ratio looks fine. So always read the albumin and total protein lines as well, and do not stop at the ratio.

## Things that can move the numbers
- Drinking very little before the test
- Pregnancy
- A recent infection, injury or operation
- Hard exercise shortly before
- Some medicines, such as steroids and hormones
- Lying down or sitting up for a long time before the sample

Tell the person who takes your blood about medicines and recent illness. If one result looks odd, doctors often repeat the test before doing anything else.

## Questions to take to your appointment
- Is this result different from my last one?
- Are my albumin and globulin both in range?
- Do my liver and kidney results fit with this?
- Could a medicine I take explain it?
- Do I need the test again, and when?
- Would a protein electrophoresis test help?

The last one splits the globulins into smaller groups and shows which of them is high or low.

## When to get help soon
A ratio on its own is rarely urgent. But call a doctor promptly if you have swelling in your legs or belly, yellow skin or eyes, dark or foamy urine, weight loss you cannot explain, a fever that does not go away, or if you feel very unwell. If you have chest pain or trouble breathing, call emergency services.

## What this page cannot do
It does one subtraction and one division. It does not know your age, your history or your other results, and it cannot tell you if something is wrong. Please do not start, stop or change any treatment because of a number here.

For clear background from a health authority, read the MedlinePlus page about the [total protein and A/G ratio test](https://medlineplus.gov/lab-tests/total-protein-and-albumin-globulin-a-g-ratio).

## Your numbers stay with you
The sums run in your own browser. Nothing you enter is sent to us or saved. When you close the page, it is gone. If you want to keep a record, write the date, the lab and all three values together, so that you can compare like with like next time.

If your doctor is also checking your kidneys, the [CrCl calculator](/crcl-calculator) explains how creatinine clearance is estimated.
`,
    faqs: [
      ['How do I calculate globulin?', 'Take albumin away from total protein. With 7.2 and 4.4 the globulin is 2.8.'],
      ['Is an A/G ratio of 1.5 normal?', 'It is inside the range of many labs. Compare it with the range on your own report.'],
      ['Is a low A/G ratio dangerous?', 'Not by itself. It is a reason for your doctor to look at the other results.'],
      ['Do I need to fast for this test?', 'It depends on what else is tested at the same time. Follow the instructions from your clinic.']
    ]
  },
  {
    path: '/crcl-calculator',
    h1: 'CrCl Calculator: Creatinine Clearance',
    intro: 'Cockcroft-Gault with actual, ideal and adjusted weight side by side, in US or metric units.',
    seoTitle: 'CrCl Calculator: Cockcroft-Gault Creatinine Clearance | SpinWheelHub',
    description: 'Free CrCl calculator using the Cockcroft-Gault equation. See creatinine clearance with actual, ideal and adjusted body weight, with steps.',
    keywords: 'crcl calculator, creatinine clearance calculator, cockcroft gault calculator, crcl ideal body weight, kidney function calculator',
    hero: [11361813, 'White tablets spilling from an orange medicine bottle'],
    body: `
## How to use the CrCl calculator
1. Choose the sex and enter the age.
2. Enter the weight in pounds or kilograms.
3. Add the height if you know it. It unlocks the ideal and adjusted weight results.
4. Enter the serum creatinine from the blood test, in mg/dL or µmol/L.

When you switch a unit, the number is converted for you. The main result uses actual body weight. The lines under it show the same sum with the other two weights.

**Please read this first.** This page is for students, and for people who want to understand or double check a number. It must not be used on its own to choose a dose.

## What creatinine clearance is
Creatinine is a waste product from your muscles. Healthy kidneys take it out of the blood all day long. When the kidneys slow down, creatinine builds up.

Creatinine clearance, or **CrCl**, estimates how much blood the kidneys clean of creatinine each minute. It is given in milliliters per minute. A higher number means faster cleaning.

It can be measured by collecting urine for 24 hours. That is slow and easy to get wrong, so in daily work it is usually estimated from a blood test with a formula.

## The Cockcroft-Gault equation
**CrCl = (140 − age) × weight in kg ÷ (72 × serum creatinine in mg/dL)**

For females, multiply the result by 0.85.

Here is an example. A man of 60 weighs 72 kg and has a creatinine of 1.0 mg/dL.

- 140 − 60 = 80
- 80 × 72 = 5,760
- 72 × 1.0 = 72
- 5,760 ÷ 72 = 80 mL/min

For a woman with the same numbers it would be 80 × 0.85 = 68 mL/min.

The equation was published in 1976. It is old, but it is still widely used for medicines, because many dosing instructions were written with it.

!! 39192333 | Older doctor with a stethoscope talking in an office | A pharmacist or doctor looks at the trend and the whole patient, not at one estimate.

## Which weight should be used?
This is the part that causes the most discussion, so the calculator shows all three.

- **Actual weight** is what the scale says.
- **Ideal weight** depends on height and sex. For men it is 50 kg plus 2.3 kg for every inch over 5 feet. For women it starts from 45.5 kg.
- **Adjusted weight** is ideal weight plus 40% of the difference between actual and ideal.

A common approach is actual weight for people who are underweight, ideal weight for people with a normal BMI, and adjusted weight for people who are overweight. Hospitals have their own rules, and some medicines name the weight to use. Follow the local policy.

The choice matters. For a heavy person, actual weight can make the kidneys look much better than they are. The dose would then be too high.

## CrCl and eGFR are different
Most lab reports print an **eGFR**. It comes from a newer equation, usually CKD-EPI, and it is adjusted to a standard body size of 1.73 square meters.

- eGFR is used to find and follow kidney disease.
- CrCl is still used for the doses of many medicines.

The two numbers can be close, or they can be quite far apart, especially in older, very small or very large people. Do not swap one for the other without checking which one the instructions ask for.

## When the estimate goes wrong
The equation assumes a steady creatinine level and normal muscle for the age. Be careful when:

- Kidney function is changing quickly, such as in acute illness. Creatinine lags behind by a day or more.
- The person has very little muscle, is very frail, or has lost a limb. Creatinine is low, so the result looks too good.
- The person has a lot of muscle, or takes creatine.
- The person is pregnant.
- The person is on dialysis.
- The person is under 18. Children need a different formula.
- A medicine raises creatinine without harming the kidneys. Trimethoprim is a known example.

Some places round a low creatinine up to a fixed value in older adults. Studies do not fully agree on this, so it is not done here.

## Why kidneys matter for medicines
Many medicines leave the body through the kidneys. If the kidneys are slow, the medicine stays longer and builds up with each dose. Some antibiotics, blood thinners, diabetes tablets and heart medicines need a smaller dose or a longer gap.

The leaflet of a medicine often has a table with ranges such as "30 to 60" or "below 30". A prescriber finds the right line from the CrCl. That is why an error of a few points near a limit deserves a second look.

## For patients
If you worked out your own number and it worries you, do not change your tablets. Call your doctor or pharmacist and ask:

- What is my kidney function, and has it changed?
- Are my doses right for it?
- Should I avoid painkillers such as ibuprofen?
- When is my next blood test?

Get help quickly if you pass very little urine, have sudden swelling, feel confused or are short of breath.

## Private by design
All sums happen in your browser. We do not receive or save age, weight or lab values. For a clinical reference with evidence notes, see the [MDCalc Cockcroft-Gault page](https://www.mdcalc.com/calc/43/creatinine-clearance-cockcroft-gault-equation). For another common blood result, see the [A/G ratio calculator](/ag-ratio-calculator).
`,
    faqs: [
      ['What is the CrCl formula?', '(140 − age) × weight in kg ÷ (72 × creatinine in mg/dL), times 0.85 for females.'],
      ['Is CrCl the same as eGFR?', 'No. They use different equations, and medicine labels say which one to use.'],
      ['How do I turn µmol/L into mg/dL?', 'Divide by 88.4. The unit switch does it for you.'],
      ['Can I use it for a child?', 'No. The equation is for adults of 18 and over.']
    ]
  },
  {
    path: '/fantasy-football-calculator',
    h1: 'Fantasy Football Calculator: Who Should You Start?',
    intro: 'Put two players side by side and see who scores more in your league format.',
    seoTitle: 'Fantasy Calculator: Football Points and Start or Sit | SpinWheelHub',
    description: 'Free fantasy calculator for football. Compare two players in standard, half PPR or full PPR scoring and see who to start, with every point explained.',
    keywords: 'fantasy calculator, fantasy football calculator, fantasy points calculator, ppr calculator, who should i start',
    hero: [840908, 'American football players running a play during a game'],
    body: `
## How to use the fantasy calculator
1. Choose your scoring: standard, half PPR or full PPR.
2. Choose 4 or 6 points for a passing touchdown.
3. Type the two player names.
4. Enter their stats, real or projected.

The bars show who comes out ahead and by how much. Below them, each point is listed so you can see where the score came from.

Most fantasy calculators work out one player at a time. This one puts two next to each other, because that is the question you really have on a Sunday morning.

## How the points are counted
These are common default settings for offensive players:

- 1 point for every 25 passing yards
- 4 points for a passing touchdown (6 in some leagues)
- −2 for an interception
- 1 point for every 10 rushing or receiving yards
- 6 points for a rushing or receiving touchdown
- 0, 0.5 or 1 point for each catch
- −2 for a fumble lost
- 2 points for a two point play

Your league can change any of these. Look under league settings and scoring before you trust a close call. This page counts part points, so 85 rushing yards is 8.5. If your league gives only whole points, round down.

## What PPR means
PPR stands for **points per reception**. In a full PPR league, each catch is worth 1 point, even if it gains no yards at all. In half PPR it is worth 0.5. In a standard league a catch is worth nothing, and only the yards and touchdowns count.

This changes who is valuable. A receiver who catches nine short passes is a star in PPR and quite ordinary in standard.

## The same players in two formats
Load the "Runner or receiver" example.

- **The runner:** 85 rushing yards, 1 touchdown, 2 catches for 12 yards
- **The receiver:** 9 catches for 92 yards

In a standard league the runner has 8.5 + 6 + 1.2 = 15.7 points and the receiver has 9.2. The runner wins easily.

In full PPR the runner has 17.7 and the receiver has 18.2. Now the receiver wins by half a point. Nothing changed except the scoring. If you take advice from a friend or a website, check that they play in your format.

!! 26707860 | Close view of an American football resting on a tee | Yards are easier to predict than touchdowns, so start there.

## Making a good projection
The calculator is only as good as the numbers you type. Here is a simple way to get sensible ones.

1. **Look at the last four or five games**, not the whole season. Roles change.
2. **Count chances, not results.** For receivers, look at targets. For runners, look at carries plus targets.
3. **Be careful with touchdowns.** They swing wildly from week to week. If a player has scored 5 in 10 games, enter 0.5.
4. **Adjust for the opponent.** Look at how many yards that defence gives up to the position.
5. **Check the injury report** and the weather on the day of the game. Strong wind hurts the passing game more than rain does.

You can enter part numbers such as 0.5 touchdowns. That is the honest way to say "maybe".

## Safe choice or big swing?
Two players can have the same projection and very different risk. One gets 12 points nearly every week. The other gets 4 or 25.

- If you are the **favourite** this week, take the steady one.
- If you are the **underdog**, take the one who can explode.

To see the range, enter a bad day and a good day for the same player as Player A and Player B. If the bad day would lose you the match, choose someone else.

## Running quarterbacks
Load "Two quarterbacks". One throws for 310 yards, the other for only 215, yet the second one wins. Ten rushing yards are worth as much as 25 passing yards, and a rushing touchdown gives 6 points instead of 4. A quarterback who runs has a built-in head start.

Switch the passing touchdown to 6 points and the gap becomes smaller. In those leagues, pure passers gain value.

## Using it for trades
Fill in the average weekly stats for the player you give and the player you get. Then think about what the numbers do not show:

- How many good players are left at that position on waivers?
- Who plays in weeks 15 to 17, when most leagues have their finals?
- Does either one still have a bye week?
- What does your team really need?

Two decent players for one star often looks fair on paper. But you can only start so many, so the side that gets the star usually wins.

## What is not included
Kickers and team defences have their own scoring, and it differs so much between leagues that a simple table would mislead you. Bonuses for long touchdowns or 100 yard games are also left out. Add them by hand if your league has them.

We do not provide projections or live stats, and nothing here is betting advice. It is a scoring tool for friendly leagues.

## When it is a coin toss
If the gap is less than two points, the honest answer is that nobody knows. Go with the player you will enjoy watching. Or type both names into the [custom wheel](/custom-wheel-of-names) and spin. You may notice which one you were hoping for, and that is your answer.

For draft order, use the [random name picker](/wheel-of-names) in front of everyone, so nobody can complain. Fans can also spin the [MLB team wheel](/wheel/mlb-team) when baseball comes around.
`,
    faqs: [
      ['How many points is 100 receiving yards?', '10 points, plus the points for each catch in PPR leagues.'],
      ['What is half PPR?', 'Each catch gives 0.5 points. It sits between standard and full PPR.'],
      ['Can I use it for basketball or baseball?', 'No. The scoring here is for American football.'],
      ['Why does my app show a different score?', 'Your league has other settings, or it rounds part points. Compare the list of points line by line.']
    ]
  },
  {
    path: '/bottleneck-calculator',
    h1: 'Bottleneck Calculator: CPU or GPU?',
    intro: 'Compare a processor and a graphics card, then test your real PC in ten minutes.',
    seoTitle: 'Bottleneck Calculator: CPU and GPU Match Check | SpinWheelHub',
    description: 'Free bottleneck calculator. Compare a CPU and GPU at 1080p, 1440p or 4K, see which one limits your frame rate, and test your own gaming PC.',
    keywords: 'bottleneck calculator, cpu gpu bottleneck, pc bottleneck calculator, cpu bottleneck test, gpu bottleneck',
    hero: [28824342, 'Processor socket on a computer motherboard'],
    body: `
## How to use the bottleneck calculator
There are two ways, and the second is the better one if you already own the PC.

**Compare parts.** Pick a processor, a graphics card, your screen resolution and the kind of games you play. You see how many frames each part can handle, and which one runs out first.

**Test my own PC.** Play for ten minutes, read two numbers from an overlay, and enter them. You get an answer for your machine and your game, not a guess.

## What a bottleneck is
To show one frame, your PC does two jobs. The **processor** works out what is happening: where everyone is, what they do, what the physics does. The **graphics card** then draws it.

They work like two people washing and drying dishes. If one washes 100 plates an hour and the other dries 60, you get 60 clean dry plates. The slow person sets the pace and the fast one waits.

Every PC has a bottleneck. If it did not, you would have endless frames. The real question is which part it is, and whether it bothers you.

## Why this calculator shows frames
Many bottleneck sites give one scary number, such as "your bottleneck is 23.7%". It sounds exact, but it hides how it was made, and the same pair of parts can be fine in one game and badly matched in another.

So we show the two frame rates side by side. If the CPU can prepare 108 frames and the GPU can draw 83, you will see about 83. You can judge for yourself whether that is enough for your screen.

**An honest note:** the frame rates are our own rounded estimates for large modern games at high settings. They are good enough to compare parts, but they are not test results. Real numbers change with the game, memory, drivers and cooling. For a purchase, look at recent reviews with the exact parts and games you care about.

!! 35569902 | Close view of a graphics card cooling fan | In most games you want this part to be the busy one.

## A GPU limit is usually good
If the graphics card is the slower part, nothing is wrong. It is being used fully, and you have easy control. Lower the shadows or turn on an upscaler such as DLSS, FSR or XeSS, and you get more frames.

If the processor is the slower part, graphics settings hardly help. You also tend to feel small stutters, because the frames arrive unevenly. That is the kind of bottleneck people complain about.

## Resolution changes everything
The processor does nearly the same work at any resolution. The graphics card does much more as the picture grows. 4K has four times the pixels of 1080p.

Try it above. Keep the same parts and go from 1080p to 4K. A pair that was held back by the CPU often becomes limited by the GPU. So a mid range processor that looks weak in a 1080p test can be perfectly fine on a 4K screen.

It also works the other way. In esports games at low settings, the graphics card has an easy life and the processor matters most.

## How to test your own PC
1. Turn off V-Sync and any frame limit in the game and in the driver.
2. Open an overlay that shows **GPU usage** and usage **for each CPU core**. MSI Afterburner is a popular free one, and the NVIDIA and AMD apps have their own.
3. Play a normal, busy part of the game for ten minutes. Menus do not count.
4. Read the numbers.

What they mean:

- **GPU at about 95% or more:** the graphics card is the limit. Good.
- **GPU well under 90% and one CPU core near 100%:** the processor is the limit.
- **Both low:** something else is in the way, such as a frame cap, heat, slow memory or the game itself.

Look at the single cores, not only the total. A game that leans on one core can show 40% total CPU use and still be limited by the processor.

There is a quick second test. Drop the resolution to the lowest setting. If the frame rate jumps, the GPU was the limit. If it hardly moves, it is the CPU.

## Free things to try first
- Close the browser, launchers and recording software.
- Switch on the memory profile in the BIOS, called XMP or EXPO. Many PCs run their memory slower than they should.
- Check that you have two memory sticks and not one.
- Plug the monitor into the graphics card, not into the motherboard. It happens more often than you think.
- Clean the dust and look at temperatures. Hot parts slow themselves down.
- Update the graphics driver.
- For a CPU limit, turn down crowd size, view distance and physics. These settings load the processor.
- Cap the frame rate a little under what you usually get. The game will feel smoother.

## Should you upgrade?
Start with your screen. If you have a 60 Hz monitor and already get 80 frames, a new part changes nothing you can see.

If you do need more, upgrade the part that sets the pace. A new processor may also need a new motherboard and memory, so count the full price. Often the better plan is a graphics card now, and the platform later.

A gap of 10% or 15% between the two is normal and not worth money. Games differ by more than that among themselves.

## Cannot choose a game to test with?
Spin the [game picker wheel](/wheel/roblox-game-picker), or put your own library on the [custom wheel](/custom-wheel-of-names). And if Minecraft is the winner, the [Nether portal calculator](/nether-portal-calculator) is ready.
`,
    faqs: [
      ['Are bottleneck calculators accurate?', 'Only as a rough guide. Testing your own PC with a usage overlay is far better.'],
      ['What bottleneck percentage is acceptable?', 'A gap of around 10% to 15% is normal. What matters is whether the frame rate is enough for your screen.'],
      ['Can a bottleneck damage my PC?', 'No. One part simply waits for the other.'],
      ['Is 100% GPU usage bad?', 'No. In games it means the graphics card is fully used, as long as temperatures are fine.']
    ]
  },
  {
    path: '/cultist-circle-calculator',
    h1: 'Cultist Circle Calculator for Escape from Tarkov',
    intro: 'Search over 4,500 items, fill the five slots, and see how far you are from 350k and 400k.',
    seoTitle: 'Cultist Circle Calculator: Tarkov Sacrifice Values | SpinWheelHub',
    description: 'Free Cultist Circle calculator for Escape from Tarkov. Search items by name, add up base values and see what you need for the 350k and 400k thresholds.',
    keywords: 'cultist circle calculator, tarkov cultist circle, cultist circle 400k, tarkov sacrifice calculator, hideout cultist circle',
    hero: [40787738, 'Row of thin candles burning in the dark'],
    body: `
## How to use the Cultist Circle calculator
1. Type part of an item name in the search box.
2. Tap the item to put it into the circle. You have five slots.
3. Tick the box if you use a Sacred Amulet.
4. Watch the bar. The two white lines are the thresholds.

The panel tells you how much value is still missing. It also suggests single items that would take you over ₽400,000 with the least left over.

If an item is not on the list, add its base value by hand.

## What the Cultist Circle does
The Cultist Circle is a hideout station. You place up to five items in it, wait some hours, and get something back. What you get depends mainly on the total **base value** of what you gave.

It is a gamble with rules. You cannot choose the reward, but you can choose which group of rewards you are rolling in. That is what the calculator is for.

## The two thresholds
According to the [Escape from Tarkov wiki](https://escapefromtarkov.fandom.com/wiki/Hideout):

- At **₽350,001 or more**, you have a better chance of rare and valuable items. The ritual takes 14 hours.
- At **₽400,000 or more**, there is a 25% chance to receive items you need for active quests or unfinished hideout upgrades. If that happens, the ritual takes 6 hours. If it does not, it takes 14 hours.

So 400,000 is the number most players aim for. Going far above it is mostly waste. ₽700,000 sits in the same group as ₽400,000.

The timer gives you a hint. If you gave 400,000 or more and the clock shows 6 hours, you are getting something you need.

!! 19350762 | Player in camouflage gear aiming during an outdoor airsoft game | Loot with a high base value and a low market price is the best thing to bring home for the circle.

## Base value is not the market price
This is the most important idea on the page.

The **base value** is a fixed number inside the game. Trader prices are built from it. The **flea market price** is whatever players ask for today.

The circle looks only at base value. So the trick is to find items with a **high base value and a low flea price**. If an item has a base value of ₽100,000 and sells for ₽45,000, you get more than twice your money's worth in the ritual.

The other direction is a trap. Some items are expensive on the flea market because everyone needs them for a quest, while their base value is small. Never put those in.

Flea prices move every hour, so we do not show them. Check the price in the game before you buy.

## A simple example
You have two items with base values of ₽200,000 and ₽100,000.

- Without the amulet the total is ₽300,000. You are ₽100,000 short of the top threshold.
- With the Sacred Amulet the total is ₽345,000. Now you need only about ₽47,827 more in base value, because whatever you add also gets the 15%.

The amulet loses one use for each ritual. With it, a base value of about ₽347,827 is enough to reach 400,000.

## How to fill the circle for less
- **Start with one big item.** A single item near 400,000 leaves four slots free, and you may already have one in your stash.
- **Or use five equal ones.** Five items of ₽80,000 base value also make 400,000.
- **Look at what you cannot sell.** Items that are banned from the flea market can still have a good base value. If you do not need them, the circle is a fine use.
- **Look at trader offers.** An item you can buy or barter cheaply from a trader may have a much higher base value.
- **Stop just above the line.** Leave a small margin of a few thousand rubles, in case a value changed.

Weapons need care. The value of a complete gun depends on its parts, and a worn or partly used item can count for less than a new one. The numbers here are for a single item in perfect condition, so add some margin with anything that has durability or uses.

## When is it worth it?
The 25% chance matters most when the item you need is rare. Early in a wipe, when hideout parts cost a lot and you have many open quests, ₽400,000 is often a good deal. Late in a wipe, when you need nothing, you lose most of that benefit.

Think of it as the average over many tries. If you do ten rituals at the top threshold, two or three of them should be the 6 hour kind. A bad run of five or six is normal and does not mean that something is broken.

Start a long ritual before you go to bed or to work. The hours cost nothing when you are not playing.

## Special recipes
Some items give a fixed result, no matter what the total value is. Most of these work only once for each account. They change with patches and some are discovered by the community later, so we do not list them here. The wiki keeps a current table under "Unique Sacrifices" and "Repeatable Sacrifices".

If you plan to use one, put in exactly what the recipe says and nothing else.

## Where the item values come from
Names and base values come from the open data at [tarkov.dev](https://tarkov.dev), saved on December 22, 2026. Base values change rarely, but a patch can move them. If a total looks wrong, trust the game.

This is a fan made tool. It is not connected to Battlestate Games.

## Cannot decide what to sacrifice?
Put your stash on the [custom wheel](/custom-wheel-of-names) and let it choose. It suits the mood of the circle. For more numbers that help in games, see the [bottleneck calculator](/bottleneck-calculator).
`,
    faqs: [
      ['What value do I need for the Cultist Circle?', '₽400,000 in base value for the 25% chance at quest and hideout items.'],
      ['Does the flea market price count?', 'No. Only the base value counts.'],
      ['How much does the Sacred Amulet add?', '15% to the value of the sacrifice. It loses one use each time.'],
      ['Is more than ₽400,000 better?', 'There is no known threshold above it, so the extra value is mostly wasted.']
    ]
  }
]
