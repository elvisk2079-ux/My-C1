// «Переведи вслух»: дополнительные предложения к словам. «id | по-русски = English | по-русски = English». Первое предложение берётся из самого слова (tr).
// Нужное слово ищется по основе и по формам в [[…]]; скобки нужны только для неправильных форм и разделённых глаголов.
const SAY = {};
const sayings = (pre, s) => { for (const line of s.trim().split("\n")) { const [id, ...xs] = line.trim().split(" | "); if (id && xs.length) SAY[pre + id.replace(/ /g, pre ? "-" : " ")] = xs.map(x => x.split(" = ")); } };
sayings("", `
tempting | Это заманчивое предложение, но мне нужно подумать. = It’s a tempting offer, but I need to think about it. | Торт выглядел так заманчиво, что я не удержалась. = The cake looked so tempting that I couldn’t resist it.
glossy | В глянцевых журналах жизнь всегда выглядит идеальной. = Life always looks perfect in glossy magazines. | У неё длинные блестящие волосы, как в рекламе шампуня. = She has long glossy hair, like in a shampoo advert.
precisely | Именно поэтому я не хочу туда ехать. = That is precisely why I don’t want to go there. | Мы встретились ровно в полдень у фонтана. = We met at precisely twelve o’clock by the fountain.
setback | Несмотря на все неудачи, она открыла свою школу. = Despite all the setbacks, she opened her own school. | Это небольшая неудача, а не конец света. = It’s a small setback, not the end of the world.
resilient | Мои ученики гораздо более стойкие, чем их родители. = My students are much more resilient than their parents. | После такого года я стала сильнее и устойчивее. = After a year like that I became stronger and more resilient.
gratitude | Я не знаю, как выразить свою благодарность. = I don’t know how to express my gratitude. | Он даже не позвонил, вот и вся благодарность! = He didn’t even call. So much for gratitude!
overwhelming | Количество информации было просто непосильным. = The amount of information was simply overwhelming. | Я почувствовала непреодолимое желание убежать домой. = I felt an overwhelming desire to run home.
cherish | Я дорожу каждой минутой с моими детьми. = I cherish every minute with my children. | Бабушка бережно хранила его письма всю жизнь. = Grandma cherished his letters all her life.
endure | Я больше не могу выносить этот шум. = I can’t endure this noise any longer. | Им пришлось вытерпеть три зимы без отопления. = They had to endure three winters without heating.
rewarding | Преподавать взрослым трудно, но это приносит удовлетворение. = Teaching adults is hard but rewarding. | Это был самый благодарный проект в моей жизни. = It was the most rewarding project of my life.
modest | Они живут в скромной квартире на окраине. = They live in a modest flat on the outskirts. | Не скромничай, ты прекрасно говоришь по-английски! = Don’t be so modest, you speak English beautifully!
embarrassing | Со мной вчера случилась ужасно неловкая история. = Something really embarrassing happened to me yesterday. | Мои родители танцевали на свадьбе, и мне было неловко. = My parents’ dancing at the wedding was embarrassing.
outset | С самого начала я знала, что это плохая идея. = I knew from the outset that it was a bad idea. | С самого начала он ясно дал понять, что не будет платить. = He made it clear from the outset that he wouldn’t pay.
persistent | Мой сын очень настойчивый, он добьётся своего. = My son is very persistent, he’ll get his way. | У меня уже месяц непроходящий кашель. = I’ve had a persistent cough for a month.
attainable | Ставь себе достижимые цели, а не мечтай о луне. = Set yourself attainable goals instead of dreaming of the moon. | С1 вполне достижим, если заниматься каждый день. = C1 is quite attainable if you study every day.
procrastinate | Хватит откладывать, садись и пиши! = Stop procrastinating, sit down and write! | Я всегда тяну до последнего, когда нужно платить налоги. = I always procrastinate when I have to pay my taxes.
commitment | У меня слишком много обязательств в этом месяце. = I have too many commitments this month. | Её преданность ученикам просто поражает. = Her commitment to her students is simply amazing.
incentive | Детям нужен стимул, чтобы читать летом. = Children need an incentive to read in the summer. | Скидка была хорошим стимулом купить два билета. = The discount was a good incentive to buy two tickets.
daunting | Переезд в другую страну казался пугающей задачей. = Moving to another country seemed a daunting task. | Экзамен не такой страшный, как кажется. = The exam isn’t as daunting as it looks.
consistent | Он последователен: что говорит, то и делает. = He is consistent: he does what he says. | С детьми нужно быть последовательной. = You have to be consistent with children.
permanently | Они навсегда переехали в Испанию. = They have moved to Spain permanently. | Наш лифт постоянно сломан. = Our lift is permanently broken.
hesitate | Если будут вопросы, не стесняйтесь звонить мне. = If you have any questions, don’t hesitate to call me. | Она колебалась секунду, а потом сказала «да». = She hesitated for a second and then said yes.
reluctant | Мои ученики неохотно говорят о себе. = My students are reluctant to talk about themselves. | Он неохотно согласился нам помочь: было видно, что не хочет. = He was reluctant to help us, you could see it.
remorse | Он не испытывал ни малейшего раскаяния. = He felt no remorse at all. | После ссоры её мучила совесть. = She was full of remorse after the quarrel.
inevitable | Ошибки неизбежны, когда учишь язык. = Mistakes are inevitable when you learn a language. | После такого лета их развод был неизбежен. = After a summer like that, their divorce was inevitable.
impulsive | Это была импульсивная покупка, и теперь я жалею. = It was an impulsive purchase, and now I regret it. | В юности я была гораздо более импульсивной. = I was much more impulsive when I was young.
irrevers | Ущерб, к сожалению, необратим. = Unfortunately, the damage is irreversible. | Не принимай необратимых решений, когда злишься. = Don’t make irreversible decisions when you are angry.
contemplate | Она всерьёз подумывает об уходе с работы. = She is seriously contemplating leaving her job. | Я сидела на пляже и размышляла о жизни. = I sat on the beach and contemplated life.
dilemma | Передо мной дилемма: остаться или уехать. = I’m facing a dilemma: to stay or to leave. | Это классическая дилемма всех работающих матерей. = It’s the classic dilemma of all working mothers.
yearn | Зимой я тоскую по морю и солнцу. = In winter I [[yearn for]] the sea and the sun. | Он всю жизнь мечтал о свободе. = He [[yearned for]] freedom all his life.
inherit | Она унаследовала от бабушки дом и плохой характер. = She inherited a house and a bad temper from her grandmother. | Кто унаследует его деньги? = Who will inherit his money?
mumble | Не бормочи, я ничего не слышу. = Don’t mumble, I can’t hear anything. | Он пробормотал что-то себе под нос и вышел. = He mumbled something under his breath and left.
sibling | У тебя есть братья или сёстры? = Do you have any siblings? | В детстве мы с братом соперничали, как все. = There was normal sibling rivalry between my brother and me.
upbringing | Всё дело в воспитании, а не в деньгах. = It’s all about upbringing, not money. | У неё было строгое, но счастливое детство в деревне. = She had a strict but happy upbringing in the country.
hospitality | Спасибо за ваше тёплое гостеприимство! = Thank you for your warm hospitality! | Грузия славится своим гостеприимством. = Georgia is famous for its hospitality.
considerate | Мои соседи очень тактичны и никогда не шумят. = My neighbours are very considerate and never make noise. | Будь повнимательнее к другим! = Try to be more considerate of others!
tactful | Как бы это тактичнее сказать? = How can I put this in a tactful way? | Она слишком тактична, чтобы сказать тебе правду. = She’s too tactful to tell you the truth.
quarrel | Мы поссорились из-за какой-то ерунды. = We had a quarrel about something silly. | Они не разговаривают после той ссоры. = They haven’t spoken since that quarrel.
reconcile | Они помирились только на свадьбе дочери. = They were only [[reconciled]] at their daughter’s wedding. | Я надеюсь, что когда-нибудь помирюсь с сестрой. = I hope to be [[reconciled]] with my sister one day.
nostalgic | Запах мандаринов вызывает у меня ностальгию. = The smell of tangerines makes me feel nostalgic. | Он с ностальгией вспоминает школьные годы: такой сентиментальный! = He gets nostalgic about his school years.
exhausting | Восемь уроков подряд это изматывает. = Eight lessons in a row is exhausting. | Поездка была изнурительной, но оно того стоило. = The trip was exhausting, but it was worth it.
despair | Не отчаивайся: ещё не всё потеряно, отчаяние не поможет. = All is not lost, and despair won’t help. | К отчаянию родителей, он бросил университет. = To his parents’ despair, he left university.
crave | По вечерам мне ужасно хочется шоколада. = I crave chocolate in the evenings. | Дети жаждут внимания, особенно от занятых родителей. = Children crave attention, especially from busy parents.
trigger | Недосып часто вызывает у меня мигрень. = Lack of sleep often triggers my migraines. | Одно слово спровоцировало ужасный скандал. = One word triggered a terrible row.
moderation | Всё хорошо в меру, даже спорт. = Everything is good in moderation, even sport. | Я ем сладкое, но в меру. = I do eat sweets, but in moderation.
willpower | У меня нет силы воли, когда дело касается сыра. = I have no willpower when it comes to cheese. | Дело не в силе воли, а в привычках. = It’s not about willpower, it’s about habits.
tedious | Проверять тетради это нудная работа. = Marking homework is a tedious job. | Совещание было таким нудным, что я чуть не уснула. = The meeting was so tedious that I nearly fell asleep.
gradual | Прогресс постепенный, но он есть. = Progress is gradual, but it’s there. | Перемены были такими постепенными, что никто их не заметил. = The change was so gradual that nobody noticed it.
deliberate | Это была намеренная ложь. = It was a deliberate lie. | Ты думаешь, это случайность? Нет, это было намеренно. = Do you think it was an accident? No, it was deliberate.
mindless | Я трачу часы на бездумное листание ленты. = I waste hours on mindless scrolling. | Иногда после работы хочется бездумного сериала. = Sometimes after work I just want some mindless TV.
virtue | Терпение не относится к моим достоинствам. = Patience is not one of my virtues. | Главное достоинство этой квартиры это её цена. = The main virtue of this flat is its price.
poverty | Писатель умер в нищете. = The writer died in poverty. | Образование помогает вырваться из бедности. = Education helps people to escape poverty.
frugal | Мои родители были очень бережливыми людьми. = My parents were very frugal people. | Мы скромно поужинали хлебом и сыром. = We had a frugal supper of bread and cheese.
lavish | Он дарит ей роскошные подарки, но никогда не звонит. = He gives her lavish presents but never calls. | Это была роскошная вечеринка с фейерверком. = It was a lavish party with fireworks.
bargain | Я купила это платье на распродаже, очень выгодно! = I bought this dress in the sales. It was a real bargain! | Моя мама обожает охотиться за выгодными покупками. = My mother loves hunting for bargains.
greedy | Не жадничай, оставь сестре кусочек. = Don’t be greedy, leave your sister a piece. | Жадные владельцы снова подняли аренду. = The greedy owners have raised the rent again.
durable | Мне нужен прочный чемодан для частых поездок. = I need a durable suitcase for frequent trips. | Эти игрушки дорогие, зато долговечные. = These toys are expensive but durable.
disposable | Мы больше не покупаем одноразовую посуду. = We no longer buy disposable plates. | Одноразовые стаканчики это ужасно для природы. = Disposable cups are terrible for the environment.
substantial | Мне предложили значительную прибавку к зарплате. = I was offered a substantial pay rise. | Нам нужен плотный завтрак перед походом. = We need a substantial breakfast before the hike.
possession | Всё её имущество поместилось в две коробки. = All her possessions fit into two boxes. | Не забывайте в поезде свои личные вещи. = Don’t leave your personal possessions on the train.
timid | Она слишком робкая, чтобы попросить о повышении. = She’s too timid to ask for a promotion. | Робкий голос за дверью спросил, можно ли войти. = A timid voice behind the door asked if it could come in.
disguise | Это было скрытое благословение: нет худа без добра. = It was a blessing in disguise. | Актёр гулял по городу переодетым, и никто его не узнал. = The actor walked around town in disguise, and nobody recognised him.
gamble | Открывать кафе в этом районе это риск. = Opening a café in this area is a gamble. | Мы рискнули, и риск оправдался. = We took a gamble, and it paid off.
cautious | Я осторожна, когда даю деньги в долг. = I’m cautious about lending money. | Врачи настроены с осторожным оптимизмом. = The doctors are [[cautiously]] optimistic.
reckless | Ездить ночью без фар это безрассудство. = Driving at night without lights is reckless. | В молодости он безрассудно тратил деньги. = He was reckless with money when he was young.
uncertain | Больше всего меня утомляет неопределённость. = It’s the uncertainty that tires me most. | Мы живём во времена неопределённости. = We live in times of [[uncertainty]].
outcome | Никто не мог предсказать исход выборов. = Nobody could predict the outcome of the election. | Каким бы ни был результат, я тобой горжусь. = Whatever the outcome, I’m proud of you.
bold | Уйти с работы в пятьдесят это смелый шаг. = Leaving your job at fifty is a bold move. | Мне нравятся яркие цвета в интерьере. = I like bold colours in interiors.
foresee | Никто не мог предвидеть такого поворота. = Nobody could have [[foreseen]] such a turn of events. | Я не предвижу никаких проблем. = I don’t foresee any problems.
vulnerable | Пожилые люди особенно уязвимы для мошенников. = Older people are especially vulnerable to scams. | Мне трудно показывать себя уязвимой. = I find it hard to let myself be vulnerable.
itinerary | Я уже составила маршрут на все десять дней. = I’ve already planned the itinerary for all ten days. | Давай добавим в маршрут Порто. = Let’s add Porto to our itinerary.
vague | У меня очень смутное представление о его работе. = I have only a vague idea of what he does. | Он ответил как-то расплывчато, и я забеспокоилась. = His answer was rather vague, and I got worried.
preferably | Мне нужна комната, желательно с видом на море. = I need a room, preferably with a sea view. | Приходи пораньше, желательно до шести. = Come early, preferably before six.
remote | Они купили дом в глухой деревне. = They bought a house in a remote village. | Мы остановились в отдалённой части острова. = We stayed in a remote part of the island.
breathtaking | С вершины открывается захватывающий вид. = The view from the top is breathtaking. | Она была потрясающе красива в этом платье. = She looked breathtaking in that dress.
wander | Я люблю бродить по незнакомым городам без карты. = I love wandering around strange cities without a map. | Мы забрели в крошечный книжный магазин. = We wandered into a tiny bookshop.
hectic | У меня была сумасшедшая неделя. = I’ve had a hectic week. | Декабрь у учителей всегда суматошный. = December is always hectic for teachers.
venture | Мы не отваживались выходить на улицу в такую метель. = We didn’t venture out in such a snowstorm. | Туристы редко забираются так далеко на север. = Tourists rarely venture this far north.
secluded | Мы нашли уединённый пляж за скалами. = We found a secluded beach behind the rocks. | Я мечтаю об уединённом домике в лесу. = I dream of a secluded cottage in the woods.
authentic | Где здесь можно поесть настоящей местной еды? = Where can I eat authentic local food here? | Картина оказалась подлинной. = The painting turned out to be authentic.
remedy | Лучшее средство от плохого настроения это прогулка. = The best remedy for a bad mood is a walk. | От простуды нет волшебного средства. = There’s no magic remedy for a cold.
trustworthy | Мне нужна надёжная няня. = I need a trustworthy babysitter. | Он показался мне человеком, которому можно доверять. = He seemed trustworthy to me.
eagerly | Дети с нетерпением ждали каникул. = The children were eagerly waiting for the holidays. | Она охотно согласилась попробовать. = She eagerly agreed to try.
biased | Я, конечно, пристрастна, но моя дочь лучше всех. = I’m biased, of course, but my daughter is the best. | Статья явно предвзятая. = The article is clearly biased.
verify | Проверь информацию, прежде чем делиться ею. = Verify the information before you share it. | Банк попросил меня подтвердить личность. = The bank asked me to verify my identity.
sceptical | Я скептически отношусь к чудо-методикам. = I’m sceptical about miracle methods. | Муж сначала был настроен скептически. = My husband was sceptical at first.
outrage | Новый закон вызвал всеобщее возмущение. = The new law caused public outrage. | Возмущение родителей можно понять. = The parents’ outrage is understandable.
exaggerate | Не преувеличивай, всё было не так плохо. = Don’t exaggerate, it wasn’t that bad. | Он всегда преувеличивает свои проблемы. = He always exaggerates his problems.
manipulate | Дети умеют манипулировать взрослыми. = Children know how to manipulate adults. | Она поняла, что ею манипулируют. = She realised she was being manipulated.
plausible | Мне нужно правдоподобное оправдание. = I need a plausible excuse. | Его история звучала правдоподобно, но я не поверила. = His story sounded plausible, but I didn’t believe it.
interruption | Я не могу работать, когда меня постоянно прерывают. = I can’t work with constant interruptions. | Извините, что прерываю, это на минутку. = Sorry for the interruption, it’ll only take a minute.
constantly | Мой телефон постоянно звонит. = My phone is constantly ringing. | Она постоянно теряет ключи. = She is constantly losing her keys.
luxury | Час тишины для меня настоящая роскошь. = An hour of silence is a real luxury for me. | Мы не можем позволить себе такую роскошь. = We can’t afford such a luxury.
restless | К концу урока дети становятся беспокойными. = By the end of the lesson the children get restless. | Мне не сидится на месте, когда я долго дома. = I get restless when I’m at home for too long.
oblivious | Он сидел в телефоне, не замечая ничего вокруг. = He was on his phone, [[oblivious to]] everything around him. | Она, кажется, не замечает, что все смеются. = She seems [[oblivious to]] the fact that everyone is laughing.
tranquil | Мы провели неделю в тихой, безмятежной деревне. = We spent a week in a tranquil village. | Озеро было совершенно спокойным на рассвете. = The lake was perfectly tranquil at dawn.
stimulating | Мне не хватает интеллектуально насыщенных разговоров. = I miss stimulating conversations. | Работа с подростками не даёт скучать, она стимулирует. = Working with teenagers is stimulating.
grasp | Мне понадобилось время, чтобы понять эту идею. = It took me a while to grasp this idea. | Ученики быстро схватили правило. = The students quickly grasped the rule.
retain | Я плохо удерживаю в памяти имена. = I find it hard to retain names. | Город сохранил своё старинное очарование. = The town has retained its old charm.
alert | По утрам я бодрее, чем по вечерам. = I’m more alert in the morning than in the evening. | Водитель должен быть внимательным. = A driver must stay alert.
stubborn | Мой отец упрямый как осёл. = My father is as stubborn as a mule. | Не упрямься, надень шапку! = Don’t be stubborn, put your hat on!
witty | Он остроумный, с ним никогда не скучно. = He’s witty, you’re never bored with him. | Мне бы хотелось уметь так же остроумно отвечать. = I wish I could give witty answers like that.
conceited | Он красивый, но ужасно самодовольный. = He’s handsome but terribly conceited. | Не хочу показаться тщеславной, но это моя лучшая работа. = I don’t want to sound conceited, but this is my best work.
sincere | Прими мои искренние извинения. = Please accept my sincere apologies. | Мне показалось, что она говорит искренне. = I thought she was being sincere.
compassion | Ей нужен врач, который умеет сострадать. = She needs a [[compassionate]] doctor. | Моя бабушка была самым отзывчивым человеком на свете. = My grandmother was the most [[compassionate]] person in the world.
assertive | Мне нужно научиться увереннее отстаивать себя. = I need to learn to be more assertive. | Можно быть настойчивой и при этом вежливой. = You can be assertive and polite at the same time.
gullible | Я такая доверчивая, меня легко обмануть. = I’m so gullible, it’s easy to fool me. | Мошенники ищут доверчивых людей. = Scammers look for gullible people.
eccentric | Наш эксцентричный сосед ходит зимой босиком. = Our eccentric neighbour walks barefoot in winter. | В детстве я считала тётю чудаковатой. = As a child I thought my aunt was eccentric.
spontaneous | Давай сделаем что-нибудь спонтанное! = Let’s do something spontaneous! | Это была спонтанная поездка: мы собрались за час. = It was a spontaneous trip: we packed in an hour.
trait | Какая черта характера тебе нравится в себе больше всего? = Which character trait do you like most in yourself? | Упрямство это наша семейная черта. = Stubbornness is a family trait.
fierce | Конкуренция среди репетиторов жёсткая. = Competition among tutors is fierce. | У них случился яростный спор о политике. = They had a fierce argument about politics.
gracefully | Она умеет достойно проигрывать. = She knows how to lose gracefully. | Я хочу стареть красиво. = I want to grow old gracefully.
opponent | Никогда не недооценивай противника. = Never underestimate your opponent. | Он пожал руку своему сопернику после матча. = He shook hands with his opponent after the match.
persuasive | Продавец был таким убедительным, что я купила две пары. = The salesman was so persuasive that I bought two pairs. | Ты умеешь убеждать, когда захочешь. = You can be very persuasive when you want to.
compromise | В браке нужно уметь идти на компромисс. = In marriage you have to be able to reach a compromise. | После двух часов споров мы пришли к компромиссу. = After two hours of arguing we [[reached a compromise]].
concede | Ладно, признаю, что ты была права. = All right, I concede that you were right. | Он никогда не признаёт свои ошибки. = He never concedes that he’s made a mistake.
contradict | Ты сам себе противоречишь! = You’re contradicting yourself! | Не спорь с бабушкой, она не любит, когда ей противоречат. = Don’t contradict Grandma, she doesn’t like it.
undermine | Постоянная критика подрывает уверенность ребёнка. = Constant criticism undermines a child’s confidence. | Не подрывай мой авторитет перед детьми. = Don’t undermine my authority in front of the children.
coherent | После бессонной ночи я не могла связать двух слов. = After a sleepless night I couldn’t say anything coherent. | Нам нужен внятный план действий. = We need a coherent plan of action.
controversial | Это спорная тема, давай не будем за ужином. = It’s a controversial topic, let’s not discuss it at dinner. | Его новый фильм вызвал споры: очень спорный. = His new film is highly controversial.
`);
sayings("k-", `
aloof | Она держится отстранённо, но в душе она очень добрая. = She’s aloof, but deep down she’s very kind. | Коты бывают ласковыми, а мой вечно холоден и равнодушен. = Some cats are affectionate, but mine is always aloof.
amiable | У нас был приятный разговор за чаем. = We had an amiable chat over tea. | Мой новый начальник оказался приветливым человеком. = My new boss turned out to be an amiable man.
candid | Если честно и откровенно, мне не нравится твоя идея. = To be candid, I don’t like your idea. | У нас состоялся откровенный разговор о деньгах. = We had a candid conversation about money.
diligent | Она не самая способная, но самая прилежная в группе. = She isn’t the brightest in the group, but she’s the most diligent. | Прилежная учёба всегда окупается. = Diligent study always pays off.
haughty | Продавщица окинула меня надменным взглядом. = The shop assistant gave me a haughty look. | Он кажется высокомерным, но это просто застенчивость. = He seems haughty, but he’s just shy.
meticulous | Мой муж крайне дотошен, когда составляет маршрут. = My husband is meticulous when he plans a route. | Для этой работы нужен очень тщательный человек. = This job needs a meticulous person.
obnoxious | За соседним столиком сидела несносная компания. = There was an obnoxious group at the next table. | Извини, я вчера вела себя отвратительно. = I’m sorry I was so obnoxious yesterday.
pretentious | Ресторан вычурный, а еда так себе. = The restaurant is pretentious, and the food is so-so. | Не будь такой претенциозной, просто скажи, что тебе понравилось. = Don’t be so pretentious, just say you liked it.
ruthless | В бизнесе он безжалостен, а дома мягкий как котёнок. = He’s ruthless in business but gentle as a kitten at home. | Будь безжалостна: вычеркни половину текста. = Be ruthless: cross out half the text.
shrewd | Моя бабушка была проницательной женщиной. = My grandmother was a shrewd woman. | Это была проницательная догадка. = That was a shrewd guess.
apprehensive | Я немного волнуюсь перед полётом. = I’m a bit apprehensive about the flight. | Родители всегда тревожатся первого сентября. = Parents are always apprehensive on the first day of school.
bewildered | Я стояла растерянная посреди вокзала. = I stood in the middle of the station, completely bewildered. | Его внезапный уход сбил всех с толку. = Everyone was bewildered by his sudden departure.
contempt | Она говорит о бывшем муже с презрением. = She speaks of her ex-husband with contempt. | Я презираю ложь: испытываю к ней только презрение. = I have nothing but contempt for lies.
dismay | К моему ужасу, я забыла паспорт дома. = To my dismay, I had left my passport at home. | Новость о закрытии школы встретили с огорчением. = The news that the school was closing was met with dismay.
elated | Когда мне сообщили результат, я была на седьмом небе. = I was elated when they told me my result. | Дети были в восторге: занятия отменили. = The children were elated: classes had been cancelled.
indignant | Она возмутилась, когда ей не дали сдачу. = She was indignant when they didn’t give her the change. | «Я этого не говорил!» — возмущённо сказал он, весь красный. = He was red and indignant. “I never said that!”
infatuated | Это не любовь, ты просто увлечена им. = It’s not love, you’re just infatuated with him. | В пятнадцать лет я была без ума от одного актёра. = When I was fifteen, I was infatuated with an actor.
resentment | Обида разрушает отношения изнутри. = Resentment destroys relationships from the inside. | Между сёстрами годами копилось недовольство. = Resentment had been building up between the sisters for years.
wistful | В её голосе прозвучала грустная нотка. = There was a wistful note in her voice. | Старые песни навевают на меня тихую грусть. = Old songs make me wistful.
disgruntled | Недовольный сосед снова пожаловался на шум. = A disgruntled neighbour complained about the noise again. | Все были раздражены из-за задержки рейса. = Everyone was disgruntled because of the flight delay.
allege | Пациент утверждает, что врач ошибся. = The patient alleges that the doctor made a mistake. | Газеты утверждают, что он не платил налоги. = The papers allege that he didn’t pay his taxes.
blurt out | Прости, у меня просто вырвалось. = Sorry, I just blurted it out. | Ребёнок выпалил, что мы готовим сюрприз. = The child [[blurted out]] that we were planning a surprise.
boast | Он хвастается, что никогда не читает книг. = He boasts that he never reads books. | Терпеть не могу, когда хвастаются деньгами. = I can’t stand people who boast about money.
coax | Мне удалось выманить из неё улыбку. = I managed to coax a smile out of her. | Мы два часа уговаривали кота слезть со шкафа. = It took us two hours to coax the cat down from the wardrobe.
eloquent | Он не слишком красноречив, но говорит от сердца. = He isn’t very eloquent, but he speaks from the heart. | Это было самое красноречивое извинение, какое я слышала. = It was the most eloquent apology I’ve ever heard.
nag | Не пили меня, я сделаю это завтра. = Don’t nag me, I’ll do it tomorrow. | Мне приходится постоянно напоминать сыну про уроки, я его прямо пилю. = I have to nag my son to do his homework.
ramble | Когда я нервничаю, я говорю долго и бессвязно. = When I’m nervous, I ramble. | Лектор два часа рассуждал непонятно о чём. = The lecturer rambled for two hours about nothing in particular.
retort | «Сам дурак!» — парировал мальчик. = “You’re the fool!” the boy retorted. | Она хотела ответить резко, но сдержалась. = She wanted to retort but held her tongue.
succinct | Мне нравится, как кратко и ёмко она пишет. = I like her succinct style of writing. | Постарайся быть краткой: у нас пять минут. = Try to be succinct: we’ve got five minutes.
whine | Хватит ныть и помоги мне накрыть на стол. = Stop whining and help me lay the table. | Собака скулила под дверью всю ночь. = The dog whined at the door all night.
clamber | Туристы карабкались по крутой тропе. = The tourists clambered up the steep path. | Малыш вскарабкался ко мне на колени. = The toddler clambered onto my lap.
flee | Они бежали от войны, оставив всё. = They [[fled]] the war, leaving everything behind. | Вор сбежал до приезда полиции. = The thief [[fled]] before the police arrived.
hurl | Кто-то швырнул камень в витрину. = Somebody hurled a stone at the shop window. | Ветер был такой сильный, что стулья швыряло через двор. = The wind was so strong that it hurled chairs across the yard.
limp | Он прихрамывает после той аварии. = He has limped since the accident. | Я натёрла ногу и хромала до самого отеля. = I had a blister and limped all the way to the hotel.
loiter | Подозрительный мужчина слонялся у банка. = A suspicious man was loitering near the bank. | После уроков дети любят слоняться у киоска. = After school the children like to loiter by the kiosk.
lurk | В этих водах скрываются акулы. = Sharks lurk in these waters. | Почему ты прячешься в коридоре? Заходи! = Why are you lurking in the corridor? Come in!
plummet | Ночью температура резко упала. = The temperature plummeted during the night. | После скандала его популярность рухнула. = After the scandal his popularity plummeted.
stagger | Она шла, шатаясь под тяжестью сумок. = She staggered under the weight of the bags. | Я еле доползла до кровати, шатаясь от усталости. = I was so tired that I staggered to bed.
sprawl | Подростки развалились на диване с телефонами. = The teenagers sprawled on the sofa with their phones. | Он споткнулся и растянулся на льду. = He tripped and [[sprawled]] on the ice.
trudge | Каждое утро я тащусь на работу по темноте. = Every morning I trudge to work in the dark. | Мы брели обратно в деревню под дождём. = We trudged back to the village in the rain.
blurred | Буквы расплывались у меня перед глазами. = The letters looked blurred. | Все мои отпускные фото нечёткие. = All my holiday photos are blurred.
conspicuous | В вечернем платье я слишком выделялась. = I was too conspicuous in my evening dress. | На стене было заметное пятно. = There was a conspicuous stain on the wall.
discern | Я уловила в его голосе нотку грусти. = I could discern a note of sadness in his voice. | Трудно распознать, где правда, а где ложь. = It’s hard to discern what is true and what isn’t.
faint | У меня есть слабая надежда, что он позвонит. = I have a faint hope that he’ll call. | Издалека доносилась едва слышная музыка. = Faint music was coming from far away.
gaze | Ребёнок зачарованно смотрел на ёлку. = The child gazed at the Christmas tree, enchanted. | Я могла бы часами смотреть на море. = I could gaze at the sea for hours.
glimpse | Я успела увидеть его лишь мельком. = I only glimpsed him for a second. | Мельком увидев цену, она закрыла меню. = She glimpsed the price and closed the menu.
peer | Соседка выглянула из-за шторы, всматриваясь в темноту. = The neighbour peered into the dark from behind the curtain. | Он вглядывался в карту, пытаясь найти нашу улицу. = He peered at the map, trying to find our street.
pungent | У этого сыра очень резкий запах. = This cheese has a very pungent smell. | Едкий дым заполнил комнату. = Pungent smoke filled the room.
squint | Я щурюсь, когда читаю без очков. = I squint when I read without my glasses. | Не щурься, у тебя будут морщины! = Don’t squint, you’ll get wrinkles!
dazzling | Свет фар был ослепительным. = The headlights were dazzling. | Она сделала блестящую карьеру. = She has had a dazzling career.
ambiguous | Инструкция двусмысленная, я не понимаю, что делать. = The instructions are ambiguous, I don’t know what to do. | Он прислал мне какое-то двусмысленное сообщение. = He sent me a rather ambiguous message.
conjecture | Не слушай сплетни, это всё домыслы. = Don’t listen to gossip, it’s all conjecture. | О причинах их развода можно только догадываться. = The reasons for their divorce are a matter of conjecture.
infer | Из его молчания я сделала вывод, что он против. = I inferred from his silence that he was against it. | Читатель сам должен сделать вывод, кто убийца. = The reader has to infer who the killer is.
ingenious | Дети придумали остроумный способ не делать уроки. = The children found an ingenious way to avoid homework. | Это простой, но гениальный план. = It’s a simple but ingenious plan.
lucid | Спасибо за ясное объяснение, теперь я поняла. = Thank you for such a lucid explanation, now I understand. | Дедушке девяносто, но ум у него ясный. = Grandpa is ninety, but his mind is still lucid.
misconception | Многие ошибочно думают, что грамматика скучная. = It’s a common misconception that grammar is boring. | Давайте развеем одно заблуждение о диетах. = Let’s clear up one misconception about diets.
notion | Откуда у тебя такое странное представление? = Where did you get such a strange notion? | Я не согласна с мыслью, что деньги решают всё. = I don’t agree with the notion that money solves everything.
ponder | Она долго размышляла, что ему ответить. = She pondered for a long time over what to say to him. | Сижу вот и размышляю о смысле жизни. = I’m sitting here pondering the meaning of life.
profound | Смерть отца оказала на неё глубокое влияние. = Her father’s death had a profound effect on her. | Между ними глубокая разница. = There is a profound difference between them.
scrutinise | Свекровь внимательно осмотрела мою кухню. = My mother-in-law scrutinised my kitchen. | Внимательно изучи договор, прежде чем подписывать. = Scrutinise the contract before you sign it.
arduous | Учить китайский это тяжёлый труд. = Learning Chinese is arduous work. | После трудного подъёма мы увидели море. = After an arduous climb we saw the sea.
delegate | Я поручила уборку детям. = I delegated the cleaning to the children. | Ей трудно что-то поручать другим: она всё делает сама. = She finds it hard to delegate, so she does everything herself.
expertise | Нам очень пригодится твой опыт. = Your expertise will be very useful to us. | Это не моя область, я в этом не разбираюсь. = This is outside my area of expertise.
lucrative | Репетиторство может быть весьма прибыльным. = Private tutoring can be quite lucrative. | Он отказался от выгодного контракта ради семьи. = He gave up a lucrative contract for his family.
mundane | Мне надоели рутинные дела вроде стирки. = I’m tired of mundane chores like laundry. | Даже в самых обычных вещах есть красота. = There is beauty in the most mundane things.
perk | Бесплатный кофе это единственный плюс этой работы. = Free coffee is the only perk of this job. | Одно из преимуществ моей профессии это длинный отпуск. = One of the perks of my profession is long holidays.
proficient | Чтобы хорошо владеть языком, нужна практика. = You need practice to become proficient in a language. | Он умело обращается с любыми инструментами. = He’s proficient with all kinds of tools.
redundant | Боюсь, меня сократят в новом году. = I’m afraid I’ll be made redundant in the new year. | В этом предложении есть лишнее слово. = There’s a redundant word in this sentence.
strive | Я стараюсь быть хорошей матерью, а не идеальной. = I strive to be a good mother, not a perfect one. | Он всегда стремился к независимости. = He has always [[striven]] for independence.
tenacious | Она упорная и никогда не сдаётся. = She’s tenacious and never gives up. | У малыша на удивление цепкие пальчики. = The baby has a surprisingly tenacious grip.
affluent | Это район для состоятельных людей. = This is an affluent area. | Общество стало богаче, но не счастливее. = Society has become more affluent but not happier.
austerity | После отпуска у нас в семье режим экономии. = After the holiday it’s a time of austerity in our family. | Монахи живут в строгости и простоте. = The monks live a life of austerity.
curb | Мне нужно обуздать свою любовь к сладкому. = I need to curb my love of sweets. | Как сдержать рост цен? = How can we curb rising prices?
expenditure | Я записываю все свои расходы в приложение. = I record all my expenditure in an app. | Расходы на образование снова сократили. = Expenditure on education has been cut again.
hoard | Моя свекровь хранит старые банки на всякий случай. = My mother-in-law hoards old jars, just in case. | Белки запасают орехи на зиму. = Squirrels hoard nuts for the winter.
revenue | Туризм приносит стране огромный доход. = Tourism brings the country huge revenue. | Из-за дождливого лета выручка кафе упала. = The café’s revenue fell because of the rainy summer.
scarce | Хорошие учителя сейчас редкость. = Good teachers are scarce these days. | После войны еды не хватало. = Food was scarce after the war.
soar | Летом цены на билеты взлетают. = Ticket prices soar in summer. | Орёл парил высоко над горами. = An eagle soared high above the mountains.
squander | Я впустую потратила всё утро в интернете. = I squandered the whole morning on the internet. | Не трать свой талант зря. = Don’t squander your talent.
subsidy | Без дотаций фермеры не выживут. = Farmers won’t survive without subsidies. | Детский сад получает субсидию от государства. = The kindergarten gets a state subsidy.
ailment | Пожилые люди обожают обсуждать свои болячки. = Old people love discussing their ailments. | Мёд помогает при многих недомоганиях. = Honey helps with many ailments.
alleviate | Массаж немного облегчил мою боль в шее. = The massage alleviated my neck pain a little. | Музыка помогает снять стресс. = Music helps to alleviate stress.
contagious | Оставайся дома, пока ты заразна. = Stay at home while you’re contagious. | Её энтузиазм заразителен. = Her enthusiasm is contagious.
debilitating | Мигрени настолько изнуряют, что я не могу работать. = My migraines are so debilitating that I can’t work. | Это тяжёлая, изнуряющая болезнь. = It’s a debilitating disease.
frail | Дедушка слабенький, но живёт один. = Grandpa is frail, but he lives alone. | Её хрупкая фигурка исчезла в тумане. = Her frail figure disappeared into the fog.
numb | Я так замёрзла, что не чувствую пальцев. = I’m so cold that my fingers are numb. | Услышав новость, она оцепенела от горя. = When she heard the news, she was numb with grief.
relapse | Она уже выздоравливала, но случился рецидив. = She was getting better, but then she had a relapse. | Чтобы не заболеть снова, долечись до конца. = Finish your treatment to avoid a relapse.
sedentary | При сидячем образе жизни важно много ходить. = If you have a sedentary lifestyle, it’s important to walk a lot. | Из-за сидячей работы у меня болит спина. = My back hurts because of my sedentary job.
soothe | Чай с мёдом успокоит горло. = Tea with honey will soothe your throat. | Мама гладила меня по голове, чтобы успокоить. = Mum stroked my hair to soothe me.
vigorous | После энергичной прогулки я сплю как младенец. = After a vigorous walk I sleep like a baby. | Он был энергичным противником этого закона. = He was a vigorous opponent of the law.
arid | В засушливых районах вода дороже золота. = In arid regions water is more precious than gold. | За горами начинается засушливая равнина. = An arid plain begins beyond the mountains.
barren | На этой бесплодной земле ничего не растёт. = Nothing grows on this barren land. | Зимой сад выглядит голым и печальным. = In winter the garden looks barren and sad.
drought | Из-за засухи овощи подорожали. = Vegetables have become more expensive because of the drought. | Трава пожелтела после месяца засухи. = The grass turned yellow after a month of drought.
erode | Река размывает берег всё сильнее. = The river is eroding its bank more and more. | Каждая ложь подтачивает доверие. = Every lie erodes trust.
extinct | Динозавры вымерли миллионы лет назад. = Dinosaurs became extinct millions of years ago. | Письма от руки скоро совсем исчезнут, как вымерший вид. = Handwritten letters will soon be extinct.
gust | Порыв ветра вырвал зонт у меня из рук. = A gust of wind tore the umbrella out of my hands. | Осторожно, сегодня сильные порывы ветра. = Be careful, there are strong gusts of wind today.
habitat | Лес это естественная среда обитания медведя. = The forest is the bear’s natural habitat. | Библиотека для меня естественная среда обитания. = The library is my natural habitat.
lush | После дождей холмы стали зелёными и пышными. = After the rains the hills were green and lush. | За домом роскошный зелёный сад. = There’s a lush garden behind the house.
pristine | Мы проснулись и увидели нетронутый снег. = We woke up to pristine snow. | Кухня у неё всегда в идеальной чистоте. = Her kitchen is always pristine.
scorching | В такой палящий зной лучше не выходить из дома. = It’s better not to go out in this scorching heat. | Песок был обжигающе горячим. = The sand was scorching hot.
`);
