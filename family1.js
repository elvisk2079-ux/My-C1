// Словообразование к разделу «Слова». Ключ это id слова из more1.js / more2.js.
// Строка «слово»: часть речи, форма = перевод; … Первая форма служит заданным словом (в экзамене оно дано заглавными).
// Строка «@»: предложение, где в [[…]] стоит форма из семьи. Первое: выбрать форму, второе: написать самой.
// Строка «~»: формы, которые нельзя ставить в варианты к первому предложению, потому что они тоже подошли бы.
// Если годятся два ответа, во втором: [[первый|второй]]. «!» вместо предложений: заметка, упражнений нет.
const FAMILY = {};
const family = s => { let cur; for (const line of s.trim().split("\n")) { const t = line.trim(); if (!t) continue; if (t[0] === "@") cur.s.push(t.slice(1).trim()); else if (t[0] === "~") cur.no = t.slice(1).trim().split(", "); else if (t[0] === "!") cur.note = t.slice(1).trim(); else { const [, id, list] = t.match(/^(\S+): (.*)$/); cur = FAMILY[id] = { f: list.split(/; (?=(?:v|n|adj|adv|prep) [a-z])/).map(x => { const [, pos, en, ru] = x.match(/^(\w+) (.+?) = (.+)$/); return { pos, en, ru }; }), s: [] }; } } };
family(`
tempting: v tempt = искушать, соблазнять; n temptation = искушение, соблазн; adj tempting = заманчивый; adj tempted = испытывающий соблазн; adv temptingly = заманчиво, соблазнительно
@ I was [[tempted]] to stay in bed all day, but I got up.
@ He couldn’t resist the [[temptation]] to check his phone.
glossy: n gloss = блеск, глянец; adj glossy = глянцевый, лощёный; n glossiness = глянцевитость, блеск
@ This polish gives the table a beautiful [[gloss]].
~ glossiness
@ The brochure is full of [[glossy]] photos of happy families.
precisely: adj precise = точный; adv precisely = именно, точно; n precision = точность; adj imprecise = неточный; adv imprecisely = неточно
@ Surgeons need to work with great [[precision]].
@ The instructions were so [[imprecise]] that nobody understood what to do.
setback: v set back = задерживать, отбрасывать назад; n setback = неудача, помеха
@ The bad weather may [[set back]] the work by a month.
@ Losing the main sponsor was a serious [[setback]] for the team.
resilient: adj resilient = стойкий, быстро восстанавливающийся; n resilience = стойкость, жизнестойкость; adv resiliently = стойко
@ Children are often more [[resilient]] than we think.
@ She showed remarkable [[resilience]] after losing her job and her home.
gratitude: adj grateful = благодарный; adv gratefully = с благодарностью; n gratitude = благодарность; adj ungrateful = неблагодарный; n ingratitude = неблагодарность
@ She smiled [[gratefully]] when I offered her my seat.
@ I’d like to express my [[gratitude]] to everyone who helped us.
overwhelming: v overwhelm = переполнять, подавлять, ошеломлять; adj overwhelming = ошеломляющий, непосильный; adj overwhelmed = подавленный, не справляющийся; adv overwhelmingly = подавляюще, в подавляющем большинстве
@ New parents often feel [[overwhelmed]] by all the advice they get.
@ People voted [[overwhelmingly]] in favour of the new park.
cherish: v cherish = дорожить, бережно хранить; adj cherished = дорогой сердцу, заветный
@ I will [[cherish]] the memory of that summer for ever.
@ Buying a house by the sea was her long-[[cherished]] dream.
endure: v endure = выносить, терпеть; длиться; n endurance = выносливость; adj enduring = долговечный, непреходящий; adj endurable = терпимый, выносимый; adj unendurable = невыносимый
@ Running a marathon is a real test of [[endurance]].
@ Her novels have an [[enduring]] appeal: people still read them a century later.
rewarding: v reward = вознаграждать; n reward = награда, вознаграждение; adj rewarding = приносящий удовлетворение; adj unrewarding = неблагодарный, не приносящий удовлетворения
@ Teaching is tiring, but it’s a deeply [[rewarding]] job.
@ He left because he found the work boring, badly paid and [[unrewarding]].

modest: adj modest = скромный, небольшой; n modesty = скромность; adv modestly = скромно; adj immodest = нескромный
@ “Anyone could have done it,” she said [[modestly]].
@ His [[modesty]] prevents him from talking about his awards.
embarrassing: v embarrass = смущать, ставить в неловкое положение; adj embarrassing = неловкий, смущающий; adj embarrassed = смущённый; n embarrassment = смущение, неловкость; adv embarrassingly = до неловкости
@ I was so [[embarrassed]] when I forgot her name.
@ His face went red with [[embarrassment]].
outset: v set out = отправиться в путь; намереваться; n outset = начало
@ They [[set out]] at dawn and reached the village by noon.
@ From the very [[outset]] it was clear that the plan wouldn’t work.
persistent: v persist = упорствовать; сохраняться, не проходить; n persistence = настойчивость, упорство; adj persistent = настойчивый; не проходящий; adv persistently = настойчиво, упорно
@ See a doctor if the symptoms [[persist]].
@ Her [[persistence]] paid off: after ten rejections she got the job.
attainable: v attain = достигать; adj attainable = достижимый; adj unattainable = недостижимый; n attainment = достижение (результат)
@ Set yourself small, [[attainable]] goals and you won’t give up.
@ The magazine promotes an [[unattainable]] ideal of beauty that makes girls miserable.
procrastinate: v procrastinate = откладывать на потом; n procrastination = прокрастинация, откладывание; n procrastinator = тот, кто вечно откладывает
@ Stop [[procrastination]] before it starts: do the hardest task first.
@ I’m a terrible [[procrastinator]]: I still haven’t done last year’s photos.
commitment: v commit = обязаться, посвятить себя; совершить; n commitment = обязательство, преданность делу; adj committed = преданный делу; adj noncommittal = уклончивый
@ She is deeply [[committed]] to her students.
@ Learning a language requires time and [[commitment]].
incentive: v incentivise = стимулировать, мотивировать; n incentive = стимул; n disincentive = сдерживающий фактор, антистимул
@ Bonuses give the staff an [[incentive]] to work harder.
@ High taxes can act as a [[disincentive]] and stop people from starting a business.
daunting: v daunt = пугать, обескураживать; adj daunting = пугающий своей сложностью; adj dauntless = неустрашимый; adj undaunted = не сломленный, не испугавшийся; adv dauntingly = пугающе
@ Speaking to a room of 300 people is a [[daunting]] prospect.
@ [[Undaunted]] by the rain, they carried on with the picnic.
consistent: adj consistent = последовательный, стабильный; adv consistently = стабильно, неизменно; n consistency = последовательность, стабильность; adj inconsistent = непоследовательный, противоречивый; n inconsistency = непоследовательность, противоречие
@ She has [[consistently]] scored above 80 per cent.
@ The witness’s story was [[inconsistent]]: it changed every time he told it.

permanently: adj permanent = постоянный; adv permanently = навсегда, постоянно; n permanence = постоянство, неизменность; adj impermanent = непостоянный, временный; n impermanence = непостоянство, бренность
@ After years of moving, she longed for a sense of [[permanence]].
@ The accident left him [[permanently]] deaf in one ear.
hesitate: v hesitate = колебаться, медлить; n hesitation = колебание; adj hesitant = нерешительный; adv hesitantly = нерешительно; n hesitancy = нерешительность
@ He said yes without a moment’s [[hesitation]].
~ hesitancy
@ She was [[hesitant]] about signing the contract, so she asked a lawyer.
reluctant: adj reluctant = делающий неохотно; adv reluctantly = неохотно; n reluctance = нежелание, неохота
@ He [[reluctantly]] agreed to lend me the car.
@ I understand her [[reluctance]] to talk about the past.
remorse: n remorse = раскаяние; adj remorseful = раскаивающийся; adj remorseless = безжалостный, неумолимый; adv remorsefully = с раскаянием; adv remorselessly = безжалостно, неумолимо
@ He looked genuinely [[remorseful]] and apologised to everyone.
@ The [[remorseless]] killer showed no pity for his victims.
inevitable: adj inevitable = неизбежный; adv inevitably = неизбежно; n inevitability = неизбежность
@ If you never rest, you will [[inevitably]] fall ill.
@ Philosophers have long written about the [[inevitability]] of death.
impulsive: n impulse = импульс, порыв; adj impulsive = импульсивный; adv impulsively = импульсивно; n impulsiveness = импульсивность
@ On an [[impulse]], I bought two tickets to Lisbon.
@ She [[impulsively]] kissed him on the cheek and ran away.
irrevers: v reverse = повернуть вспять, отменить; adj reversible = обратимый; двусторонний (об одежде); adj irreversible = необратимый; adv irreversibly = необратимо; n reversal = полная перемена, отмена
@ If caught early, the disease is [[reversible]].
@ The factory has [[irreversibly]] damaged the river: nothing will ever live there again.
contemplate: v contemplate = размышлять, обдумывать; n contemplation = размышление, созерцание; adj contemplative = задумчивый, созерцательный; adv contemplatively = задумчиво
@ She sat by the window, lost in [[contemplation]].
@ After the funeral everyone was in a quiet, [[contemplative]] mood.
dilemma: n dilemma = дилемма, трудный выбор
! Производных в обычной речи нет. Запомните сочетания: face a dilemma, be in a dilemma, a moral dilemma.
yearn: v yearn = тосковать, страстно желать; n yearning = страстное желание, тоска; adv yearningly = с тоской, страстно
@ Exiles often [[yearn]] for their homeland all their lives.
@ He felt a deep [[yearning]] for the simple life of his childhood.

inherit: v inherit = унаследовать; n inheritance = наследство; adj inherited = унаследованный; n heir = наследник; v disinherit = лишить наследства
@ She spent her entire [[inheritance]] in two years.
@ The old man threatened to [[disinherit]] his son if he married her.
mumble: v mumble = бормотать; n mumble = бормотание; n mumbler = тот, кто говорит невнятно; adj mumbled = произнесённый невнятно
@ Speak up and don’t [[mumble]]!
@ We heard a [[mumbled]] apology, but he wouldn’t look at us.
sibling: n sibling = брат или сестра
! Производных в обычной речи нет. Запомните сочетания: sibling rivalry (соперничество между братьями и сёстрами), an elder / a younger sibling.
upbringing: v bring up = воспитывать; n upbringing = воспитание (в семье); adj well brought up = хорошо воспитанный
@ It isn’t easy to [[bring up]] three children on your own.
@ He had a strict religious [[upbringing]].
hospitality: adj hospitable = гостеприимный; n hospitality = гостеприимство; adv hospitably = гостеприимно; adj inhospitable = негостеприимный, суровый (о месте)
@ The villagers were poor but extremely [[hospitable]].
@ Few plants can survive in such an [[inhospitable]] climate.
considerate: v consider = обдумывать, учитывать; adj considerate = внимательный к другим; adj inconsiderate = невнимательный к другим; n consideration = внимание, соображение, фактор; adj considerable = значительный; adv considerably = значительно
@ It was very [[considerate]] of you to call and ask how I was.
@ It’s [[inconsiderate]] to play loud music at three in the morning.
tactful: n tact = такт; adj tactful = тактичный; adj tactless = бестактный; adv tactfully = тактично; adv tactlessly = бестактно
@ Asking about her divorce at dinner was really [[tactless]].
@ She [[tactfully]] changed the subject when she saw he was upset.
quarrel: v quarrel = ссориться; n quarrel = ссора; adj quarrelsome = вздорный, склонный к ссорам
@ They [[quarrel]] about money almost every day.
@ Nobody wants to sit next to our [[quarrelsome]] neighbour.
reconcile: v reconcile = мирить, примирять; n reconciliation = примирение; adj reconciled = помирившийся; смирившийся; adj irreconcilable = непримиримый
@ They were finally [[reconciled]] after ten years of silence.
@ The couple divorced because of [[irreconcilable]] differences.
nostalgic: n nostalgia = ностальгия; adj nostalgic = ностальгический; adv nostalgically = с ностальгией
@ Old songs always make me feel [[nostalgic]].
@ My grandparents talk [[nostalgically]] about their student days.

exhausting: v exhaust = изматывать, исчерпывать; adj exhausting = изнурительный; adj exhausted = измотанный; n exhaustion = изнеможение; adj exhaustive = исчерпывающий, всесторонний; adv exhaustively = исчерпывающе
@ After eight lessons in a row I was [[exhausted]].
@ The runner collapsed from [[exhaustion]] just before the finish.
despair: v despair = отчаиваться; n despair = отчаяние; adj despairing = полный отчаяния; adj desperate = отчаянный; остро нуждающийся; adv desperately = отчаянно, крайне; n desperation = отчаяние, безысходность
@ She gave a [[despairing]] look at the pile of dirty dishes.
~ desperate
@ The survivors were [[desperately]] in need of food and water.
crave: v crave = жаждать, очень хотеть; n craving = острое желание, тяга
@ When I’m tired, I [[crave]] sugar.
@ I had a sudden [[craving]] for chocolate at midnight.
trigger: v trigger = вызывать, запускать; n trigger = спусковой крючок; то, что вызывает реакцию
! Глагол и существительное совпадают: Stress can trigger a headache. Stress is a common trigger. Запомните: pull the trigger, a trigger for something.
moderation: adj moderate = умеренный; v moderate = смягчать; вести обсуждение; n moderation = умеренность; adv moderately = умеренно; n moderator = модератор, ведущий; adj immoderate = неумеренный
@ Chocolate is fine in [[moderation]].
@ The film was only [[moderately]] successful, so there won’t be a second one.
willpower: n will = воля; завещание; n willpower = сила воли; adj willing = готовый, согласный; adj unwilling = не желающий; adv willingly = охотно; n willingness = готовность
@ She is always [[willing]] to help a colleague.
@ What I like about him is his [[willingness]] to admit his mistakes.
tedious: n tedium = скука, нудность; adj tedious = нудный; adv tediously = нудно, утомительно
@ Filling in forms is a [[tedious]] job.
@ The speech was [[tediously]] long, and half the audience fell asleep.
gradual: adj gradual = постепенный; adv gradually = постепенно
@ There has been a [[gradual]] improvement in his health.
@ The noise [[gradually]] died away.
deliberate: adj deliberate = намеренный, обдуманный; adv deliberately = намеренно; неторопливо; v deliberate = обсуждать, взвешивать; n deliberation = обсуждение, раздумье
@ After hours of [[deliberation]], the jury reached a verdict.
@ It wasn’t an accident: he broke the window [[deliberately]].
mindless: n mind = ум, разум; adj mindless = бездумный; adv mindlessly = бездумно; adj mindful = осознанный, помнящий о чём-то; n mindfulness = осознанность
@ Be [[mindful]] of other people’s feelings.
@ I spent the whole evening [[mindlessly]] scrolling through my phone.

virtue: n virtue = добродетель, достоинство; adj virtuous = добродетельный; adv virtuously = добродетельно; с видом праведника
@ Patience is a [[virtue]].
@ In the old tale, a [[virtuous]] young woman is rewarded for her kindness.
poverty: adj poor = бедный; n poverty = бедность, нищета; adj impoverished = обнищавший; v impoverish = доводить до нищеты; обеднять; adv poorly = плохо, скудно
@ Millions of people still live in [[poverty]].
@ Teachers there are [[poorly]] paid and often have a second job.
frugal: adj frugal = бережливый, скромный; adv frugally = бережливо, скромно; n frugality = бережливость
@ They live [[frugally]] and never throw food away.
@ My grandmother’s [[frugality]] came from the hungry years after the war.
lavish: adj lavish = роскошный, щедрый; adv lavishly = роскошно, щедро; v lavish = щедро осыпать (lavish praise on); n lavishness = роскошь, расточительность
@ They had a [[lavish]] wedding with 400 guests.
@ The palace was [[lavishly]] decorated with gold and marble.
bargain: n bargain = выгодная покупка; сделка; v bargain = торговаться; n bargaining = торг, переговоры
@ This coat was a real [[bargain]]: it was half price.
@ After a lot of [[bargaining]], we got the carpet for 50 euros.
greedy: n greed = жадность; adj greedy = жадный; adv greedily = жадно; n greediness = жадность
@ The scandal was caused by pure human [[greed]].
~ greediness
@ The hungry children [[greedily]] ate everything on the table.
durable: adj durable = прочный, долговечный; n durability = прочность, долговечность; n duration = продолжительность
@ Please stay in your seats for the [[duration]] of the flight.
@ These boots are famous for their [[durability]]: mine have lasted ten years.
disposable: v dispose = избавляться (dispose of something); n disposal = утилизация; распоряжение (at your disposal); adj disposable = одноразовый
@ How do you [[dispose]] of old batteries?
@ The city has a problem with the [[disposal]] of plastic waste.
substantial: n substance = вещество; суть, содержание; adj substantial = значительный; adv substantially = значительно; adj insubstantial = незначительный, непрочный; v substantiate = обосновать, подкрепить доказательствами
@ Prices have risen [[substantially]] since last year.
@ Can you [[substantiate]] your claim with any evidence?
possession: v possess = обладать, владеть; n possession = владение; вещь; adj possessive = собственнический, ревнивый; n possessiveness = чувство собственника; n possessor = обладатель
@ A jealous, [[possessive]] partner can make your life miserable.
@ The police found him in [[possession]] of a stolen passport.
`);
