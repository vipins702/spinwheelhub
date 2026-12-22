import type { PageText } from './types'

export const everydayPages: PageText[] = [
  {
    path: '/calculator',
    h1: 'Online Calculator with History',
    intro: 'A clean, fast calculator for everyday sums. Tap the keys or type on your keyboard.',
    seoTitle: 'Calculator: Free Online Calculator with History | SpinWheelHub',
    description: 'Free online calculator with percent, brackets, powers, square root and a history of your answers. Works on phones and computers.',
    keywords: 'calculator, online calculator, free calculator, basic calculator, percent calculator',
    hero: [16783674, 'Desk calculator on a purple background'],
    body: `
## How to use the calculator
Type a sum with the keys on screen or with your keyboard. The answer appears under the sum while you are still typing, so you often do not need to press equals at all. Press **=** when you want to save the answer to the history list.

- **C** clears everything.
- **⌫** deletes the last character.
- **%** works out a percentage.
- **( )** groups part of a sum so it is done first.
- **√** is square root and **^** is power, so 2^10 means 2 multiplied by itself ten times.
- **π** adds pi, which is about 3.1416.

On a computer, click the display first. Enter gives the answer and Escape clears the sum.

## Your last answers stay on screen
Most phone calculators show one number and forget the rest. Here the last eight answers stay in the list beside the keys. Tap any of them to bring the number back and carry on from there. This helps when you add up a shopping list and want to check one step, or when you compare two prices.

The list lives in this page only. Close or refresh the page and it is gone. Nothing you type is sent anywhere.

!! 7692469 | Person using a calculator while checking paperwork | Keeping each answer on screen makes long sums easier to check.

## Why the order of a sum matters
Type 2 + 3 × 4 and the answer is 14, not 20. Multiplying comes before adding, even though the plus sign is written first. This is a rule everyone agrees on, so that the same sum always gives the same answer.

The full order is:

1. Brackets
2. Powers and roots
3. Multiply and divide, from left to right
4. Add and subtract, from left to right

If you want the adding done first, use brackets: (2 + 3) × 4 gives 20. When you are not sure, add brackets anyway. They never do any harm.

Some very cheap calculators work strictly from left to right and would show 20 for the first sum. If two calculators disagree, this is almost always the reason.

## How the percent key works
The percent key saves time once you know its two habits.

**After a plus or minus**, it means a percentage of the number before it. So 80 − 25% gives 60, because 25% of 80 is 20. This is the quick way to work out a sale price. In the same way, 50 + 8% gives 54, which is a price with 8% tax added.

**After a times sign**, it is a plain percentage. So 200 × 15% gives 30.

For questions like "30 is 20% of what?" the [percentage calculator](/percentage-calculator) is easier, because it asks for each number by name and shows the steps.

## Everyday sums to try
- **Three items in a shop:** 12.99 + 4.50 + 7.25 = 24.74
- **A jacket at 30% off:** 85 − 30% = 59.50
- **Fuel cost for a trip:** 240 ÷ 30 × 3.40 = 27.20, for 240 miles at 30 miles a gallon and $3.40 a gallon
- **Weekly pay:** 37.5 × 18 = 675
- **Cost for each person:** (64 + 18 + 22) ÷ 4 = 26
- **Side of a square room of 144 square feet:** √144 = 12

## Working with powers and roots
A power tells you how many times to multiply a number by itself. 5^2 is 5 × 5 = 25. 5^3 is 5 × 5 × 5 = 125. You will meet powers in areas, volumes and savings that grow each year.

A square root goes the other way. It asks which number, times itself, gives this one. √81 is 9 because 9 × 9 = 81. You can also take other roots with a power: 27^(1÷3) gives the cube root of 27, which is 3.

One detail catches people out. −3^2 gives −9, because the power is done before the minus sign. If you mean minus three, squared, write (−3)^2 and you get 9.

## Checking that an answer makes sense
A calculator does exactly what you type, including mistakes. A few habits catch most of them.

- **Round first.** 48 × 21 should be near 50 × 20 = 1,000. The real answer is 1,008. If you see 10,080, you typed an extra digit.
- **Look at the last digit.** 48 × 21 must end in 8, because 8 × 1 = 8.
- **Do it backwards.** After 672 ÷ 14 = 48, try 48 × 14. You should be back at 672.
- **Watch the decimal point.** $3.50 and $35.0 are easy to mix up when you type fast.

## When the calculator shows an error
You will see a short message if the sum cannot be done. The usual causes are a sign at the end with nothing after it, two signs in a row that do not belong together, or dividing by zero. Dividing by zero has no answer in ordinary maths: there is no number of times zero fits into six.

If you leave a bracket open at the end, the calculator closes it for you.

## When another tool is quicker
A general calculator can do nearly everything, but you have to know the method. These pages already know it, and they show their working:

- [Tip calculator](/tip-calculator) for splitting a restaurant bill
- [Loan calculator](/loan-calculator) for monthly payments
- [Square footage calculator](/square-footage-calculator) for floors, paint and turf
- [Ratio calculator](/ratio-calculator) for recipes and screen sizes

Need a random number instead of an exact one? Spin the [number wheel](/number-wheel).
`,
    faqs: [
      ['Is this calculator free?', 'Yes. There is no sign up and no limit.'],
      ['Can I use my keyboard?', 'Yes. Click the display, type the sum and press Enter. Use * to multiply and / to divide.'],
      ['How do I take a percentage off a price?', 'Type the price, the minus sign, the percentage and the % key. 80 − 25% gives 60.'],
      ['How exact are the answers?', 'Answers are correct to 12 digits, which is more than enough for money, measuring and school work.']
    ]
  },
  {
    path: '/percentage-calculator',
    h1: 'Percentage Calculator: Percentage of What?',
    intro: 'Five percentage questions in one place, each with the steps written out.',
    seoTitle: 'Percentage Calculator: Percentage of What Number? | SpinWheelHub',
    description: 'Free percentage calculator. Find a percent of a number, what number something is a percentage of, percent change and sale prices, with steps.',
    keywords: 'percentage calculator, percentage of what calculator, percent of a number, percent change, percent off',
    hero: [10826514, 'Large sale sign showing 40 percent off in a shop window'],
    body: `
## Pick the question you have
Percentages feel hard mostly because five different questions sound alike. Choose yours from the list at the top and the boxes change to match.

1. **What is X% of a number?** For example, 20% of 150.
2. **X is a percent of what number?** For example, 30 is 20% of what?
3. **X is what percent of Y?** For example, 45 out of 60.
4. **Percent change.** For example, a price that went from $50 to $65.
5. **Add or take off a percent.** For example, 25% off $80.

The answer updates while you type, and the steps below it show the working with your own numbers.

## What a percentage is
Percent means "out of one hundred". So 20% is 20 out of every 100, which is the same as 0.20 or one fifth. To turn a percent into a decimal, divide by 100. To go back, multiply by 100.

Almost every percentage sum is one of two moves: change the percent to a decimal, then multiply or divide.

## Finding a percent of a number
Multiply. 20% of 150 is 0.20 × 150 = 30.

There is a handy trick here. X% of Y is always the same as Y% of X. So 8% of 50 looks awkward, but 50% of 8 is simply 4. Both are the same sum.

You can also build a percentage from easy pieces. For 35% of 80, take 10% (8), three times (24), and add half of 10% (4). That makes 28.

## Percentage of what number?
This is the question people search for most, because it works backwards. You know the part and the percent, and you want the whole.

**Whole = part ÷ percent as a decimal**

If 30 is 20% of a number, then 30 ÷ 0.20 = 150. You can check it: 20% of 150 is 30.

A real example: a coat costs $63 after a 30% discount. What was the full price? You paid 70% of it, so $63 ÷ 0.70 = $90. A common mistake is to add 30% back to $63, which gives $81.90. That is wrong, because the 30% was taken from the larger price, not from $63.

!! 6115040 | Shop window with a 50 percent off sale sign | To find the price before a sale, divide by the percent you still pay.

## What percent is one number of another?
Divide the part by the whole, then multiply by 100. If you got 45 questions right out of 60, that is 45 ÷ 60 = 0.75, or 75%.

Be careful about which number is the whole. "45 out of 60" and "60 out of 45" give 75% and 133.33%. The whole is normally the total, the full price or the starting amount.

## Percent increase and decrease
Take the new value minus the old value, divide by the **old** value, and multiply by 100.

If rent goes from $1,200 to $1,290, the change is $90. Then $90 ÷ $1,200 = 0.075, so the rent went up by 7.5%.

Going up and coming down are not mirror images. If something falls from 100 to 80, that is a 20% drop. To get from 80 back to 100, it has to rise by 25%. The amount is the same, 20, but the starting number is smaller.

## Discounts on top of discounts
A sign says "20% off, plus an extra 10% off". That is not 30% off. The second discount comes off the lower price.

On a $100 item, 20% off leaves $80. Another 10% off $80 is $8, which leaves $72. You saved 28%. To check any double discount, multiply what is left each time: 0.80 × 0.90 = 0.72.

## Percent or percentage points?
If an interest rate moves from 4% to 5%, it went up by one **percentage point**. But it also went up by 25 **percent**, because 1 is a quarter of 4. News stories sometimes mix these up, and the difference can make a small change sound huge. Ask which one is meant.

## Where you will use this
- **Shopping:** compare "$15 off" with "20% off". On a $60 item, 20% is $12, so the $15 coupon wins.
- **Tax:** add 8.25% to $40 and you pay $43.30.
- **School:** turn marks into a grade, then see what you need next with the [final grade calculator](/final-grade-calculator).
- **Eating out:** the [tip calculator](/tip-calculator) adds the tip and splits the bill.
- **Pay rises:** 3% on $52,000 is $1,560 a year, or $130 a month before tax.
- **Borrowing:** a yearly rate becomes a monthly payment in the [loan calculator](/loan-calculator).

## Quick answers to keep in your head
- 50% is half, 25% is a quarter, 75% is three quarters.
- 10% means move the decimal point one place left.
- 5% is half of 10%.
- 1% means move the decimal point two places left.
- 33.33% is about a third, and 66.67% is about two thirds.

With these you can estimate nearly any percentage in a shop, then use the calculator when the exact number matters.

## Mistakes to watch for
- Dividing by the new number instead of the old one when you find a change.
- Typing 0.20 in the percent box when you mean 20.
- Adding percentages that belong to different amounts.
- Forgetting that a percentage can be more than 100. Something that triples has grown by 200%.
`,
    faqs: [
      ['30 is 20 percent of what?', '150. Divide 30 by 0.20.'],
      ['How do I find the original price before a discount?', 'Divide the sale price by the percent you paid. After 25% off, divide by 0.75.'],
      ['Can a percentage be more than 100?', 'Yes. 150% of 40 is 60. It only means more than the whole.'],
      ['What is the formula for percent change?', 'New minus old, divided by old, times 100.']
    ]
  },
  {
    path: '/age-calculator',
    h1: 'Age Calculator: How Old Am I Exactly?',
    intro: 'Your age in years, months and days, with the countdown to your next birthday.',
    seoTitle: 'Age Calculator: Exact Age in Years, Months, Days | SpinWheelHub',
    description: 'Free age calculator. Enter a date of birth to get your exact age in years, months, weeks and days, plus the days until your next birthday.',
    keywords: 'age calculator, age calculation calculator, how old am i, date of birth calculator, exact age',
    hero: [137485, 'Birthday candles burning on a round pie'],
    body: `
## How to use the age calculator
1. Pick the date of birth.
2. Leave the second date as today, or choose another day.
3. Read the age on the right.

You get the age in years, months and days, and the same span counted in total months, weeks and days. You also see which weekday the person was born on and how long it is until the next birthday.

The second date is useful for forms. Some ask how old a child will be on September 1. Set that date and you have the answer without counting on your fingers.

## How your exact age is worked out
Age is counted in three steps, from big to small.

1. **Full years.** Count the birthdays that have passed.
2. **Full months.** From the last birthday, count the whole months.
3. **Days left over.** From the last full month, count the days.

Take someone born on May 15, 1990, on the date December 22, 2026. They have had 36 birthdays. From May 15 to December 15 is 7 months. From December 15 to December 22 is 7 days. So the age is 36 years, 7 months and 7 days.

The total number of days is counted separately on the calendar, with every leap year included. For this person it is 13,370 days.

## Why two age calculators can disagree by a day
Months do not have the same length, so "one month later" is not always clear. What is one month after January 31? There is no February 31. This calculator uses the last day of the short month, so the answer is February 28, or February 29 in a leap year. Some other tools move to March 1 or count 30 days for every month. Neither way is wrong, but the leftover days can differ by one or two.

The years never depend on this, and years are what nearly every form needs.

!! 7322361 | Grandfather, father and young son smiling together | Three generations, three very different numbers of days.

## Born on February 29
About one person in 1,461 is born on a leap day. In a normal year they have no exact birthday on the calendar. This tool counts February 28 as the birthday in those years. In some places the law uses March 1, so check the local rule if a legal age matters.

If you were born on February 29, 2004, you had your first real leap day birthday in 2008.

## Fun numbers to look up
- **10,000 days old.** This happens a little after 27 years and 4 months. It is a good excuse for a party.
- **1,000 weeks old.** That is about 19 years and 2 months.
- **A billion seconds.** You pass it at about 31 years and 8 months.
- **Half birthday.** Six months after your birthday, for people born in the holidays who feel cheated.

Try moving the second date forward until the total days shows 10,000, then write the date down.

## When an exact age matters
- **School entry.** Many districts have a cutoff date, often in late summer. A child born one day later may start a year later.
- **Sports teams.** Youth leagues sort players by age on a fixed date, not by age today.
- **Travel.** Airlines usually charge by the age on the day of travel. A child who turns two during the trip may need a seat for the way back.
- **Documents.** Passports, driving permits and pensions all start at an exact age.
- **Babies.** Doctors count in weeks and months for the first two years, because so much changes in a short time.
- **Pets.** The same sum works for a dog or cat. You only need the date of birth.

Always check the rule on the official form. This page gives you the number, and the office decides how to use it.

## Working it out by hand
You can do it without a tool. Write the later date above the birth date, with year, month and day in columns. Subtract the days first. If the top number is smaller, borrow a month and add the days that were in the month before. Then subtract the months, borrowing 12 from the years if you need to. Then subtract the years.

For just the years there is a faster way. Subtract the birth year from this year. If the birthday has not happened yet this year, take away one. Someone born in October 1985 is 40 in June 2026, because 2026 − 1985 = 41 and October has not come yet.

## Age in different countries
Most of the world starts at zero and adds one on each birthday. The traditional system in Korea started at one at birth and added a year every New Year's Day, so a baby born in late December could be called two years old within days. South Korea moved to the international way of counting for most official use in 2023. This calculator uses the international way.

## Planning a birthday
When you know how many days are left, the rest is the fun part. You can spin the [what for dinner wheel](/wheel/what-for-dinner) to pick the meal, make a [custom wheel](/custom-wheel-of-names) with party games on it, or use the [random name picker](/wheel-of-names) to choose who goes first. For groups, the [team generator](/team-generator) splits the guests in seconds.

## Your dates stay private
The sums run in your own browser. The birth date is not sent to us or saved, so refresh the page and it is gone. That also makes it safe to check dates for other people in your family.
`,
    faqs: [
      ['How do I calculate my age from my date of birth?', 'Subtract your birth year from this year, then take away one if your birthday has not come yet.'],
      ['Does it count leap years?', 'Yes. The total days include every February 29 between the two dates.'],
      ['Can I find my age on a future date?', 'Yes. Change the second date to any day after the birth date.'],
      ['How many days old am I?', 'Enter your date of birth and look at the "Total days" line.']
    ]
  },
  {
    path: '/square-footage-calculator',
    h1: 'Square Footage Calculator for Rooms and Projects',
    intro: 'Add up every room, include extra for cuts, and see what the material will cost.',
    seoTitle: 'Square Footage Calculator: Rooms, Waste and Cost | SpinWheelHub',
    description: 'Free square footage calculator. Add several rooms or shapes in feet, inches, yards or meters, include waste, and get the total area and cost.',
    keywords: 'square footage calculator, square feet calculator, room area calculator, flooring calculator, sq ft calculator',
    hero: [4061509, 'Tape measure lying on a dark wooden floor'],
    body: `
## How to use the calculator
1. Choose the unit on your tape measure.
2. Name the first area and enter its length and width.
3. Press **Add another area** for every other room.
4. Set the extra percentage for cuts and mistakes.
5. Enter a price per square foot if you want a cost.

The total appears in square feet, square yards and square meters. The small drawing shows your areas at the right size next to each other, so a typing mistake is easy to spot. If the bathroom looks bigger than the living room, check the numbers.

## The basic formula
For a rectangle, square footage is length times width, both in feet.

A room of 18 feet by 14 feet is 18 × 14 = 252 square feet. Add a bedroom of 12 by 11 feet, which is 132 square feet, and the total is 384.

For other shapes:

- **Triangle:** base × height ÷ 2
- **Circle:** 3.1416 × radius × radius, where the radius is half of the width

## Feet and inches
Tape measures give you feet and inches, but the sum needs one unit. Divide the inches by 12. So 10 feet 6 inches is 10.5 feet, and 12 feet 3 inches is 12.25 feet.

The mistake to avoid is typing 10.6 for 10 feet 6 inches. That is 10 feet and more than 7 inches. If you prefer, choose inches as the unit and enter 126.

!! 7218175 | Rolling out a carpet on a room floor | Rolls and boards come in fixed sizes, so you nearly always buy more than the bare area.

## Rooms that are not a simple rectangle
Most rooms are two or three rectangles in disguise. For an L shaped room, draw it on paper and split it with one line. Measure each part, enter them as two areas, and let the calculator add them.

For a bay window, use a rectangle for the middle and a triangle for each side. For a kitchen island, work out its area and take it off the total if you will not put flooring under it.

Measure at the floor, not at chest height. Old walls lean. Measure in two places and use the larger number.

## How much extra should you buy?
You lose material at every edge, and a few pieces will break. These are common starting points:

- **Straight planks or tiles:** about 10%
- **Tiles set on the diagonal, or herringbone:** about 15%
- **Rooms with many corners:** about 15%
- **Carpet:** ask the shop, because roll width decides the waste
- **Paint:** no waste, but plan for two coats

Keep a few spare pieces after the job. A matching tile is hard to find five years later.

## Common jobs
**Flooring.** Boxes list how many square feet they cover. If you need 422 square feet and a box covers 23.4, that is 18.03 boxes. Round up to 19. Always round up.

**Paint.** You need wall area, not floor area. Add the lengths of all walls and multiply by the ceiling height. A 12 by 12 room with 8 foot walls has 48 × 8 = 384 square feet of wall. Take off about 20 square feet for a door and 15 for a window. A gallon often covers 350 to 400 square feet for one coat. The tin will tell you.

**Grass and garden.** Measure the lawn as rectangles and circles. For soil or mulch you also need depth, so use the [volume calculator](/volume-calculator).

**Tiles.** Work out the area, add the extra, and divide by the area of one tile. A 12 inch tile is exactly 1 square foot.

## Turning units into each other
- 1 square yard = 9 square feet
- 1 square meter = about 10.76 square feet
- 1 square foot = 144 square inches
- 1 acre = 43,560 square feet

People expect 3 square feet in a square yard, because there are 3 feet in a yard. But a square yard is 3 feet by 3 feet, so it holds 9. Carpet prices are sometimes given per square yard. Divide by 9 to compare them with prices per square foot.

## Square footage of a house
The number in a home listing is not simply every floor added together. In the United States it usually means heated, finished living space measured from the outside walls. Garages, porches and unfinished basements are normally left out, or listed on their own. Finished attics often count only where the ceiling is high enough.

The rules differ by state and by the person measuring. If the size affects a sale, a loan or your taxes, pay for a professional measurement. For furniture, paint or floors, your own tape is fine.

## Measuring tips from people who do it often
- Sketch the room first and write the numbers on the sketch.
- Measure every wall twice. If the two results differ, do it a third time.
- Use a metal tape for long walls. Cloth tapes stretch.
- Ask someone to hold the other end.
- Write the unit beside each number.
- Check a corner with the 3, 4, 5 rule in the [Pythagorean theorem calculator](/pythagorean-theorem-calculator). If it is not square, your cuts will not be either.

## Comparing prices
Shops price in different ways: per box, per piece, per yard. Turn all of them into dollars per square foot and the cheapest is clear. A $54 box that covers 20 square feet is $2.70 a square foot. A $65 box that covers 26 is $2.50, so the dearer box is the better deal.
`,
    faqs: [
      ['How do I calculate square feet from inches?', 'Multiply length by width in inches, then divide by 144.'],
      ['How many square feet is a 12 by 12 room?', '144 square feet.'],
      ['Do I include closets?', 'Yes for flooring, because the floor carries on inside. Add them as a separate area.'],
      ['How much extra flooring should I buy?', 'About 10% for a straight layout and about 15% for diagonal patterns.']
    ]
  }
]
