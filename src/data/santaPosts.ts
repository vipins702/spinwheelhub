import type { BlogPost } from './blogPosts';
import { shop, giftCards } from './affiliate';

// Christmas posts. Free photos from Pexels (pexels.com/license), credited in captions.
const px = (id: number, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const figure = (id: number, alt: string) => `
      <figure>
        <img src="${px(id)}" srcset="${px(id, 600)} 600w, ${px(id)} 1200w" sizes="(max-width: 768px) 100vw, 720px" alt="${alt}" loading="lazy" decoding="async" width="1200" height="800" />
        <figcaption>Photo via Pexels</figcaption>
      </figure>`;

const santaCta = {
  title: "Haven't drawn names yet?",
  text: 'Type the names, keep couples apart and draw in seconds. No email, no sign-up.',
  to: '/secret-santa',
  label: 'Open the Secret Santa generator'
};

export const santaPosts: BlogPost[] = [
  {
    id: 7,
    slug: 'secret-santa-gift-ideas',
    theme: 'santa',
    title: 'Secret Santa Gift Ideas People Actually Want',
    seoTitle: 'Secret Santa Gift Ideas for Coworkers, Women and Men',
    seoDescription: 'Drew someone you barely know? Secret Santa gift ideas for coworkers, women and men, plus picks under $25 and a few gifts you should skip.',
    keywords: 'secret santa gift ideas, secret santa gift ideas for coworkers, secret santa gift ideas for women, secret santa gift ideas for men, secret santa gifts under $25',
    excerpt: 'You drew someone you have spoken to twice. Here is how to pick a gift they will actually use, sorted by who you drew and how much you can spend.',
    category: 'Christmas',
    author: 'Vipin S.',
    date: 'Dec 05, 2026',
    readTime: '7 min read',
    image: px(6334837),
    imageAlt: 'Woman holding a wrapped Christmas present',
    faqs: [
      { q: 'What is a good Secret Santa gift for someone you don\'t know?', a: 'Pick something that gets used up or used every day: snacks, coffee, a candle, cozy socks or a mug warmer. Add a short handwritten note so it doesn\'t feel generic.' },
      { q: 'How much should you spend on Secret Santa?', a: 'Whatever the group agreed on. Most offices and friend groups pick $15 to $25, and families often go up to $50. If nobody set a budget, ask the organizer before you buy.' },
      { q: 'Is a gift card an OK Secret Santa gift?', a: 'Yes, especially when you know very little about the person. Pick a store they actually use and add a small extra, like a candy bar or a card with a note.' },
      { q: 'Are funny gifts OK for Secret Santa?', a: 'Funny is fine when the joke is about something you share, like endless meetings. Skip jokes about someone\'s looks, age, weight or personal life, especially at work.' }
    ],
    cta: santaCta,
    content: `
      <p class="lead">You opened your Secret Santa match and it's Greg from IT. You've talked to Greg twice, both times about the printer. Now you need to buy him something he won't quietly leave in the break room.</p>
      <p>Good news: you don't need to know someone well to give them a good gift. You need a few safe categories and one or two clues. This list sorts ideas by who you drew and how much you can spend, so you can pick something in ten minutes and get on with your day.</p>

      <div class="quick">
        <p class="quick-label">Short answer</p>
        <ul>
          <li><strong>Stick to the budget.</strong> Going way over makes everyone else's gift look small.</li>
          <li><strong>Pick things that get used up.</strong> Snacks, coffee, candles and hand cream rarely end up in a drawer.</li>
          <li><strong>Ask for clues.</strong> A short <a href="/secret-santa-questionnaire">Secret Santa questionnaire</a> tells you their favorite snack, color and what to avoid.</li>
        </ul>
      </div>

      <h2 id="how-to-choose">How to pick a gift for someone you barely know</h2>
      <p>Before you start scrolling, answer these four questions. Even rough guesses narrow things down fast.</p>
      <ol>
        <li><strong>Coffee, tea or neither?</strong> Look at the mug they carry around. That one clue opens up a whole category.</li>
        <li><strong>Sweet or salty?</strong> Watch what they grab when someone brings snacks in.</li>
        <li><strong>What do they talk about on Monday?</strong> Hiking, their dog, a show they're watching, their kid's soccer games. That's your theme.</li>
        <li><strong>Desk, on their feet or at home?</strong> A desk person will use a mug warmer. Someone on their feet all day will love good socks.</li>
      </ol>
      <p>Still blank? Ask someone who sits near them. People are happy to help a Secret Santa, as long as you don't say who you drew.</p>

      <h2 id="coworkers">Secret Santa gift ideas for coworkers</h2>
      <p>Office gifts have one extra rule: keep it work-friendly. If you'd be embarrassed to see it opened in front of your manager, pick something else.</p>
      <ul>
        <li><strong>Mug warmer.</strong> For the person whose coffee is cold by 10 a.m.${shop('mug-warmer')}</li>
        <li><strong>A funny (but kind) mug.</strong> A joke about meetings or Mondays, not about their looks or age.${shop('coworker-mug')}</li>
        <li><strong>Nice pens and a small notebook.</strong> Sounds boring, but people who take notes love a pen that writes smoothly.${shop('pens-notebook')}</li>
        <li><strong>Desk plant.</strong> A small succulent or a pothos that survives being ignored.${shop('desk-plant')}</li>
        <li><strong>Coffee or tea sampler.</strong> Easy to share, easy to finish.${shop('coffee-sampler')}</li>
        <li><strong>Snack box.</strong> Mix sweet and salty if you're not sure which side they're on.${shop('snack-box')}</li>
        <li><strong>Phone stand or cable organizer.</strong> Small, cheap and used every single day.${shop('phone-stand')}</li>
        <li><strong>Hand cream.</strong> Office air in winter is dry. Go unscented if you don't know their taste.${shop('hand-cream')}</li>
        <li><strong>Insulated tumbler.</strong> Keeps a drink hot through a long meeting.${shop('tumbler')}</li>
        <li><strong>Gift card to a coffee shop near the office.</strong> Not exciting, but almost nobody minds getting one.</li>
      </ul>
      ${figure(8910371, 'Two people handing each other wrapped Christmas gifts')}

      <h2 id="women">Secret Santa gift ideas for women</h2>
      <p>Skip anything that hints at weight, age or skin "problems". Stay with cozy, useful and a little bit of a treat.</p>
      <ul>
        <li><strong>Fuzzy socks or slipper socks.</strong> One size fits most, so there's no guessing.${shop('fuzzy-socks')}</li>
        <li><strong>Scented candle.</strong> Pick a warm, mild scent like vanilla or cedar over anything strong.${shop('candle')}</li>
        <li><strong>Claw clips or silk scrunchies.</strong> A small set looks nice and gets worn.${shop('claw-clips')}</li>
        <li><strong>Travel jewelry case.</strong> Handy for anyone flying home for the holidays.${shop('jewelry-case')}</li>
        <li><strong>Lip balm or hand cream set.</strong> A safe beauty gift that doesn't need a shade match.${shop('hand-cream')}</li>
        <li><strong>Cozy throw blanket.</strong> Often fits a $25 to $40 budget.${shop('throw-blanket')}</li>
        <li><strong>A book she'd pick herself.</strong> Only if you know what she reads. If not, a bookstore gift card.</li>
        <li><strong>Hot cocoa kit.</strong> Cocoa, marshmallows and a mug. Festive and easy to wrap.${shop('cocoa-kit')}</li>
      </ul>

      <h2 id="men">Secret Santa gift ideas for men</h2>
      <p>A lot of guys say they don't want anything. That usually means they want something useful they'd never buy for themselves.</p>
      <ul>
        <li><strong>Insulated tumbler or water bottle.</strong> For the gym, the car or the desk.${shop('tumbler')}</li>
        <li><strong>Hot sauce sampler.</strong> For anyone who puts sauce on everything.${shop('hot-sauce')}</li>
        <li><strong>Beanie.</strong> Black, gray or navy if you're unsure.${shop('beanie')}</li>
        <li><strong>Pocket flashlight or multi-tool.</strong> Check the office rules first, since some workplaces don't allow blades.${shop('multi-tool')}</li>
        <li><strong>Good wool socks.</strong> A small luxury most people never buy for themselves.${shop('wool-socks')}</li>
        <li><strong>A quick card game.</strong> Something you can learn in five minutes.${shop('card-game')}</li>
        <li><strong>Coffee beans from a local roaster.</strong> Ask the shop to grind them if you don't know whether he has a grinder.${shop('coffee-beans')}</li>
        <li><strong>Jerky or a snack box.</strong> It always gets eaten.${shop('jerky')}</li>
      </ul>
      ${figure(6207731, 'Close-up of hands passing a small gift tied with a ribbon')}

      <h2 id="under-25">Secret Santa gifts under $25</h2>
      <p>Most office and friend group exchanges land between $15 and $25. These usually fit, though prices change by store and season.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Gift</th><th>Good for</th><th>Why it works</th></tr></thead>
          <tbody>
            <tr><td>Mini candle set<br />${shop('candle-set')}</td><td>Anyone</td><td>Gets used up, smells nice</td></tr>
            <tr><td>Mug warmer<br />${shop('mug-warmer')}</td><td>Coffee and tea drinkers</td><td>Fixes a daily annoyance</td></tr>
            <tr><td>Fuzzy socks<br />${shop('fuzzy-socks')}</td><td>Anyone</td><td>No exact size needed</td></tr>
            <tr><td>Hot cocoa kit<br />${shop('cocoa-kit')}</td><td>Families, kids, teens</td><td>Festive and easy to share</td></tr>
            <tr><td>Snack box<br />${shop('snack-box')}</td><td>Coworkers</td><td>Easy to like, easy to finish</td></tr>
            <tr><td>Desk plant<br />${shop('desk-plant')}</td><td>Desk workers</td><td>Brightens up a gray cubicle</td></tr>
            <tr><td>Jigsaw puzzle<br />${shop('puzzle')}</td><td>Families, quiet types</td><td>Hours of use for a small price</td></tr>
            <tr><td>Beanie<br />${shop('beanie')}</td><td>Anyone somewhere cold</td><td>Worn all winter</td></tr>
          </tbody>
        </table>
      </div>
      <p>Want a shorter list? The <a href="/secret-santa">Secret Santa generator</a> page has a quick set of gifts under $25 right below the name draw.</p>

      <h2 id="anyone">Safe picks when you know nothing at all</h2>
      <p>Sometimes there are no clues. A new hire, a remote teammate, a friend of a friend. Go with one of these:</p>
      <ul>
        <li>A box of good chocolate or cookies${shop('chocolate')}</li>
        <li>A cozy blanket${shop('throw-blanket')}</li>
        <li>A candle with a light, clean scent${shop('candle')}</li>
        <li>A gift card to a big store or coffee chain, with a handwritten card</li>
      </ul>
      <p>If you go with a gift card, add something small you can hold, like a candy cane or a packet of cocoa. It feels a lot less like an afterthought.</p>

      <h2 id="avoid">Gifts to skip</h2>
      <ul>
        <li><strong>Diet or fitness gear,</strong> unless they asked. It can come across as a comment on their body.</li>
        <li><strong>Alcohol at work,</strong> unless you know they drink and your workplace is fine with it.</li>
        <li><strong>Strong perfume or cologne.</strong> Scent is personal, and some people react to it.</li>
        <li><strong>Gag gifts that punch down.</strong> Funny is fine. Funny at someone's expense isn't.</li>
        <li><strong>Food they can't eat.</strong> Check for allergies. A questionnaire is the easiest way to find out.</li>
      </ul>

      <h2 id="personal">Make a small gift feel bigger</h2>
      <p>The price matters less than you think. What people remember is the feeling that you paid attention.</p>
      <p>Write two lines in a card and mention the clue that led you to the gift: "You always have the coldest coffee in the building, so here's a fix." Wrap it properly, even if that's just a gift bag and some tissue paper. A $15 gift with a real note beats a $40 one handed over in the store bag.</p>
      <div class="tip"><strong>Running the exchange?</strong> Read <a href="/blog/how-to-do-secret-santa-at-work">how to do Secret Santa at work</a> for budget, dates and rules, or try a <a href="/blog/white-elephant-gift-exchange-rules">White Elephant exchange</a> if your group likes a bit of chaos.</div>
    `
  },
  {
    id: 8,
    slug: 'how-to-do-secret-santa-at-work',
    theme: 'santa',
    title: 'How to Do Secret Santa at Work (Rules That Keep It Fun)',
    seoTitle: 'How to Do Secret Santa at Work: Simple Rules and Steps',
    seoDescription: 'How to run Secret Santa at work: set a budget, draw names without email, share clear rules, and handle odd numbers, remote teams and no-shows.',
    keywords: 'how to do secret santa at work, secret santa rules, secret santa rules for work, how to do secret santa, secret santa odd number of people, secret santa rules for family',
    excerpt: 'Someone said "Let\'s do Secret Santa!" and now you\'re in charge. Here are the steps, a set of rules you can copy, and fixes for the usual problems.',
    category: 'Christmas',
    author: 'Vipin S.',
    date: 'Dec 05, 2026',
    readTime: '8 min read',
    image: px(14524165),
    imageAlt: 'Coworkers holding wrapped Christmas gifts in an office',
    faqs: [
      { q: 'How do you do Secret Santa at work?', a: 'Ask who wants to join, agree on one budget, pick the exchange date, then draw names with a generator so nobody gets themselves. Share a short questionnaire for gift clues and send one reminder a week before the exchange.' },
      { q: 'What is a normal Secret Santa budget for work?', a: '$15 to $25 is the most common for offices. Pick one number and repeat it in every reminder so nobody overspends.' },
      { q: 'Can you do Secret Santa with an odd number of people?', a: 'Yes. Everyone gives one gift and gets one gift, and the names form a loop, so any number from 3 up works. You only need at least three people.' },
      { q: 'How do you draw names for Secret Santa without email?', a: 'Use a generator that works on one screen. On SpinWheelHub you type the names, press Draw, and pass the device around. Each person sees only their own match, and nobody shares an email address.' },
      { q: 'Do you have to reveal who your Secret Santa was?', a: 'No. Some groups reveal at the end and others never do. Decide before the exchange day and tell everyone.' }
    ],
    cta: santaCta,
    content: `
      <p class="lead">Someone in the team chat said "We should do Secret Santa this year!" and now, somehow, you're the one running it.</p>
      <p>An office Secret Santa is easy if you make a few calls up front. Skip them and you get the classic mess: one person spends $80 while another brings a dollar-store candle, someone forgets completely, and the new hire has no clue who half the names are. Here's how to avoid all of that.</p>

      <div class="quick">
        <p class="quick-label">The quick version</p>
        <ol>
          <li>Ask who wants to join. Keep it optional.</li>
          <li>Agree on one budget, like $20.</li>
          <li>Pick the exchange date before you draw.</li>
          <li>Draw names with a <a href="/secret-santa">Secret Santa generator</a>.</li>
          <li>Share a short questionnaire so people have gift clues.</li>
          <li>Send one reminder a week before.</li>
          <li>Swap gifts, then reveal (or don't).</li>
        </ol>
      </div>

      <h2 id="steps">How to do Secret Santa at work, step by step</h2>
      <h3>1. Make it opt-in</h3>
      <p>Not everyone celebrates Christmas, and not everyone has $25 to spare in December. Post a simple message and let people say yes. Nobody should have to explain why they're sitting this one out.</p>
      <h3>2. Set one budget</h3>
      <p>Pick a number and say it clearly: "Spend about $20, please don't go over $25." A range like "$10 to $50" sounds flexible, but it leads to awkward moments when the gifts get opened side by side.</p>
      <h3>3. Pick the date first</h3>
      <p>Choose the exchange day before anyone draws a name. People shop very differently with three weeks versus three days. Avoid the last day before the holiday break, since that's when half the office is out.</p>
      <h3>4. Draw names</h3>
      <p>Slips of paper in a mug work, until someone pulls their own name. A free <a href="/secret-santa">online Secret Santa generator</a> fixes that. Ours doesn't need anyone's email. Type the names, keep partners or close teammates apart if you want, press Draw, and pass the laptop around so each person sees only their own match.</p>
      ${figure(6285164, 'Two coworkers in Santa hats swapping wrapped gifts in an office')}
      <h3>5. Collect gift clues</h3>
      <p>This step saves more stress than any other. Ask everyone to fill in a short <a href="/secret-santa-questionnaire">Secret Santa questionnaire</a>: coffee order, favorite snack, hobbies, allergies and one thing they don't want. Print a stack of blank copies for the break room, or let people fill it in on their phone and send it to the organizer.</p>
      <h3>6. Send one reminder</h3>
      <p>A week before, post a short note with the date, the budget and where gifts go. One reminder helps. Three starts to feel like nagging.</p>
      <h3>7. Swap and reveal</h3>
      <p>Some teams open gifts together over coffee, others leave them on desks first thing in the morning. Afterward you can do a big reveal where everyone guesses their Santa, or keep it secret forever. Both are fine. Just decide before the day so nobody spoils it.</p>

      <h2 id="rules">Secret Santa rules for work you can copy</h2>
      <p>Paste this into your team chat or print it out. Change the numbers to fit your group.</p>
      <div class="rules">
        <p class="rules-title">Our Secret Santa rules</p>
        <ol>
          <li>Joining is optional. No hard feelings either way.</li>
          <li>Spend about $20. Please don't go over $25.</li>
          <li>We swap gifts on [date] at [time and place].</li>
          <li>Keep your match a secret until the reveal.</li>
          <li>Keep it work-friendly. If you wouldn't open it in front of your manager, don't buy it.</li>
          <li>Check your person's questionnaire for allergies and things to avoid.</li>
          <li>Out that day? Leave your gift with [organizer].</li>
          <li>Dropping out? Tell [organizer] as soon as you can so we can redraw.</li>
        </ol>
      </div>

      <h2 id="odd-numbers">Can you do Secret Santa with an odd number of people?</h2>
      <p>Yes. This trips up a lot of people, but Secret Santa isn't done in pairs. Everyone gives one gift and gets one gift, and the names make a loop: Alex buys for Sam, Sam buys for Jordan, Jordan buys for Alex. That works with 3 people, 7 people or 41 people.</p>
      <p>The only real rule is the minimum. You need at least three. With two, each person always gets the other, so there's no secret.</p>
      <p>One catch: in a group of three, everyone can usually guess who has them. If your group is tiny, a <a href="/blog/white-elephant-gift-exchange-rules">White Elephant exchange</a> can be more fun, since nobody buys for a specific person.</p>

      <h2 id="remote">Secret Santa for remote and hybrid teams</h2>
      <p>Remote teams can still do it. A few changes help:</p>
      <ul>
        <li><strong>Ship early.</strong> Set an "order by" date about 10 days before the call.</li>
        <li><strong>Keep addresses private.</strong> The organizer collects them and sends each Santa only their match's address. Make it optional; anyone who'd rather not share can get an e-gift card instead.</li>
        <li><strong>Open gifts on camera.</strong> A 30-minute video call where everyone opens their gift is the fun part. Keep cameras optional.</li>
        <li><strong>Go digital for international teams.</strong> Shipping across borders gets slow and expensive fast.</li>
      </ul>
      <p>For the draw, the organizer can use the generator's "Show all matches" option and message each person their match privately. That means the organizer sees every match, so pick someone who isn't playing, or someone everyone trusts.</p>

      <h2 id="family">Secret Santa rules for family and friends</h2>
      <p>Family rules are looser, but two things matter more:</p>
      <ul>
        <li><strong>Keep couples apart.</strong> Partners already buy for each other. Use the "Keep people apart" option so they don't draw each other. Same for parents and young kids.</li>
        <li><strong>Set a budget teens can handle.</strong> If teenagers are joining with their own money, keep the number at a level they can manage.</li>
      </ul>
      <p>Families also tend to drop the secret part on the day and just open gifts together, which is completely fine.</p>

      <h2 id="problems">Common problems and quick fixes</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Problem</th><th>Fix</th></tr></thead>
          <tbody>
            <tr><td>Someone drops out after the draw</td><td>Redraw if it's early. If it's late, ask the person who had them to buy for the dropout's match instead.</td></tr>
            <tr><td>Someone forgets their gift</td><td>Keep one or two spare gifts, like a box of chocolates, in the organizer's desk.</td></tr>
            <tr><td>Someone drew their own name</td><td>That only happens with paper. A generator never matches someone with themselves.</td></tr>
            <tr><td>Gifts are wildly different in value</td><td>Name one clear budget and repeat it in the reminder.</td></tr>
            <tr><td>A new hire doesn't know anyone</td><td>The questionnaire fixes this. Everyone gets something to go on.</td></tr>
          </tbody>
        </table>
      </div>
      <p>Stuck on what to buy? Our list of <a href="/blog/secret-santa-gift-ideas">Secret Santa gift ideas</a> covers coworkers, women, men and gifts under $25.</p>
    `
  },
  {
    id: 9,
    slug: 'white-elephant-gift-exchange-rules',
    theme: 'santa',
    title: 'White Elephant Gift Exchange Rules: How to Play, Steal and Win',
    seoTitle: 'White Elephant Gift Exchange Rules: How to Play and Steal',
    seoDescription: 'Simple White Elephant gift exchange rules: how stealing works, how to pick the order, the three-steal freeze, fun variations and gifts people fight over.',
    keywords: 'white elephant gift exchange rules, white elephant rules, how to play white elephant, white elephant stealing rules, yankee swap rules, dirty santa rules',
    excerpt: 'Everyone brings a gift, and then the stealing starts. Here are the rules in plain steps, the stealing limits most groups use, and a few fun twists.',
    category: 'Christmas',
    author: 'Vipin S.',
    date: 'Dec 05, 2026',
    readTime: '7 min read',
    image: px(749354),
    imageAlt: 'A pile of wrapped Christmas presents with ribbons and bows',
    faqs: [
      { q: 'What are the basic rules of White Elephant?', a: 'Everyone brings one wrapped gift. Players draw numbers for the order. On your turn you either open a new gift from the pile or steal one that is already open. If your gift is stolen, you open a new one or steal a different one. The game ends when the last gift is opened.' },
      { q: 'How many times can a gift be stolen in White Elephant?', a: 'Most groups freeze a gift after three steals. Once it has been stolen the third time, it stays with that person until the end of the game.' },
      { q: 'How much should you spend on a White Elephant gift?', a: '$20 to $25 is common. Some groups go lower, around $10 to $15, or do a regift round so it costs nothing.' },
      { q: 'How many people do you need for White Elephant?', a: 'Six or more works best. You can play with fewer, but there is less stealing. With a very big group, freeze gifts after two steals to keep things moving.' },
      { q: 'What is the difference between White Elephant and Secret Santa?', a: 'In Secret Santa you buy a gift for one person you drew. In White Elephant you bring a gift for a shared pile, and players open or steal gifts in turn.' }
    ],
    cta: {
      title: 'Need to pick the order?',
      text: 'Put the number wheel on the TV and spin once for each player. No more arguing about who drew 1.',
      to: '/number-wheel',
      label: 'Open the number wheel'
    },
    content: `
      <p class="lead">White Elephant is the gift swap where the present you picked so carefully gets stolen twice, and you go home with a singing fish. It's loud, a little competitive and often the best part of the party.</p>
      <p>The rules are easy once you've played a round. Explaining them to a room full of people holding wrapped boxes is a different story. Here's everything in plain steps, with the stealing rules most groups use. Still need something to bring? Jump to the <a href="#gift-ideas">White Elephant gift picks</a>.</p>

      <div class="quick">
        <p class="quick-label">The rules in 30 seconds</p>
        <ol>
          <li>Everyone brings one wrapped gift for the pile.</li>
          <li>Draw numbers to set the order.</li>
          <li>Player 1 opens any gift from the pile.</li>
          <li>Each next player opens a new gift or steals an opened one.</li>
          <li>If yours gets stolen, open a new gift or steal a different one.</li>
          <li>A gift is frozen after its third steal.</li>
          <li>The game ends when the last gift is opened.</li>
        </ol>
      </div>

      <h2 id="vs-secret-santa">White Elephant vs Secret Santa</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th></th><th>White Elephant</th><th>Secret Santa</th></tr></thead>
          <tbody>
            <tr><td>Who you buy for</td><td>Nobody in particular</td><td>One person you drew</td></tr>
            <tr><td>Stealing</td><td>Yes, that's the point</td><td>No</td></tr>
            <tr><td>Gift style</td><td>Funny, useful or weird</td><td>Picked for that person</td></tr>
            <tr><td>Prep</td><td>Buy one gift and show up</td><td>Draw names ahead of time</td></tr>
            <tr><td>Best for</td><td>Parties and big groups</td><td>Teams, families, friend groups</td></tr>
          </tbody>
        </table>
      </div>
      <p>You might also hear it called a Yankee Swap or Dirty Santa. The rules are mostly the same.</p>

      <h2 id="what-you-need">What you need</h2>
      <ul>
        <li>One wrapped gift per player, all around the same budget. $20 to $25 is common.</li>
        <li>A way to pick the order: paper slips, or a <a href="/wheel/raffle-number-1-100">random number picker</a>.</li>
        <li>Space for everyone to sit in a circle around the pile.</li>
        <li>At least six players. Fewer works, but there's less stealing, and stealing is the fun part.</li>
      </ul>

      <h2 id="how-to-play">How to play White Elephant, step by step</h2>
      <h3>1. Pile up the gifts</h3>
      <p>Everyone wraps their gift so nobody can guess what's inside. No names on the tags. Put them all in the middle.</p>
      <h3>2. Pick the order</h3>
      <p>Each player draws a number, and the lowest goes first. If you're hosting, a <a href="/number-wheel">number wheel</a> on the TV gets a cheer with every spin and ends any argument about who really drew 1. For a big crowd, a <a href="/custom-wheel-of-names">wheel of names</a> with everyone on it works too.</p>
      <h3>3. Player 1 opens a gift</h3>
      <p>They pick any gift from the pile and open it so everyone can see.</p>
      <h3>4. Open or steal</h3>
      <p>Player 2 has a choice: open a new gift, or steal Player 1's. If they steal, Player 1 goes again and either opens a new gift or steals from someone else, just not the gift that was taken from them.</p>
      <h3>5. Keep going around</h3>
      <p>Every player takes a turn the same way. A turn ends when someone opens a new gift from the pile.</p>
      <h3>6. Player 1 gets the last move</h3>
      <p>Player 1 never got a real choice, so most groups give them one last move: keep their gift, or swap with anyone whose gift isn't frozen. Then the game is over.</p>
      ${figure(5469714, 'Two friends swapping Christmas gifts in front of a decorated tree')}

      <h2 id="stealing-rules">White Elephant stealing rules</h2>
      <p>Stealing is where a game either flies by or drags on for an hour. These are the rules most groups land on:</p>
      <ul>
        <li><strong>No instant steal-backs.</strong> If your gift gets taken, you can't grab it right back on the same turn.</li>
        <li><strong>Three steals and it's frozen.</strong> After a gift has been stolen three times, it stays with its third owner. This stops one hot gift from going around all night.</li>
        <li><strong>Keep opened gifts in view.</strong> Everyone should be able to see what's up for grabs.</li>
        <li><strong>Optional: a cap per turn.</strong> Some groups allow only a set number of steals in one turn so the chain can't go on forever.</li>
      </ul>
      <div class="tip"><strong>Big group?</strong> With 20 or more people, freeze gifts after two steals to keep the game under an hour.</div>

      <h2 id="variations">Fun White Elephant variations</h2>
      <h3>The dice game</h3>
      <p>Everyone grabs a gift, then players take turns rolling a die. Give each number an action, like 1 means swap with the person on your left and 6 means steal from anyone. Set a timer, and when it runs out, you keep what you're holding. No dice in the house? Use our <a href="/wheel/dice-roll">dice roller</a>.</p>
      <h3>Left-right story</h3>
      <p>The host reads a short story packed with the words "left" and "right". Every time you hear one, pass your gift that way. Whatever's in your hands at the end is yours.</p>
      <h3>Theme night</h3>
      <p>Pick a theme: something cozy, something red, something under $10. It makes shopping easier and the pile more fun to look at.</p>
      <h3>Regift round</h3>
      <p>Everyone brings something they got and never used. It's free, it keeps stuff out of the trash, and it's often the funniest version.</p>

      <h2 id="gift-ideas">White Elephant gifts people fight over</h2>
      <p>The best gifts are useful enough to want and silly enough to laugh about. Pick one from either group, and check your budget on Amazon before you buy.</p>
      <h3>Useful gifts that get stolen</h3>
      ${giftCards([
        { key: 'heated-blanket', emoji: '🔥', name: 'Heated throw blanket', note: 'Open this one and watch the whole room sit up.' },
        { key: 'waffle-maker', emoji: '🧇', name: 'Mini waffle maker', note: 'Small, cute and weirdly hard to give up.' },
        { key: 'neck-massager', emoji: '💆', name: 'Neck massager', note: 'Everyone with a desk job wants it.' },
        { key: 'tumbler', emoji: '🥤', name: 'Insulated tumbler', note: 'A safe pick for office parties.' },
        { key: 'sunset-lamp', emoji: '🌅', name: 'Sunset lamp', note: 'Teens and twenty-somethings will fight for it.' },
        { key: 'hot-sauce', emoji: '🌶️', name: 'Hot sauce set', note: 'Great for the friend who calls everything mild.' }
      ])}
      <h3>Funny White Elephant gifts</h3>
      ${giftCards([
        { key: 'burrito-blanket', emoji: '🌯', name: 'Burrito blanket', note: 'Someone will wear it for the rest of the night.' },
        { key: 'singing-fish', emoji: '🐟', name: 'Singing fish', note: 'The classic. Loud, silly and impossible to ignore.' },
        { key: 'toilet-golf', emoji: '⛳', name: 'Toilet golf set', note: 'Bathroom humor that still passes at most parties.' },
        { key: 'desk-punching-bag', emoji: '🥊', name: 'Desktop punching bag', note: 'For after the meeting that should have been an email.' },
        { key: 'desk-vacuum', emoji: '🧹', name: 'Mini desk vacuum', note: 'Looks like a joke, gets used every week.' },
        { key: 'party-game', emoji: '🃏', name: 'Party card game', note: 'Can be opened and played the same night.' }
      ])}
      <p>A pile of only jokes gets old fast, so mix in a few useful ones. Most ideas in our <a href="/blog/secret-santa-gift-ideas">Secret Santa gift ideas</a> list work here too.</p>

      <h2 id="virtual">Virtual White Elephant</h2>
      <p>For remote groups, everyone buys a gift and the host shows a photo of each one on screen. Players "open" by picking a mystery number and "steal" by naming a photo. At the end, each person ships their gift to whoever won it. Set the budget a little lower to leave room for shipping.</p>

      <h2 id="printable">Printable White Elephant rules</h2>
      <div class="rules">
        <p class="rules-title">White Elephant rules</p>
        <ol>
          <li>Bring one wrapped gift worth about $[amount].</li>
          <li>Draw a number. Lowest number goes first.</li>
          <li>On your turn, open a new gift or steal an opened one.</li>
          <li>If your gift is stolen, open a new gift or steal a different one.</li>
          <li>No stealing back the gift that was just taken from you.</li>
          <li>A gift is frozen after its third steal.</li>
          <li>Player 1 gets one final swap at the end.</li>
          <li>It's just a gift. Have fun.</li>
        </ol>
      </div>
      <p>Rather have every gift go to a specific person? Run a regular Secret Santa instead. Here's <a href="/blog/how-to-do-secret-santa-at-work">how to do Secret Santa at work</a>.</p>
    `
  }
];
