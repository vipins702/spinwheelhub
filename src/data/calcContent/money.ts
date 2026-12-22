import type { PageText } from './types'

export const moneyPages: PageText[] = [
  {
    path: '/loan-calculator',
    h1: 'Loan Calculator: See the Real Cost of Lending',
    intro: 'Slide the amount, rate and time to see your monthly payment and what paying extra saves.',
    seoTitle: 'Loan Calculator: Lending Payment and Interest | SpinWheelHub',
    description: 'Free lending calculator. See the monthly payment, total interest and payoff time for any loan, and how much extra payments save you.',
    keywords: 'lending calculator, loan calculator, loan payment calculator, monthly payment calculator, loan interest calculator',
    hero: [7821513, 'Person filling in loan paperwork at a desk'],
    body: `
## How to use this lending calculator
Move four sliders, or type exact numbers in the boxes.

1. **Loan amount:** the money you borrow, not the price of the thing you buy.
2. **Interest rate per year:** the rate the lender quotes.
3. **Length:** how many years you will take to pay it back.
4. **Extra payment:** anything you plan to add each month. Leave it at zero if you are not sure.

The dark panel shows your monthly payment, the total interest and the date you finish, counted in months. The ring shows how much of all the money you hand over is interest.

## What the monthly payment is made of
Every payment has two parts. One part pays the interest for that month. The rest pays down what you owe.

At the start you owe the most, so the interest part is large. Each month you owe a little less, so more of the same payment goes to the loan itself. That is why the balance falls slowly in the first years and quickly near the end. Open **See the loan year by year** under the calculator to watch it happen with your numbers.

## A worked example
You borrow $20,000 at 7% for 5 years.

- The monthly rate is 7% ÷ 12, which is 0.5833%.
- There are 60 payments.
- The payment comes to $396.02.
- Over five years you repay $23,761.44, so the loan costs $3,761.44 in interest.

In the first month, $116.67 of the payment is interest and $279.35 reduces the loan.

Now add $50 a month. You finish about 7 months early and pay noticeably less interest. Move the extra slider and see the saving in green.

!! 7841821 | Printed loan agreement on a table | The rate, the fees and the early payoff rules are all in the agreement. Read those three first.

## Longer loan or shorter loan?
A longer loan makes each payment smaller, and the whole loan more expensive. Both things are true at once, and adverts usually mention only the first.

For $20,000 at 7%:

- **3 years:** about $618 a month and about $2,232 interest
- **5 years:** about $396 a month and about $3,761 interest
- **7 years:** about $302 a month and about $5,356 interest

Going from three to seven years cuts the payment in half and more than doubles the interest. A sensible middle way is to take the shortest loan whose payment you could still manage in a bad month.

## Interest rate and APR are not the same
The **interest rate** is the price of borrowing the money. The **APR** also includes certain fees, such as an origination fee, spread over the life of the loan. In the United States, lenders must tell you the APR, and it is the fair number to use when you compare two offers.

If one loan has 7% with a $900 fee and another has 7.5% with no fee, the second may be cheaper for a short loan. Compare the APRs, or compare the total you repay, including the fee.

This calculator uses the plain interest rate with monthly payments. If a fee is taken out of the money you receive, remember that you still pay interest on the full amount.

## What changes the rate you are offered
- **Your credit score.** A better score usually brings a lower rate.
- **Security.** A car or house loan is backed by the thing you buy, so the rate is often lower than for a personal loan. The lender can also take it back if you stop paying.
- **Length.** Longer loans often carry a higher rate.
- **Your income and other debts.** Lenders look at how much of your pay is already promised to others.
- **Fixed or variable.** A fixed rate stays put. A variable rate can rise, and this page assumes it does not.

Ask for quotes from at least three lenders, including a credit union. Many can give you an estimate with a soft check, which does not hurt your score.

## Ways to pay less
- Borrow less. A bigger deposit lowers everything.
- Round your payment up. $396 becomes $420 and you will hardly notice.
- Add one-time money, such as a tax refund, straight to the loan. Tell the lender it is for the principal.
- Refinance if rates drop or your score improves, but count the new fees.
- Set up automatic payments. Some lenders take 0.25% off the rate for it.

Before you pay early, look for a **prepayment penalty** in the agreement. Many loans have none, but some do.

## Warning signs in a loan offer
- Someone asks for a fee before you get the money.
- The lender will not give you the APR in writing.
- You are told to sign today or lose the deal.
- The payment is low because a large lump sum waits at the end.
- Extra insurance has been added without asking.

Walk away from any of these. A real lender will still be there tomorrow.

## What this calculator leaves out
Home loans often include property tax, insurance and sometimes mortgage insurance in the monthly bill, so your real payment will be higher than the number here. Late fees, changing rates and skipped payments are not included either. Results are estimates to help you plan. The lender's own document is what counts.

## Related tools
Comparing borrowing with saving? The [CD calculator](/cd-calculator) shows what the same money could earn. The [percentage calculator](/percentage-calculator) helps with deposits and fees.
`,
    faqs: [
      ['How is a loan payment calculated?', 'The monthly rate and the number of payments go into one formula that keeps every payment equal. The steps under the result show it with your numbers.'],
      ['Does paying extra really help?', 'Yes. Extra money goes to the balance, so every later month has less interest.'],
      ['What if my rate is 0%?', 'Then the payment is the amount divided by the number of months.'],
      ['Is this an offer of credit?', 'No. It is a maths tool. We do not lend money or pass on your details.']
    ]
  },
  {
    path: '/cd-calculator',
    h1: 'CD Calculator: What Will Your Deposit Earn?',
    intro: 'See the final balance, the interest, and what it costs to take the money out early.',
    seoTitle: 'CD Calculator: Certificate of Deposit Earnings | SpinWheelHub',
    description: 'Free CD calculator. Enter your deposit, APY and term to see the interest you earn, the final balance and the cost of an early withdrawal.',
    keywords: 'cd calculator, certificate of deposit calculator, cd interest calculator, apy calculator, cd rates calculator',
    hero: [9821387, 'Glass jar labelled savings filled with coins'],
    body: `
## How to use the CD calculator
1. Slide to the amount you want to deposit.
2. Enter the APY your bank shows.
3. Pick the term in months, or tap one of the common terms.

The panel shows the balance on the last day and the interest you earned. The gold bars show how the interest builds up over the term.

Two extra boxes make the answer more honest. One takes tax off the interest. The other shows roughly what you lose if you need the money early.

## What a CD is
A certificate of deposit is a savings account with a promise on both sides. You promise to leave the money alone for a set time. The bank promises a fixed rate for that whole time. When the term ends, the CD **matures** and you get your deposit back with the interest.

Because the rate is fixed, you know the result on the first day. That makes a CD easy to calculate and easy to plan around.

In the United States, CDs at insured banks are covered by the FDIC, and at insured credit unions by the NCUA, normally up to $250,000 per person, per bank, for each type of ownership. Check that your bank is insured before you deposit.

## APY and interest rate
Banks may show two numbers for the same CD.

- The **interest rate** is the plain yearly rate.
- The **APY** includes the interest you earn on earlier interest during the year.

A rate of 5% compounded monthly gives an APY of about 5.12%. If you compare one bank's rate with another bank's APY, the second one looks better than it is. Always compare APY with APY.

If your bank only gives you the rate, change the setting under the sliders to "APR" and choose how often interest is added. The calculator works out the APY for you.

## A worked example
You put $10,000 into a 12 month CD at 4% APY. After one year you have $10,400. The interest is $400.

For 18 months at the same APY, the term is 1.5 years. The balance is $10,000 × 1.04 to the power of 1.5, which is $10,605.96.

For 6 months the interest is $198.04, a little less than half of $400, because there has been less time for interest to earn interest.

!! 6863252 | Coins falling into a small glass jar | A fixed rate means you know the final number on day one.

## What happens if you take money out early
Most CDs charge a penalty, usually a number of months of interest. Three months of interest is common for short CDs, and six to twelve months for long ones. Your agreement has the exact rule.

On $10,000 at 4%, three months of interest is about $100. If you leave after only two months, the penalty can be larger than what you earned, and some banks then take the rest from your deposit.

So keep your emergency money somewhere else, such as a normal savings account. Use a CD for money you already know you will not touch. There are also **no-penalty CDs**. They pay a bit less and let you leave.

## Building a CD ladder
A ladder gives you a good rate and regular access to some of your money. Instead of one CD of $10,000, you open several:

- $2,000 for 1 year
- $2,000 for 2 years
- $2,000 for 3 years
- $2,000 for 4 years
- $2,000 for 5 years

Each year one CD matures. If you need the money, take it. If not, open a new five year CD with it. After a few years, all of your CDs earn the five year rate and one is always less than twelve months from the end.

## Short term or long term?
Long terms usually pay more, but not always. When banks expect rates to fall, a one year CD can pay more than a five year one.

Ask yourself two questions. When will I need this money? And would I be annoyed if rates went up next month while mine is locked? If the second answer is yes, choose a shorter term or a ladder.

## Do not forget tax
CD interest is normally taxed as income in the United States, in the year it is credited, even if you leave it in the account. Your bank sends a Form 1099-INT when the interest reaches $10 or more.

If you are in the 22% bracket, $400 of interest leaves $312 after federal tax. Type 22 in the tax box to see it. CDs held inside an IRA follow different rules.

## Watch the renewal date
When a CD matures, many banks renew it on their own for the same term at whatever rate they offer that day. That rate can be much lower than the one you had. You normally get a **grace period**, often 7 to 10 days, to move the money without a penalty.

Put the maturity date in your phone with a reminder one week before. It is the easiest money you will ever save.

## Before you open one
- Compare online banks and credit unions as well as your own bank.
- Check the smallest deposit allowed.
- Read the early withdrawal rule.
- Ask if the interest can be paid out each month, if you want an income.
- Look at the APY, not at the largest number on the poster.

This page is for planning and is not financial advice. The numbers assume the rate stays fixed and nothing is taken out before the end.

## Compare with paying off debt
If you owe money at 18% and a CD pays 4%, paying the debt first saves you far more. Put both into the [loan calculator](/loan-calculator) and this page, and compare the two results.
`,
    faqs: [
      ['How much does a $10,000 CD make in one year?', 'At 4% APY it earns $400. At 5% APY it earns $500.'],
      ['Can I lose money in a CD?', 'Not if you hold an insured CD to the end. An early withdrawal penalty can cost you.'],
      ['Can I add money later?', 'Usually not. Some banks offer add-on CDs that allow it.'],
      ['Is APY the same as APR?', 'No. APY includes compounding and APR does not.']
    ]
  },
  {
    path: '/ratio-calculator',
    h1: 'Ratio Calculator: Simplify, Scale and Share',
    intro: 'Make a ratio simpler, find a missing number, or split an amount fairly.',
    seoTitle: 'Ratio Calculator: Simplify, Scale and Split | SpinWheelHub',
    description: 'Free ratio calculator. Simplify a ratio, scale it up or down to find the missing value, or share a total by a ratio, with every step shown.',
    keywords: 'ratio calculator, simplify ratio, ratio solver, aspect ratio calculator, split by ratio',
    hero: [6287242, 'Measuring cup full of flour for baking'],
    body: `
## Three things you can do here
**Simplify** turns a ratio like 1920 : 1080 into its smallest form, 16 : 9.

**Scale** finds a missing number. If a recipe uses 2 cups of rice for 3 cups of water, how much water goes with 5 cups of rice?

**Share** splits a total. If two people split $120 in the ratio 3 : 2, how much does each one get?

Choose one at the top, type your numbers, and look at the coloured bar. It shows the two sides at their real sizes, so you can see at once whether the answer looks right.

## What a ratio tells you
A ratio compares two amounts. 3 : 2 is read "three to two". It means that for every three of the first thing there are two of the second. It does not tell you how many there are in total. A class with 3 boys and 2 girls and a class with 18 boys and 12 girls have the same ratio.

Order matters. 3 : 2 and 2 : 3 are different. Keep the numbers in the same order as the words. "Boys to girls" means boys first.

## How to simplify a ratio
Find the largest number that divides both sides, then divide both by it. That number is called the greatest common factor.

For 48 : 36, the largest number that divides both is 12. So 48 ÷ 12 = 4 and 36 ÷ 12 = 3. The answer is 4 : 3.

If you cannot see the largest number, divide in small steps. Halve both to get 24 : 18, halve again to get 12 : 9, then divide by 3 to get 4 : 3. You arrive at the same place. For big numbers, use the [GCF calculator](/gcf-calculator).

Decimals are fine too. For 1.5 : 2.25, multiply both sides by 100 to get 150 : 225, then simplify to 2 : 3. The calculator does this for you.

## How to find a missing number
Work out how much one side grew, then make the other side grow by the same amount.

For rice and water at 2 : 3, going from 2 cups to 5 cups is 5 ÷ 2 = 2.5 times as much. So the water is 3 × 2.5 = 7.5 cups.

The usual mistake is to add instead of multiply. The rice went up by 3 cups, so it is tempting to add 3 cups of water and get 6. That makes the rice too dry. Ratios grow by multiplying, never by adding.

!! 40114910 | Wet concrete being mixed in a tray | Concrete, paint and baking all depend on keeping the ratio the same at any size.

## How to share an amount by a ratio
1. Add the parts together.
2. Divide the total by that number to find one part.
3. Multiply by each side.

For $120 at 3 : 2, there are 5 parts. One part is $24. So the shares are $72 and $48. Add them back to check: $72 + $48 = $120.

This is a fair way to split a bill when people used different amounts. If one roommate has a room of 150 square feet and the other has 100, the ratio is 3 : 2 and the rent can follow it.

## Ratios you meet every day
- **Screens.** Most televisions and monitors are 16 : 9. Older phone photos are 4 : 3. Vertical videos are 9 : 16.
- **Cooking.** Rice and water, oil and vinegar, flour and fat.
- **Paint and cleaning liquid.** "Mix 1 : 10" means one part product and ten parts water, which is eleven parts in total.
- **Maps.** A scale of 1 : 24,000 means one inch on paper is 24,000 inches on the ground, or 2,000 feet.
- **Fuel for small engines.** A 50 : 1 mix has fifty parts petrol to one part oil.
- **School.** A student to teacher ratio of 15 : 1.

## Resizing a picture without stretching it
A photo of 3000 by 2000 pixels has the ratio 3 : 2. If you need it 1200 pixels wide, choose Scale, enter 3000 : 2000, and type 1200 as the new first number. The height is 800. Use any other height and faces will look too wide or too thin.

If the space you must fill has a different ratio, crop first and resize after.

## Ratio, fraction and percent
These three say similar things in different ways, and mixing them up is the most common error in tests.

In a 3 : 2 mix, the first part is **not** three halves of the mix. There are five parts in all, so the first part is 3/5, or 60%, and the second is 2/5, or 40%. The table beside the result shows both percentages.

When someone says "1 to 4", ask what they mean. One part in five parts total is 20%. One part out of four is 25%. For chemicals and medicines, that difference matters, so follow the label exactly.

## Checking your answer
- Turn both ratios into decimals. 16 ÷ 9 and 1920 ÷ 1080 both give 1.7778, so they match.
- Cross multiply. For 2 : 3 and 5 : 7.5, both 2 × 7.5 and 3 × 5 equal 15.
- Look at the bar. If the bigger number has the smaller block, the order is wrong.

## Making teams with a ratio
A teacher with 28 students who wants groups of 4 needs a leader to member ratio of 1 : 3. That gives 7 leaders and 21 members. Pick the leaders with the [class spinner](/class-spinner) and let the [team generator](/team-generator) place everyone else.
`,
    faqs: [
      ['What is the ratio 1920 : 1080 in simplest form?', '16 : 9. Divide both sides by 120.'],
      ['Can a ratio have decimals?', 'Yes, but the simplest form uses whole numbers. The calculator converts it for you.'],
      ['How do I turn a ratio into a percentage?', 'Divide each side by the sum of both sides, then multiply by 100.'],
      ['Is 3 : 2 the same as 2 : 3?', 'No. The order follows the words, so swapping them changes the meaning.']
    ]
  }
]
