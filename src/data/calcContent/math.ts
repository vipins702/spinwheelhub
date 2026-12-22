import type { PageText } from './types'

export const mathPages: PageText[] = [
  {
    path: '/slope-calculator',
    h1: 'Slope Calculator with a Live Graph',
    intro: 'Enter two points, or a rise and a run, and watch the line draw itself.',
    seoTitle: 'Slope Calculator: Two Points, Angle and Equation | SpinWheelHub',
    description: 'Free slope calculator. Enter two points or rise and run to get the slope, angle, percent grade and line equation, with a graph and steps.',
    keywords: 'slope calculator, slope of a line, rise over run, slope intercept calculator, grade calculator',
    hero: [28729710, 'Straight road climbing a hill through trees'],
    body: `
## How to use the slope calculator
If you have two points on a line, choose **Two points** and type the x and y of each one. If you are measuring something real, such as a ramp or a roof, choose **Rise and run**.

You get the slope as a decimal and as a fraction, the equation of the line, the angle, the percent grade and the distance between the points. The graph shows the line in purple, with the run and the rise as gold dashes.

## What slope means
Slope tells you how steep a line is. It answers one question: when I move one step to the right, how far do I go up or down?

- A slope of **2** goes up two for every step right.
- A slope of **−1** goes down one for every step right.
- A slope of **0** is flat.
- A vertical line has **no slope**. It never moves right, so the question has no answer.

## The slope formula
**Slope = (y₂ − y₁) ÷ (x₂ − x₁)**

People remember it as "rise over run". The rise is the change in height. The run is the change in distance.

Take the points (1, 2) and (4, 8).

1. Rise: 8 − 2 = 6.
2. Run: 4 − 1 = 3.
3. Slope: 6 ÷ 3 = 2.

It does not matter which point you call first, as long as you use the same order on the top and the bottom. Swap both and you get −6 ÷ −3, which is still 2. Swap only one and the sign is wrong. That is the most common slope mistake in homework.

!! 14232056 | Worker on a wooden roof frame | A roof pitch of 6 in 12 is just a slope of 0.5.

## From slope to the equation of the line
The equation y = mx + b describes every point on the line. Here m is the slope and b is where the line crosses the y axis.

Once you know m, put one point into the equation to find b. For the example, m = 2 and the point is (1, 2). So 2 = 2 × 1 + b, which makes b = 0. The line is y = 2x.

Now you can find any other point. When x is 10, y is 20.

## Slope, angle and percent grade
The same steepness can be written in three ways.

- **Slope** is rise ÷ run.
- **Percent grade** is slope × 100. A road sign that says 6% means a rise of 6 feet for every 100 feet along.
- **Angle** is measured in degrees from flat.

These do not grow together. A 100% grade is not a wall. It is a slope of 1, which is a 45° angle. A steep looking 10% road is only about 5.7°.

## Slopes in real life
**Wheelchair ramps.** Accessibility rules in the United States set a maximum of 1 : 12 for most ramps. For every inch of height you need at least 12 inches of ramp. A 24 inch step therefore needs a ramp 24 feet long, plus flat landings. The slope is 0.0833 and the angle is about 4.8°. Check the current local rules before you build.

**Roofs.** Builders say "6 in 12", meaning 6 inches up for every 12 inches across. That is a slope of 0.5 and an angle of 26.57°.

**Stairs.** A step of 7 inches high and 11 inches deep has a slope of about 0.64, or 32.5°.

**Drain pipes.** A quarter inch fall per foot is a common rule for small pipes. That is a slope of about 0.02. Too flat and the pipe blocks.

**Roads.** Main highways usually stay under about 6%, because trucks struggle above that.

## Reading slope on a graph
Pick two places where the line crosses the corners of the grid exactly. Count squares up or down, then count squares to the right. Divide the first by the second. If the line falls as you read from left to right, the slope is negative.

Look at the numbers on the axes before you count. If one square is worth 5 on one side and 1 on the other, count values, not squares.

## Parallel and perpendicular lines
Lines that never meet have the **same slope**. y = 2x + 1 and y = 2x − 7 are parallel.

Lines that cross at a square corner have slopes that multiply to −1. If one slope is 2, the other is −1/2. To find it, flip the fraction and change the sign.

## What a slope means in a story
In a word problem, slope is a rate. If a graph shows cost against hours and the slope is 25, the price is $25 an hour. If it shows distance against time, the slope is the speed. The number b is the starting amount, such as a $40 call-out fee before any work is done.

So the line y = 25x + 40 says "forty dollars to turn up, then twenty five an hour". Reading it this way makes most word problems much easier.

## Mistakes to look out for
- Putting x on the top and y on the bottom.
- Losing a minus sign: 3 − (−2) is 5, not 1.
- Writing 0 for a vertical line. Zero is for flat lines.
- Mixing units, such as a rise in inches and a run in feet.

## Need the length as well?
The calculator shows the straight distance between the points. It uses the same idea as the [Pythagorean theorem calculator](/pythagorean-theorem-calculator): the rise and the run are the two short sides of a right triangle, and the line is the long side.

Practising for a test? Put your problem numbers on the [number wheel](/number-wheel) and spin to choose which one to solve next.
`,
    faqs: [
      ['What is the slope between (1, 2) and (4, 8)?', '2. The rise is 6 and the run is 3.'],
      ['What does an undefined slope mean?', 'The line is vertical. The run is zero, and nothing can be divided by zero.'],
      ['How do I change slope into degrees?', 'Take the inverse tangent of the slope. A slope of 1 is 45°.'],
      ['Can slope be a fraction?', 'Yes. 2/3 means up 2 for every 3 across, and it is often clearer than 0.6667.']
    ]
  },
  {
    path: '/volume-calculator',
    h1: 'Volume Calculator for Boxes, Tanks and More',
    intro: 'Tap a shape, type the sizes, and get cubic feet, gallons and liters at once.',
    seoTitle: 'Volume Calculator: Box, Cylinder, Sphere, Cone | SpinWheelHub',
    description: 'Free volume calculator for boxes, cylinders, spheres, cones and pyramids. Get cubic feet, cubic yards, gallons and liters with the formula.',
    keywords: 'volume calculator, cubic feet calculator, cylinder volume, box volume, gallons calculator',
    hero: [12354555, 'Stack of brown cardboard boxes'],
    body: `
## How to use the volume calculator
1. Tap the shape that matches your object.
2. Choose the unit you measured in.
3. Type the sizes.

The big number uses your own unit. Below it, the same volume appears in cubic feet, cubic yards, US gallons and liters. So you can measure a tank in inches and read the answer in gallons straight away.

## What volume means
Area tells you how much surface something covers. Volume tells you how much space it fills. A floor has an area. The room above it has a volume.

We measure volume in cubes. One cubic foot is a box that is one foot long, one foot wide and one foot high. When you say a trunk holds 15 cubic feet, you mean that 15 of those boxes would fill it.

## The formulas
- **Box:** length × width × height
- **Cylinder:** 3.1416 × radius² × height
- **Sphere:** 4/3 × 3.1416 × radius³
- **Cone:** 3.1416 × radius² × height ÷ 3
- **Pyramid:** length × width × height ÷ 3

There is a pattern worth noticing. A cone is exactly one third of the cylinder that fits around it. A pyramid is one third of its box. If you can remember the box and the cylinder, you already know four of the five.

## Radius or diameter?
This causes more wrong answers than anything else. The **diameter** is the full width of a circle. The **radius** is half of it. The formulas use the radius.

Suppose a tank is 6 feet across and 6 feet high. The radius is 3 feet. The volume is 3.1416 × 9 × 6 = 169.65 cubic feet. If you type 6 as the radius by mistake, you get 678.58, which is four times too much.

When you can only measure around the outside, divide that length by 3.1416 to get the diameter, and then halve it.

!! 7723279 | Laboratory cylinder with liquid at the 100 milliliter mark | One milliliter is the same as one cubic centimeter.

## Worked examples
**Moving box.** A box of 18 by 18 by 16 inches is 5,184 cubic inches. Divide by 1,728 and you have 3 cubic feet. That is a standard medium box.

**Raised garden bed.** A bed 8 feet long, 4 feet wide and 1 foot deep holds 32 cubic feet, or 1.19 cubic yards. Soil in bulk is sold by the cubic yard. Bags are often 1.5 cubic feet, so you would need 22 bags.

**Water tank.** The tank above holds 169.65 cubic feet, which is about 1,269 gallons. Water weighs roughly 8.3 pounds a gallon, so the full tank weighs more than 10,500 pounds. Check the floor before you fill one.

**Fish tank.** Inside sizes of 24 by 12 by 16 inches give 4,608 cubic inches, or almost 20 gallons. You will not fill it to the very top, so the real amount of water is less.

## Turning units into each other
- 1 cubic foot = 1,728 cubic inches
- 1 cubic yard = 27 cubic feet
- 1 cubic foot = about 7.48 US gallons
- 1 US gallon = 231 cubic inches
- 1 cubic meter = 1,000 liters
- 1 liter = 1,000 cubic centimeters

The first line surprises people. There are 12 inches in a foot, but 12 × 12 × 12 inches in a cubic foot. If you measure one side in feet and another in inches, change them to the same unit before you multiply.

A US gallon is smaller than the British one. If your instructions come from the UK, use the liters line instead.

## How much concrete, mulch or gravel?
These jobs are thin boxes. Measure length and width in feet, and turn the depth from inches into feet by dividing by 12.

A patio of 10 by 12 feet with 4 inches of concrete is 10 × 12 × 0.333 = 40 cubic feet. Divide by 27 to get 1.48 cubic yards. Order about 10% more, because the ground is never perfectly flat and running short in the middle of a pour is a real problem.

For only the surface, without depth, use the [square footage calculator](/square-footage-calculator).

## Odd shapes
Split them. A garden shed is a box with a triangular roof on top. A silo is a cylinder with a cone or half a sphere above it. Work out each part and add them.

For something with no clear shape, such as a stone, use water. Fill a measuring jug to a line, put the stone in, and see how far the water rises. The rise is the volume of the stone. One milliliter equals one cubic centimeter.

## Inside or outside?
Decide what you need before you measure. For what a box can **hold**, measure the inside. For how much room it **takes up** in a van, measure the outside. With thick walls, such as a cool box, the difference is large.

Shipping companies use the outside, and often charge by size when a parcel is big and light. This is called dimensional weight, and each company has its own rule for it.

## A quick check
Doubling every side does not double the volume. It makes it eight times larger, because you double three times: 2 × 2 × 2. A 12 inch cube holds eight 6 inch cubes. If you double one side only, the volume doubles. Keep this in mind when you compare two tanks or two pots, since a small change in width makes a big change in what it holds.
`,
    faqs: [
      ['How do I find volume in cubic feet?', 'Measure all three sides in feet and multiply them.'],
      ['How many gallons are in a cubic foot?', 'About 7.48 US gallons.'],
      ['How do I find the volume of half a sphere?', 'Work out the full sphere and divide by two.'],
      ['How many cubic feet are in a cubic yard?', '27, because a yard is 3 feet and 3 × 3 × 3 is 27.']
    ]
  },
  {
    path: '/gcf-calculator',
    h1: 'GCF Calculator: Greatest Common Factor',
    intro: 'Type two to ten numbers and see the greatest common factor with a clear explanation.',
    seoTitle: 'GCF Calculator: Greatest Common Factor with Steps | SpinWheelHub',
    description: 'Free GCF calculator. Find the greatest common factor of two or more numbers, with prime factors, a colour table and simple steps.',
    keywords: 'gcf calculator, greatest common factor calculator, gcd calculator, highest common factor, hcf calculator',
    hero: [32021732, 'Patterned ceramic tiles laid in a neat grid'],
    body: `
## How to use the GCF calculator
Type your numbers with commas or spaces between them. You can enter from two to ten. The answer appears straight away.

Under your numbers you will see a table of prime factors. The coloured boxes are the ones that count towards the answer. Below that, the steps explain the same thing in words, so you can copy the method into your homework and understand it.

## What the greatest common factor is
A **factor** is a number that divides another number with nothing left over. The factors of 12 are 1, 2, 3, 4, 6 and 12. The factors of 18 are 1, 2, 3, 6, 9 and 18.

Some numbers are in both lists: 1, 2, 3 and 6. The largest is 6. So the greatest common factor of 12 and 18 is 6.

You may see other names for it. **GCD** means greatest common divisor and **HCF** means highest common factor. All three are the same thing. American schools mostly say GCF, and British schools say HCF.

## Three ways to find it
**1. List the factors.** Write all the factors of each number and pick the largest one they share. This is best for small numbers, and it is how most people first learn it.

**2. Use prime factors.** Break each number into primes, keep only the primes that every number has, and take the lowest power of each.

- 48 = 2 × 2 × 2 × 2 × 3
- 180 = 2 × 2 × 3 × 3 × 5
- Both have two 2s and one 3, so the GCF is 2 × 2 × 3 = 12.

**3. Divide again and again.** This old method is called Euclid's algorithm, and it is the fastest for large numbers. Divide the big number by the small one and keep the remainder. Then divide the small number by that remainder. Carry on until the remainder is zero.

- 180 ÷ 48 = 3, remainder 36
- 48 ÷ 36 = 1, remainder 12
- 36 ÷ 12 = 3, remainder 0

The last number you divided by is 12. That is the GCF. Computers use this method, because it needs only a few steps even when the numbers are huge.

!! 3986613 | Student writing maths on squared paper | Listing factors in pairs is the easiest way not to miss one.

## Finding factors without missing any
Work in pairs. For 48, start at 1 and go up:

- 1 × 48
- 2 × 24
- 3 × 16
- 4 × 12
- 6 × 8

The next number to try is 7, which does not divide 48, and then 8, which you already have. When the pairs meet, stop. You have them all.

These short tests save time:

- A number divides by **2** if it ends in 0, 2, 4, 6 or 8.
- It divides by **3** if its digits add up to a multiple of 3. For 180, 1 + 8 + 0 = 9, so yes.
- It divides by **5** if it ends in 0 or 5.
- It divides by **9** if its digits add up to a multiple of 9.
- It divides by **10** if it ends in 0.

## What it is good for
**Making fractions simpler.** This is the main use at school. To simplify 48/180, divide the top and the bottom by the GCF, 12. You get 4/15 in one step, and you know it cannot go any further.

**Sharing things into equal groups.** You have 24 pencils and 36 erasers and want identical party bags with nothing left over. The GCF is 12, so you can make 12 bags with 2 pencils and 3 erasers each.

**Cutting without waste.** You have two ribbons of 60 and 84 inches and want pieces of the same length, as long as possible. The GCF is 12, so cut 12 inch pieces. You get 5 from one and 7 from the other.

**Laying tiles.** A floor of 96 by 120 inches can be covered with whole square tiles of up to 24 inches, because 24 is the GCF.

**Simplifying a ratio.** Dividing both sides by the GCF is exactly what the [ratio calculator](/ratio-calculator) does.

## GCF or LCM?
Students mix these up all the time. This may help:

- The **GCF** is never bigger than your smallest number. Use it to split things **into** equal parts.
- The **LCM** is never smaller than your biggest number. Use it to find when things **meet again**.

If the question says "largest", "greatest" or "split equally", think GCF. If it says "smallest number of", "next time" or "at the same moment", think LCM and open the [LCM calculator](/lcm-calculator).

They are also linked. For two numbers, GCF × LCM equals the two numbers multiplied. For 12 and 18, that is 6 × 36 = 216, and 12 × 18 is also 216. It is a neat way to check your work.

## When the answer is 1
Sometimes the only shared factor is 1, as with 8 and 15. Numbers like that are called **coprime**. It does not mean that either of them is prime. 8 and 15 are not prime, but they have nothing in common.

It is a useful result, because it tells you that the fraction 8/15 is already as simple as it can be.

## More than two numbers
Find the GCF of the first two, then the GCF of that answer and the next number, and so on. For 48, 180 and 60, the first two give 12, and the GCF of 12 and 60 is 12. The order does not matter.

Adding another number can only keep the GCF the same or make it smaller. It can never grow.

## Practice in class
Put numbers on the [number wheel](/number-wheel), spin twice, and race to find the GCF before the calculator does. With a whole class, the [class spinner](/class-spinner) can choose who answers.
`,
    faqs: [
      ['What is the GCF of 12 and 18?', '6.'],
      ['Are GCF, GCD and HCF different?', 'No. They are three names for the same number.'],
      ['Can the GCF be one of the numbers?', 'Yes. The GCF of 6 and 18 is 6, because 6 divides 18.'],
      ['What is the GCF of two different prime numbers?', 'Always 1.']
    ]
  },
  {
    path: '/lcm-calculator',
    h1: 'LCM Calculator: Least Common Multiple',
    intro: 'Find the smallest number that all of your numbers divide into, with the working shown.',
    seoTitle: 'LCM Calculator: Least Common Multiple with Steps | SpinWheelHub',
    description: 'Free LCM calculator. Find the least common multiple of up to ten numbers, with prime factors, a clear table and step by step working.',
    keywords: 'lcm calculator, least common multiple calculator, lowest common multiple, lcm of 3 numbers, common denominator calculator',
    hero: [8250989, 'Monthly calendar page on a desk with green leaves'],
    body: `
## How to use the LCM calculator
Enter two to ten whole numbers with commas or spaces between them. The least common multiple shows at once, and the panel lists how many times each of your numbers fits into it.

The table shows the prime factors of every number. The coloured boxes mark the highest power of each prime. Multiply those and you have the answer.

## What the least common multiple is
The **multiples** of a number are what you get when you count in that number. The multiples of 4 are 4, 8, 12, 16, 20, 24. The multiples of 6 are 6, 12, 18, 24.

Both lists contain 12 and 24. The first one they share is 12, so the least common multiple of 4 and 6 is 12.

Put simply, it is the first place where two counting patterns land on the same number.

## Three ways to find it
**1. List the multiples.** Write out both lists until you see the same number twice. It is quick for small numbers and slow for large ones.

**2. Use prime factors.** Break each number into primes. Then take **every** prime you see, with the **highest** power it has anywhere.

- 12 = 2² × 3
- 18 = 2 × 3²
- 30 = 2 × 3 × 5

The highest powers are 2², 3² and 5. Multiply them: 4 × 9 × 5 = 180. So the LCM of 12, 18 and 30 is 180.

**3. Use the GCF.** For two numbers, multiply them and divide by their greatest common factor. For 12 and 18: 12 × 18 = 216, and 216 ÷ 6 = 36. The [GCF calculator](/gcf-calculator) finds the 6 for you. This works for two numbers at a time. For three, find the LCM of the first two, then repeat with the third.

!! 6172482 | Person writing dates in a paper planner | When will two schedules land on the same day? That is an LCM question.

## Problems it solves
**Things that repeat.** One bus leaves every 12 minutes and another every 18 minutes. Both leave at 9:00. The LCM of 12 and 18 is 36, so they leave together again at 9:36.

**Hot dogs and buns.** Hot dogs come in packs of 10 and buns in packs of 8. How many packs do you need so that nothing is left over? The LCM is 40. Buy 4 packs of hot dogs and 5 packs of buns.

**Work shifts.** You are off every 6th day and a friend is off every 8th day. If you are both off today, the next shared day off is in 24 days.

**Watering plants.** One plant needs water every 3 days, one every 4 and one every 6. All three get water on the same day once every 12 days.

**Lights and machines.** Two signs blink every 4 and 10 seconds. They blink together every 20 seconds.

In each of these, something repeats and you want to know when the patterns meet.

## Adding fractions
This is why schools teach the LCM. To add 1/4 and 5/6 you need the same number on the bottom of both. The best one is the LCM of 4 and 6, which is 12. It has its own name here: the **least common denominator**.

1. 1/4 becomes 3/12, because 4 goes into 12 three times.
2. 5/6 becomes 10/12, because 6 goes into 12 twice.
3. Add the tops: 3/12 + 10/12 = 13/12, or 1 and 1/12.

You could use 24 instead. It works, but the numbers are bigger and you have to simplify at the end. The LCM keeps everything as small as it can be.

The panel helps with this. It shows how many times each number goes into the answer, which is exactly what you multiply the top by.

## LCM or GCF?
- The LCM is **the same as or larger than** your biggest number.
- The GCF is **the same as or smaller than** your smallest number.

So if you work out the LCM of 8 and 12 and get 4, you have found the GCF by accident. The LCM is 24.

Words such as "again", "together", "next time" and "at least how many" point to the LCM. Words such as "largest size", "split" and "share equally" point to the GCF.

## Shortcuts
- If one number divides the other, the bigger number is the LCM. For 5 and 20 it is 20.
- If the numbers share no factor except 1, multiply them. For 7 and 9 it is 63.
- Two numbers in a row, such as 8 and 9, never share a factor. Their LCM is always the two multiplied, here 72.
- Leave out any number that divides another one in your list. For 3, 6 and 24, you only need 24.

## Why the answer can get very big
The LCM grows quickly when the numbers have little in common. The LCM of 1 to 10 is 2,520. For 1 to 20 it is 232,792,560. This calculator keeps every digit, even when the answer is longer than a normal calculator can show, so you will not see a rounded answer here.

## Mistakes to avoid
- Multiplying all the numbers together. That gives a common multiple, but often not the least one. 4 × 6 is 24, while the LCM is 12.
- Using the lowest power of each prime. That is the GCF method.
- Leaving out a prime because only one number has it. For the LCM, every prime counts.

## Practise with a spin
Spin the [number wheel](/number-wheel) twice for two random numbers and find the LCM on paper. Check it here, then spin again. Five rounds take about as many minutes, and it is more fun than a worksheet.
`,
    faqs: [
      ['What is the LCM of 4 and 6?', '12.'],
      ['What is the LCM of 12, 18 and 30?', '180.'],
      ['Is the least common denominator the same as the LCM?', 'Yes. It is the LCM of the numbers on the bottom of the fractions.'],
      ['Can the LCM be one of the numbers?', 'Yes. The LCM of 5 and 20 is 20.']
    ]
  },
  {
    path: '/pythagorean-theorem-calculator',
    h1: 'Pythagorean Theorem Calculator',
    intro: 'Enter two sides of a right triangle and get the third, drawn to scale.',
    seoTitle: 'Pythagorean Theorem Calculator: Find Any Side | SpinWheelHub',
    description: 'Free Pythagorean theorem calculator. Find the hypotenuse or a missing side of a right triangle, with steps, angles, area and a drawing.',
    keywords: 'pythagorean theorem calculator, hypotenuse calculator, right triangle calculator, a2 b2 c2, find missing side',
    hero: [8829878, 'Wooden house frame with straight beams and square corners'],
    body: `
## How to use the calculator
First choose the side you want to find. **Find c** gives the long side. **Find a** or **Find b** gives one of the short sides. Then type the two sides you know.

The triangle is drawn to scale with your numbers. You also get the area, the perimeter and both of the other angles.

## The rule in plain words
In a triangle with a square corner, the two short sides control the long one.

**a² + b² = c²**

- **a** and **b** are the short sides. They meet at the square corner.
- **c** is the long side across from that corner. It is called the hypotenuse.

To square a number means to multiply it by itself. So if a is 3 and b is 4, then 9 + 16 = 25, and the number that gives 25 when multiplied by itself is 5. The long side is 5.

The rule works only when one corner is exactly 90 degrees.

## Finding the long side
1. Square both short sides.
2. Add the results.
3. Take the square root.

A room is 12 feet by 16 feet. How far is it from corner to corner? 144 + 256 = 400, and the square root of 400 is 20. The diagonal is 20 feet.

## Finding a short side
Turn the rule around and take away instead of adding.

**a² = c² − b²**

A 20 foot ladder stands with its foot 5 feet from the wall. How high does it reach? 400 − 25 = 375. The square root of 375 is 19.36, so it touches the wall about 19 feet 4 inches up.

Always take the smaller square from the larger one. If you get a negative number, you have mixed up the sides. The hypotenuse is always the longest.

!! 8829888 | Carpenter working on wooden boards outdoors | Builders use the 3, 4, 5 rule to get a perfect square corner without a special tool.

## The 3, 4, 5 trick
This is the most useful thing on the page if you ever build something. To check that a corner is square:

1. Measure 3 feet along one side and make a mark.
2. Measure 4 feet along the other side and make a mark.
3. Measure between the marks.

If it is exactly 5 feet, the corner is square. If it is less, the corner is too tight. If it is more, it is too open. For a deck or a patio, use bigger numbers such as 6, 8, 10 or 9, 12, 15. Small errors are easier to see over a longer distance.

## Whole number triangles
Most right triangles have at least one untidy side. A few have three whole numbers, and these are called Pythagorean triples:

- 3, 4, 5
- 5, 12, 13
- 8, 15, 17
- 7, 24, 25
- 20, 21, 29

Multiply any of them by the same number and you get another, such as 6, 8, 10. The calculator tells you when you have found one. Teachers love them in tests, so they are worth learning.

## Where people use it
**Screens.** A television is sold by its diagonal. A 55 inch screen with a 16 : 9 shape is about 47.9 inches wide and 27 inches high. Check the width before you buy, not only the diagonal.

**Moving furniture.** Will a tall wardrobe stand up in a low room? While you tilt it, the height you need is the diagonal of its side. A wardrobe 80 inches high and 24 inches deep needs about 83.5 inches.

**Ramps and stairs.** The rise and the run give you the length of board to buy. The [slope calculator](/slope-calculator) tells you how steep it is.

**Maps and games.** If you go 6 blocks east and 8 blocks north, you are 10 blocks from where you began in a straight line. Many games work out distance in this way.

**Gardens.** Lay out a square flower bed or a football pitch with string and the 3, 4, 5 trick.

## Is my triangle a right triangle?
You can use the rule backwards. Square all three sides. If the two smaller squares add up to the biggest one, the corner is square.

- 9, 40, 41: 81 + 1,600 = 1,681, and 41² is 1,681. Yes.
- 5, 6, 8: 25 + 36 = 61, and 8² is 64. No. The big square is larger, so the corner is wider than 90 degrees.

When the big square is smaller than the sum, every corner is less than 90 degrees.

## Why the rule is true
Picture a square drawn on each side of the triangle, like tiles. The square on the long side has exactly the same area as the two smaller squares together. You can cut the small squares from paper and rearrange the pieces to cover the large one. Try it once and you will not forget it.

It is named after Pythagoras, a Greek thinker who lived about 2,500 years ago, but clay tablets show that people in Babylon knew these numbers more than a thousand years before him.

## Mistakes people make
- Adding the sides first and squaring after. (3 + 4)² is 49, not 25.
- Forgetting the square root at the end.
- Using the long side as a or b.
- Mixing feet and inches in one sum.
- Using the rule on a triangle with no square corner.

## A quick check
The long side must be longer than each short side, but shorter than both of them added together. For 3 and 4, the answer has to be between 4 and 7. If yours is not, look at the steps again. For simple sums along the way, the [calculator](/calculator) has a square root key.
`,
    faqs: [
      ['What is the hypotenuse of a 3 and 4 triangle?', '5.'],
      ['Does it work for every triangle?', 'No. One corner must be exactly 90 degrees.'],
      ['How do I find a missing short side?', 'Square the long side, take away the square of the side you know, then take the square root.'],
      ['Which side is c?', 'The longest one, across from the square corner.']
    ]
  },
  {
    path: '/matrix-multiplication-calculator',
    h1: 'Matrix Multiplication Calculator',
    intro: 'Multiply matrices up to 5 by 5, and tap any answer to see how it was made.',
    seoTitle: 'Matrix Multiplication Calculator with Steps | SpinWheelHub',
    description: 'Free matrix multiplication calculator for sizes up to 5 by 5. Tap any number in the answer to see the row and column that made it.',
    keywords: 'matrix multiplication calculator, matrix calculator, multiply matrices, matrix product, 3x3 matrix multiplication',
    hero: [39190846, 'Hand writing maths on a green chalkboard'],
    body: `
## How to use the calculator
1. Choose the sizes with the three boxes at the top.
2. Type the numbers of matrix A and matrix B.
3. Read the answer on the right.
4. Tap any number in the answer to see where it came from.

The last step is what makes this page different from most. The row in A and the column in B light up in gold, and the full sum is written out below. If your homework answer differs in one place, tap that place and you will find the slip.

## What a matrix is
A matrix is a grid of numbers. We describe its size as rows by columns. A 2 × 3 matrix has 2 rows and 3 columns. Rows go across and columns go down.

You already use them. A price list, a class register and a spreadsheet are all matrices.

## When can you multiply two matrices?
Only when the **columns of A** match the **rows of B**.

- 2 × **3** times **3** × 2 works, because the inside numbers are the same.
- 2 × 3 times 2 × 3 does not work.

The outside numbers tell you the size of the answer. 2 × 3 times 3 × 2 gives a 2 × 2 matrix.

In this calculator one box controls both inside numbers, so you can never choose sizes that do not fit.

## How the multiplication works
You do not multiply the numbers that sit in the same place. You take a **row** from A and a **column** from B, multiply them in pairs and add the results.

Take these two:

- A has the rows 1, 2 and 3, 4
- B has the rows 5, 6 and 7, 8

Then:

- Top left: row 1 with column 1 is 1 × 5 + 2 × 7 = 19
- Top right: row 1 with column 2 is 1 × 6 + 2 × 8 = 22
- Bottom left: row 2 with column 1 is 3 × 5 + 4 × 7 = 43
- Bottom right: row 2 with column 2 is 3 × 6 + 4 × 8 = 50

So the answer has the rows 19, 22 and 43, 50.

A trick for doing it on paper: put your left finger on the row of A and your right finger on the column of B. Move the left one across and the right one down at the same speed, multiplying as you go.

!! 8296982 | Laptop showing a spreadsheet full of numbers | A spreadsheet is a matrix with labels on the edges.

## Why it is done this way
The method looks strange until you use it for something real.

A bakery sells cakes and pies. On Monday it sold 3 cakes and 5 pies. On Tuesday it sold 4 cakes and 2 pies. A cake costs $20 and a pie costs $12.

To find Monday's money you do 3 × 20 + 5 × 12 = $120. For Tuesday, 4 × 20 + 2 × 12 = $104.

You have just multiplied a 2 × 2 matrix of sales by a 2 × 1 matrix of prices. Row times column means "amounts times prices, then add". That is all it is.

Now suppose there is a second price list for wholesale customers. Add a second column to the price matrix and you get both totals for both days in one go.

## The order matters
With normal numbers, 3 × 5 and 5 × 3 are the same. With matrices, A × B and B × A are usually **different**. Sometimes one of them cannot be done at all.

Use the **Swap A and B** button to see it. With the 2 × 2 example above, B × A gives the rows 23, 34 and 31, 46. Not one number is the same as before.

This makes sense when you think of actions. Put on socks, then shoes. The other order gives a different result.

## Rules that still work
- **Grouping:** (A × B) × C equals A × (B × C). You can choose which pair to do first.
- **Sharing out:** A × (B + C) equals A × B plus A × C.
- **Identity:** a square matrix with 1s on the diagonal and 0s elsewhere changes nothing. It is the number 1 of matrices. Tap the Identity example to see it.
- **Zero:** a matrix full of 0s gives 0s.

Be careful with one more. A × B can be all zeros even when neither A nor B is. That never happens with ordinary numbers.

## Where matrices are used
**Games and films.** Every time a 3D character turns, moves or grows, the computer multiplies its points by a matrix. It happens millions of times in each frame, and it is what a graphics card is built for.

**Phone cameras.** Blurring, sharpening and colour filters are matrix sums on the pixels.

**AI.** The models behind chat tools and image search spend most of their time multiplying very large matrices.

**Maps and networks.** A matrix can show which cities have direct flights. Multiply it by itself and you see which pairs are linked with one stop.

**Science.** Engineers use matrices to solve many equations at the same time.

## Common mistakes
- Multiplying the numbers in the same position. That is a different operation, called the Hadamard product.
- Reading a column from A and a row from B.
- Losing a minus sign. Write the products down before you add them.
- Forgetting to check the sizes first.
- Expecting A × B to equal B × A.

## How to check your work
Pick one cell and work it out again from the start. Then use the row sum test. Add up each row of B to make one column, multiply A by that column, and compare with the row sums of your answer. For the example, the row sums of B are 11 and 15. Then 1 × 11 + 2 × 15 = 41, and the top row of the answer, 19 + 22, is also 41. It matches.

## Practise more
Fill the matrices with numbers from the [number wheel](/number-wheel) so that each problem is new. Small whole numbers from −5 to 5 are best, because you can do them in your head and concentrate on the method.
`,
    faqs: [
      ['Can you multiply a 2 × 3 matrix by a 2 × 3 matrix?', 'No. The columns of the first must match the rows of the second.'],
      ['Is matrix multiplication commutative?', 'No. A × B is usually not equal to B × A.'],
      ['What size is the answer?', 'Rows from the first matrix and columns from the second.'],
      ['Can I use decimals and negative numbers?', 'Yes, both work.']
    ]
  }
]
