// 摇一摇签筒 · Lucky-stick fortunes — 8 sticks × 4 categories × 10 original 签文 = 320 (stick 8 = 下签 with 化解), plus 宜 tips and lucky colours.
// Written for PrintNest. Not copied from any temple 签文 collection (a few lines quote or adapt public-domain classical poems).
// tier: 0 = 上上签, 1 = 上签, 2 = 中签, 3 = 下签.   Each 签文: [poem 中文, explanation 中文, explanation English]
// 下签 entries add [化解 中文, remedy English]: what to do about it, so every slip ends on something useful.
const QIAN = [
// ===== 第一签 · 金龙腾云 · 上上签
{ n: 1, tier: 0, name: ['金龙腾云', 'Golden Dragon Soars'],
  career: [
   ['金龙出海云千叠，一跃青天万里行', '大展身手的时候到了，新机会接连出现，大胆往前冲。', 'Your moment has arrived. New chances keep coming, so charge ahead with confidence.'],
   ['东风已到船帆满，不必回头看旧滩', '时机成熟，别再犹豫，把握眼前的项目，成果会超出预期。', 'The wind is behind you. Stop hesitating; the project in front of you will beat expectations.'],
   ['青云直上无阻挡，贵人携手入高堂', '有贵人提拔，升职加薪有望，记得多表现、多发声。', 'A mentor lifts you up. Promotion or a raise is likely, so speak up and show your work.'],
   ['一声雷动春山醒，百业逢时百事成', '新年开局顺，适合开新计划、谈合作、换跑道。', 'A strong start to the year. Great time to launch plans, sign deals or change lanes.'],
   ['龙门高处千帆过，独占鳌头第一名', '竞争中脱颖而出，考试、面试、比赛都有好成绩。', 'You stand out from the crowd. Exams, interviews and contests go your way.'],
   ['旭日东升照四方，手中笔墨写华章', '你的能力被看见，作品和点子会带来好名声。', 'Your talent gets noticed. Your work and ideas bring you a good name.'],
   ['云开万里风正好，大鹏展翅上九霄', '心里想做的大事，现在就是起飞的时机。', 'That big thing you dream of doing? Now is the time for take-off.'],
   ['金鳞岂是池中物，一遇风云便化龙', '别小看自己，一个机会就能让你脱胎换骨。', 'Never sell yourself short. One opportunity can transform you completely.'],
   ['春雷一响惊天地，满园桃李尽开花', '团队合作顺利，带的人、做的事都开花结果。', 'Teamwork flows. The people you lead and the work you plant all bear fruit.'],
   ['长风破浪正当时，直挂云帆济沧海', '大胆出发，困难会在你面前让路。', 'Set sail boldly. Obstacles will step aside for you.']
  ],
  love: [
   ['龙吟凤和声相应，天作之合在今春', '桃花旺盛，单身的会遇到心动的人，有伴的感情更甜。', 'Romance blooms. Singles meet someone special; couples grow sweeter.'],
   ['红线一牵千里外，有缘自会到门前', '缘分已经在路上，不用急，自然会遇见。', 'Fate is already on its way. No need to rush; you will meet.'],
   ['花好月圆人长久，并肩同看万家灯', '感情稳定美满，适合计划未来，见家长、谈婚事都顺。', 'Love is steady and full. Good time to plan a future together, even meet the family.'],
   ['一笑倾城春意暖，两心相印不须言', '你们之间不用多说也懂彼此，默契满分。', 'You understand each other without words. Perfect harmony.'],
   ['云中锦字传佳信，喜鹊枝头报好音', '有好消息传来，可能是告白、重逢或喜事。', 'Good news is coming: a confession, a reunion or a celebration.'],
   ['春风吹暖桃花面，人面桃花相映红', '你的魅力大增，多出去走走，会被欣赏。', 'Your charm is at its peak. Go out more; someone is admiring you.'],
   ['金龙绕柱情深重，一诺千金到白头', '遇到的是认真的人，这段感情值得珍惜。', 'This person is sincere. This love is worth treasuring.'],
   ['双燕归来檐下暖，旧时人是眼前人', '身边的人就是对的人，多一点陪伴就更圆满。', 'The right one is already beside you. A little more time together makes it perfect.'],
   ['红烛高照喜盈门，百年好合福满堂', '感情有大进展，喜事临门。', 'Big steps forward in love. Celebration is at the door.'],
   ['心有灵犀一点通，千言万语在笑中', '勇敢表达心意，对方也在等你开口。', 'Say how you feel. The other person is waiting for you to speak first.']
  ],
  wealth: [
   ['金龙吐珠财满屋，五路财神齐进门', '财运大旺，正财偏财都有，收入明显增加。', 'Wealth pours in from every direction. Income rises noticeably.'],
   ['春水初生涨满池，聚沙成塔积千金', '小钱慢慢变大钱，现在开始储蓄投资正好。', 'Small money grows big. A perfect time to start saving or investing.'],
   ['一本万利逢佳运，生意兴隆达三江', '做生意的大吉，客人多、订单多。', 'Business booms: more customers, more orders.'],
   ['宝船满载归港口，金银堆满米满仓', '之前的努力开始回本，会有一笔不错的进账。', 'Past efforts pay off. A nice sum is on its way to you.'],
   ['财星高照福星临，左手进来右手迎', '意外之财可期，可能是红包、奖金或中奖。', 'Unexpected money may appear: an ang pao, a bonus or a lucky win.'],
   ['金鸡报晓财门开，一年好运从头来', '年初财运最旺，好好规划，全年都富足。', 'Your money luck peaks early this year. Plan well and the whole year stays rich.'],
   ['龙腾四海通商路，八方来财步步高', '适合拓展新渠道、新客户，财路越走越宽。', 'Open new channels and find new customers. Your path to wealth widens.'],
   ['点石成金凭巧手，好点子里出黄金', '你的点子能赚钱，大胆试一试副业。', 'Your ideas can earn money. Give that side hustle a try.'],
   ['春种一粒秋万颗，今朝播下明朝收', '现在的投入，将来会有丰厚回报。', 'What you invest now will return many times over.'],
   ['金玉满堂常富足，家和自然万事兴', '家里和睦，财运自然稳稳上升。', 'A happy home brings steady, rising fortune.']
  ],
  health: [
   ['龙精虎猛身如铁，百病不侵福寿长', '身体状态极佳，精力充沛，做什么都有劲。', 'You are in top shape, full of energy for anything.'],
   ['春山如笑草木新，一身轻快胜少年', '身体轻盈，心情开朗，像回到年轻时。', 'Light body, bright mood, like being young again.'],
   ['旭日初升阳气足，晨风一吹病全消', '多晒太阳、早起运动，小毛病会自己好。', 'Get sunshine and morning exercise; small ailments will fade away.'],
   ['心宽体胖笑口开，福如东海寿南山', '心情好就是最好的补品，长寿有福。', 'A happy heart is the best tonic. Long life and blessings.'],
   ['金龙护体平安在，出入四方皆顺风', '出门平安，旅行顺利，家人健康。', 'Safe travels, smooth trips and healthy family.'],
   ['一夜好眠春梦甜，醒来满面是春风', '睡眠质量好，气色红润。', 'Sound sleep and a glowing complexion.'],
   ['清泉一饮心头静，百脉通畅气自和', '多喝水、放轻松，身体会越来越好。', 'Drink more water and relax; your body keeps getting better.'],
   ['旧疾如冰逢暖日，一朝化尽水长流', '老毛病有好转的迹象，坚持就好。', 'Old aches are melting away like ice in the sun. Keep it up.'],
   ['步履生风登高顶，回头一望万山低', '适合挑战运动目标，体能会进步很多。', 'Great time to set a fitness goal. Your stamina will jump.'],
   ['福星照命添寿禄，满堂儿孙笑声多', '全家健康平安，笑声不断。', 'The whole family is healthy and full of laughter.']
  ]
},
// ===== 第二签 · 丹凤朝阳 · 上上签
{ n: 2, tier: 0, name: ['丹凤朝阳', 'Phoenix Greets the Sun'],
  career: [
   ['丹凤朝阳鸣九皋，声闻于天众人瞧', '你会成为焦点，作品、表现都被大家看见。', 'All eyes turn to you. Your work and performance get the spotlight.'],
   ['梧桐树上凤来仪，良禽择木正逢时', '找到适合你的平台，换工作或接新职位都大吉。', 'You find the right stage. A new job or role is highly favoured.'],
   ['百鸟朝凤齐来贺，一呼百应好开张', '人缘极好，号召力强，适合带团队、办活动。', 'People rally around you. Great for leading a team or running an event.'],
   ['金榜题名春风里，满城争看少年郎', '考试、证照、比赛有好结果，努力不会白费。', 'Exams, certificates and contests turn out well. Your hard work counts.'],
   ['凤凰浴火羽更新，一飞冲天惊四邻', '经历过的辛苦会变成你的翅膀，今年翻身。', 'Past struggles become your wings. This year you rise.'],
   ['春江水暖鸭先知，先人一步占先机', '你比别人早看见机会，快一步出手就赢。', 'You spot chances before others. Move one step early and win.'],
   ['彩云追月路光明，一步一阶上天庭', '事业稳步上升，每一步都踩得很实。', 'Your career climbs steadily, every step on solid ground.'],
   ['好风凭借力扶摇，送我青云上碧霄', '借助合作伙伴和平台的力量，事半功倍。', 'Ride on partners and platforms. Half the effort, double the result.'],
   ['凤鸣岐山天下知，一纸好名传万里', '口碑好，客户主动介绍客户。', 'Your reputation spreads. Clients bring you more clients.'],
   ['朝阳一出满山红，百事开头便成功', '新开始特别顺，第一步就做对了。', 'New beginnings go smoothly. You got the first step right.']
  ],
  love: [
   ['凤求凰兮琴声远，知音一曲到天边', '会遇到懂你的人，兴趣相投，聊得来。', 'You meet someone who truly gets you. Shared interests, easy talks.'],
   ['鸾凤和鸣春正好，月老今年最偏心', '今年桃花特别旺，月老站在你这边。', 'This year the matchmaker is clearly on your side.'],
   ['比翼双飞天地阔，同心同德共朝阳', '两人目标一致，一起努力，越走越好。', 'You share the same goals. Working together, you go far.'],
   ['满城春色都看遍，一回眸处百花开', '有人在悄悄喜欢你，多留意身边。', 'Someone quietly likes you. Look around a little more.'],
   ['红豆生南国枝头，一颗相思寄远人', '异地或久别的感情有好消息，思念会被回应。', 'Long-distance or long-apart love gets good news. Your longing is answered.'],
   ['金风玉露一相逢，便胜人间无数回', '一次特别的相遇，会让你记很久。', 'One special meeting will stay with you for a long time.'],
   ['凤冠霞帔喜临门，良辰吉日定终身', '适合求婚、订婚或许下承诺。', 'Great time to propose, get engaged or make a promise.'],
   ['桃花潭水深千尺，不及君心一片真', '对方对你很真心，可以放心付出。', 'Their feelings are sincere. You can give your heart safely.'],
   ['一树梅花一树诗，有情人在画中时', '约会浪漫顺利，留下美好回忆。', 'Dates go beautifully and leave lovely memories.'],
   ['双飞燕子衔泥忙，共筑新巢暖洋洋', '一起计划生活，如搬家、存钱、旅行，都很顺。', 'Planning life together, moving, saving or travelling, all goes well.']
  ],
  wealth: [
   ['凤栖梧桐引金来，聚宝盆中宝满怀', '财运亨通，钱会主动找上门。', 'Money flows freely and even comes looking for you.'],
   ['春风送暖入财门，日进斗金笑开颜', '收入增加，生意和工作都有好进账。', 'Income rises from both business and work.'],
   ['百花齐放蜂蝶来，客似云来门不开', '生意好到忙不过来，记得多准备货。', 'Business gets so busy you can barely keep up. Stock up.'],
   ['凤凰不落无宝地，脚下处处是金沙', '你在的地方就有机会，好好经营身边资源。', 'Wherever you stand, there is opportunity. Make use of what you have.'],
   ['朝霞满天晴万里，一年财运旺到底', '全年财运稳定上升，没有大起大落。', 'Steady money luck all year, no wild ups and downs.'],
   ['良禽择木木生金，选对方向赚满襟', '选对方向就能赚钱，相信你的判断。', 'Pick the right direction and profit follows. Trust your judgement.'],
   ['彩凤衔来如意珠，一年四季不愁无', '有稳定的收入来源，不用为钱担心。', 'A steady source of income means no money worries.'],
   ['春光正好莫蹉跎，一分耕耘十分收', '付出一分，回报十分，勤快就有钱。', 'Put in one, get back ten. Diligence pays.'],
   ['凤翼一展千里外，远方生意送财来', '外地、海外或网上的生意特别旺。', 'Out-of-town, overseas or online business is especially strong.'],
   ['金凤送福到家门，红包多到数不清', '新年红包多，人情往来带来好运。', 'Plenty of ang pao this New Year. Good relationships bring luck.']
  ],
  health: [
   ['凤舞九天身轻盈，一身正气百邪清', '身体轻盈，免疫力好，很少生病。', 'Light on your feet with strong immunity. Rarely ill.'],
   ['朝阳一照百病除，满面红光精神足', '早睡早起晒太阳，气色和精神都很好。', 'Early nights, early sun: great colour and spirit.'],
   ['春水溶溶养百花，心平气和养年华', '心情平稳，身体也跟着健康。', 'A calm mind keeps the body healthy.'],
   ['凤凰涅槃身复新，旧伤旧病尽离身', '康复顺利，手术、调养都有好结果。', 'Recovery goes smoothly. Treatment and rest bring good results.'],
   ['青山绿水常为伴，一口清气胜仙丹', '多去户外走走，大自然是最好的药。', 'Get outdoors. Nature is the best medicine.'],
   ['凤鸣声里心欢喜，笑一笑来少一少', '多笑多开心，越活越年轻。', 'Laugh more and you grow younger.'],
   ['百鸟和鸣春意浓，一家老少乐融融', '家人健康和睦，长辈身体硬朗。', 'The family is healthy and happy; elders are strong.'],
   ['步步登高身更健，一年更比一年强', '坚持运动，体能一年比一年好。', 'Keep exercising and you get stronger every year.'],
   ['安居乐业心常乐，平平安安过一年', '全年平安顺遂，出入无忧。', 'A safe and peaceful year, coming and going without worry.'],
   ['梧桐叶茂凤来栖，好眠一夜到天明', '睡得好，精力恢复快。', 'You sleep deeply and recharge fast.']
  ]
},
// ===== 第三签 · 春风送暖 · 上签
{ n: 3, tier: 1, name: ['春风送暖', 'Warm Spring Breeze'],
  career: [
   ['春风送暖入屠苏，万物更新好运图', '新的一年工作顺心，按计划走就会有好结果。', 'Work goes smoothly this year. Follow your plan and it pays off.'],
   ['小荷才露尖尖角，蜻蜓已立上头来', '新项目刚起步就有人看好，继续加油。', 'Your new project barely started and people already believe in it.'],
   ['一年之计在于春，早起三朝当一工', '勤快一点，早点开始，会比别人走得快。', 'Start early and work steady; you will outpace others.'],
   ['东风吹绿千条柳，处处逢人话好音', '人缘好，同事客户都乐意帮你。', 'Good relations: colleagues and clients are happy to help.'],
   ['山间小路花开遍，慢走也能到峰巅', '不用急，一步一步来，目标一定能达到。', 'No rush. Step by step, you will reach the top.'],
   ['好雨知时春夜至，润物无声事渐成', '默默努力会被看见，成绩慢慢浮现。', 'Quiet effort gets noticed. Results show up bit by bit.'],
   ['春江潮水连海平，顺流而下好行舟', '顺着趋势做事，阻力很小。', 'Go with the flow of the trend and there is little resistance.'],
   ['燕子归来寻旧巢，老友相邀共新招', '老朋友、老客户带来新机会。', 'Old friends and past clients bring new opportunities.'],
   ['一枝红杏出墙来，才华自有人来猜', '你的才华藏不住，会被欣赏。', 'Your talent cannot be hidden. Someone will appreciate it.'],
   ['桃李春风一杯酒，同心协力好开头', '团队气氛好，合作项目顺利起步。', 'Team spirit is high; joint projects start well.']
  ],
  love: [
   ['春风吹开心上花，一言一笑暖如家', '相处轻松自在，感情温暖稳定。', 'Easy and comfortable together. Warm, steady love.'],
   ['桃花依旧笑春风，缘分仍在旧时中', '旧情可能复燃，或旧识变新恋。', 'An old flame may rekindle, or a friend may become more.'],
   ['柳絮轻飞落肩头，有人默默看你久', '有人默默关注你，主动一点会有好结果。', 'Someone has been watching you quietly. Take a small step forward.'],
   ['春日迟迟花影长，慢慢相处日久长', '感情需要时间，慢慢来更长久。', 'Love needs time. Go slow and it lasts.'],
   ['一盏清茶两人对，平平淡淡是真情', '平凡的陪伴就是最好的爱。', 'Simple company is the truest love.'],
   ['燕子双双入画堂，同心同住喜洋洋', '同居、搬家或一起旅行都顺利。', 'Moving in together or travelling together goes well.'],
   ['花开堪折直须折，莫待无花空折枝', '喜欢就说出来，别错过时机。', 'If you like them, say so. Don’t miss the moment.'],
   ['春雨绵绵情意浓，小别更胜新婚时', '短暂分开后感情反而更好。', 'A short time apart makes your bond even stronger.'],
   ['东风巧送红丝线，朋友饭局遇良缘', '朋友介绍或聚会中有好缘分。', 'A friend’s introduction or a gathering brings good romance.'],
   ['双手相牵过小桥，风雨同行不动摇', '一起面对困难，感情更坚定。', 'Facing challenges together makes you stronger.']
  ],
  wealth: [
   ['春风得意财源进，细水汇成大江河', '收入稳定增长，小进账慢慢累积。', 'Steady income growth. Small gains add up.'],
   ['春播一亩收十斗，勤劳双手是摇钱', '勤奋就是你的摇钱树。', 'Your hard work is your money tree.'],
   ['东风送来生意客，笑脸迎人钱自来', '服务好、态度好，回头客变多。', 'Good service and a smile bring returning customers.'],
   ['燕子衔泥筑新巢，一点一滴存财宝', '适合开始储蓄计划，越存越多。', 'A good time to start a savings plan. It grows and grows.'],
   ['春雨贵如油满田，小本经营也赚钱', '小生意、小投资也有不错回报。', 'Small businesses and small investments bring decent returns.'],
   ['花开富贵满庭芳，家中添置喜洋洋', '适合添置家用大件，买得划算。', 'Good time to buy something big for the home at a good price.'],
   ['柳暗花明又一村，转个弯来见财门', '换个思路，就能找到新的赚钱方法。', 'Change your angle and you find a new way to earn.'],
   ['春风拂面心情好，贵人随手送红包', '有长辈或上司的意外照顾。', 'An elder or boss may give you an unexpected treat.'],
   ['一年好景君须记，最是橙黄橘绿时', '下半年财运更旺，提早准备。', 'The second half of the year is even better for money. Prepare early.'],
   ['春田插秧行行直，有条有理不怕失', '理财有计划，就不怕乱花。', 'Plan your finances and you won’t overspend.']
  ],
  health: [
   ['春风拂面精神爽，一身轻松上山岗', '精神不错，适合多运动、多走路。', 'Good energy. A great time to walk and move more.'],
   ['春眠不觉晓来迟，多睡一会也无妨', '好好休息，睡饱了身体自然好。', 'Rest well. A good sleep keeps you healthy.'],
   ['新茶一盏清肠胃，少油少盐身轻松', '饮食清淡一点，肠胃会感谢你。', 'Eat lighter; your stomach will thank you.'],
   ['春光明媚好心情，心情好时病不侵', '保持好心情，免疫力也跟着上升。', 'Keep your spirits up and your immunity rises too.'],
   ['小病如风吹即散，喝碗热汤好周全', '小感冒小病很快就好。', 'Small colds and bugs pass quickly.'],
   ['踏青郊外看山花，走走停停也是家', '假期出游有益身心。', 'A holiday trip does body and mind good.'],
   ['春日园中种菜苗，劳动流汗也逍遥', '找个让你动起来的爱好，例如种花、骑车。', 'Find a hobby that gets you moving, like gardening or cycling.'],
   ['老树逢春发新芽，长辈身体渐渐佳', '长辈健康有好转。', 'The health of elders improves.'],
   ['春风化雨润心田，压力随风散天边', '压力减轻，心情变轻松。', 'Stress lifts and your mood lightens.'],
   ['一杯温水一声笑，早晚伸展筋骨好', '每天做做伸展，身体更灵活。', 'Stretch morning and night for a more flexible body.']
  ]
},
// ===== 第四签 · 锦鲤跃门 · 上签
{ n: 4, tier: 1, name: ['锦鲤跃门', 'Koi Leaps the Gate'],
  career: [
   ['锦鲤摆尾逆流上，三跃龙门志更刚', '虽然要努力几次，但最终会成功跨过门槛。', 'It may take a few tries, but you will clear the hurdle.'],
   ['水到渠成功自来，不须强求自然开', '准备足够，结果自然会来。', 'Prepare well and results come naturally.'],
   ['锦鳞游处水生光，小小身手显锋芒', '小角色也能有大表现，抓住每次露脸机会。', 'Even a small role can shine. Seize every chance to show up.'],
   ['一池春水起微澜，新官上任好开端', '新岗位、新工作开局顺利。', 'A new post or job gets off to a good start.'],
   ['鱼游浅水待潮来，潮来一跃上高台', '机会快到了，先把本事练好。', 'Your chance is close. Sharpen your skills while you wait.'],
   ['红鲤成群逐浪高，同行同伴共逍遥', '和伙伴一起努力，效果比单干好。', 'Working with partners beats going alone.'],
   ['池边垂柳映金鳞，耐心钓得大鱼人', '耐心谈判、耐心跟进，大单在后头。', 'Be patient in talks and follow-ups. The big deal comes later.'],
   ['鲤跃清波露锦纹，一身本事众人闻', '你的专业被认可，有人来请教你。', 'Your expertise is recognised; people come to you for advice.'],
   ['逆水行舟用力撑，一篙一篙到前程', '多用一点力，前途就在前面。', 'Push a little harder; your future is just ahead.'],
   ['龙门不远三千尺，今日一跃待明时', '今年打好基础，明年大跃进。', 'Lay the groundwork this year for a big leap next year.']
  ],
  love: [
   ['双鲤游来同一池，有缘千里也相知', '缘分来了挡不住，自然会相遇。', 'When fate comes, nothing stops it. You will meet.'],
   ['鱼水之欢情意长，相依相伴到天荒', '感情和谐，两人相处很合拍。', 'Harmony in love; you two are in sync.'],
   ['锦鲤传书寄相思，一纸情深胜千言', '用心的小信息、小礼物最能打动对方。', 'A thoughtful note or small gift will win their heart.'],
   ['池中水暖鱼儿戏，两人笑闹也甜蜜', '平常的小打小闹也是甜蜜。', 'Even playful teasing is sweet.'],
   ['红鲤一对游荷下，静静守候等花开', '感情需要等待，对方值得你等。', 'This love needs patience, and they are worth the wait.'],
   ['春水初涨鱼儿肥，旧友相逢话当年', '同学会或旧友聚会有心动的感觉。', 'A reunion with old friends may spark something.'],
   ['水清自有鱼来游，心净自有人来求', '做好自己，好的人会被你吸引。', 'Be yourself; the right person will be drawn to you.'],
   ['鲤鱼跳过龙门去，一家团圆喜事多', '家人支持你们的感情。', 'Your family supports your relationship.'],
   ['鱼游水里水含笑，你在心中我自晓', '你们的心意相通，不用担心。', 'Your hearts are connected. No need to worry.'],
   ['一竿一线一扁舟，愿与君同到白头', '适合说出长久的承诺。', 'Time to speak words of lasting commitment.']
  ],
  wealth: [
   ['锦鲤到家年有余，金银满缸米满仓', '年年有余，生活宽裕。', 'Abundance year after year; life feels comfortable.'],
   ['鱼跃龙门财门开，一笔进账笑颜来', '会有一笔不错的收入，可能是奖金或回款。', 'A nice payment is coming, maybe a bonus or a client paying up.'],
   ['池中养鱼鱼生鱼，钱生钱来利滚利', '适合长期储蓄、定存，让钱慢慢长大。', 'Good for long-term saving. Let your money grow slowly.'],
   ['金鳞闪闪满池游，客人多到排长龙', '生意好，摊位、网店都有人气。', 'Business is busy, both your stall and online shop.'],
   ['逆流而上虽辛苦，到了上游满地金', '先辛苦后甜，坚持就有收获。', 'Hard first, sweet later. Persist and you will reap.'],
   ['一网撒下鱼满舱，及时收网莫贪长', '赚到了就要懂得收，见好就收。', 'When you profit, know when to take it off the table.'],
   ['红鲤送福过新年，红包一个接一个', '新年红包和小惊喜不断。', 'Ang pao and small surprises keep coming this New Year.'],
   ['清水养鱼鱼自肥，正当经营财自归', '诚信经营，财运自然好。', 'Honest business naturally brings wealth.'],
   ['鱼儿成群跟着游，合伙生意好兆头', '合伙、团购、拼单都有利。', 'Partnerships and group buys work in your favour.'],
   ['金鱼缸里有乾坤，小小投资也翻身', '小钱投资有不错回报，但要量力而行。', 'Small investments can pay well, but stay within your means.']
  ],
  health: [
   ['鱼游春水自逍遥，一身轻快没烦恼', '身体舒服，没有大问题。', 'You feel good with no major issues.'],
   ['常饮清泉身自洁，多游多动气血通', '多游泳、多运动，气血通畅。', 'Swim and move more for good circulation.'],
   ['锦鲤化龙身更健，一年体魄胜从前', '体能比以前进步。', 'Your fitness is better than before.'],
   ['池水平静心不慌，睡前放下手机忙', '睡前少看手机，睡得更好。', 'Less phone before bed means better sleep.'],
   ['小鱼吃饱不贪多，七分饱时最快活', '吃饭七分饱，肠胃轻松。', 'Eat until seventy percent full and your stomach stays happy.'],
   ['春水暖时鱼上游，手脚暖和百病休', '注意保暖，手脚暖了身体就好。', 'Keep warm; warm hands and feet keep illness away.'],
   ['鲤跃清波水花开，开心一笑病自衰', '心情愉快，小病自愈。', 'A cheerful mood helps minor ailments heal.'],
   ['一池活水长流动，身体也要常活动', '久坐要起来走走。', 'If you sit for long, get up and walk around.'],
   ['红鳞映日照全家，老少平安笑哈哈', '全家平安健康。', 'The whole family is safe and well.'],
   ['水深鱼稳不惊慌，遇事冷静身体强', '遇事冷静，少生气，身体更强。', 'Stay calm and angry less; your body grows stronger.']
  ]
},
// ===== 第五签 · 喜鹊登梅 · 上签
{ n: 5, tier: 1, name: ['喜鹊登梅', 'Magpie on the Plum'],
  career: [
   ['喜鹊登梅报好音，眼前喜事一重重', '工作上会有好消息，例如录取、通过或成交。', 'Good news at work: an offer, an approval or a closed deal.'],
   ['梅花香自苦寒来，熬过冬天好运开', '之前的辛苦值得，好运要来了。', 'Your hard winter was worth it. Good luck is arriving.'],
   ['枝头喜鹊叫喳喳，贵人来访到你家', '有贵人来找你合作。', 'A helpful person comes to you with an offer to work together.'],
   ['一树寒梅白玉条，独开枝上最风骚', '你的特色就是优势，不必跟别人一样。', 'What makes you different is your strength. No need to copy others.'],
   ['鹊桥架起通四方，人脉打开路自宽', '多认识人，路就会越走越宽。', 'Meet more people and your road widens.'],
   ['梅开五福喜相连，好事成双又一年', '一件好事接着另一件，好事成双。', 'Good things come in pairs this year.'],
   ['踏雪寻梅不怕寒，坚持到底见花开', '坚持你的计划，很快会开花。', 'Stick to your plan; it will blossom soon.'],
   ['鹊声一叫天放晴，难题一解事事成', '卡住的难题会有人帮你解开。', 'Someone will help you untangle what has you stuck.'],
   ['梅枝傲雪显精神，众人眼里你最行', '大家看见你的坚持和能力。', 'People see your persistence and ability.'],
   ['喜鹊衔枝筑新窝，新店新业好开锣', '开新店、做新生意有好兆头。', 'Opening a new shop or business has a good omen.']
  ],
  love: [
   ['鹊桥相会七夕时，一年一度胜千回', '等待会有美好的相遇或团聚。', 'Your wait ends with a lovely meeting or reunion.'],
   ['喜鹊双飞上梅梢，好事将近喜相邀', '喜事近了，可能有人邀约你。', 'Happy news is near; someone may ask you out.'],
   ['梅花一枝寄故人，相思化作暖阳春', '想念的人也在想你，主动联系吧。', 'The one you miss is missing you too. Reach out.'],
   ['寒梅独自开窗外，等得春来有人爱', '单身的不要急，春天到了就有人爱。', 'Singles, don’t worry. Love comes with spring.'],
   ['鹊语声声报喜来，红笺一纸有情来', '会收到告白或心意。', 'A confession or token of affection is coming.'],
   ['梅雪争春各有长，两人各有好心肠', '包容彼此的不同，感情更好。', 'Accept your differences and love grows.'],
   ['两只喜鹊共一枝，说说笑笑不分离', '两人相处开心，话题不断。', 'Lots of laughter and never-ending conversations.'],
   ['冬去春来梅自开，冷战过后情更在', '小争吵后会和好，而且更亲近。', 'After a small quarrel you make up and grow closer.'],
   ['喜鹊叫早好兆头，见家长时笑盈盈', '见家长、拜年顺利，对方家人喜欢你。', 'Meeting the family goes well. They like you.'],
   ['一枝梅花两人看，同看雪景共平安', '一起过年，温暖又平安。', 'Spending the New Year together, warm and safe.']
  ],
  wealth: [
   ['喜鹊报喜财入门，眉开眼笑数钞票', '有喜事带来进账。', 'A happy event brings in money.'],
   ['梅开二度财两份，正职兼职都有份', '正职副业都有收入。', 'Both your main job and side hustle earn.'],
   ['鹊巢满满存粮食，未雨绸缪不愁吃', '存一点应急钱，心里更踏实。', 'Keep some emergency savings for peace of mind.'],
   ['梅香引得游人来，摊前人流满满排', '摆摊、市集生意好。', 'Stalls and markets bring good sales.'],
   ['喜上眉梢钱袋鼓，节省之中有财富', '节省开支也是赚钱。', 'Saving on expenses is also earning.'],
   ['鹊衔金枝落庭前，意外小财喜连连', '有小小的意外之财。', 'A small windfall comes your way.'],
   ['寒梅傲立不随风，投资稳健莫跟风', '理财要稳，不要跟风炒作。', 'Invest steadily; don’t follow the hype.'],
   ['一枝报春春满园，一个点子赚满盘', '一个好点子能带来好收入。', 'One good idea can bring good income.'],
   ['喜鹊登门送吉祥，旧债收回笑声扬', '别人欠你的钱会还回来。', 'Money owed to you comes back.'],
   ['梅花五瓣五方财，东南西北都会来', '多方面都有收入机会。', 'Income chances appear from many directions.']
  ],
  health: [
   ['梅花傲雪精神好，寒冬不怕身体牢', '抵抗力强，冬天也不怕。', 'Strong resistance; even cold weather won’t bother you.'],
   ['喜鹊叫醒好清晨，早起散步一身轻', '早起散步，整天有精神。', 'A morning walk gives you energy all day.'],
   ['梅香清淡入心脾，清淡饮食最相宜', '饮食清淡，身体舒服。', 'Light meals keep you comfortable.'],
   ['鹊声喜气入耳来，心情一好百病开', '好心情是最好的药。', 'A good mood is the best medicine.'],
   ['踏雪归来添件衣，冷暖自知不生疾', '天气变化注意添衣。', 'Dress for the weather to avoid getting sick.'],
   ['梅枝虽瘦骨头硬，多练腰背身更正', '注意坐姿，多练核心和腰背。', 'Watch your posture; strengthen your core and back.'],
   ['喜鹊衔来平安符，出门在外皆顺途', '出行平安。', 'Safe travels.'],
   ['寒冬过后春又来，身体慢慢好起来', '身体慢慢恢复。', 'Your body recovers bit by bit.'],
   ['一树梅花一家人，老少安康福满门', '家人健康平安。', 'Health and peace for the whole family.'],
   ['鹊鸣声里歇一歇，忙中偷闲心不累', '忙也要休息，别累坏自己。', 'Take breaks even when busy. Don’t burn out.']
  ]
},
// ===== 第六签 · 细水长流 · 中签
{ n: 6, tier: 2, name: ['细水长流', 'A Gentle, Steady Stream'],
  career: [
   ['细水长流不断头，慢工出细活方休', '进度虽然不快，但稳稳前进就会成功。', 'Progress is slow, but steady steps lead to success.'],
   ['小溪弯弯绕山行，路远自有到时程', '路有点绕，不要放弃，终会到达。', 'The road winds a bit. Don’t quit; you will arrive.'],
   ['一日一砖墙渐高，莫嫌今日砌得少', '每天进步一点点就够了。', 'A little progress each day is enough.'],
   ['水滴石穿非一日，功到自然事自成', '坚持是关键，不要三天打鱼两天晒网。', 'Consistency is key. Don’t start and stop.'],
   ['半山腰上歇歇脚，看清方向再登高', '先停下来想清楚方向，再继续走。', 'Pause to check your direction, then keep climbing.'],
   ['春种还需夏耘苗，秋来方见稻花香', '现在是耕耘期，收获在后面。', 'This is the growing season; harvest comes later.'],
   ['溪水虽浅也行舟，小船灵活好回头', '保持弹性，小步快走，随时调整。', 'Stay flexible: small steps, adjust as you go.'],
   ['一技在身不怕穷，多学一样多条路', '多学一项技能，机会就多一条。', 'Learn one more skill and open one more door.'],
   ['平地起楼先打桩，基础打好才稳当', '先把基础打好，再求快。', 'Build the foundation first, then go fast.'],
   ['涓涓细流汇成河，同事之间少啰嗦', '少计较、多合作，事情会更顺。', 'Fuss less and cooperate more; things run smoother.']
  ],
  love: [
   ['细水长流情最真，平平淡淡见人心', '感情平稳，平淡中见真心。', 'A calm love where sincerity shows in small things.'],
   ['小溪流水日日新，每天一句好话亲', '每天多说一句好话，感情会更好。', 'Say one kind thing every day and love deepens.'],
   ['缘分如水不可强，随缘相处自然长', '不要强求，顺其自然最好。', 'Don’t force it; let it unfold naturally.'],
   ['半杯清茶半杯甜，多听少说更贴心', '多听对方说话，比说道理有用。', 'Listening more works better than arguing.'],
   ['溪边石头被水磨，小事别磨成大事', '小事别计较，免得变成大问题。', 'Let small things go before they grow.'],
   ['春水慢慢涨满塘，单身也是好时光', '单身的享受当下，好好爱自己。', 'If single, enjoy now and love yourself.'],
   ['长流之水不会干，用心经营不会散', '用心经营，感情不会散。', 'Care for it and your love won’t fade.'],
   ['一叶扁舟慢慢划，有话直说不要猜', '有话直说，别让对方猜。', 'Say what you mean; don’t make them guess.'],
   ['旧时溪水今仍流，旧人旧事放心头', '放下过去，才能迎接新的。', 'Let go of the past to welcome the new.'],
   ['细雨无声润万物，小小惊喜暖人心', '给对方一个小惊喜。', 'Give them a little surprise.']
  ],
  wealth: [
   ['细水长流财不断，量入为出最心安', '收入稳定，按收入花钱最安心。', 'Stable income. Spend within it and sleep well.'],
   ['一分一角也是钱，积少成多见成效', '小钱也要珍惜，慢慢存起来。', 'Every cent counts. Save it bit by bit.'],
   ['溪水不急不会干，投资不急不会翻', '投资不要急，求稳不求快。', 'Don’t rush investments. Aim for steady, not fast.'],
   ['半瓢清水半瓢米，有钱时要想无钱', '有钱的时候要为没钱时准备。', 'In good times, prepare for lean ones.'],
   ['小本生意慢慢做，回头客人最可靠', '照顾好老客户，比追新客户重要。', 'Caring for regulars beats chasing new customers.'],
   ['涓涓流水入小池，记账一本心不痴', '开始记账，知道钱花去哪里。', 'Start tracking spending to see where your money goes.'],
   ['水满则溢月满亏，赚了要懂留后路', '赚到钱要留一些后备。', 'When you profit, keep some in reserve.'],
   ['春雨点点落田间，副业慢慢有收成', '副业开始有小收入。', 'Your side hustle begins to earn a little.'],
   ['借出之钱如泼水，量力而为莫心软', '借钱给人要量力。', 'Lend only what you can afford to lose.'],
   ['长流之水不怕旱，技能就是你的田', '投资自己，技能就是财富。', 'Invest in yourself; skills are wealth.']
  ],
  health: [
   ['细水长流养身心，每天走路一万步', '每天多走路，身体慢慢变好。', 'Walk more every day; your health improves slowly.'],
   ['一杯温水一日始，三餐定时不乱吃', '三餐定时，少吃零食宵夜。', 'Eat regular meals; fewer snacks and late suppers.'],
   ['小溪清清看见底，身体信号要留意', '注意身体的小信号，不要拖。', 'Notice small body signals; don’t delay.'],
   ['早睡一点不算迟，熬夜伤身要节制', '少熬夜，早一点睡。', 'Stay up less; sleep a little earlier.'],
   ['涓涓溪流不急促，深呼吸来放轻松', '压力大时深呼吸，放慢脚步。', 'When stressed, breathe deep and slow down.'],
   ['春雨润物慢慢来，调理身体要耐心', '调理身体需要耐心。', 'Healing takes patience.'],
   ['长流之水常清澈，多喝水来少喝甜', '多喝水，少喝含糖饮料。', 'More water, fewer sugary drinks.'],
   ['山中溪水绕石过，遇到压力绕一绕', '遇到压力不要硬碰，换个方式放松。', 'Don’t fight stress head-on; find another way to unwind.'],
   ['平平安安就是福，定期检查更放心', '做个定期体检，更安心。', 'A routine check-up brings peace of mind.'],
   ['细水润田田不裂，护眼护腰莫忘记', '用眼久了要休息，注意腰背。', 'Rest your eyes and look after your back.']
  ]
},
// ===== 第七签 · 拨云见日 · 中签
{ n: 7, tier: 2, name: ['拨云见日', 'Clouds Part, Sun Shines'],
  career: [
   ['乌云散去见青天，眼前困难不长远', '现在的困难是暂时的，很快会好转。', 'Today’s trouble is temporary; things will turn around soon.'],
   ['山重水复疑无路，柳暗花明又一村', '以为没路了，转个弯就有新方向。', 'When it seems there’s no way, a turn reveals a new path.'],
   ['云遮月色终会开，耐心等待好消息', '结果还没出来，耐心等。', 'Results aren’t in yet. Be patient.'],
   ['风雨过后有彩虹，挫折之中藏机会', '失败里藏着下一次的机会。', 'Every setback hides the next opportunity.'],
   ['拨开迷雾看前方，先理清楚再开张', '先把事情想清楚、计划好，再行动。', 'Clear your head and plan first, then act.'],
   ['阴天也有太阳在，换个角度看问题', '换个角度看，会发现解决办法。', 'Look from another angle and you’ll find the answer.'],
   ['一阵风来云就散，求助他人不丢人', '遇到难题，开口请人帮忙。', 'Stuck? Ask for help. There’s no shame in it.'],
   ['云开雾散日当中，午后运势渐渐红', '上半年平稳，下半年转好。', 'Steady first half, better second half.'],
   ['云层之上永是晴，心中有光不怕阴', '保持信心，不被一时的批评打倒。', 'Keep faith; don’t let one criticism knock you down.'],
   ['云来云去天不变，做好本分心不乱', '外面怎么变，做好自己的事就对了。', 'Whatever changes outside, do your part well.']
  ],
  love: [
   ['云开见月两相望，误会解开情更长', '误会会解开，关系更好。', 'Misunderstandings clear up and love grows.'],
   ['雨过天晴心放宽，旧伤慢慢会好转', '心里的伤会慢慢好起来。', 'Heartache will slowly heal.'],
   ['乌云遮月月仍明，真心不怕一时冷', '真心的人不会因为一时冷淡而离开。', 'True feelings survive a cold spell.'],
   ['阴晴圆缺月常有，吵架之后要拥抱', '吵架很正常，吵完记得和好。', 'Fights happen. Make up afterwards with a hug.'],
   ['拨开云雾看清楚，谁是真心谁是虚', '看清谁对你真心。', 'You’ll see clearly who truly cares.'],
   ['风吹云散天边远，放下执念心自宽', '放下不属于你的，心会轻松。', 'Let go of what isn’t yours and your heart eases.'],
   ['雨后春笋冒新芽，新的缘分在萌芽', '新的缘分正在萌芽。', 'A new romance is sprouting.'],
   ['云中月影时隐现，若即若离要说清', '关系不明确时，要好好说清楚。', 'If things feel unclear, talk it through.'],
   ['等到天晴再出门，感情之事莫心急', '感情不要急，时机到了自然好。', 'Don’t rush love; it will come when the time is right.'],
   ['一缕阳光透云来，主动关心暖心怀', '主动关心对方，关系会回暖。', 'Show care first and warmth returns.']
  ],
  wealth: [
   ['云开见日财渐来，先苦后甜莫心焦', '财运先慢后快，别着急。', 'Money comes slowly first, then faster. Don’t fret.'],
   ['阴天收衣晴天晒，进退之间要看准', '看准时机再出手。', 'Wait for the right moment to act.'],
   ['云遮金山看不清，看不清时先别投', '看不清楚的投资先别碰。', 'If you can’t see it clearly, don’t invest yet.'],
   ['雨后天晴路好走，欠款问题有转机', '欠款或拖延的款项有转机。', 'Late payments or debts take a turn for the better.'],
   ['拨开账本细细看，漏财之处要堵上', '检查开支，堵住漏财的地方。', 'Check your expenses and plug the leaks.'],
   ['风云变幻莫贪心，稳稳当当最要紧', '不要贪心，稳最重要。', 'Don’t be greedy; steady matters most.'],
   ['乌云过后见金光，旧货清完新货旺', '清掉旧货库存，新货会卖得好。', 'Clear old stock and new stock will sell well.'],
   ['云层之下有甘霖，小生意中有机会', '小生意里有不错的机会。', 'There are good chances in small business.'],
   ['天有不测之风云，保险储蓄要留心', '准备保险和应急钱。', 'Have insurance and an emergency fund ready.'],
   ['日出云开照四方，好好学习理财方', '学一点理财知识，很有用。', 'Learning a bit about money management will help a lot.']
  ],
  health: [
   ['乌云散去天放晴，身体不适会好转', '身体小毛病会好转。', 'Minor health issues will improve.'],
   ['雨天记得带把伞，换季注意别着凉', '换季时注意保暖、防感冒。', 'Watch out for colds when the season changes.'],
   ['云开雾散心头亮，烦恼放下睡得香', '放下烦恼，睡得更好。', 'Drop your worries and sleep better.'],
   ['阴天也要出门走，晒晒太阳心情优', '多出去晒太阳，心情会好。', 'Get out in the sun; your mood will lift.'],
   ['风雨之后见彩虹，病后调养要从容', '病后慢慢调养，不要太快劳累。', 'Recover slowly after illness; don’t overwork too soon.'],
   ['拨云见日看医生，小病早治不担心', '不舒服就早点看医生。', 'Feeling unwell? See a doctor early.'],
   ['云来云去心不乱，少看手机多看天', '少看手机，眼睛和心都休息。', 'Less screen time rests both eyes and mind.'],
   ['天晴时候去爬山，出出汗来一身轻', '找时间运动出汗，身体轻松。', 'Find time to sweat it out; you’ll feel lighter.'],
   ['阴晴冷暖要留意，饮食冷热要分明', '少吃生冷，照顾肠胃。', 'Go easy on cold, raw food; mind your stomach.'],
   ['太阳出来照满堂，家人身体渐安康', '家人身体渐渐好转。', 'Family members’ health gradually improves.']
  ]
},
// ===== 第八签 · 风雨待晴 · 下签（每条附化解方法）
{ n: 8, tier: 3, name: ['风雨待晴', 'Wait Out the Storm'],
  career: [
   ['逆风行船浪打头，用尽力气不过洲', '最近做事容易事倍功半，努力了也不一定马上有结果。', 'Lately you push hard for little result.', '先把手上最重要的一件事做好，其他的放一放。', 'Focus on the single most important task and let the rest wait.'],
   ['小人暗处说长短，背后冷箭最难防', '要提防有人在背后说闲话或抢功劳。', 'Watch out for gossip or someone taking credit for your work.', '重要的事留下文字记录，少在背后谈论别人。', 'Keep written records of key work and don’t gossip yourself.'],
   ['急水滩头莫放舟，贪快反把船来丢', '太急着做决定容易出错，冲动换工作、签约都要小心。', 'Rushing decisions leads to mistakes. Be careful with sudden job changes or contracts.', '重大决定等三天再做，问两个信得过的人。', 'Wait three days before big decisions and ask two people you trust.'],
   ['乌云压顶雨未停，出门三步又回程', '计划容易被打乱，进度会拖延。', 'Plans get disrupted and things run late.', '给每件事多留一点缓冲时间，准备好 B 计划。', 'Add buffer time to everything and keep a plan B ready.'],
   ['一言不合起风波，口舌是非惹人多', '容易和同事、上司起口角。', 'Arguments with colleagues or your boss come easily.', '想反驳前先深呼吸十秒，有话私下好好说。', 'Take ten breaths before you argue, and talk privately.'],
   ['马失前蹄因路滑，粗心一次误大事', '粗心大意会出错，文件、数字要多检查。', 'Carelessness causes errors. Double-check documents and numbers.', '交出去之前再看一遍，重要的请别人帮你看。', 'Recheck before you send anything, and get a second pair of eyes on key work.'],
   ['独木桥上人太挤，硬要过桥易落水', '竞争激烈，硬碰硬会吃亏。', 'Competition is fierce; going head-to-head will cost you.', '换条路走，找别人没注意到的小机会。', 'Take another route and look for small chances others overlook.'],
   ['借来的伞遮不住，靠人不如靠自己', '答应帮你的人可能会失约。', 'People who promised to help may let you down.', '重要的事自己准备，不要全部押在别人身上。', 'Prepare key things yourself; don’t rely fully on others.'],
   ['冬天种花花不开，时机未到莫强栽', '现在不是开新项目的好时机。', 'Now isn’t the right time to start something new.', '先学习、充电、打基础，等春天再出手。', 'Use this time to learn and prepare, then act when spring comes.'],
   ['灯油将尽火微微，再熬下去身先累', '工作太累，状态下滑。', 'You’re overworked and your energy is fading.', '好好休一天假，睡饱了效率反而更高。', 'Take a proper day off; you’ll work better after sleeping well.']
  ],
  love: [
   ['月被云遮不见光，心事重重各一方', '两人之间有隔阂，各想各的。', 'There’s distance between you; each is lost in their own thoughts.', '找个安静的时间，好好吃顿饭，把话说开。', 'Find a quiet time over a meal and talk it out.'],
   ['花开花落总无常，强摘的瓜不会香', '一厢情愿的感情难有结果。', 'One-sided love rarely works out.', '给对方空间，也给自己留尊严，把心思放回自己身上。', 'Give them space, keep your dignity, and focus on yourself.'],
   ['旧情如线乱如麻，越理越乱越心伤', '和前任或旧事纠缠不清，让你很累。', 'Tangled feelings about an ex or the past wear you out.', '删掉会让你难过的聊天记录，约朋友出去走走。', 'Delete the chats that hurt you and go out with friends.'],
   ['醋意一起风浪大，疑心生出暗鬼来', '容易吃醋、猜疑，引发争吵。', 'Jealousy and suspicion may cause fights.', '有疑问就直接问，不要自己乱猜。', 'If something bothers you, ask directly instead of guessing.'],
   ['桃花虽多是烂桃，甜言蜜语要提防', '身边出现的人不一定真心。', 'Not everyone who comes close is sincere.', '慢慢观察，看行动不要只听好话，借钱的一律不借。', 'Watch actions, not words. Never lend money to a new love interest.'],
   ['冷风吹过空庭院，等的人儿迟迟来', '单身的人缘分来得慢，会有点寂寞。', 'Love is slow to come and you may feel lonely.', '多参加活动、学新东西，让自己发光，缘分自然靠近。', 'Join activities, learn new things, let yourself shine, and love will find you.'],
   ['一句气话千斤重，说出口时难收回', '吵架时容易说出伤人的话。', 'In arguments you may say things that hurt.', '吵架不翻旧账，不说分手，气消了再谈。', 'Don’t bring up old issues or threaten to leave. Talk once you’ve cooled down.'],
   ['两地相隔信难通，忙中冷落意难同', '太忙而冷落了对方。', 'Busyness makes you neglect your partner.', '每天留十分钟专心聊天，不看手机做别的。', 'Set aside ten focused minutes a day to talk, phone down.'],
   ['长辈不喜意难平，好事多磨路不平', '家人可能不太支持，感情路有阻碍。', 'Family may not be supportive; the road is bumpy.', '多花时间和家人相处，用行动慢慢证明。', 'Spend time with the family and prove yourself through actions.'],
   ['钱字当头情变淡，柴米油盐起争端', '容易为钱的事吵架。', 'Money matters may lead to quarrels.', '一起把开支写清楚，定好规则就少吵。', 'Write down shared expenses together and agree on simple rules.']
  ],
  wealth: [
   ['破财如水向东流，钱包漏底不知愁', '最近容易破财，乱花钱或意外开销。', 'Money slips away through overspending or surprise costs.', '这个月只买需要的，大件东西等下个月再买。', 'Buy only what you need this month; big purchases can wait.'],
   ['天上掉来的馅饼，多半是陷阱一个', '要小心诈骗、高回报的投资。', 'Beware of scams and too-good-to-be-true returns.', '陌生来电、链接一律不点，转账前打电话问家人。', 'Ignore unknown calls and links; check with family before any transfer.'],
   ['借出容易讨回难，情面之下吃大亏', '借钱给人可能要不回来。', 'Money you lend may not come back.', '借钱只借你不在乎拿不回来的数目。', 'Only lend amounts you can live without.'],
   ['赌桌之上无赢家，一把输掉半年粮', '运气不在偏财，赌博、买彩票容易输。', 'Luck isn’t with gambling now; you’re likely to lose.', '把想赌的钱存起来，年底会感谢自己。', 'Save the money you’d gamble; you’ll thank yourself at year end.'],
   ['生意清淡门前冷，货多人少压仓库', '生意淡，库存积压。', 'Business is slow and stock piles up.', '做个小促销清库存，先收回现金。', 'Run a small sale to clear stock and get cash back.'],
   ['跟风买入山顶上，一夜之间半价扬', '跟风投资容易买在最高点。', 'Following the crowd means buying at the top.', '不懂的不买，涨得太快的先别追。', 'Don’t buy what you don’t understand or chase what’s risen too fast.'],
   ['钱包丢失人心慌，出门小心看行囊', '容易丢东西、被扒。', 'You may lose things or get pickpocketed.', '出门检查钱包手机，人多的地方背包背前面。', 'Check wallet and phone before leaving; wear your bag in front in crowds.'],
   ['合伙之事起纷争，账目不清伤感情', '和朋友合伙容易因为钱闹翻。', 'Partnerships with friends may sour over money.', '每笔账都记清楚，合作之前写好分工。', 'Record every transaction and agree on roles in writing first.'],
   ['寅吃卯粮日子紧，信用卡债利滚利', '开支大于收入，小心卡债。', 'Spending exceeds income; watch out for credit card debt.', '先还利息最高的债，暂停分期购物。', 'Pay off the highest-interest debt first and stop instalment buying.'],
   ['东西坏了接连来，修了这边那边坏', '家电、车子可能接连出问题，要花钱修。', 'Appliances or the car may break one after another.', '先存一笔维修基金，小毛病早修免得变大。', 'Set aside a repair fund and fix small problems before they grow.']
  ],
  health: [
   ['熬夜伤神眼发黑，三更未睡五更醒', '睡眠不足，精神变差。', 'Too little sleep is dragging you down.', '今晚 11 点前放下手机睡觉，连续一个星期。', 'Put your phone away and sleep before 11 pm for a week.'],
   ['寒风入骨着凉时，喷嚏连连鼻不通', '容易感冒着凉。', 'You may catch a cold easily.', '多喝温水，出门带件外套，冷气不要开太低。', 'Drink warm water, bring a jacket, and don’t set the aircon too cold.'],
   ['口腹之欲难控制，胃痛肚胀夜难眠', '吃太多、太油、太辣，肠胃会抗议。', 'Overeating rich or spicy food upsets your stomach.', '新年饭局吃七分饱，多吃蔬菜少喝甜。', 'Eat only till 70% full at feasts; more veg, fewer sweet drinks.'],
   ['腰酸背痛久坐多，脖子僵硬头也昏', '久坐不动，腰背脖子容易痛。', 'Long hours of sitting bring back and neck pain.', '每坐一小时起来走五分钟，伸伸懒腰。', 'Stand up and move for five minutes every hour.'],
   ['路滑脚下不留神，小磕小碰惹伤痕', '容易跌倒、碰伤。', 'You may slip or bump into things.', '走路别看手机，雨天楼梯慢慢走。', 'Don’t walk while looking at your phone; take stairs slowly in the rain.'],
   ['心中烦闷无人诉，压力如山压胸口', '压力大，心情低落。', 'Stress is heavy and your mood is low.', '找一个信得过的人聊聊，或写下烦恼再撕掉。', 'Talk to someone you trust, or write your worries down and tear them up.'],
   ['开车心急路难行，赶时间时易出事', '出行要特别注意交通安全。', 'Take extra care on the road.', '提早十分钟出门，开车不看手机。', 'Leave ten minutes early and never text while driving.'],
   ['小病拖成大麻烦，讳疾忌医最不该', '身体不舒服别硬撑。', 'Don’t tough it out when you feel unwell.', '有不舒服就去看医生，顺便做个体检。', 'See a doctor when something feels off, and get a check-up.'],
   ['火气上来牙也痛，喉咙干燥口生疮', '容易上火、喉咙痛、长口疮。', 'You may get sore throats, ulcers or feel “heaty”.', '少吃炸的辣的，多喝水和清热的汤。', 'Cut fried and spicy food; drink more water and cooling soups.'],
   ['一人病倒全家忙，照顾家人也要防', '家人身体需要多留意。', 'A family member’s health needs attention.', '提醒长辈按时吃药，多打电话关心。', 'Remind elders to take their medicine and call them more often.']
  ]
}

];
const TIERS = [['上上签', 'Supreme Luck'], ['上签', 'Great Luck'], ['中签', 'Good Luck'], ['下签', 'Bad Luck']];
const CATS = { career: ['事业', 'Career', '💼'], love: ['感情', 'Love', '💗'], wealth: ['财运', 'Wealth', '💰'], health: ['健康', 'Health', '🍀'] };
// 今日宜 — one random tip added to every reading
const YI = [
 ['请家人喝一杯茶', 'Make tea for your family'], ['整理钱包', 'Tidy your wallet'], ['给老朋友发个信息', 'Message an old friend'],
 ['早睡一小时', 'Sleep an hour earlier'], ['穿一件红色衣服', 'Wear something red'], ['吃一颗橘子', 'Eat a mandarin orange'],
 ['说一句谢谢', 'Say thank you to someone'], ['存下今天的零钱', 'Save today’s spare change'], ['出门走一走', 'Go for a walk'],
 ['学一样新东西', 'Learn one new thing'], ['打扫房间一角', 'Clean one corner of your room'], ['给自己买朵花', 'Buy yourself a flower'],
 ['大声笑一次', 'Laugh out loud once'], ['写下今年三个心愿', 'Write down three wishes for this year'], ['拍一张全家福', 'Take a family photo'],
 ['给长辈打个电话', 'Call an elder'], ['多喝两杯水', 'Drink two more glasses of water'], ['准时下班', 'Leave work on time'],
 ['夸奖一位同事', 'Praise a colleague'], ['把手机放下半小时', 'Put your phone down for half an hour'], ['做一顿好吃的', 'Cook a good meal'],
 ['和朋友约饭', 'Plan a meal with friends'], ['原谅一件小事', 'Forgive one small thing'], ['把一件拖延的事做完', 'Finish one task you’ve been putting off'],
 ['听一首喜欢的歌', 'Listen to a favourite song'], ['送出一个小红包', 'Give a small ang pao'], ['拉伸十分钟', 'Stretch for ten minutes'],
 ['看一次日出或日落', 'Watch a sunrise or sunset'], ['读几页书', 'Read a few pages of a book'], ['对镜子笑一笑', 'Smile at yourself in the mirror'],
 ['摆一盘橘子在门口', 'Put a plate of oranges by the door'], ['贴一张新春对联', 'Put up a New Year couplet'], ['吃一块年饼', 'Have a piece of festive cookie'],
 ['给植物浇水', 'Water a plant'], ['记一笔账', 'Write down today’s spending'], ['帮陌生人一个小忙', 'Do a small favour for a stranger'],
 ['把桌面清干净', 'Clear your desk'], ['问候邻居', 'Greet a neighbour'], ['计划一次小旅行', 'Plan a short trip'], ['早点出门不赶路', 'Leave early and don’t rush']
];
const COLORS = [
 ['中国红', 'Lucky red', '#D7263D'], ['金黄', 'Gold', '#F2B705'], ['橘子橙', 'Mandarin orange', '#F28C28'], ['翡翠绿', 'Jade green', '#2E9E6A'],
 ['天空蓝', 'Sky blue', '#3A8DDE'], ['樱花粉', 'Blossom pink', '#F49AC1'], ['月光白', 'Moonlight white', '#F4F1E8'], ['紫气东来', 'Royal purple', '#7B4FB3'],
 ['珊瑚红', 'Coral', '#FF6F61'], ['奶茶色', 'Milk-tea beige', '#C8A27C'], ['薄荷绿', 'Mint', '#7FD8BE'], ['墨黑', 'Ink black', '#2A2A2A']
];
