// Course content. Words: hanzi|pinyin|meaning. Sentences: tokens split by spaces|English.
// Dialogue: first line is the partner (A), the learner always plays B.
export const NAMES = `王芳|Wáng Fāng|Wang Fang (name)
大卫|Dàwèi|David (name)
小李|Xiǎo Lǐ|Xiao Li (name)
上海|Shànghǎi|Shanghai`;

export const RESCUE = `对不起，我 听 不 懂。|Sorry, I don't understand.
请 再 说 一 遍。|Please say it again.
请 说 慢 一点儿。|Please speak a little slower.
这 个 用 汉语 怎么 说？|How do you say this in Chinese?
这 是 什么 意思？|What does this mean?
我 在 学习 汉语。|I'm learning Chinese.
我 会 说 一点儿 汉语。|I can speak a little Chinese.
等 一下，我 想想。|Wait a second, let me think.`;

export const UNITS = [
{ id:'u1', stage:1, zh:'你好', title:'Hello', goal:'Greet someone and ask how they are',
tip:['Questions are easy: just add 吗','Say a normal sentence, then put 吗 on the end. The word order never changes. 你好 becomes 你好吗？'],
words:`你好|nǐ hǎo|hello
你|nǐ|you
好|hǎo|good; fine
吗|ma|(makes a yes/no question)
我|wǒ|I; me
很|hěn|very
呢|ne|(and you? / what about…?)
也|yě|also; too
不|bù|not; no
他|tā|he; him
她|tā|she; her
谢谢|xièxie|thank you
不客气|bú kèqi|you're welcome
再见|zàijiàn|goodbye`,
sentences:`你 好 吗？|How are you?
我 很 好。|I'm very well.
我 很 好，你 呢？|I'm well, and you?
我 也 很 好，谢谢。|I'm also well, thank you.
她 好 吗？|Is she well?
他 不 好。|He is not well.
谢谢 你！|Thank you!
不客气，再见！|You're welcome, goodbye!`,
talk:{ title:'Bumping into a friend', scene:'You meet Wang Fang on the street.', lines:`你好！|Hello!
你好！|Hello!
你 好 吗？|How are you?
我 很 好，谢谢。你 呢？|I'm well, thanks. And you?
我 也 很 好。|I'm well too.
再见！|Goodbye!
再见！|Goodbye!` }},

{ id:'u2', stage:1, zh:'你叫什么', title:'Names & people', goal:'Introduce yourself and say where you are from',
tip:['是 links two nouns','A 是 B means “A is B”. Don’t use it with adjectives: “I am well” is 我很好, not 我是好.'],
words:`叫|jiào|to be called
什么|shénme|what
名字|míngzi|name
谁|shéi|who
是|shì|to be (am, is, are)
人|rén|person; people
中国|Zhōngguó|China
美国|Měiguó|the United States
老师|lǎoshī|teacher
学生|xuésheng|student
朋友|péngyou|friend
认识|rènshi|to know (a person); to meet
高兴|gāoxìng|happy; glad
的|de|(shows possession, like 's)
我们|wǒmen|we; us`,
sentences:`你 叫 什么 名字？|What is your name?
我 叫 大卫。|My name is David.
他 是 谁？|Who is he?
她 是 我 的 老师。|She is my teacher.
你 是 中国 人 吗？|Are you Chinese?
我 不 是 学生。|I'm not a student.
我们 是 朋友。|We are friends.
认识 你 很 高兴。|Nice to meet you.`,
talk:{ title:'First meeting', scene:'A new classmate walks up to you.', lines:`你好！你 叫 什么 名字？|Hello! What's your name?
你好！我 叫 大卫。你 呢？|Hello! I'm David. And you?
我 叫 王芳。认识 你 很 高兴。|I'm Wang Fang. Nice to meet you.
认识 你 我 也 很 高兴。|Nice to meet you too.
你 是 美国 人 吗？|Are you American?
是，我 是 美国 人。|Yes, I'm American.
你 是 老师 吗？|Are you a teacher?
不 是，我 是 学生。|No, I'm a student.` }},

{ id:'u3', stage:1, zh:'一二三', title:'Numbers & age', goal:'Count to 99 and talk about age',
tip:['Two words for two','Count with 二, but use 两 before a counting word: 两个人 (two people), 两岁 (two years old).'],
words:`几|jǐ|how many (a few)
岁|suì|years old
一|yī|one
二|èr|two (counting)
三|sān|three
八|bā|eight
两|liǎng|two (of something)
多|duō|many; how (much)
大|dà|big; old (age)
四|sì|four
五|wǔ|five
六|liù|six
七|qī|seven
九|jiǔ|nine
十|shí|ten`,
sentences:`你 几 岁？|How old are you? (to a child)
你 多 大？|How old are you? (to an adult)
我 二十五 岁。|I'm twenty-five.
他 八 岁。|He is eight.
你 的 朋友 多 大？|How old is your friend?
她 不 是 三十 岁。|She isn't thirty.
老师 四十六 岁。|The teacher is forty-six.
我 的 朋友 也 二十 岁。|My friend is also twenty.`,
talk:{ title:'How old are you?', scene:'Chatting with Wang Fang after class.', lines:`大卫，你 多 大？|David, how old are you?
我 二十五 岁。你 呢？|I'm twenty-five. And you?
我 二十三 岁。|I'm twenty-three.
他 是 谁？|Who is he?
他 是 我 的 老师。|He's my teacher.
老师 多 大？|How old is the teacher?
他 四十 岁。|He's forty.` }},

{ id:'u4', stage:1, zh:'我的家', title:'Family & pets', goal:'Say who is in your family',
tip:['Things need a counter','Between a number and a noun goes a counting word. 个 works for almost everything: 一个人, 三个朋友.'],
words:`有|yǒu|to have; there is
没有|méiyǒu|to not have
猫|māo|cat
狗|gǒu|dog
爱|ài|to love
家|jiā|home; family
个|gè|(general counting word)
只|zhī|(counting word for animals)
小|xiǎo|small; little
女儿|nǚ'ér|daughter
儿子|érzi|son
和|hé|and; with
爸爸|bàba|dad
妈妈|māma|mom`,
sentences:`你 家 有 几 个 人？|How many people are in your family?
我 家 有 四 个 人。|There are four people in my family.
我 有 一 个 女儿。|I have a daughter.
我 没有 儿子。|I don't have a son.
你 有 猫 吗？|Do you have a cat?
我 有 一 只 小 狗。|I have a little dog.
我 爱 我 的 家。|I love my family.
爸爸 和 妈妈 也 很 好。|Dad and Mom are well too.`,
talk:{ title:'About your family', scene:'Wang Fang is curious about your family.', lines:`你 家 有 几 个 人？|How many people are in your family?
我 家 有 三 个 人，爸爸、妈妈 和 我。|Three: my dad, my mom and me.
你 有 狗 吗？|Do you have a dog?
没有，我 有 两 只 猫。你 呢？|No, I have two cats. And you?
我 有 一 只 狗，它 叫 大卫。|I have a dog. It's called David.
我 也 叫 大卫！|I'm called David too!` },
extra:`它|tā|it`},

{ id:'u5', stage:1, zh:'吃和喝', title:'Food & drink', goal:'Say what you want to eat and drink',
tip:['想 + verb = would like to','Put 想 before what you want to do: 我想喝茶. For things you generally like, swap in 喜欢: 我喜欢喝茶.'],
words:`吃|chī|to eat
喝|hē|to drink
想|xiǎng|to want to; to think
喜欢|xǐhuan|to like
茶|chá|tea
水|shuǐ|water
咖啡|kāfēi|coffee
菜|cài|dish; food
米饭|mǐfàn|rice
水果|shuǐguǒ|fruit
苹果|píngguǒ|apple
杯|bēi|cup of; glass of
杯子|bēizi|cup; glass
饭店|fàndiàn|restaurant`,
sentences:`你 想 吃 什么？|What do you want to eat?
我 想 喝 茶。|I want to drink tea.
我 想 喝 一 杯 水。|I'd like a glass of water.
你 喜欢 吃 中国 菜 吗？|Do you like Chinese food?
我 很 喜欢 吃 米饭。|I really like eating rice.
她 不 喜欢 喝 咖啡。|She doesn't like coffee.
我 有 三 个 苹果。|I have three apples.
我 喜欢 吃 水果。|I like eating fruit.`,
talk:{ title:'Hungry?', scene:'You and Wang Fang are looking for food.', lines:`你 想 吃 什么？|What do you want to eat?
我 想 吃 中国 菜。|I want to eat Chinese food.
好！你 喜欢 吃 米饭 吗？|Great! Do you like rice?
喜欢，我 很 喜欢 吃 米饭。|Yes, I really like rice.
你 想 喝 什么？|What do you want to drink?
我 想 喝 一 杯 茶。|I'd like a cup of tea.
我 也 想 喝 茶。|I'd like tea too.` }},

{ id:'u6', stage:1, zh:'多少钱', title:'Shopping', goal:'Ask the price and react to it',
tip:['太…了 is your reaction phrase','Wrap an adjective in 太…了 to say “too” or “so”: 太贵了！ Too expensive! 太好了！ Great!'],
words:`买|mǎi|to buy
钱|qián|money
多少|duōshao|how much; how many
块|kuài|yuan (money, spoken)
百|bǎi|hundred
这|zhè|this
那|nà|that
些|xiē|some; (these, those)
商店|shāngdiàn|shop
东西|dōngxi|thing; stuff
衣服|yīfu|clothes
漂亮|piàoliang|pretty; beautiful
贵|guì|expensive
太|tài|too; so
了|le|(change or finished action)
一点儿|yìdiǎnr|a little`,
sentences:`这 个 多少 钱？|How much is this?
那 个 三十五 块。|That one is thirty-five yuan.
太 贵 了！|Too expensive!
我 想 买 这 个。|I want to buy this one.
这 些 苹果 多少 钱？|How much are these apples?
你 的 衣服 很 漂亮。|Your clothes are very pretty.
我 买 了 很 多 东西。|I bought a lot of things.
那 个 商店 的 东西 不 贵。|The things in that shop aren't expensive.`,
talk:{ title:'At the market', scene:'You spot something you like at a stall.', lines:`你好！你 想 买 什么？|Hello! What would you like to buy?
这 个 多少 钱？|How much is this?
这 个 一百 块。|This one is one hundred yuan.
太 贵 了！那 个 呢？|Too expensive! What about that one?
那 个 五十 块，也 很 漂亮。|That one is fifty, and it's pretty too.
好，我 买 那 个。|OK, I'll buy that one.
谢谢！再见！|Thank you! Goodbye!` }},

{ id:'u7', stage:1, zh:'几点了', title:'Time & dates', goal:'Tell the time and talk about days',
tip:['Time goes before the action','Say when before what: 我明天去 (I tomorrow go). Dates go big to small: year, month, day.'],
words:`现在|xiànzài|now
点|diǎn|o'clock
分钟|fēnzhōng|minute
今天|jīntiān|today
明天|míngtiān|tomorrow
昨天|zuótiān|yesterday
上午|shàngwǔ|morning (before noon)
中午|zhōngwǔ|noon
下午|xiàwǔ|afternoon
星期|xīngqī|week
月|yuè|month
号|hào|day of the month; number
年|nián|year
时候|shíhou|time; moment`,
sentences:`现在 几 点？|What time is it now?
现在 三 点。|It's three o'clock now.
今天 星期 几？|What day of the week is it?
今天 星期 五。|Today is Friday.
明天 几 月 几 号？|What's the date tomorrow?
明天 八 月 六 号。|Tomorrow is August 6th.
我们 什么 时候 吃饭？|When do we eat?
我 昨天 下午 买 了 衣服。|I bought clothes yesterday afternoon.`,
talk:{ title:'What day is it?', scene:'You have lost track of time.', lines:`今天 星期 几？|What day is it today?
今天 星期 四。|Today is Thursday.
现在 几 点？|What time is it now?
现在 下午 两 点。|It's two in the afternoon.
明天 是 几 号？|What's the date tomorrow?
明天 是 二十 号。|Tomorrow is the 20th.
太 好 了！明天 我 三十 岁！|Great! I turn thirty tomorrow!` }},

{ id:'u8', stage:1, zh:'去哪儿', title:'Going places', goal:'Say where you are going and how',
tip:['How you travel comes first','坐 + vehicle, then 去 + place: 我坐飞机去北京. Literally “I sit plane go Beijing”.'],
words:`去|qù|to go
来|lái|to come
回|huí|to return; to go back
在|zài|to be at; in
哪|nǎ|which
哪儿|nǎr|where
坐|zuò|to sit; to go by
出租车|chūzūchē|taxi
飞机|fēijī|airplane
怎么|zěnme|how
北京|Běijīng|Beijing
学校|xuéxiào|school
医院|yīyuàn|hospital`,
sentences:`你 去 哪儿？|Where are you going?
我 去 学校。|I'm going to school.
医院 在 哪儿？|Where is the hospital?
你 怎么 去 北京？|How are you getting to Beijing?
我 坐 飞机 去。|I'm going by plane.
我们 坐 出租车 回 家。|We're taking a taxi home.
你 是 哪 个 学校 的 学生？|Which school are you a student at?
他 明天 来 我 家。|He's coming to my home tomorrow.`,
talk:{ title:'Where are you off to?', scene:'Wang Fang sees you with a suitcase.', lines:`大卫，你 去 哪儿？|David, where are you going?
我 去 北京。|I'm going to Beijing.
太 好 了！你 怎么 去？|Great! How are you getting there?
我 坐 飞机 去。|I'm going by plane.
你 什么 时候 回 来？|When are you coming back?
我 星期 五 回 来。|I'm coming back on Friday.
好，再见！|OK, bye!` }},

{ id:'u9', stage:1, zh:'在哪里', title:'At home', goal:'Say where things are',
tip:['Place words follow the noun','“On the table” is 桌子上 (table-on). “In the house” is 家里 (home-in). It’s the reverse of English.'],
words:`里|lǐ|in; inside
上|shàng|on; up
下|xià|under; down
前面|qiánmiàn|in front
后面|hòumiàn|behind
桌子|zhuōzi|table; desk
椅子|yǐzi|chair
电脑|diànnǎo|computer
电视|diànshì|television
看|kàn|to look; to watch; to read
看见|kànjiàn|to see
开|kāi|to open; to turn on; to drive
住|zhù|to live (somewhere)
睡觉|shuìjiào|to sleep`,
sentences:`你 住 在 哪儿？|Where do you live?
我 住 在 北京。|I live in Beijing.
我 的 电脑 在 桌子 上。|My computer is on the table.
猫 在 椅子 下 睡觉。|The cat is sleeping under the chair.
杯子 里 有 水。|There is water in the cup.
医院 在 学校 后面。|The hospital is behind the school.
你 看见 我 的 狗 了 吗？|Have you seen my dog?
我 在 家 看 电视。|I'm at home watching TV.`,
talk:{ title:'Where’s the cat?', scene:'You can’t find your cat anywhere.', lines:`你 在 看 什么？|What are you looking at?
你 看见 我 的 猫 了 吗？|Have you seen my cat?
在 桌子 上 吗？|Is it on the table?
不 在，桌子 上 没有。|No, it's not on the table.
在 椅子 下 吗？|Is it under the chair?
我 看见 了！猫 在 电视 后面。|I see it! The cat is behind the TV.
太 好 了！|Great!` }},

{ id:'u10', stage:1, zh:'工作学习', title:'Work & study', goal:'Say what you do and what you can do',
tip:['会 = a skill you learned','会 goes before the verb: 我会说汉语 (I can speak Chinese). For “not”, say 不会.'],
words:`工作|gōngzuò|work; to work; job
做|zuò|to do; to make
学习|xuéxí|to study; to learn
汉语|Hànyǔ|Chinese (language)
会|huì|can (learned skill)
说|shuō|to speak; to say
说话|shuōhuà|to talk
读|dú|to read aloud
写|xiě|to write
字|zì|character
书|shū|book
本|běn|(counting word for books)
同学|tóngxué|classmate
医生|yīshēng|doctor
都|dōu|all; both`,
sentences:`你 做 什么 工作？|What work do you do?
我 是 医生，在 医院 工作。|I'm a doctor. I work in a hospital.
我 会 说 一点儿 汉语。|I can speak a little Chinese.
你 会 写 这 个 字 吗？|Can you write this character?
我 不 会 写 汉字。|I can't write Chinese characters.
我 买 了 两 本 书。|I bought two books.
我们 都 学习 汉语。|We all study Chinese.
我 的 同学 在 说话。|My classmate is talking.`,
talk:{ title:'What do you do?', scene:'Small talk with someone at a party.', lines:`你 做 什么 工作？|What do you do for work?
我 是 老师。你 呢？|I'm a teacher. And you?
我 在 医院 工作，我 是 医生。|I work in a hospital. I'm a doctor.
你 会 说 汉语！|You can speak Chinese!
我 会 说 一点儿。|I can speak a little.
你 会 写 汉字 吗？|Can you write characters?
会，我 会 写 我 的 名字。|Yes, I can write my name.` }},

{ id:'u11', stage:1, zh:'天气', title:'Weather & calls', goal:'Chat about weather and make a phone call',
tip:['怎么样 asks “how is it?”','Put it after almost anything: 天气怎么样？ How’s the weather? 这个怎么样？ How about this one?'],
words:`天气|tiānqì|weather
冷|lěng|cold
热|rè|hot
下雨|xià yǔ|to rain
怎么样|zěnmeyàng|how is it?; how about it?
喂|wéi|hello? (on the phone)
打电话|dǎ diànhuà|to make a phone call
听|tīng|to listen
电影|diànyǐng|movie
对不起|duìbuqǐ|sorry
没关系|méi guānxi|it's OK; no problem
请|qǐng|please; to invite
能|néng|can; to be able to`,
sentences:`今天 天气 怎么样？|How's the weather today?
今天 太 热 了。|It's too hot today.
昨天 很 冷，也 下雨 了。|Yesterday was cold, and it rained too.
明天 会 下雨 吗？|Will it rain tomorrow?
对不起，我 不 能 去。|Sorry, I can't go.
没关系，我们 明天 去。|It's OK, we'll go tomorrow.
我 在 打电话。|I'm on the phone.
我 想 请 你 看 电影。|I'd like to take you to a movie.`,
talk:{ title:'A phone call', scene:'Your phone rings. It’s Wang Fang.', lines:`喂？大卫，你 在 做 什么？|Hello? David, what are you doing?
我 在 家 看 书。|I'm at home reading.
今天 下午 去 看 电影，怎么样？|How about a movie this afternoon?
对不起，今天 我 不 能 去。|Sorry, I can't go today.
没关系。明天 呢？|That's OK. What about tomorrow?
明天 天气 怎么样？|How's the weather tomorrow?
很 好，不 冷 也 不 热。|Very nice, not cold and not hot.
太 好 了，我们 明天 去！|Great, let's go tomorrow!` }},

{ id:'u12', stage:1, zh:'别停', title:'Keep it going', goal:'Survive when you don’t understand',
tip:['Don’t switch to English','A slow or broken reply in Chinese still counts. Learn these rescue lines first and use them every time you get stuck.'],
words:`先生|xiānsheng|Mr.; sir
小姐|xiǎojiě|Miss
少|shǎo|few; little
懂|dǒng|to understand
知道|zhīdào|to know (a fact)
意思|yìsi|meaning
再|zài|again
遍|biàn|(one) time through
慢|màn|slow
用|yòng|to use
可以|kěyǐ|can; may; OK
等|děng|to wait
一下|yíxià|for a moment; a bit
想想|xiǎngxiang|to think about it`,
sentences:`对不起，我 听 不 懂。|Sorry, I don't understand.
请 再 说 一 遍。|Please say it again.
请 说 慢 一点儿。|Please speak a little slower.
这 个 字 是 什么 意思？|What does this character mean?
这 个 用 汉语 怎么 说？|How do you say this in Chinese?
我 不 知道。|I don't know.
请 等 一下。|Please wait a moment.
我 可以 坐 在 这 个 椅子 上 吗？|May I sit in this chair?`,
talk:{ title:'You’re too fast!', scene:'A stranger speaks quickly. Hold on.', lines:`先生，你好！你 去 哪儿？|Hello, sir! Where are you going?
对不起，我 听 不 懂。请 再 说 一 遍。|Sorry, I don't understand. Please say it again.
你 想 去 哪儿？|Where do you want to go?
请 说 慢 一点儿。|Please speak a little slower.
好。你 — 想 — 去 — 哪儿？|OK. Where — do you — want — to go?
我 想 去 医院。医院 在 哪儿？|I want to go to the hospital. Where is it?
在 前面。你 的 汉语 很 好！|It's just ahead. Your Chinese is very good!
谢谢，我 会 说 一点儿。|Thanks, I can speak a little.` }},

{ id:'u13', stage:2, zh:'点菜', title:'At a restaurant', goal:'Order a meal and pay for it',
tip:['要 is how people really order','我要这个 (I want this) is normal and polite in a restaurant. Point at the menu and say it.'],
words:`要|yào|to want; will
碗|wǎn|bowl (of)
牛肉|niúròu|beef
面条|miàntiáo|noodles
服务员|fúwùyuán|waiter; waitress
点菜|diǎn cài|to order food
菜单|càidān|menu
鸡肉|jīròu|chicken (meat)
辣|là|spicy
别|bié|don't
好吃|hǎochī|delicious
啤酒|píjiǔ|beer
买单|mǎidān|to pay the bill`,
sentences:`服务员，我们 要 点菜。|Waiter, we'd like to order.
我 要 一 碗 牛肉 面条。|I'll have a bowl of beef noodles.
这 个 菜 辣 吗？|Is this dish spicy?
请 别 太 辣。|Not too spicy, please.
我 不 吃 鸡肉。|I don't eat chicken.
这 个 菜 太 好吃 了！|This dish is so good!
请 给 我 看 一下 菜单。|Please let me see the menu.
服务员，买单！|Waiter, the bill please!`,
extra:`给|gěi|to give; for`,
talk:{ title:'Table for one', scene:'A busy noodle shop. The waiter comes over.', lines:`你好！请 看 一下 菜单。你 要 吃 什么？|Hello! Here's the menu. What would you like to eat?
我 要 一 碗 牛肉 面条。|I'll have a bowl of beef noodles.
你 能 吃 辣 的 吗？|Can you eat spicy food?
能 吃 一点儿，请 别 太 辣。|A little. Not too spicy, please.
好。你 要 喝 什么？|OK. What would you like to drink?
我 要 一 杯 啤酒。|I'll have a glass of beer.
面条 来 了！好吃 吗？|Here are your noodles! Are they good?
很 好吃！服务员，买单。|Delicious! The bill, please.
一共 四十八 块。|That's 48 yuan in total.` }},

{ id:'u14', stage:2, zh:'喝咖啡', title:'Café & delivery', goal:'Order a coffee exactly how you like it',
tip:['还是 asks “this or that?”','Offer a choice with A 还是 B？ 热的还是冰的？ Hot or iced? Answer with just the one you want.'],
words:`冰|bīng|ice; iced
牛奶|niúnǎi|milk
糖|táng|sugar; candy
加|jiā|to add
还是|háishi|or (in a question)
给|gěi|to give; for
带走|dài zǒu|to take away
这儿|zhèr|here
外卖|wàimài|food delivery
一共|yígòng|altogether
还|hái|still; also
奶茶|nǎichá|milk tea`,
sentences:`你 要 热 的 还是 冰 的？|Do you want it hot or iced?
我 要 一 杯 冰 咖啡。|I'll have an iced coffee.
请 别 加 糖。|No sugar, please.
可以 加 一点儿 牛奶 吗？|Can you add a little milk?
在 这儿 喝 还是 带走？|For here or to go?
一共 多少 钱？|How much is it altogether?
你 还 要 什么？|What else would you like?
今天 太 冷 了，我们 点 外卖。|It's too cold today, let's order delivery.`,
talk:{ title:'One iced coffee', scene:'You’re at the counter of a café.', lines:`你好，你 要 喝 什么？|Hi, what would you like to drink?
我 要 一 杯 咖啡。|I'll have a coffee.
热 的 还是 冰 的？|Hot or iced?
冰 的，请 别 加 糖。|Iced, no sugar please.
要 加 牛奶 吗？|Would you like milk?
可以 加 一点儿。|You can add a little.
在 这儿 喝 还是 带走？|For here or to go?
带走。一共 多少 钱？|To go. How much is it?
二十二 块。请 等 一下。|22 yuan. One moment please.` }},

{ id:'u15', stage:2, zh:'买衣服', title:'Bargaining', goal:'Try things on and get a better price',
tip:['Ask for less with 一点儿','Adjective + 一点儿 means “a bit more…”: 便宜一点儿 (a bit cheaper), 大一点儿 (a bit bigger).'],
words:`便宜|piányi|cheap
件|jiàn|(counting word for clothes)
穿|chuān|to wear
试|shì|to try
颜色|yánsè|color
红色|hóngsè|red
黑色|hēisè|black
卖|mài|to sell
付钱|fù qián|to pay
微信|Wēixìn|WeChat
打折|dǎzhé|to give a discount
最|zuì|most; -est
吧|ba|(suggestion: let's…, OK?)`,
sentences:`可以 便宜 一点儿 吗？|Can it be a bit cheaper?
这 件 衣服 怎么 卖？|How much are you selling this for?
我 可以 试 一下 吗？|Can I try it on?
有 大 一点儿 的 吗？|Do you have a bigger one?
我 喜欢 黑色 的。|I like the black one.
这 件 有 什么 颜色？|What colors does this come in?
可以 用 微信 付钱 吗？|Can I pay with WeChat?
今天 打折，最 便宜 了。|There's a discount today, it's the cheapest.`,
talk:{ title:'Bargain hard', scene:'You found a jacket. Get the price down.', lines:`这 件 很 漂亮，试 一下 吧！|This one's pretty, try it on!
有 黑色 的 吗？|Do you have it in black?
有。你 穿 很 好看！|Yes. It looks great on you!
这 件 怎么 卖？|How much is this one?
三百 块。|Three hundred yuan.
太 贵 了！可以 便宜 一点儿 吗？|Too expensive! Can it be a bit cheaper?
二百五十 块，怎么样？|How about two hundred fifty?
二百 块 吧！|Make it two hundred!
好 吧，卖 给 你 了。|All right, it's yours.
可以 用 微信 付钱 吗？|Can I pay with WeChat?` , },
extra:`好看|hǎokàn|good-looking`},

{ id:'u16', stage:2, zh:'问路', title:'Getting around', goal:'Ask for directions and follow them',
tip:['离 measures distance','A 离 B 远吗？ asks “Is A far from B?” 地铁站离这儿远吗？ Is the subway far from here?'],
words:`地铁|dìtiě|subway
站|zhàn|station; stop
洗手间|xǐshǒujiān|restroom
路|lù|road
走|zǒu|to walk; to go
往|wǎng|toward
左|zuǒ|left
右|yòu|right
左边|zuǒbian|left side
右边|yòubian|right side
拐|guǎi|to turn
到|dào|to arrive; to
离|lí|from (distance)
远|yuǎn|far
近|jìn|near
请问|qǐngwèn|excuse me, may I ask`,
sentences:`请问，洗手间 在 哪儿？|Excuse me, where is the restroom?
地铁 站 怎么 走？|How do I get to the subway station?
往 前 走，再 往 左 拐。|Go straight, then turn left.
离 这儿 远 吗？|Is it far from here?
很 近，走 五 分钟 就 到。|It's close, just five minutes on foot.
商店 在 你 的 右边。|The shop is on your right.
我们 坐 地铁 去 吧。|Let's take the subway.
师傅，我 到 北京 医院。|Driver, I'm going to Beijing Hospital.`,
extra:`前|qián|front; ahead
就|jiù|then; just
师傅|shīfu|driver; master (polite)`,
talk:{ title:'Finding the subway', scene:'You’re lost. Stop someone and ask.', lines:`你好，你 要 去 哪儿？|Hi, where do you need to go?
请问，地铁 站 怎么 走？|Excuse me, how do I get to the subway station?
往 前 走，再 往 右 拐。|Go straight, then turn right.
离 这儿 远 吗？|Is it far from here?
不 远，走 十 分钟。|Not far, ten minutes on foot.
地铁 站 在 左边 还是 右边？|Is the station on the left or the right?
在 左边，商店 后面。|On the left, behind the shop.
谢谢 你！|Thank you!
不客气！|You're welcome!` }},

{ id:'u17', stage:2, zh:'周末', title:'Making plans', goal:'Invite someone out and set a time',
tip:['吧 turns it into “let’s”','Add 吧 to soften an idea: 我们一起去吧 (Let’s go together). It makes you sound natural right away.'],
words:`周末|zhōumò|weekend
一起|yìqǐ|together
时间|shíjiān|time
有空|yǒu kòng|to be free
忙|máng|busy
早上|zǎoshang|early morning
晚上|wǎnshang|evening
见面|jiànmiàn|to meet up
没问题|méi wèntí|no problem
觉得|juéde|to think; to feel
行|xíng|OK; all right
半|bàn|half (past)
门口|ménkǒu|entrance; doorway`,
sentences:`你 周末 有空 吗？|Are you free this weekend?
我们 一起 吃饭 吧。|Let's eat together.
我 明天 晚上 很 忙。|I'm busy tomorrow evening.
我们 几 点 见面？|What time shall we meet?
晚上 六 点 半，行 吗？|Is half past six OK?
没问题！|No problem!
我 觉得 这 个 电影 很 好看。|I think this movie is good.
我们 在 地铁 站 门口 见面。|Let's meet at the subway entrance.`,
extra:`吃饭|chīfàn|to eat (a meal)`,
talk:{ title:'Dinner on Saturday', scene:'Xiao Li messages you about the weekend.', lines:`周末 有空 吗？|Free this weekend?
星期 六 有空。你 想 做 什么？|I'm free on Saturday. What do you want to do?
我们 一起 吃饭 吧！|Let's have dinner together!
太 好 了！几 点 见面？|Great! What time shall we meet?
晚上 六 点 行 吗？|Is six in the evening OK?
六 点 我 还 在 工作，六 点 半 吧。|I'm still working at six. Let's say half past six.
没问题。在 哪儿 见面？|No problem. Where shall we meet?
在 地铁 站 门口 见面 吧。|Let's meet at the subway entrance.
好，周末 见！|OK, see you at the weekend!` ,},
extra2:`见|jiàn|to see; to meet`},

{ id:'u18', stage:2, zh:'聊天', title:'Small talk', goal:'Answer the questions everyone asks a learner',
tip:['Say how long, then 了','Duration comes after the verb: 我学了三个月了 means “I’ve been studying for three months (and still am)”.'],
words:`从|cóng|from
外国|wàiguó|foreign country
学|xué|to learn
多久|duōjiǔ|how long
已经|yǐjīng|already
因为|yīnwèi|because
所以|suǒyǐ|so; therefore
非常|fēicháng|extremely
有意思|yǒu yìsi|interesting
难|nán|difficult
旅游|lǚyóu|to travel
第一次|dì yī cì|the first time
为什么|wèishénme|why`,
sentences:`你 从 哪儿 来？|Where are you from?
你 学 汉语 多久 了？|How long have you been learning Chinese?
我 已经 学 了 三 个 月 了。|I've already been learning for three months.
汉语 难 吗？|Is Chinese hard?
有 一点儿 难，但是 非常 有意思。|It's a bit hard, but really interesting.
你 为什么 学 汉语？|Why are you learning Chinese?
因为 我 喜欢 中国 菜。|Because I love Chinese food.
这 是 我 第一次 来 中国。|This is my first time in China.`,
extra:`但是|dànshì|but`,
talk:{ title:'Taxi driver chat', scene:'The driver hears you speak Chinese.', lines:`你 的 汉语 非常 好！你 从 哪儿 来？|Your Chinese is great! Where are you from?
谢谢！我 从 美国 来。|Thanks! I'm from America.
你 学 汉语 多久 了？|How long have you been learning Chinese?
我 学 了 六 个 月 了。|I've been learning for six months.
你 觉得 汉语 难 吗？|Do you think Chinese is hard?
有 一点儿 难，但是 很 有意思。|It's a bit hard, but very interesting.
你 为什么 学 汉语？|Why are you learning Chinese?
因为 我 想 来 中国 旅游。|Because I wanted to travel in China.
这 是 你 第一次 来 吗？|Is this your first time here?
是，这 是 第一次。|Yes, it's my first time.` }},

{ id:'u19', stage:2, zh:'我的一天', title:'Daily routine', goal:'Describe your day from morning to night',
tip:['以后 comes after the event','“After work” is 下班以后 (finish-work after). Link steps with 然后, “and then”.'],
words:`每天|měi tiān|every day
起床|qǐchuáng|to get up
早饭|zǎofàn|breakfast
晚饭|wǎnfàn|dinner
上班|shàngbān|to go to work
下班|xiàbān|to finish work
公司|gōngsī|company; office
开始|kāishǐ|to start
以后|yǐhòu|after; later
然后|ránhòu|and then
累|lèi|tired
休息|xiūxi|to rest`,
sentences:`你 每天 几 点 起床？|What time do you get up every day?
我 早上 七 点 起床。|I get up at seven in the morning.
我 吃 早饭，然后 去 公司。|I eat breakfast, then go to the office.
你 几 点 开始 上班？|What time do you start work?
下班 以后 我 很 累。|I'm tired after work.
我 想 休息 一下。|I want to rest for a bit.
我 每天 晚上 学习 汉语。|I study Chinese every evening.
我们 晚上 七 点 吃 晚饭。|We have dinner at seven in the evening.`,
talk:{ title:'Long day?', scene:'A colleague chats with you by the lift.', lines:`你 今天 累 吗？|Are you tired today?
很 累，我 早上 六 点 起床。|Very. I got up at six this morning.
你 每天 都 六 点 起床 吗？|Do you get up at six every day?
是，我 八 点 开始 上班。|Yes, I start work at eight.
下班 以后 你 做 什么？|What do you do after work?
我 吃 晚饭，然后 学习 汉语。|I have dinner, then study Chinese.
你 要 休息 一下！|You need to rest a bit!
对，周末 我 休息。|Right, I rest at the weekend.` ,},
extra:`对|duì|right; correct`},

{ id:'u20', stage:2, zh:'爱好', title:'Hobbies', goal:'Talk about what you do for fun',
tip:['比 makes comparisons','A 比 B + adjective: 今天比昨天热 (Today is hotter than yesterday). No 很 needed.'],
words:`运动|yùndòng|sport; to exercise
跑步|pǎobù|to run; to jog
唱歌|chànggē|to sing
音乐|yīnyuè|music
玩|wán|to play; to have fun
游戏|yóuxì|game
手机|shǒujī|cell phone
拍照|pāizhào|to take photos
经常|jīngcháng|often
有时候|yǒu shíhou|sometimes
比|bǐ|compared to; than
爱好|àihào|hobby`,
sentences:`你 有 什么 爱好？|What are your hobbies?
我 喜欢 听 音乐。|I like listening to music.
我 经常 跑步。|I often go running.
有时候 我 在 家 玩 游戏。|Sometimes I play games at home.
你 会 唱歌 吗？|Can you sing?
我 觉得 跑步 比 游戏 有意思。|I think running is more fun than games.
可以 帮 我 拍照 吗？|Can you take a photo for me?
我 每天 都 运动。|I exercise every day.`,
extra:`帮|bāng|to help`,
talk:{ title:'What do you do for fun?', scene:'Getting to know Xiao Li better.', lines:`你 有 什么 爱好？|What are your hobbies?
我 喜欢 听 音乐，也 喜欢 拍照。|I like listening to music, and taking photos.
你 经常 运动 吗？|Do you exercise often?
有时候 跑步。你 呢？|Sometimes I run. And you?
我 喜欢 玩 手机 游戏。|I like playing phone games.
你 会 唱歌 吗？|Can you sing?
会！我们 周末 一起 去 唱歌 吧。|Yes! Let's go sing together this weekend.
没问题，我 唱歌 比 你 好听！|No problem, I sing better than you!` },
extra2:`好听|hǎotīng|nice to listen to`},

{ id:'u21', stage:2, zh:'看病', title:'Feeling sick', goal:'Tell a doctor or pharmacist what’s wrong',
tip:['Body part + 疼','To say something hurts, name it and add 疼: 头疼 (headache), 肚子疼 (stomach ache).'],
words:`舒服|shūfu|comfortable; well
生病|shēngbìng|to get sick
疼|téng|to hurt
头|tóu|head
肚子|dùzi|belly; stomach
发烧|fāshāo|to have a fever
感冒|gǎnmào|to have a cold
身体|shēntǐ|body; health
药|yào|medicine
药店|yàodiàn|pharmacy
应该|yīnggāi|should
次|cì|time(s); occasion`,
sentences:`我 不 舒服。|I don't feel well.
你 怎么 了？|What's wrong?
我 头 疼，也 发烧。|I have a headache and a fever.
我 觉得 我 感冒 了。|I think I have a cold.
你 应该 多 喝 水。|You should drink more water.
这 个 药 怎么 吃？|How do I take this medicine?
一 天 吃 三 次。|Take it three times a day.
请问，药店 在 哪儿？|Excuse me, where is the pharmacy?`,
extra:`天|tiān|day`,
talk:{ title:'At the doctor', scene:'You woke up feeling awful.', lines:`你好，你 怎么 了？|Hello, what's wrong?
我 不 舒服，头 很 疼。|I don't feel well. My head really hurts.
发烧 吗？|Do you have a fever?
有 一点儿 发烧。|I have a slight fever.
什么 时候 开始 的？|When did it start?
昨天 晚上 开始 的。|It started last night.
你 感冒 了，要 吃 药。|You have a cold. You need medicine.
这 个 药 一 天 吃 几 次？|How many times a day do I take it?
一 天 三 次。多 喝 水，多 休息。|Three times a day. Drink lots of water and rest.
好，谢谢 医生。|OK, thank you, doctor.` }},

{ id:'u22', stage:2, zh:'住酒店', title:'Hotels & travel', goal:'Check in and catch your train',
tip:['Give the name, then the ask','Start with what you have: 我预订了房间 (I booked a room). Then ask: 可以…吗？'],
words:`酒店|jiǔdiàn|hotel
房间|fángjiān|room
预订|yùdìng|to book
护照|hùzhào|passport
晚|wǎn|night; late
房卡|fángkǎ|room key card
行李|xíngli|luggage
火车|huǒchē|train
机场|jīchǎng|airport
票|piào|ticket
张|zhāng|(counting word for flat things)
出发|chūfā|to set off
放|fàng|to put; to leave`,
sentences:`我 预订 了 一 个 房间。|I booked a room.
我 要 住 两 晚。|I'm staying two nights.
这 是 我 的 护照。|This is my passport.
一 晚 多少 钱？|How much is it per night?
行李 可以 放 在 这儿 吗？|Can I leave my luggage here?
我 要 买 一 张 去 上海 的 票。|I'd like a ticket to Shanghai.
火车 几 点 出发？|What time does the train leave?
从 这儿 到 机场 要 多久？|How long does it take from here to the airport?`,
talk:{ title:'Checking in', scene:'You arrive at the hotel front desk.', lines:`你好！你 预订 了 吗？|Hello! Do you have a booking?
预订 了，我 叫 大卫。|Yes, my name is David.
请 给 我 看 一下 你 的 护照。|May I see your passport, please?
好，这 是 我 的 护照。|Sure, here's my passport.
你 要 住 几 晚？|How many nights are you staying?
我 要 住 三 晚。|I'm staying three nights.
这 是 房卡，你 的 房间 是 八〇六。|Here's your key card. You're in room 806.
从 这儿 到 机场 要 多久？|How long does it take to get to the airport from here?
坐 出租车 要 四十 分钟。|Forty minutes by taxi.` }},

{ id:'u23', stage:2, zh:'帮帮我', title:'Solving problems', goal:'Get help when something goes wrong',
tip:['帮 + person + action','帮我看一下 = “take a look for me”. Start with 你可以帮我…吗？ and add what you need.'],
words:`帮忙|bāngmáng|to help; to do a favor
问题|wèntí|problem; question
找|zhǎo|to look for
找到|zhǎodào|to find
丢|diū|to lose (something)
坏|huài|broken; bad
没电|méi diàn|out of battery
充电|chōngdiàn|to charge
密码|mìmǎ|password
号码|hàomǎ|(phone) number
告诉|gàosu|to tell
发|fā|to send
钱包|qiánbāo|wallet`,
sentences:`你 可以 帮 我 一下 吗？|Can you help me for a moment?
我 的 手机 没电 了。|My phone is out of battery.
我 可以 在 这儿 充电 吗？|Can I charge it here?
我 的 钱包 丢 了。|I lost my wallet.
房间 里 的 电视 坏 了。|The TV in the room is broken.
请 告诉 我 密码。|Please tell me the password.
你 的 手机 号码 是 多少？|What's your phone number?
我 找到 我 的 护照 了！|I found my passport!`,
talk:{ title:'Lost wallet', scene:'You left your wallet in a café.', lines:`你好，有 什么 问题 吗？|Hello, is something wrong?
我 的 钱包 丢 了。你 可以 帮 我 吗？|I lost my wallet. Can you help me?
是 什么 颜色 的？|What color is it?
是 黑色 的，里面 有 护照。|It's black, and there's a passport inside.
你 坐 在 哪儿？|Where were you sitting?
我 坐 在 门口 的 椅子 上。|I sat on the chair by the entrance.
请 等 一下，我 找 一下。|One moment, I'll have a look.
谢谢，我 的 手机 也 没电 了。|Thanks. My phone is out of battery too.
找到 了！这 是 你 的 吗？|Found it! Is this yours?
是 我 的！太 谢谢 你 了！|It's mine! Thank you so much!` ,},
extra:`里面|lǐmiàn|inside`},

{ id:'u24', stage:2, zh:'说出来', title:'Real conversation', goal:'Share opinions, stories and plans',
tip:['过 = have you ever','Verb + 过 talks about experience: 我去过北京 (I’ve been to Beijing). For “never”, use 没: 我没去过.'],
words:`过|guo|(have done before)
没|méi|not (past)
真|zhēn|really
但是|dànshì|but
如果|rúguǒ|if
希望|xīwàng|to hope
其实|qíshí|actually
特别|tèbié|especially; special
开心|kāixīn|happy
放心|fàngxīn|to not worry
努力|nǔlì|to work hard
越来越|yuè lái yuè|more and more
下次|xià cì|next time`,
sentences:`你 去 过 北京 吗？|Have you ever been to Beijing?
我 没 去 过，但是 很 想 去。|I haven't, but I'd love to go.
其实 我 觉得 不 难。|Actually, I don't think it's hard.
如果 明天 不 下雨，我们 就 去。|If it doesn't rain tomorrow, we'll go.
我 今天 特别 开心。|I'm especially happy today.
放心 吧，没问题。|Don't worry, it's no problem.
你 的 汉语 越来越 好 了。|Your Chinese is getting better and better.
希望 下次 再 见面！|I hope we meet again!`,
talk:{ title:'Saying goodbye', scene:'Your last evening with Xiao Li.', lines:`这 次 旅游 怎么样？|How was your trip?
特别 开心！中国 菜 真 好吃。|I had such a good time! Chinese food is really delicious.
你 去 过 上海 吗？|Have you been to Shanghai?
没 去 过，但是 很 想 去。|I haven't, but I'd love to go.
如果 你 下次 来，我们 一起 去 吧。|If you come next time, let's go together.
好！我 希望 明年 再 来。|Yes! I hope to come again next year.
你 的 汉语 越来越 好 了！|Your Chinese is getting better and better!
其实 我 还 要 努力 学习。|Actually, I still need to study hard.
放心 吧，你 没问题！|Don't worry, you'll be fine!
谢谢 你，下次 见！|Thank you, see you next time!` ,},
extra:`明年|míngnián|next year`},
];

// Tone training: same syllable, four tones.
export const TONE_SETS = [
['ma','妈','麻','马','骂'],['ba','八','拔','把','爸'],['shi','诗','十','使','是'],['tang','汤','糖','躺','烫'],
['qing','轻','情','请','庆'],['guo','锅','国','果','过'],['yu','淤','鱼','雨','玉'],['fei','飞','肥','匪','费'],
['jiao','交','嚼','脚','叫'],['qian','千','钱','浅','欠'],['shu','书','熟','鼠','树'],['wu','屋','无','五','雾'],
['xi','西','习','洗','戏'],['yi','衣','姨','椅','易'],['hua','花','滑','','画'],['mai','','埋','买','卖'],
['tian','天','甜','舔',''],['wen','温','文','吻','问'],['tu','秃','图','土','兔'],['bao','包','薄','饱','抱'],
];

export const HSK1 = '爱 八 爸爸 杯子 北京 本 不客气 不 菜 茶 吃 出租车 打电话 大 的 点 电脑 电视 电影 东西 都 读 对不起 多 多少 儿子 二 饭店 飞机 分钟 高兴 个 工作 狗 汉语 好 号 喝 和 很 后面 回 会 几 家 叫 今天 九 开 看 看见 块 来 老师 了 冷 里 六 妈妈 吗 买 猫 没关系 没有 米饭 名字 明天 哪 哪儿 那 呢 能 你 年 女儿 朋友 漂亮 苹果 七 前面 钱 请 去 热 人 认识 三 商店 上 上午 少 谁 什么 十 时候 是 书 水 水果 睡觉 说 四 岁 他 她 太 天气 听 同学 喂 我 我们 五 喜欢 下 下午 下雨 先生 现在 想 小 小姐 些 写 谢谢 星期 学生 学习 学校 一 一点儿 医生 医院 衣服 椅子 有 月 再见 在 怎么 怎么样 这 中国 中午 住 桌子 字 昨天 坐 做'.split(' ');

// Extra example sentences for words the unit sentences don't use.
export const BONUS = `u3|一 二 三！|One, two, three!
u7|现在 九 点。|It's nine o'clock now.
u13|这 个 饭店 的 菜 很 好吃。|The food at this restaurant is delicious.
u6|这 个 两 百 块。|This one is two hundred yuan.
u8|我 上午 去 学校。|I go to school in the morning.
u7|我们 中午 十二 点 吃饭。|We eat at twelve noon.
u9|我 在 北京 住 了 一 年。|I lived in Beijing for a year.
u10|他 会 开 出租车。|He can drive a taxi.
u11|请 读 这 个 字。|Please read this character aloud.
u12|小姐，你 好！|Hello, miss!
u12|我 的 钱 很 少。|I have very little money.
u12|等 一下，我 想想。|Wait a second, let me think.
u14|我 想 喝 一 杯 冰 奶茶。|I'd like an iced milk tea.
u15|这 件 红色 的 很 漂亮。|This red one is pretty.
u16|请问，去 医院 的 路 怎么 走？|Excuse me, which way is it to the hospital?
u17|你 明天 有 时间 吗？|Do you have time tomorrow?
u18|我 是 外国 人。|I'm a foreigner.
u19|我 很 累，所以 在 家 休息。|I'm tired, so I'm resting at home.
u21|他 生病 了，不 能 来。|He's sick, he can't come.
u21|我 肚子 疼。|My stomach hurts.
u21|你 身体 怎么样？|How is your health?
u22|酒店 在 机场 前面。|The hotel is in front of the airport.
u23|你 可以 帮忙 吗？|Can you help?
u23|请 给 我 发 微信。|Please send me a WeChat message.`;
