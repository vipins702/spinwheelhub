import { santaPosts } from './santaPosts';

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML string
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  keywords: string;
  seoTitle: string;
  seoDescription: string;
  relatedWheelTitle?: string;
  relatedWheelOptions?: string[];
  // Christmas posts use the dark Secret Santa design and carry their own FAQ and call to action
  theme?: 'santa';
  imageAlt?: string;
  updated?: string;
  faqs?: { q: string; a: string }[];
  cta?: { title: string; text: string; to: string; label: string };
}

const photo = (id: number, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// A captioned photo inside an article
const figure = (id: number, alt: string, caption: string) =>
  `<figure><img src="${photo(id, 900)}" alt="${alt}" loading="lazy" width="900" height="600" /><figcaption>${caption}</figcaption></figure>`;

const guide = { author: 'Vipin S.', updated: 'Dec 22, 2026' };

export const blogPosts: BlogPost[] = [
  ...santaPosts,
  {
    ...guide,
    id: 1,
    slug: "ultimate-name-finder-guide",
    title: "How to Pick a Random Name Fairly (Name Picker Guide)",
    seoTitle: "Spin Wheel Name Picker: How to Pick a Random Name | SpinWheelHub",
    seoDescription: "Learn how to pick a random name fairly with a spin wheel name picker: set up your list, avoid repeat winners and show the draw so nobody argues.",
    keywords: "spin wheel name picker, random name wheel spin, spin the wheel names, how to pick a random name, spin wheel name generator",
    excerpt: "Who goes first? Who wins? A simple guide to picking a name from a list so that everyone agrees it was fair.",
    category: "Guides",
    date: "Jan 28, 2024",
    readTime: "5 min read",
    image: photo(5253859),
    imageAlt: "Two friends laughing while looking at a phone together",
    cta: { title: "Pick a name now", text: "Paste your list and spin. No account needed.", to: "/wheel-of-names", label: "Open the name picker" },
    content: `
<p>Picking one name from a list sounds easy. Then someone says you chose your best friend on purpose. A random name picker solves this: everyone can see the list, everyone can see the spin, and nobody has to take the blame for the result.</p>
<p>This guide shows you how to do it properly, whether you have five names or two hundred.</p>

<h2>What is a spin wheel name picker?</h2>
<p>It is a wheel with one slice for each name. You press spin, the wheel turns, and the pointer lands on one person. Because every slice is the same size, every name has the same chance.</p>
<p>Our <a href="/wheel-of-names">random name picker</a> uses the random number generator built into your browser to choose the result. It is fine for classrooms, games, raffles among friends and office draws. It is not certified for regulated lotteries or large cash contests.</p>

<h2>How to pick a random name in four steps</h2>
<h3>1. Make a clean list</h3>
<p>Write one name per line. Check for doubles, because a name that appears twice gets two slices and twice the chance. If two people share a first name, add a last initial, such as Sam K and Sam R.</p>
<h3>2. Paste it into the picker</h3>
<p>Copy the list from a spreadsheet, a chat or a sign-up form and paste it in. You do not have to type each name one by one.</p>
<h3>3. Decide about repeats before you spin</h3>
<p>If each person should win only once, turn on "remove after picked". If the same person can be chosen again, leave it off. Tell the group which rule you are using before the first spin, not after.</p>
<h3>4. Spin where people can see it</h3>
<p>Use Fullscreen on a projector, or share your screen on a video call. A draw that happens in public rarely gets questioned.</p>
${figure(27639883, "Many small paper strips scattered on the ground", "The old way: paper slips. They work, but they are slow to make and easy to lose.")}

<h2>Name wheel or names in a hat?</h2>
<p>Both are fair if you use them carefully. Paper slips need cutting, folding and mixing, and slips folded differently can be easier to grab. A digital wheel takes seconds, works for people who are not in the room and lets you reuse the list next week.</p>
<p>Paper still has its charm at a party where children want to pull the slip themselves. For everything else, a wheel is quicker.</p>

<h2>Tips for large lists</h2>
<ul>
<li><strong>Over 50 names:</strong> the slices get thin and names are hard to read. The winner is still shown clearly after the spin, so say this out loud before you start.</li>
<li><strong>Several winners:</strong> turn on remove after picked and spin once for each prize. Draw the smallest prize first to keep people watching.</li>
<li><strong>Online entries:</strong> export them as a list, then remove anyone who broke the rules before the draw.</li>
<li><strong>Same list every week:</strong> save it, so you do not rebuild it each time.</li>
</ul>

<h2>Where people use name pickers</h2>
<p><strong>Classrooms.</strong> Calling on students at random means the quiet ones get a turn too. There is a <a href="/class-spinner">class spinner</a> made for this, and more ideas in our post on <a href="/blog/creative-classroom-name-pickers">name pickers for teachers</a>.</p>
<p><strong>Teams.</strong> If you need groups rather than one person, the <a href="/team-generator">random team generator</a> splits the whole list at once.</p>
<p><strong>Giveaways.</strong> See <a href="/blog/host-viral-giveaway-spin-wheel">how to run a giveaway draw</a> before you announce a prize.</p>
<p><strong>Baby names.</strong> When two parents cannot agree, the <a href="/baby-name-wheel">baby name wheel</a> can at least start the conversation.</p>

<h2>Common mistakes</h2>
<p>The most common one is spinning again because someone did not like the result. Once you do that, the draw is no longer random: it is your choice with extra steps. Agree that the first spin counts.</p>
<p>The second is forgetting about people who are absent. Decide whether their names stay on the list or come off before you spin.</p>
<p>The third is putting private details on a shared screen. First names are enough. Leave out email addresses and phone numbers.</p>

<h2>What to say before the draw</h2>
<p>A short announcement prevents most complaints. Try something like this: "Everyone on the list has one slice. The first spin counts. If your name comes up, you come off the wheel for the next round." It takes ten seconds, and it means nobody can change the rules once they know who won.</p>
<p>If the draw decides something people care about, such as the last concert ticket or the worst shift, ask one person to check the list on screen first. A second pair of eyes catches the name that was left off, and that is far easier to fix before the spin than after it.</p>
<h2>A worked example: a team of twelve</h2>
<p>Say an office of twelve needs one person to take notes each Monday. Type the twelve first names into the picker and turn on remove after picked. On the first Monday, everyone has a 1 in 12 chance. The winner comes off, so on the second Monday the other eleven each have 1 in 11. After twelve Mondays, every person has taken notes exactly once, and nobody knew the order in advance.</p>
<p>When the last name is used, load the saved list again and start a new round. If someone joins halfway through, add them to the current round. If someone leaves, take their name off. Keep the list somewhere the team can see it, so changes are never a surprise.</p>

<h2>Picking from a spreadsheet or sign-up form</h2>
<p>Most lists already exist somewhere. In a spreadsheet, select the single column with the names, copy it and paste it into the picker. Each cell becomes its own line. Before you do that, sort the column: doubles end up next to each other and are easy to delete.</p>
<p>If the form collected full names and email addresses, copy only the name column. For two people with identical names, add a short label such as the department or a ticket number.</p>
`,
    faqs: [
      { q: "Is a random name picker really fair?", a: "Yes, as long as each person appears once. Every slice is the same size and the result is chosen at random by your browser." },
      { q: "How many names can I add?", a: "Long lists work, but labels get small after about 50 names. The winner is still shown clearly when the wheel stops." },
      { q: "Can I remove a name after it wins?", a: "Yes. Turn on remove after picked before you spin." }
    ]
  },
  {
    ...guide,
    id: 2,
    slug: "creative-classroom-name-pickers",
    title: "5 Ways Teachers Use a Random Name Picker in Class",
    seoTitle: "Classroom Name Picker: 5 Fair Ways to Use It | SpinWheelHub",
    seoDescription: "Five practical ways to use a random name picker in class: calling on students, groups, jobs, reading turns and rewards, without putting anyone on the spot.",
    keywords: "classroom name picker, random student picker, name picker for teachers, class spinner",
    excerpt: "Practical ways to call on students fairly, plus how to keep it kind for the shy ones.",
    category: "Classroom",
    date: "Jan 25, 2024",
    readTime: "5 min read",
    image: photo(5212345),
    imageAlt: "Teacher at a blackboard while a student raises a hand",
    cta: { title: "Try it with your class", text: "Your list stays saved in your browser.", to: "/class-spinner", label: "Open the class spinner" },
    content: `
<p>In most classes, the same four hands go up. The others learn that if they wait long enough, someone else will answer. A random name picker changes that quietly: anyone could be next, and it is clearly not personal.</p>
<p>Here are five ways to use one, with the small details that make each of them work.</p>

<h2>Set it up once</h2>
<p>Open the <a href="/class-spinner">class spinner</a> and paste your class list, one student per line. The list stays saved in that browser, so tomorrow you just open the page and spin. Use first names or initials if the screen is visible to visitors.</p>
<p>If you teach several classes, save each list as a file and import the one you need.</p>

<h2>1. Call on students without picking favorites</h2>
<p>Ask the question first, give everyone ten seconds to think, and only then spin. This order matters. If you spin first, one student thinks and the rest switch off.</p>
<p>With "remove after picked" turned on, everybody gets a turn before anyone gets a second one.</p>
${figure(8423046, "Students at their desks raising their hands", "Spin after the thinking time, so every student has an answer ready.")}

<h2>2. Choose classroom jobs</h2>
<p>Line leader, board cleaner, paper monitor: children care a lot about who gets these. Spin on Monday for the week. When a student asks why they were not chosen, you can show that the wheel decides and that their name is still waiting.</p>

<h2>3. Decide reading turns</h2>
<p>For reading aloud, spin for each paragraph. Students follow along because they might be next. Keep the turns short so a nervous reader is not stuck for a whole page.</p>

<h2>4. Make groups in one go</h2>
<p>Choosing your own groups leaves somebody out every time. Use the <a href="/team-generator">team generator</a> to split the class at random and show the result on screen. If two students really should not work together, swap one before the activity starts and move on.</p>

<h2>5. Give small rewards</h2>
<p>At the end of a good day, spin a <a href="/wheel/prize-wheel">prize wheel</a> with things that cost nothing: choose the closing song, sit by the window, line up first. Spin the name wheel for who, and the prize wheel for what.</p>

<h2>Keeping it kind</h2>
<p>Random calling can feel scary. A few habits help a lot.</p>
<ul>
<li><strong>Allow a pass.</strong> A student can say "come back to me" and answer after a classmate.</li>
<li><strong>Offer phone a friend.</strong> The chosen student may ask one person for help, then repeat the answer in their own words.</li>
<li><strong>Praise the attempt.</strong> "Good start, who can add to that?" keeps a wrong answer from feeling like failure.</li>
<li><strong>Talk to anxious students privately.</strong> Tell them the question in advance, or let them share with a partner first.</li>
</ul>

<h2>A sample five minute warm up</h2>
<p>Put the <a href="/wheel/random-question">random question wheel</a> on screen and spin it for a topic. Give a minute to think. Then spin the name wheel three times and hear three answers. It settles the room, gets voices going and takes less time than taking the register twice.</p>
<p>For more activities, read <a href="/blog/student-engagement-activities">10 classroom activities with a spin wheel</a>.</p>

<h2>Questions students ask</h2>
<p><strong>"Why me again?"</strong> If remove after picked is off, repeats are normal. Turn it on if the class finds that unfair.</p>
<p><strong>"Can I spin it?"</strong> Letting the last speaker press the button gives them a small reward for answering, and it shows the teacher is not steering the result.</p>
<p><strong>"Is it rigged?"</strong> Show them the list. Every name has one slice of the same size. It is also a nice way into a short lesson on <a href="/blog/spin-the-wheel-probability">probability</a>.</p>

<h2>When not to use the wheel</h2>
<p>Do not use it for anything that could embarrass someone, such as sharing marks or personal stories. Ask for volunteers for those. The wheel is for low stakes turns, where being chosen is no big deal. If a student's learning plan says they should not be called on without warning, leave their name off the list and include them another way.</p>

<h2>Start small</h2>
<p>You do not need to change your whole lesson. Pick one routine, such as the closing question of the day, and use the wheel only for that for a week. Students get used to it quickly when it appears at the same time each day. After a week, ask them what felt fair and what did not, and adjust your rules together. Children tend to accept a system they helped to shape.</p>
<h2>Using it on different kinds of screen</h2>
<p>On a projector or smartboard, press Fullscreen so the names can be read from the back row. On a video lesson, share the browser tab rather than your whole desktop, so private messages and files stay private. Without any screen for the class, you can still spin on your own laptop or phone and simply read out the name. Students trust it more when they can see it, so show the wheel when you can.</p>

<h2>Common problems and easy fixes</h2>
<p><strong>The wheel takes too long.</strong> A long spin is exciting once and slow the tenth time. Open Settings and shorten the spin time for quick question rounds.</p>
<p><strong>The class gets noisy during the spin.</strong> Set one rule: thinking faces while the wheel turns, voices off until the name is read.</p>
<p><strong>A student is upset about being picked.</strong> Offer the pass or partner option straight away and move on without comment. Talk with them later and agree on a plan.</p>
<p><strong>The list is out of date.</strong> When a student joins or leaves, edit the list the same day. Nothing damages trust faster than the wheel calling someone who moved away, or never calling the new classmate.</p>
`,
    faqs: [
      { q: "Do students need accounts?", a: "No. Only the teacher's screen is used and nobody signs up." },
      { q: "Is the class list sent anywhere?", a: "The class spinner keeps the list in your own browser. Press Clear to delete it, especially on a shared computer." },
      { q: "Should absent students stay on the list?", a: "Remove them for the day, or simply spin again and say why." }
    ]
  },
  {
    ...guide,
    id: 3,
    slug: "host-viral-giveaway-spin-wheel",
    title: "How to Run a Giveaway or Raffle Draw with a Spin Wheel",
    seoTitle: "Spin the Wheel Raffle: How to Run a Fair Giveaway | SpinWheelHub",
    seoDescription: "Run a raffle or giveaway draw with a spin wheel: write clear rules, collect entries, remove duplicates, draw on camera and announce the winner properly.",
    keywords: "spin the wheel raffle, giveaway wheel, raffle draw online, how to run a giveaway",
    excerpt: "Rules, entries, the live draw and what to do after. A checklist for a giveaway nobody can complain about.",
    category: "Giveaways",
    date: "Jan 20, 2024",
    readTime: "5 min read",
    image: photo(7480538),
    imageAlt: "Woman recording a live video with a phone and ring light",
    cta: { title: "Ready to draw?", text: "Paste your entries, one per line.", to: "/giveaway", label: "Open the giveaway picker" },
    content: `
<p>A giveaway can bring new people to your stream, shop or club. It can also go wrong quickly if the rules are vague or the draw happens out of sight. The fix is simple: decide everything before you announce it, and draw where people can watch.</p>

<h2>Before you announce: write the rules</h2>
<p>A short post is enough for a small draw. It should answer these questions.</p>
<ul>
<li>What is the prize, exactly?</li>
<li>Who can enter? Include age and country.</li>
<li>How do you enter, and how many times?</li>
<li>When do entries close, with a time zone?</li>
<li>When and where is the draw?</li>
<li>How will you contact the winner, and how long do they have to reply?</li>
</ul>
<p>Laws about contests differ by country and state. In the United States, a giveaway should not require a purchase to enter, or it may be treated as an illegal lottery. For a valuable prize, check the rules where you live or ask a professional.</p>

<h2>Choose a prize your people want</h2>
<p>A generic prize attracts people who only want free things and leave straight after. A prize connected to what you do, such as a product from your shop or a game your viewers play, brings people who are likely to stay. Small and relevant usually beats big and random.</p>

<h2>Collect and clean the entries</h2>
<p>Gather names or usernames into one list, one per line. Then clean it: remove duplicates if the rule is one entry each, remove accounts that broke the rules, and remove yourself and your moderators. Save a copy of the final list. If anyone asks later, you can show who was in.</p>

<h2>Draw on camera</h2>
<p>Share your screen, show the list, then draw. For a number raffle, the <a href="/wheel/raffle-number-1-100">raffle wheel from 1 to 100</a> matches a ticket stub to a winner. For names, use the <a href="/giveaway">giveaway picker</a> or the <a href="/wheel-of-names">name picker wheel</a>.</p>
<p>Say the rule out loud before you press spin: "First spin wins. If they do not reply within 48 hours, I draw again." Then stick to it.</p>
${figure(264985, "Wrapped gift boxes with ribbons", "Show the real prize on screen. People trust a draw more when they can see what is at stake.")}

<h2>After the draw</h2>
<p>Contact the winner the way you said you would. Watch out for copycat accounts that message people claiming to have won on your behalf, and remind your audience that you will never ask a winner to pay a fee.</p>
<p>Post the result, send the prize quickly and say thank you to everyone who entered. That last part is what brings people back next time.</p>

<h2>Keeping people watching</h2>
<p>If you have several prizes, draw the smallest first and the best one last. Chat with viewers between spins. A spin takes a few seconds, so the moment of waiting does the work for you, with no tricks needed.</p>
<p>If you sell nothing and only want a fun party game, a <a href="/wheel/prize-wheel">prize wheel</a> where every guest wins something is even easier.</p>

<h2>Mistakes that cause complaints</h2>
<ul>
<li>Extending the deadline at the last minute.</li>
<li>Drawing off camera and only posting the name.</li>
<li>Spinning again because the winner was not who you hoped for.</li>
<li>Asking entrants to share private details in public comments.</li>
<li>Forgetting the platform's own promotion rules.</li>
</ul>
<p>Running the draw on Instagram? Read the <a href="/blog/instagram-giveaway-picker-guide">Instagram giveaway guide</a> for the extra points that apply there.</p>

<h2>A simple timeline</h2>
<p>A one week giveaway is long enough for people to hear about it and short enough that they remember entering. Announce on day one with the rules pinned. Post one reminder in the middle of the week and another a few hours before entries close. Clean the list that evening and draw the next day at the time you promised. Give the winner 48 hours to reply, and ship the prize within a week of hearing back.</p>
<p>After it ends, note what happened: how many entered, how many watched the draw and how many are still around a month later. Those numbers tell you whether the next giveaway is worth the prize money.</p>
<h2>Number tickets or names?</h2>
<p>For an event in a room, such as a school fair or a club night, numbered tickets are easiest. Each person keeps one half of the ticket and you draw a number. Set the wheel to the range you actually sold, so the pointer cannot land on a ticket that nobody holds. The <a href="/number-wheel">number wheel</a> lets you pick from your own range.</p>
<p>For online entries, names or usernames are better, because people can see themselves in the list.</p>

<h2>A script for the live draw</h2>
<p>Nerves make people ramble, so keep a few lines ready. "Thanks for coming. The prize is the headset you can see here. Entries closed at eight, and there are 46 of them. Here is the list. I will spin once, and the person it lands on has two days to reply." Then spin, read the name clearly, congratulate them and say what happens next. The whole thing takes under two minutes and leaves no room for confusion.</p>

<h2>If something goes wrong</h2>
<p>If your stream drops or the page reloads before a result shows, say so openly and start the draw again with the same saved list. If a result did appear, it stands, even if the video froze afterwards. Recording your screen on your own computer gives you proof either way.</p>
`,
    faqs: [
      { q: "Can I charge for raffle tickets?", a: "Paid raffles are regulated or banned in many places. Check your local law before selling any ticket." },
      { q: "What if the winner does not answer?", a: "Follow the deadline written in your rules, then draw again and say so publicly." },
      { q: "Should I allow more than one entry per person?", a: "You can, but state it clearly. One entry each is the easiest rule to explain." }
    ]
  },
  {
    ...guide,
    id: 4,
    slug: "instagram-giveaway-picker-guide",
    title: "How to Run an Instagram Giveaway and Pick a Winner",
    seoTitle: "Instagram Giveaway Picker: Rules and Fair Draw | SpinWheelHub",
    seoDescription: "Plan an Instagram giveaway step by step: the post, the rules Instagram expects, collecting comments, picking a random winner and avoiding scams.",
    keywords: "instagram giveaway picker, instagram contest wheel, pick a winner from comments",
    excerpt: "From the first post to the winner's message, with the platform rules people often miss.",
    category: "Giveaways",
    date: "Feb 01, 2024",
    readTime: "5 min read",
    image: photo(174938),
    imageAlt: "Hand holding a phone showing the Instagram login screen",
    cta: { title: "Draw your winner", text: "Paste the usernames and spin.", to: "/wheel-of-names", label: "Open the name picker" },
    content: `
<p>Instagram giveaways are popular because entering takes a few seconds. That also means hundreds of comments can arrive, and you need a clear way to choose one. This guide covers the planning, the rules and the draw.</p>

<h2>Decide the goal first</h2>
<p>Do you want more followers, more comments, or for people to try your product? Choose one. A post that asks people to follow, like, comment, tag three friends, share to stories and visit a website gets fewer real entries than a post with one or two easy steps.</p>

<h2>Rules Instagram expects</h2>
<p>Instagram's promotion guidelines make you responsible for running the contest legally. Before posting, check the current version on Instagram's help pages. In short, your rules should:</p>
<ul>
<li>State the terms and who is eligible.</li>
<li>Say that Instagram does not sponsor, run or endorse the giveaway.</li>
<li>Have each entrant release Instagram from responsibility.</li>
<li>Never ask people to tag themselves in photos they are not in.</li>
</ul>
<p>Your local contest laws apply too. Requiring a purchase to enter is a problem in many places.</p>

<h2>Write the giveaway post</h2>
<p>Use a clear photo of the prize. Put the important facts in the first two lines of the caption: what people can win, how to enter and when it ends. Put the longer rules underneath.</p>
<p>An example: "Win our blue ceramic mug set. To enter, follow us and comment with your favorite morning drink. One entry per person. Ends Friday 8 pm Eastern. US residents 18 and over. Not sponsored by Instagram."</p>
${figure(8733486, "Two friends smiling while checking a phone outdoors", "Easy entries get shared between friends. Complicated ones get skipped.")}

<h2>Collect the entries</h2>
<p>When the deadline passes, copy the usernames of people who entered correctly into a list, one per line. For a small giveaway you can do this by hand in a few minutes. Remove duplicates if the rule is one entry each, and remove obvious bot accounts.</p>
<p>Comment export tools exist, but be careful with any that ask for your Instagram password. Do not give your login to a site you do not trust.</p>

<h2>Pick the winner in public</h2>
<p>Paste the list into the <a href="/wheel-of-names">random name picker</a>, record your screen and spin once. Post the recording to your stories. People can see that their name was in the list and that the result was not chosen by you. Our <a href="/blog/ultimate-name-finder-guide">name picker guide</a> explains how to set up a clean list.</p>

<h2>Message the winner safely</h2>
<p>Scammers often copy giveaway accounts within hours and message entrants asking for card details. Warn people in your post: you will contact the winner only from your main account, and you will never ask for payment or passwords.</p>
<p>Give the winner a deadline to reply, such as 48 hours, and draw again if it passes.</p>

<h2>After it ends</h2>
<p>Announce that the giveaway is closed, thank everyone and show the winner receiving the prize if they are happy for you to share it. Then check what happened: did the new followers stay, and did anyone buy or come back? That tells you whether to run another one and what prize to choose.</p>

<h2>Quick checklist</h2>
<ul>
<li>One clear goal and one or two entry steps.</li>
<li>Rules in the caption, including the Instagram statement.</li>
<li>End date with a time zone.</li>
<li>Clean list saved before the draw.</li>
<li>Recorded spin, then a private message from your real account.</li>
</ul>
<p>For live draws on any platform, see <a href="/blog/host-viral-giveaway-spin-wheel">how to run a giveaway draw with a spin wheel</a>.</p>

<h2>How long should it run?</h2>
<p>Three to seven days suits most small accounts. A single day is easy to miss if followers do not open the app that day, and a month lets people forget they entered. Choose an end time when you are free, because someone will ask a question in the final hour and you will want to answer it.</p>

<h2>Handling awkward cases</h2>
<p>If the winner does not meet your rules, for example they live outside the allowed country, say so politely and draw again from the same list with their name removed. If someone complains that they were left out, check your saved list. When the mistake is yours, admit it. A second small prize costs less than a comment thread about an unfair draw.</p>
<h2>Choose a prize that brings the right followers</h2>
<p>The prize decides who enters. Cash or a phone will attract thousands of people who enter every contest they find and unfollow the next week. Something made or sold by you attracts people who are curious about what you do. A baker might give away a box of cookies for local pickup. A music teacher might give one free lesson. Smaller numbers are fine if they are the right people.</p>

<h2>Partnering with another account</h2>
<p>Two small accounts can share one giveaway so that each reaches a new audience. Agree in writing who buys the prize, who collects the entries, who draws and who ships. Put the same rules on both posts. Ask people to follow both only if both accounts actually want that audience, and tell the winner which account will message them.</p>

<h2>Common mistakes</h2>
<p>Changing the rules after the post is live is the biggest one. If you must fix an error, add a clear note and keep the change fair to people who already entered. Other common slips are forgetting the time zone, choosing a winner before checking eligibility and leaving the announcement so late that followers think the giveaway was fake.</p>
`,
    faqs: [
      { q: "Can I ask people to tag friends?", a: "Asking people to tag friends in comments is common, but never ask them to tag people in photos those people are not in, and check Instagram's current rules." },
      { q: "Is there a fee to use the name picker?", a: "No. It is free and needs no login to your Instagram account." },
      { q: "Can one person enter many times?", a: "Only if your rules say so. One entry per person is easier to manage and feels fairer." }
    ]
  },
  {
    ...guide,
    id: 5,
    slug: "decision-fatigue-cure",
    title: "Decision Fatigue: Why Choosing Dinner Feels So Hard",
    seoTitle: "Decision Fatigue and What to Eat: Easy Fixes | SpinWheelHub",
    seoDescription: "Why small choices feel hard at the end of the day, and simple ways to make them quicker: fewer options, house rules and a decision wheel.",
    keywords: "decision fatigue, cannot decide what to eat, spin wheel decision maker, choice wheel",
    excerpt: "\"What do you want to eat?\" \"I don't mind.\" Here is a way out of that loop.",
    category: "Everyday life",
    date: "Feb 02, 2024",
    readTime: "5 min read",
    image: photo(1224789),
    imageAlt: "Woman reading a menu closely in a cafe",
    cta: { title: "Let the wheel pick dinner", text: "Spin the sample meals or add your own.", to: "/wheel/what-for-dinner", label: "Open the dinner wheel" },
    content: `
<p>It is seven in the evening. You are hungry. Someone asks what you want to eat, and your mind goes blank. You scroll a delivery app for twenty minutes and end up with the same thing as last week.</p>
<p>Many people call this decision fatigue: the feeling that choosing gets harder after a long day of choosing.</p>

<h2>What is going on?</h2>
<p>Researchers have studied whether self control and choice run down like a battery. The evidence is mixed, and some well known findings have not held up well when repeated. So it is better not to treat it as a law of nature.</p>
<p>What most of us can see for ourselves is simpler. When we are tired and hungry, we have less patience. A long list of options takes effort to compare. And when a choice hardly matters, there is no clear winner to find, so we keep looking.</p>

<h2>Signs you are stuck</h2>
<ul>
<li>You answer "I don't mind" but reject every suggestion.</li>
<li>You reread the same menu.</li>
<li>You put off a two minute choice for half an hour.</li>
<li>You feel irritated by a harmless question.</li>
</ul>

<h2>Fix 1: cut the list first</h2>
<p>Do not ask "what should we eat?". Ask "soup, tacos or pasta?". Three options are much easier to compare than every food in the world. If two people are choosing, one names three and the other removes one. Then you are down to two.</p>

<h2>Fix 2: decide once, then repeat</h2>
<p>Make a house rule and stop discussing it. Friday is pizza. Monday is whatever is left in the fridge. A repeated plan removes the choice completely, which is the biggest saving of all.</p>
${figure(5990698, "Family eating together around a large dining table", "A small plan for the week means less debate at the table.")}

<h2>Fix 3: let chance break the tie</h2>
<p>When every option is fine, any option will do. That is the right moment for a <a href="/wheel/decision-wheel">decision wheel</a>. Add the choices that are all acceptable, spin once and go.</p>
<p>For food, there is a ready made <a href="/wheel/what-for-dinner">dinner wheel</a>, a <a href="/wheel/what-for-lunch">lunch wheel</a> and a <a href="/wheel/fast-food">fast food wheel</a>. If the argument is about money instead, the <a href="/wheel/who-pays-dinner">who pays wheel</a> handles that.</p>
<p>There is a bonus. If the wheel lands on sushi and you feel disappointed, you have just found out that you did want something else. Choose that and enjoy it.</p>

<h2>Fix 4: set a time limit</h2>
<p>Give yourself two minutes. When the time is up, take the best option you have. For small choices, a quick decent answer is worth more than a perfect one that arrives after everyone is grumpy.</p>

<h2>What not to leave to a wheel</h2>
<p>Health, money, relationships and work decisions deserve real thought. A random result is only useful when you could live happily with every slice. If you keep struggling to make everyday decisions and it is affecting your life, or you feel low or anxious much of the time, speak to a doctor or a counselor.</p>

<h2>Try this tonight</h2>
<p>Write down seven dinners your household likes. Put them on a wheel. Spin once for tonight and leave the other six for the rest of the week. You will have done a week of deciding in about three minutes, and you can write the shopping list at the same time.</p>
<p>Looking for something to do after dinner? The <a href="/wheel/weekend-activity">activity wheel</a> and the <a href="/wheel/couple-activity">date night wheel</a> work the same way.</p>

<h2>Making a choice with other people</h2>
<p>Group decisions stall because nobody wants to be the one who was wrong. Give each person one suggestion and one veto. Collect the suggestions, apply the vetoes, and spin whatever is left. Everybody has had a say, and the final pick belongs to nobody, so there is nothing to argue about on the way there.</p>

<h2>Where else it helps</h2>
<p>The same trick works for the order of weekend errands, which film to start, which chore to tackle first and which book to read next. For housework, the <a href="/wheel/chore-wheel">chore wheel</a> stops the usual argument about whose turn it is. For films, there is a <a href="/wheel/random-movie">movie wheel</a>. Keep the lists short and only include options you would be glad to get. If you notice yourself removing the same entry every time, take it off for good.</p>
<h2>Shrink the number of daily choices</h2>
<p>Some choices can simply be removed. Keep a short list of five meals you can always cook from what is in the cupboard. Put your keys in the same place. Lay out clothes the night before if mornings are rushed. Buy the same basics each week and spend your attention on the one new thing.</p>
<p>None of this needs an app or a system with a name. The aim is just to stop answering the same question again and again.</p>

<h2>Eat first, decide later</h2>
<p>Hunger makes every option look wrong. If an important talk or a big purchase can wait until after a meal and a short break, let it wait. For dinner itself, try to choose earlier in the day, when you are not yet hungry. A thirty second decision at lunch can save a long argument at seven.</p>

<h2>Helping children choose</h2>
<p>Children also freeze when offered too much. "What do you want for breakfast?" can start a long negotiation. "Toast or cereal?" usually gets an answer. For jobs and turns, a visible wheel helps because the child can see that the adult did not pick on them. It also teaches a useful lesson: not every choice goes your way, and another turn will come.</p>
`,
    faqs: [
      { q: "Is decision fatigue scientifically proven?", a: "The research is mixed. The feeling of finding choices harder when tired is common, but the idea of a fixed willpower supply is debated." },
      { q: "What is the quickest way to choose what to eat?", a: "Narrow it to three options, remove one, and spin or flip for the last two." },
      { q: "Can I add my own meals to the wheel?", a: "Yes. Use Manual Entry on any wheel page." }
    ]
  },
  {
    ...guide,
    id: 6,
    slug: "student-engagement-activities",
    title: "10 Classroom Activities You Can Run with a Spin Wheel",
    seoTitle: "10 Spin the Wheel Classroom Activities | SpinWheelHub",
    seoDescription: "Ten quick spin the wheel activities for class: warm ups, vocabulary, maths practice, speaking games and brain breaks, with steps for each one.",
    keywords: "spin the wheel classroom, classroom activities, student engagement ideas, spin wheel games for class",
    excerpt: "Quick warm ups, review games and brain breaks that need nothing but a screen.",
    category: "Classroom",
    date: "Feb 03, 2024",
    readTime: "6 min read",
    image: photo(12716111),
    imageAlt: "Students raising their hands during a lesson",
    cta: { title: "Make your own class wheel", text: "Add questions, words or tasks and spin.", to: "/custom-wheel-of-names", label: "Create a wheel" },
    content: `
<p>A spin wheel adds a little suspense to ordinary practice. Students watch it slow down, wonder where it will land and then get to work. All you need is one screen. Each activity below takes five to fifteen minutes.</p>

<h2>Warm ups</h2>
<h3>1. Question of the day</h3>
<p>Spin the <a href="/wheel/random-question">random question wheel</a> and give everyone a minute to think. Hear three answers.</p>
<h3>2. Letter sprint</h3>
<p>Spin the <a href="/wheel/random-letter">random letter wheel</a>. In one minute, pairs write as many topic words starting with that letter as they can. Words nobody else has score double.</p>
<h3>3. Number of the day</h3>
<p>Pick a number with the <a href="/number-wheel">number wheel</a>. Students write it in words, double it, halve it, name a factor and make a number sentence.</p>

<h2>Review games</h2>
<h3>4. Vocabulary spin</h3>
<p>Put this week's words on a <a href="/custom-wheel-of-names">custom wheel</a>. The chosen student defines the word, uses it in a sentence or gives an opposite. Turn on exclude after spin so every word comes up once.</p>
<h3>5. Topic roulette</h3>
<p>Add the unit's topics. Whatever it lands on, groups have three minutes to write everything they remember. Compare and fill the gaps together.</p>
<h3>6. Question value wheel</h3>
<p>Label slices 10, 20, 50 and "steal". Teams spin, then answer a question for those points. It feels like a game show and takes no preparation.</p>
${figure(8613089, "Teacher reading a book with young children sitting around her", "Younger classes can spin for which story, song or action comes next.")}

<h2>Speaking and creativity</h2>
<h3>7. Act it out</h3>
<p>Use the <a href="/wheel/charades">charades wheel</a>. One student mimes and the class guesses. It is a useful way to practice verbs.</p>
<h3>8. Draw and describe</h3>
<p>Spin for a subject on the <a href="/wheel/drawing-ideas">drawing idea wheel</a> or the <a href="/wheel/pictionary-words">Pictionary wheel</a>. Students sketch for three minutes, then write two sentences about their drawing.</p>
<h3>9. Story chain</h3>
<p>Spin the <a href="/wheel/random-animal">animal wheel</a> for a main character and the <a href="/wheel/random-country">country wheel</a> for a setting. Pick names from the <a href="/class-spinner">class spinner</a>, and each student adds one sentence.</p>

<h2>Brain breaks</h2>
<h3>10. Move for thirty seconds</h3>
<p>Make a wheel with star jumps, stretches, march on the spot and silent dance. One spin, thirty seconds, back to work. For a wider game, the <a href="/wheel/twister-moves">Twister spinner</a> calls out hand and foot positions.</p>

<h2>How to keep it useful</h2>
<p>The wheel is the hook, not the lesson. A few habits keep the learning in it.</p>
<ul>
<li>Ask the question before you spin for a name, so everyone thinks.</li>
<li>Prepare wheels once and export them to reuse next term.</li>
<li>Stop while it is still fun. Six spins is often enough.</li>
<li>Let students build a wheel as a task. Writing the questions is revision too.</li>
</ul>
<p>If you only want to know which student answers next, see <a href="/blog/creative-classroom-name-pickers">how teachers use name pickers</a>.</p>

<h2>Matching the activity to the moment</h2>
<p>Use a warm up when students arrive chatty and need a task straight away. Use a review game near the end of a unit, when there is enough material to draw on. Use a brain break after twenty or thirty minutes of quiet work, when fidgeting starts. Running the wrong one at the wrong time is the usual reason an activity falls flat: a noisy game just before a test rarely helps.</p>

<h2>Adapting for different ages</h2>
<p>For young children, use pictures or single words on the slices, keep turns very short and read the result aloud. Older students can handle open questions and can run the wheel themselves. In a mixed ability class, pair students before spinning so nobody faces a hard question alone, and prepare an easier and a harder version of the same wheel.</p>

<h2>What you need</h2>
<p>A computer and a projector or smartboard are enough. The wheels work in a normal web browser, with nothing to install. Press Fullscreen so the back row can read the slices, and check the sound and spin time in Settings before the class comes in.</p>
<h2>Building a wheel before class</h2>
<p>Open the custom wheel, type one item per line and give it a clear name, such as "Unit 3 words". Export the list to a text file and keep it with your lesson plan. Next time, import the file and you are ready in a few seconds. Sharing those files with colleagues saves everyone preparation.</p>
<p>Keep labels short. A full question will not fit on a slice, so number the questions and spin for a number, then read the matching one from your notes.</p>

<h2>Scoring without the sulking</h2>
<p>Games go sour when one team runs away with it. Give a point for a good attempt as well as a correct answer. Let a team that answers wrongly pass the question on, with a half point for the save. End with a final round that is worth more, so the trailing team still has something to play for.</p>

<h2>Check that it worked</h2>
<p>Before students leave, ask them to write one thing they remembered and one thing they are unsure about. Two minutes of this tells you more than the noise level did. If the same gap shows up on many slips, put that topic on the wheel again tomorrow. If an activity drew blank looks, change one thing, such as giving partners time to talk, and try it once more before you drop it.</p>
`,
    faqs: [
      { q: "Do I need to install anything?", a: "No. The wheels run in your web browser." },
      { q: "Can I save a wheel for next week?", a: "Yes. Export the options to a text file and import them later." },
      { q: "How many items fit on a wheel?", a: "Many, but 8 to 20 is easiest to read from the back of a room." }
    ]
  },
  {
    ...guide,
    id: 101,
    slug: "how-to-make-a-spin-wheel",
    title: "How to Make a Spin Wheel: Online or DIY with Cardboard",
    seoTitle: "How to Make a Spin Wheel (Online and DIY) | SpinWheelHub",
    seoDescription: "Make a spin wheel two ways: create your own online in a minute, or build a DIY cardboard wheel at home, with materials, steps and slice angles.",
    keywords: "make a spin wheel, create a wheel to spin, spin the wheel diy, spin wheel maker, create your own spin the wheel, spin wheel ideas",
    excerpt: "Build one in your browser in a minute, or make a real one at the kitchen table.",
    category: "Guides",
    date: "Dec 22, 2026",
    readTime: "6 min read",
    image: photo(7869784),
    imageAlt: "Two children cutting colored paper at a craft table",
    cta: { title: "Skip the cardboard", text: "Type your options and spin straight away.", to: "/custom-wheel-of-names", label: "Create your own wheel" },
    content: `
<p>There are two good ways to make a spin wheel. Online is fast, free and easy to change. A cardboard wheel takes an afternoon but is lovely for parties, fairs and craft time. Here is how to do both.</p>

<h2>Make a spin wheel online</h2>
<ol>
<li>Open the <a href="/custom-wheel-of-names">custom wheel maker</a>.</li>
<li>Type your options, one for each slice. You can paste a whole list.</li>
<li>Give the wheel a title so you know what it is for.</li>
<li>Change the colors if you like.</li>
<li>Press spin. Save or share the wheel if you want to use it again.</li>
</ol>
<p>That is all. To change an option, edit the text. No cutting or gluing.</p>

<h2>Make a DIY cardboard wheel</h2>
<h3>What you need</h3>
<ul>
<li>Thick cardboard, such as a shipping box or pizza box base</li>
<li>A large plate or a compass to draw the circle</li>
<li>Ruler, pencil, scissors and markers</li>
<li>A split pin (brad) or a push pin with a bead</li>
<li>A wooden stick or second piece of cardboard for the stand</li>
<li>A small triangle of card for the pointer</li>
</ul>
${figure(5789798, "Hands arranging cut paper shapes next to scissors", "Cut slices from colored paper and glue them on for a neat, bright wheel.")}

<h3>Steps</h3>
<ol>
<li>Draw and cut a circle about 30 cm (12 inches) wide.</li>
<li>Find the center. Fold a paper copy of the circle in half twice: the folds cross in the middle.</li>
<li>Divide the circle into equal slices using the angles below.</li>
<li>Color each slice and write the label from the edge toward the center.</li>
<li>Push the pin through the center and into the stand. Leave it a little loose so the wheel turns.</li>
<li>Fix the pointer at the top, just touching the edge.</li>
<li>Spin it several times. If it always stops in the same place, it is heavier on one side. Tape a small coin to the back on the opposite side.</li>
</ol>
<p>Grown ups should handle the cutting and the pin when young children are helping.</p>

<h2>Slice angles</h2>
<p>A full circle is 360 degrees. Divide by the number of slices.</p>
<ul>
<li>4 slices: 90 degrees each</li>
<li>6 slices: 60 degrees each</li>
<li>8 slices: 45 degrees each</li>
<li>10 slices: 36 degrees each</li>
<li>12 slices: 30 degrees each</li>
</ul>
<p>Equal slices give equal chances. A slice twice as wide is twice as likely, which you can read about in <a href="/blog/spin-the-wheel-probability">spin the wheel probability</a>.</p>

<h2>Spin wheel ideas</h2>
<ul>
<li><strong>Chores:</strong> see the <a href="/wheel/chore-wheel">chore wheel</a> for a list to copy.</li>
<li><strong>Party prizes:</strong> see the <a href="/wheel/prize-wheel">prize wheel</a>.</li>
<li><strong>Party games:</strong> <a href="/wheel/truth-or-dare">truth or dare</a> or <a href="/wheel/charades">charades</a>.</li>
<li><strong>Family dinners:</strong> one slice for each meal everyone likes.</li>
<li><strong>Exercise:</strong> one move on each slice, do it for thirty seconds.</li>
<li><strong>Reading:</strong> book types, so a child tries something new.</li>
</ul>

<h2>Which should you choose?</h2>
<p>Choose cardboard when making it is part of the fun, or when there is no screen, such as a stall at a school fair. Choose online when the list changes often, the group is large or you are on a video call. Many people do both: plan the options online first, then copy the final list onto card.</p>

<h2>Fix common problems</h2>
<p><strong>The wheel barely turns.</strong> The pin is too tight. Loosen it, or put a small washer or bead between the wheel and the stand to reduce rubbing.</p>
<p><strong>The wheel wobbles.</strong> The cardboard is too thin or the center hole is off. Glue two layers together with the ridges crossing each other, and mark the center carefully before you push the pin in.</p>
<p><strong>The pointer lands on a line.</strong> Agree on a rule first, for example that a line means spin again.</p>
<p><strong>Labels are hard to read.</strong> Use a thick dark marker on light colors, and keep each label to one or two words.</p>
<h2>Making a bigger wheel for events</h2>
<p>For a stall or an assembly, people need to read the wheel from several steps away. Use foam board or thin plywood about 60 cm across, and keep to eight slices so the labels can be large. A bicycle wheel also makes a good base: fix a card disc to it and mount the hub on a sturdy upright. Weigh down the stand, because an eager spinner can tip a light frame.</p>
<p>Small pegs or push pins around the rim make the clicking sound everyone loves. Space them evenly on the lines between slices and use a flexible pointer, such as a strip of plastic cut from an old folder, so it flicks past each peg.</p>

<h2>Make it last</h2>
<p>If you want to reuse the wheel, do not write on it directly. Cover it with clear film and use a dry erase marker, or attach paper labels with removable tape. The same wheel can then be a prize wheel on Saturday and a chore wheel on Monday. Store it flat, away from damp, so it does not warp and stop fairly.</p>

<h2>Turn it into a lesson</h2>
<p>Building a wheel is good practice in measuring angles. Ask children to work out the angle for each slice, predict how often each color will win and then spin fifty times to compare. Unequal slices make the results even more interesting to talk about.</p>
`,
    faqs: [
      { q: "What is the best size for a DIY spin wheel?", a: "About 30 cm (12 inches) suits a table. Go bigger for a fair stall so people can read it from a distance." },
      { q: "Can I make an online wheel for free?", a: "Yes. Open the custom wheel page and type your options. No account is needed." },
      { q: "Why does my cardboard wheel stop in the same spot?", a: "It is out of balance. Add a small weight on the back opposite the heavy side." }
    ]
  },
  {
    ...guide,
    id: 102,
    slug: "spin-the-wheel-probability",
    title: "Spin the Wheel Probability Explained in Plain English",
    seoTitle: "Spin the Wheel Probability: Easy Examples | SpinWheelHub",
    seoDescription: "Understand spin the wheel probability with simple examples: one spin, repeat winners, being left out, weighted slices and a classroom experiment.",
    keywords: "spin the wheel probability, spinner probability, random wheel spin, spin wheel simulator",
    excerpt: "Why the same name can win twice in a row, and why that does not mean the wheel is broken.",
    category: "Guides",
    date: "Dec 22, 2026",
    readTime: "5 min read",
    image: photo(6990181),
    imageAlt: "Red and blue dice arranged in a row on a white background",
    cta: { title: "Test it yourself", text: "Spin a 1 to 10 wheel and keep a tally.", to: "/wheel/random-number-1-10", label: "Open the 1-10 wheel" },
    content: `
<p>"It picked Maya again! It must be broken." Anyone who has used a spin wheel with a group has heard this. In fact, repeats are exactly what a fair wheel does. A few small sums show why.</p>

<h2>One spin</h2>
<p>If every slice is the same size, the chance of any slice is one divided by the number of slices.</p>
<ul>
<li>2 slices: 1 in 2, or 50%</li>
<li>4 slices: 1 in 4, or 25%</li>
<li>10 slices: 1 in 10, or 10%</li>
<li>30 slices: 1 in 30, or about 3.3%</li>
</ul>
<p>If two slices say "pizza" on a ten slice wheel, pizza has 2 in 10, or 20%.</p>

<h2>The wheel has no memory</h2>
<p>A spin does not know what happened before. After landing on 7, the chance of 7 on the next spin is still the same as ever. Thinking a result is "due" or "used up" is known as the gambler's fallacy.</p>
<p>On a ten name wheel, the chance that the next spin repeats the last winner is 1 in 10. Over an afternoon of spinning, you should expect to see it.</p>

<h2>Repeats happen sooner than you think</h2>
<p>Spin a ten slice wheel five times. What is the chance that at least one result comes up more than once? Work out the chance of five different results: 10/10 x 9/10 x 8/10 x 7/10 x 6/10, which is about 30%. So the chance of a repeat is about <strong>70%</strong>.</p>
${figure(20502040, "Three white dice in the air above an open hand", "Dice have no memory either. Each throw starts fresh.")}

<h2>Being left out</h2>
<p>With ten names and ten spins, you might expect everyone to be picked once. They usually are not. The chance that one particular person is missed on a single spin is 9/10. Over ten spins it is 9/10 multiplied by itself ten times, which is about <strong>35%</strong>. So on average three or four people get no turn at all.</p>
<p>With a class of 30 and 30 spins, any given student has about a 36% chance of never being chosen.</p>
<p>That is why "exclude after spin" exists. It removes each winner, so after ten spins all ten people have had exactly one turn. It is not less random: the order is still a surprise. Use it on the <a href="/class-spinner">class spinner</a> or any <a href="/wheel-of-names">name wheel</a>.</p>

<h2>Weighted wheels</h2>
<p>You can change the odds on purpose by repeating an entry. On a wheel with one "big prize" and nine "sticker" slices, the big prize has a 10% chance each spin. If you want it rarer, add more stickers. On a <a href="/wheel/prize-wheel">prize wheel</a>, tell players the slices before they spin.</p>

<h2>Two spins together</h2>
<p>For two separate events, multiply. The chance of heads on a <a href="/wheel/coin-flip">coin flip</a> and a 6 on a <a href="/wheel/dice-roll">dice wheel</a> is 1/2 x 1/6 = 1/12.</p>

<h2>A classroom experiment</h2>
<ol>
<li>Open the <a href="/wheel/random-number-1-10">1 to 10 wheel</a>.</li>
<li>Ask students to predict how often 7 will appear in 30 spins.</li>
<li>Spin 30 times and keep a tally.</li>
<li>Compare with the expected number, which is 3.</li>
</ol>
<p>Some numbers will appear five or six times and others not at all. With only 30 spins, that is normal. The more spins you make, the closer each share tends to get to 10%.</p>

<h2>Is an online wheel truly random?</h2>
<p>Our wheels use the random number generator in your browser. That is well suited to games, lessons and everyday choices. It is not audited or certified for regulated gambling or lotteries, and no online toy wheel should be used that way. If you want to check fairness yourself, record a few hundred spins and compare the counts.</p>
<h2>Expected results are averages, not promises</h2>
<p>If you spin a four color wheel 40 times, you expect each color about 10 times. You might get 14 reds and 7 blues and nothing is wrong. The expected number is what you would see on average if you repeated the whole set of 40 spins many times over.</p>
<p>This is also why a short test cannot prove a wheel is unfair. A result has to be far from the expected share, over a large number of spins, before it means much.</p>

<h2>At least once: a handy trick</h2>
<p>To find the chance of something happening at least once, work out the chance it never happens and take that away from 100%. On a six slice wheel, the chance of missing the prize in one spin is 5/6. In three spins it is 5/6 x 5/6 x 5/6, about 58%. So the chance of winning at least once in three tries is about 42%, not 50%.</p>

<h2>Streaks are normal</h2>
<p>People tend to think random results should look nicely mixed. Real random results clump. Three reds in a row on a two color wheel has a 1 in 8 chance from any starting point, so in a long session you will almost surely see it. If you design a game where repeats would spoil the fun, remove used items instead of hoping chance will spread them out. This works well for party games, quiz questions and taking turns.</p>
`,
    faqs: [
      { q: "What is the chance of landing on one slice?", a: "One divided by the number of equal slices. On an 8 slice wheel it is 12.5%." },
      { q: "Why does the same option keep coming up?", a: "Each spin is independent, so streaks happen by chance. Turn on exclude after spin if each option should appear once." },
      { q: "Does spinning harder change the result?", a: "On our online wheels, no. The result is chosen at random. A physical wheel can be affected by balance and friction." }
    ]
  }
];
