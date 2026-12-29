// Speaking. BIG: большие темы (список C1). Формат: «# id | title | по-русски», «+» полезные фразы через ;, «?» задание в стиле Part 3: вопрос | пять идей | что решить, дальше вопросы по строке.
// UQ: по три вопроса к каждому блоку слов. TWIST: условие-вызов к ответу.
const BIG = [];
{ let b; for (const l of `
# rest | Rest and burnout | Отдых и выгорание
+ switch off; strike a balance; a guilty pleasure; run on empty; there’s a lot to be said for; I’d go as far as to say
? How can people with demanding jobs protect their free time? | turning off notifications; working fewer days; having a hobby; sharing housework; learning to say no | Which two would make the biggest difference?
Is being busy something people are secretly proud of?
When did you last do nothing at all, and how did it feel?
Should employers be allowed to write to people in the evening?
Do children today have enough empty time?
Is a holiday always restful? Describe one that wasn’t.
What would you do with an extra free day every week?
Some people say that burnout is a fashion. What would you answer?
Is it possible to love your job too much?
# science | Science and discovery | Наука и открытия
+ a breakthrough; raise ethical questions; for the greater good; take something with a pinch of salt; the jury is still out; in the long run
? Which areas of science deserve the most public money? | curing disease; exploring space; clean energy; the human brain; protecting animals | Which one would you leave out, and why?
Which discovery has changed your own everyday life most?
Would you want to know how long you are going to live?
Should scientists be able to change the genes of an unborn child?
Why do so many people distrust experts?
Is there anything that science will never explain?
Is it right to test medicines on animals?
What were science lessons like at your school, and what would you change?
If you could talk to one scientist from the past, who would it be?
# health | Medicine and health | Медицина и здоровье
+ a matter of life and death; prevention is better than cure; take responsibility for; put a strain on; a second opinion; on the mend
? How can a city help its residents to stay healthy? | cycle paths; free sports classes; clean air; better school meals; more doctors | Which would show results fastest?
How honest should a doctor be with a patient?
Should people who smoke pay more for treatment?
Do we worry about our health too much or too little?
What do you do when you feel a cold coming on?
Would you trust a computer to diagnose you?
Is mental health taken seriously enough where you live?
Which old family remedy do you still believe in?
Is it selfish to come to work when you are ill?
# art | Art and culture | Искусство и культура
+ thought-provoking; leave a lasting impression; it’s not my cup of tea; open to interpretation; broaden your horizons; stand the test of time
? What is the best way to interest teenagers in culture? | free museum tickets; school trips; making films; concerts in the street; meeting artists | Which idea is likely to fail?
Tell me about a film, a book or a picture that changed your mind about something.
Should museums be free for everybody?
Can a video game be a work of art?
If an artist was a terrible person, can we still enjoy the work?
Why do people pay millions for a painting?
Is it a pity that fewer people read long novels?
Should public money be spent on theatre when hospitals need it?
What would be missing from your life without music?
# shopping | Shopping and advertising | Покупки и реклама
+ a rip-off; value for money; on a whim; keep up with the Joneses; target an audience; think twice before
? How does advertising persuade us to buy things? | famous people; humour; fear of missing out; beautiful pictures; low prices | Which one works on you?
What is the best thing you have bought this year, and what is the worst?
Is shopping a real hobby?
Should advertising to children be banned?
Does an expensive label ever make sense?
Do you haggle? Why, or why not?
Would you manage a year without buying clothes?
Are small shops worth saving if they cost more?
How do you feel when a shop assistant follows you?
# planet | The future of the planet | Будущее планеты
+ do your bit; a drop in the ocean; the point of no return; raise awareness; at the expense of; turn a blind eye to
? What could an ordinary family do to live more sustainably? | flying less; eating less meat; buying second-hand; saving water; growing vegetables | Which is the hardest to keep up?
Do small personal choices really matter, or is that a comforting story?
Should flying be more expensive?
Who is responsible for the climate: people, companies or governments?
Would you give up your car if public transport were free?
Is it fair to ask poor countries to pollute less?
Has nature changed in your area since you were a child?
Would you move to another planet if you could?
Do zoos protect animals or only entertain us?
# media | The media and the internet | Медиа и интернет
+ go viral; a reliable source; jump to conclusions; in the public eye; an invasion of privacy; read between the lines
? What makes people believe something they read online? | many likes; a friend’s opinion; a professional design; a photograph; strong emotions | Which should schools teach children to question first?
Where do you get your news, and do you trust it?
Do famous people have a right to privacy?
Have you ever stopped following somebody? What happened?
Should children under sixteen be kept off social media?
Has the internet made us kinder or ruder?
What would you miss if the internet disappeared for a month?
Is it all right to post photos of your children?
Will people still read newspapers in twenty years?
# youth | Young people and their rights | Молодёжь
+ grow up too fast; peer pressure; earn someone’s trust; a generation gap; set boundaries; learn the hard way
? What do teenagers need most from adults? | trust; clear rules; time; money; a good example | Which do adults find hardest to give?
Were teenagers happier when you were one?
At what age should people be allowed to vote?
Should teenagers have a job while they are at school?
How much should parents know about their children’s messages?
What do adults misunderstand about young people?
Is it harder to be a boy or a girl today?
What did you do at sixteen that your parents never found out about?
Should a school be able to ban a hairstyle?
# school | School and the curriculum | Школа
+ learn by heart; fall behind; think outside the box; one size doesn’t fit all; bring out the best in; a means to an end
? What should schools spend more time on? | cooking; money; speaking in public; first aid; art | What would you cut to make room?
What makes a teacher unforgettable?
Do marks help children to learn?
Should pupils be able to choose all their subjects?
What will a classroom look like in 2050?
Is homework a waste of time?
Can everybody learn a foreign language?
Which lesson from school do you still use every week?
If you could redesign your own job, what would you keep?
# ambition | Ambition and success | Амбиции и успех
+ climb the ladder; settle for less; fulfil your potential; a stepping stone; burn your bridges; make a name for yourself
? What helps people to achieve what they want? | talent; luck; hard work; good contacts; self-confidence | Which is the most overrated?
What did you want to become at ten, and what happened to that plan?
Is it a bad thing to be satisfied with what you have?
Can you be ambitious and kind?
Whom do you envy, if you are honest?
Is failure really useful, or do only successful people say so?
At what age is it too late to start something new?
How do you measure a good life?
Would you prefer to be respected or loved?
# equality | Equal opportunities | Равные возможности
+ a level playing field; the glass ceiling; take something for granted; double standards; speak up for; pay lip service to
? What stops people from having equal chances? | where they were born; their gender; money; their appearance; their accent | Which could be changed within ten years?
Have you ever been treated unfairly because of how you look or speak?
Should companies have to publish everybody’s salary?
Are men and women equally free where you live?
Does private education make society less fair?
Is it better to treat everyone in the same way or according to their needs?
How is housework divided in the families you know?
Would you complain if a friend made a cruel joke?
Has life become fairer in your lifetime?
# travel | Travel and other cultures | Путешествия и культуры
+ off the beaten track; culture shock; get by in a language; a home from home; live out of a suitcase; see something with fresh eyes
? What makes a journey worth remembering? | food; things going wrong; the people you meet; beautiful places; being alone | Which matters least to you?
Which place were you wrong about?
Do tourists damage the places they love?
Could you live abroad for good? What would you miss?
What would surprise a foreigner most in your city?
Is it rude not to learn a few words of the local language?
Do you travel to rest or to be changed?
Describe a moment when you understood another culture better.
Would you travel if nobody could ever see your photos?`.trim().split("\n")) { const t = l.trim(), r = t.slice(1).trim();
  if (t[0] === "#") { const [id, title, ru] = r.split(" | "); BIG.push(b = { id, title, ru, qs: [] }); } else if (t[0] === "+") b.ph = r.split("; "); else if (t[0] === "?") { const [q, o, d] = r.split(" | "); b.task = { q, o: o.split("; "), d }; } else b.qs.push(t); } }

const TWIST = ["Не используйте слово think", "Начните с короткой истории", "Возразите самой себе в конце", "Используйте Not only … but also", "Дайте пример из своих уроков", "Начните с What strikes me most is…", "Без слов very и good", "Сравните с тем, как было двадцать лет назад", "Закончите вопросом к собеседнику", "Скажите одну вещь, с которой многие не согласятся", "Употребите третье условное: If I had…", "Говорите так, будто объясняете другу-скептику", "Начните с It was only when…", "Назовите две причины и одно исключение"];

const UQ = {}; for (const l of `
k1 | Which quality do you find hardest to forgive in a person? | Describe somebody you misjudged at first. | Would your students call you strict, candid or something else?
k2 | What makes you feel apprehensive these days? | Is it healthy to hold on to resentment? | Tell me about a moment that left you completely bewildered.
k3 | Who is the most eloquent person you know? | When is it better not to be candid? | Do you ever ramble, and what sets you off?
k4 | Describe a journey on foot that you will never forget. | What sort of places make you want to flee? | Do you walk differently when you are in a good mood?
k5 | Which smell takes you straight back to childhood? | What do people fail to notice in your city? | Describe the view from your window in as much detail as you can.
k6 | What common misconception annoys you most? | When do you do your best thinking? | Do you trust your first impression or do you scrutinise everything?
k7 | Which part of your job is mundane, and which would you miss? | Are you good at delegating? | What perks would make you change jobs?
k8 | On what do you squander money without regret? | How would you explain saving to a teenager? | Does money change people?
k9 | How do you look after yourself when you are run-down? | Is a sedentary life unavoidable now? | What soothes you after a hard day?
k10 | Describe the wildest place you have been to. | Which species would you save first? | Could you spend a month without other people?
k11 | What does your home say about you? | Should derelict buildings be saved or demolished? | Is your flat in a state of clutter or order, and why?
k12 | Which social problem do people around you ignore? | Do you conform more than you used to? | Where does prejudice come from?
k13 | Can prison change a person? | What small crimes do people forgive too easily? | When should a judge be lenient?
k14 | Which object from your childhood is obsolete now? | What has deteriorated in your lifetime, and what has improved? | Do you welcome change or hamper it?
k15 | How do friendships end? | To whom do you confide, and why? | What makes a couple compatible?
k16 | Which book gripped you from the first page? | Did you ever cram for an exam? What do you remember now? | How do you deal with plagiarism?
k17 | How do you react to criticism? | Name something renowned that disappointed you. | When did you last give impeccable service or receive it?
k18 | When were you adamant about something and right? | How do you respond when somebody provokes you? | Should we always intervene in a quarrel?
k19 | Say something that is ostensibly true but really isn’t. | What do you do solely for yourself? | Tell a story using nonetheless and presumably.
k20 | Which event was pivotal in your life? | What conditions are conducive to learning? | What did adversity teach you?
p1 | Tell the story of a trip from the moment you set off. | Do you prefer to be seen off or to leave alone? | Where would you like to stop over?
p2 | Tell me about something that broke down at the worst moment. | What would you do if you ran out of money abroad? | Have you ever ended up somewhere by accident?
p3 | How should you let a friend down gently? | Who stood by you in a difficult time? | Whom did you look up to at school?
p4 | What have you taken on that you regret? | How do you avoid burning out? | How do you wrap up a meeting that will not end?
p5 | What do you do when a student falls behind? | Tell me about something it took you ages to figure out. | Is dropping out always a mistake?
p6 | When did you last clear out a cupboard, and what did you find? | Do you like it when people pop round without calling? | What needs doing up in your home?
p7 | What do you do when you come down with something? | What would you find hardest to give up? | How long does it take you to get over an illness?
p8 | What are you saving up for? | Have you ever been ripped off? | Do you shop around or buy the first thing you like?
p9 | Is there a subject you never bring up? | When did you have to own up to something? | How do you get a difficult idea across?
p10 | Tell me about a plan that fell through. | What do you keep putting off? | Do you stick to your resolutions?
b1 | Describe a day when you woke up with a knot of anxiety. | What leaves you bemused about modern life? | How do people show nerves without saying a word?
b2 | Describe your grandmother’s kitchen. | Which household job do you secretly enjoy? | What is always lost in your home?
b3 | What would you never forgo, whatever your income? | Is anybody exceptionally gifted without effort? | What have you acquired lately: a habit, a thing or a skill?`.trim().split("\n")) { const [id, ...q] = l.split(" | "); UQ[id] = q; }
