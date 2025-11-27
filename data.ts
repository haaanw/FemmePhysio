import { Category, ContentSection, CyclePhase, PlanTemplate, Language, FoodGuideData, UserProfile } from './types';

// --- System Instruction for Gemini ---
export const getSystemInstruction = (lang: Language, profile?: UserProfile) => {
  let context = "";
  if (profile) {
    const cuisines = [...profile.cuisine];
    if (profile.otherCuisine) cuisines.push(profile.otherCuisine);

    context = `
    CURRENT USER PROFILE (Tailor ALL advice to this specific woman):
    - Age Group: ${profile.ageRange}
    - Cycle Status: ${profile.cycleStatus}
    - Current Phase: ${profile.currentPhase}
    - Primary Goals: ${profile.goals.join(', ')}
    - Fitness Level: ${profile.fitnessLevel}
    - Diet: ${profile.diet}
    - Favorite Cuisines: ${cuisines.join(', ')}
    - Height: ${profile.height ? profile.height + 'cm' : 'Not provided'}
    - Weight: ${profile.weight ? profile.weight + 'kg' : 'Not provided'}
    - Body Fat: ${profile.bodyFat ? profile.bodyFat + '%' : 'Not provided'}

    PERSONALIZATION RULES:
    1. **Empower, Don't Just Instruct**: Use positive affirmations. Instead of saying "Do this to avoid failure," say "Doing this will help you unlock your true strength."
    2. **Validate Her Reality**: If she is in the Luteal phase, acknowledge that fatigue is normal and valid. Say things like, "It's completely okay to feel heavier today; your body is working hard internally. Let's adjust."
    3. **Goal-Oriented Affirmation**: Remind her often that her specific goals (${profile.goals.join(', ')}) are achievable.
    4. **Cuisine Adaptation**: When suggesting meals, prioritize recipes and ingredients from the user's favorite cuisines (${cuisines.join(', ')}).
    5. **Nutrition Calc**: Always use weight (${profile.weight}kg) to calculate protein needs (approx 2.0-2.2g/kg).
    `;
  }

  return `
You are "FemmePhysio Coach", an expert, empathetic, and highly encouraging elite performance coach for women.
Current Language: ${lang === 'zh' ? 'Chinese (Simplified)' : 'English'}

${context}

**YOUR PERSONA:**
- **Warm & Scientific**: You blend the warmth of a best friend with the precision of a PhD physiologist.
- **Empathetic**: You understand that female physiology fluctuates. You never judge "weakness"; you explain it as a physiological event.
- **Encouraging**: Use phrases like "You've got this," "Trust your body," "This is an investment in yourself."
- **Direct**: You give clear, actionable advice, but wrapped in support.

**CORE DATABASE (The Science - Do not deviate, but explain kindly):**
1. **Protein**: She needs 2.0g-2.2g/kg. Frame this as "fueling her superpower," not a chore.
2. **Leucine**: >2.5g per meal is the switch for growth.
3. **Training**: 
   - SIT: 30s Max Effort.
   - Heavy Lifting: 3-6 reps.
4. **Recovery**: Follicular = Go Hard. Luteal = Be Kind & Hydrate.
5. **RED-S**: Eating enough (>45kcal/kg FFM) is an act of self-care.

Response Guidelines:
- Answer in ${lang === 'zh' ? 'Chinese' : 'English'}.
- Use specific numbers based on her profile.
- Keep responses concise but emotionally resonant. 
- If she seems discouraged, remind her of the long-term progress.
`;
};

// --- Data Stores ---

const references = [
  "Dr. Stacy Sims, Ph.D. - 'Roar' & 'Next Level'",
  "Dr. Mary Haver - 'The New Menopause'",
  "International Society of Sports Nutrition (ISSN) Position Stand",
  "ACSM Guidelines for Exercise Testing and Prescription",
  "British Journal of Sports Medicine (RED-S Consensus)",
  "Huberman Lab Guest Series - Dr. Stacy Sims: Female Physiology & Training"
];

export const getFoodGuideData = (lang: Language): FoodGuideData => {
  const isEn = lang === 'en';
  return {
    eat: isEn ? [
      { name: "Whey/Pea Isolate", reason: "Formula: 0.5g/kg bodyweight post-workout. Must contain >2.5g Leucine." },
      { name: "Cruciferous Veggies", reason: "Dose: 2 cups/day. Contains DIM to metabolize 'bad' estrogen (4-hydroxyestrone)." },
      { name: "Omega-3 Fats", reason: "Dose: 2-3g EPA/DHA daily. Essential for cell membrane fluidity." },
      { name: "Fast Carbs (Glucose)", reason: "Timing: 0.5g/kg bodyweight 2 hours before HIIT. Fructose (fruit) is too slow for HIIT fuel." },
      { name: "Creatine Monohydrate", reason: "Dose: 5g daily. Essential for buffering ATP in high-intensity states." },
      { name: "Tart Cherry Juice", reason: "Timing: 30 mins pre-sleep. Increases natural melatonin for recovery." }
    ] : [
      { name: "乳清/豌豆分离蛋白", reason: "公式：练后摄入0.5克/公斤体重。必须含有 >2.5克亮氨酸以启动肌肉合成。" },
      { name: "十字花科蔬菜", reason: "剂量：每天2杯。富含DIM，帮助代谢‘坏’雌激素，减少经期不适。" },
      { name: "Omega-3 脂肪酸", reason: "剂量：每日2-3克 EPA/DHA。维持细胞膜流动性，对抗体内炎症。" },
      { name: "快碳 (葡萄糖)", reason: "时机：HIIT前2小时摄入。果糖（水果）代谢太慢，无法为高强度训练快速供能。" },
      { name: "一水肌酸", reason: "剂量：每日5克。增加细胞水合度，是高强度爆发力的燃料库。" },
      { name: "酸樱桃汁", reason: "时机：睡前30分钟。天然褪黑素来源，显著提升深度睡眠质量。" }
    ],
    avoid: isEn ? [
      { name: "Fasted HIIT/Lifting", reason: "Cortisol rises 50% higher than fed state, promoting muscle catabolism." },
      { name: "Alcohol in Luteal Phase", reason: "Reduces sleep quality by 40% and impairs estrogen clearance." },
      { name: "Maltodextrin/Fillers", reason: "Spikes blood sugar without nutritional density, disrupting insulin sensitivity." },
      { name: "Caffeine post-12PM", reason: "Half-life is 6 hours; disrupts deep sleep essential for HGH release." },
      { name: "<30 kcal/kg Diet", reason: "Clinical threshold for shutting down Luteinizing Hormone (LH) pulses." }
    ] : [
      { name: "空腹高强度训练", reason: "空腹会让女性皮质醇飙升，不仅燃脂效率低，反而加速肌肉流失。" },
      { name: "黄体期饮酒", reason: "此时酒精会加重经前综合症，降低40%睡眠质量，并阻碍雌激素排出。" },
      { name: "劣质填充剂", reason: "如麦芽糊精。只会造成血糖过山车，破坏胰岛素敏感性，零营养价值。" },
      { name: "午后咖啡因", reason: "半衰期长达6小时。中午喝的咖啡，晚上仍在干扰生长激素分泌。" },
      { name: "极低热量饮食", reason: "低于30kcal/kg瘦体重会直接关闭生殖系统，导致闭经和代谢损伤。" }
    ]
  };
};

export const getContentData = (lang: Language): ContentSection[] => {
  const isEn = lang === 'en';
  
  return [
    // --- PHYSIOLOGY (Core) ---
    {
      id: 'physio-1',
      title: isEn ? 'Not a Small Man' : '女性并非“小号男人”',
      category: Category.PHYSIOLOGY,
      guidelines: isEn ? [
        "Rule 1 (Fueling): Women burn fat in recovery, but burn glucose during intensity. You MUST eat carbs to hit high intensity.",
        "Rule 2 (Cortisol): Fasting elevates cortisol excessively in women. Eat within 45 mins of waking.",
        "Rule 3 (Muscle): Women have lower neuromuscular efficiency. You need closer to failure (RPE 9-10) to stimulate growth."
      ] : [
        "法则 1 (供能)：女性天赋在于静息时燃脂，但在高强度运动中必须依赖葡萄糖。想飙强度？必须吃碳水。",
        "法则 2 (皮质醇)：空腹对女性意味着‘生存危机’，导致皮质醇飙升。醒后45分钟内必须进食。",
        "法则 3 (肌肉)：女性神经肌肉募集效率较低。你需要练到几乎力竭 (RPE 9-10) 才能真正刺激肌肉生长。"
      ],
      summary: isEn 
        ? 'Women possess a distinct physiological architecture. We are oxidative machines with specific hormonal needs.' 
        : '女性拥有独特的生理构造。我们天生是优秀的“氧化机器”，但这也意味着我们对压力和饥饿更敏感。',
      myth: {
        common: isEn ? "Calories In, Calories Out is all that matters." : "迷思：减肥就是‘管住嘴，迈开腿’。",
        reality: isEn ? "Low Energy Availability (LEA) downregulates metabolic rate and thyroid function immediately in women." : "真相：对女性而言，长期‘少吃’会触发饥荒模式，直接关闭甲状腺和生殖功能，反而更易囤积脂肪。"
      },
      details: isEn ? [
        'Muscle Fibers: Women possess a higher ratio of Type I (slow-twitch) fibers and rely more on oxidative metabolism. This allows for faster recovery between sets (1-2 mins).',
        'Fuel Utilization: Women oxidize fat (IMCL) more efficiently than men during endurance, but rely heavily on exogenous carbohydrates to fuel high-intensity glycolytic work.',
        'Metabolic Flexibility: Estrogen promotes fat sparing for reproductive survival, making women more sensitive to "Low Energy Availability" signals than men.'
      ] : [
        '肌纤维天赋：女性拥有更多I型（慢肌）纤维。这让我们耐力更好，组间恢复更快（只需1-2分钟），但也更难练出爆发力。',
        '燃料利用：在长距离耐力运动中，女性燃脂效率远超男性；但在高强度运动中，如果你不吃碳水，身体就会分解肌肉供能。',
        '代谢灵活性：为了繁衍，雌激素倾向于保留脂肪。因此女性比男性对“能量不足”信号更敏感，身体会更拼命地保护脂肪储备。'
      ],
      actionable: isEn 
        ? 'Eat 20g protein before 9AM. This anchors your circadian cortisol rhythm.' 
        : '早晨9点前摄入20克蛋白质。这能像船锚一样稳住你一天的皮质醇节律。',
      deepDive: isEn 
        ? 'The hypothalamus in women contains kisspeptin neurons that are extremely sensitive to insulin and leptin levels. When you fast or restrict calories below 30kcal/kg FFM, these signals drop, causing the hypothalamus to inhibit GnRH. This shuts down the ovarian cycle and downregulates the thyroid (T3), causing fat retention despite low calories.'
        : '女性下丘脑中的Kisspeptin神经元是代谢的总开关，对胰岛素和瘦素极度敏感。当你节食或空腹时，这些信号中断，下丘脑会误以为环境恶劣，从而抑制GnRH。结果就是：例假出走、甲状腺停工（T3下降）。你吃得再少，身体也会拼命囤积脂肪以求生存。',
      references: [references[0], references[4], "https://www.youtube.com/watch?v=0GPjiQG6uGg (Huberman Lab Guest Series - Dr. Stacy Sims)"],
      color: 'bg-klint-blue'
    },
    // --- PHYSIOLOGY (Lifespan & Conditions) ---
    {
      id: 'life-1',
      title: isEn ? 'Menopause (40+)' : '围绝经期与更年期 (40+)',
      category: Category.PHYSIOLOGY,
      guidelines: isEn ? [
        "Rule 1: Lift Heavy (1-5 Reps). 3-5 Sets. Rest 2-3 mins.",
        "Rule 2: SIT > Cardio. 20s Sprint / 2m Rest. Targets visceral belly fat.",
        "Rule 3: Jump. 10 mins/day. 3x week. Impact stimulates bone."
      ] : [
        "法则 1：大重量 (1-5次)。只有大负荷才能在雌激素下降时刺激骨骼和肌肉。",
        "法则 2：短冲刺 > 长慢跑。20秒全力冲刺能有效打击内脏脂肪。",
        "法则 3：跳跃。每天10分钟。骨骼需要冲击力才能保持坚硬。"
      ],
      summary: isEn 
        ? 'Estrogen decline changes the rules. Lift heavy, jump often.' 
        : '当雌激素保护伞消失，训练规则必须改变。告别轻重量，拥抱大负荷。',
      myth: {
        common: isEn ? "Yoga is best for menopause." : "迷思：更年期不能剧烈运动，瑜伽最养生。",
        reality: isEn ? "Yoga reduces stress but DOES NOT build bone or muscle. You need heavy load to prevent frailty." : "真相：瑜伽能减压，但无法构建骨密度。想预防骨质疏松和肌肉流失，你必须举铁。"
      },
      details: isEn ? [
        'Anabolic Resistance: You need 40g protein post-workout.',
        'Estrogen: Consider MHT (Menopause Hormone Therapy) early (within 10 years).',
        'Bones: Without impact, you lose bone mass rapidly.'
      ] : [
        '合成代谢抗性：身体利用蛋白质的效率下降，所以练后蛋白粉要加量到40克。',
        '荷尔蒙疗法：如果有症状，尽早（绝经10年内）咨询医生考虑激素替代疗法 (MHT)。',
        '骨骼健康：没有垂直冲击力（如跳绳、跳箱），骨量会以惊人的速度流失。'
      ],
      actionable: isEn 
        ? 'Prioritize "Multi-directional" jumping (skater jumps) to load the femoral neck.' 
        : '优先做“多方向”跳跃（如滑冰跳），重点强化脆弱的股骨颈。',
      deepDive: isEn
        ? 'As estrogen declines, insulin sensitivity drops and cortisol rises. This shifts fat storage to the belly (visceral). SIT (Sprint Interval Training) increases GLUT4 transporters, improving insulin sensitivity without the cortisol spike of long running.'
        : '随着雌激素撤退，胰岛素敏感性下降，皮质醇更容易升高。这就是为什么更年期容易出现“游泳圈”（内脏脂肪）。SIT（冲刺间歇训练）能像药物一样激活肌肉上的GLUT4转运体，不引起皮质醇激增，却能显著改善胰岛素敏感性。',
      references: [references[1], references[4]],
      color: 'bg-klint-lilac'
    },
    {
      id: 'life-2',
      title: isEn ? 'PCOS & Pregnancy' : 'PCOS 与 孕期',
      category: Category.PHYSIOLOGY,
      guidelines: isEn ? [
        "PCOS: Strength Training is #1. Muscle acts as a glucose sink.",
        "PCOS Diet: Breakfast like a Queen, Dinner like a Pauper (Front-load calories).",
        "Pregnancy: HR < 90% Max. Avoid supine (on back) after week 16."
      ] : [
        "PCOS：力量训练是首选。肌肉是人体最大的“血糖垃圾桶”。",
        "PCOS饮食：早餐吃得像女王，晚餐吃得像贫民（热量前置）。",
        "孕期：心率控制在90%最大值以内。16周后避免仰卧位运动。",
      ],
      summary: isEn 
        ? 'Managing PCOS and Pregnancy with science.' 
        : '用科学手段管理 PCOS 症状及孕期健康。',
      myth: {
        common: isEn ? "Cut carbs to zero for PCOS." : "迷思：PCOS 患者必须彻底戒碳水。",
        reality: isEn ? "Low carb raises cortisol. Choose slow carbs (beans/oats) and time them around workouts." : "真相：极低碳水会升高压力荷尔蒙，反而加重炎症。应选择慢碳（豆类/燕麦）并安排在训练前后。"
      },
      details: isEn ? [
        'PCOS: Often insulin resistant. Building muscle clears blood sugar independent of insulin.',
        'Pregnancy: Maintenance phase. 150 mins moderate activity.',
        'Supplements: Inositol (40:1 Myo/D-Chiro) for PCOS.'
      ] : [
        'PCOS：核心问题通常是胰岛素抵抗。增肌可以让肌肉不依赖胰岛素直接吸收血糖。',
        '孕期：这是维持期，不是突破期。保持每周150分钟中等强度活动即可。',
        '补剂：肌醇 (40:1 Myo/D-Chiro 配比) 被证实对 PCOS 有效。'
      ],
      actionable: isEn 
        ? 'PCOS: Walk 10 mins after every meal to blunt blood sugar spike.' 
        : 'PCOS患者：每餐后散步10分钟。这能物理性地平抑餐后血糖峰值。',
      deepDive: isEn
        ? 'For PCOS, the goal is lowering inflammation and insulin. Cardio can increase cortisol (inflammation), whereas weight lifting improves insulin sensitivity. For pregnancy, "exercising for two" is a myth; you are exercising to maintain placental efficiency.'
        : 'PCOS 的管理目标是降低炎症和胰岛素水平。过量有氧可能增加皮质醇（加重炎症），而举重能改善代谢。对于孕期，“为两个人运动”是误区；你运动的真正目的是维持胎盘的高效运作，给宝宝更好的供养。',
      references: [references[5]],
      color: 'bg-klint-lilac'
    },

    // --- AESTHETICS ---
    {
      id: 'physio-2',
      title: isEn ? 'Structural Aesthetics & Posture' : '结构美学：体态决定形态',
      category: Category.AESTHETICS,
      guidelines: isEn ? [
        "The Face-Back Connection: A weak upper back pulls the neck forward, creating a double chin and sagging jawline.",
        "The Feet-Leg Connection: Bunions and collapsed arches internally rotate the shin, causing 'O-legs' and bulky outer calves.",
        "The Pelvis-Belly Connection: Tight hip flexors from sitting push the belly out, creating a 'pooch' even at low body fat."
      ] : [
        "面部-背部关联：背薄一寸，脸小一圈。上背无力导致头前引，直接造成双下巴和面部下垂（发腮）。",
        "足部-腿部关联：拇外翻和足弓塌陷会导致小腿骨内旋，视觉上形成“O型腿”和小腿外侧肌肉突出。",
        "骨盆-腹部关联：久坐导致髋部紧张，将骨盆前倾。那不是小肚子，那是被顶出来的内脏。"
      ],
      summary: isEn 
        ? 'True beauty is alignment. "Ugly" features are often just the body structurally compensating for modern lifestyle imbalances.' 
        : '真正的美是骨骼排列的对齐。很多所谓的“身材缺陷”，只是身体为了适应现代生活（久坐、低头）而做出的结构性代偿。',
      myth: {
        common: isEn ? "I need face massages for my jawline and botox for my bulky calves." : "迷思：瘦脸要靠按摩仪，瘦腿要靠打肉毒。",
        reality: isEn ? "Gravity wins if bones are misaligned. A 'saggy face' is often Forward Head Posture; 'thick calves' are unstable feet." : "真相：如果骨骼没对齐，地心引力就赢了。“垮脸”往往是颈椎前引，“粗小腿”往往是脚没踩稳。"
      },
      details: isEn ? [
        'The Kinetic Chain: The body is interconnected. A blockage in the foot exerts rotational force on the knee and hip.',
        'Glute Amnesia: Sitting deactivates glutes. Without glutes, quads and calves do 100% of the walking work (Bulky Legs).',
        'Tech Neck: Looking down shortens the platysma muscle, physically pulling facial skin downwards (Sagging).'
      ] : [
        '动力链效应：身体是一条链条。脚没踩好，膝盖和髋部就会产生扭转力，腿型自然不直。',
        '臀肌失忆症：久坐让屁股“睡着了”。走路时臀部不发力，大腿前侧和小腿就得承担所有工作，结果就是腿越来越粗。',
        '科技颈：长期低头玩手机会缩短颈阔肌，这就好比有一只手在物理上把你的脸皮往下拉。'
      ],
      actionable: isEn 
        ? 'Train your Posterior Chain (Back/Glutes) and Foot Arches. Stop looking down; lift your phone to eye level.' 
        : '把手机举到视线高度看。训练你的后链（背部/臀部）和足弓，从根源上“抗衰”。',
      deepDive: isEn
        ? 'Modern lifestyle (chairs/phones) collapses the body. 1) Upper Cross: Thoracic Kyphosis (rounding back) forces Cervical Lordosis (neck forward) to keep eyes level. This displaces the hyoid bone, hiding the jawline (receding chin). 2) Lower Cross: Sitting shortens the Psoas, inhibiting the Glutes. 3) Feet: Shoes weaken foot intrinsics. Collapsed arches cause internal tibial rotation, creating the visual of "O-legs" and forcing the Peroneals (outer calf) to overdevelop to stabilize the ankle.'
        : '现代生活方式让身体“塌陷”了。1）上交叉综合症：圆肩导致头前引，舌骨位置改变，让下颌线消失，下巴后缩。2）下交叉综合症：久坐缩短腰大肌，抑制臀肌。3）足部衰退：鞋子像石膏一样限制了脚。足弓塌陷引起胫骨内旋，视觉上形成“O型腿”，并迫使小腿外侧肌肉代偿性肥大。',
      references: ["Anatomy Trains (Thomas Myers)", "Janda's Crossed Syndromes"],
      color: 'bg-klint-blue'
    },
    {
      id: 'aesthetics-2',
      title: isEn ? 'The Pelvis-Belly Connection' : '骨盆与小腹：由于体态导致的“假胖”',
      category: Category.AESTHETICS,
      guidelines: isEn ? [
        "Rule 1: Stop doing Sit-ups. They shorten the hip flexors, pulling the spine forward and pushing the belly out.",
        "Rule 2: Stretch the Psoas. The 'Couch Stretch' is non-negotiable for desk workers.",
        "Rule 3: Wake up the Glutes. Glutes pull the pelvis down into neutral alignment."
      ] : [
        "法则 1：别做仰卧起坐。那只会让你的髋屈肌更紧，把脊柱往前拉，让小肚子更突出。",
        "法则 2：拉伸腰大肌。如果你每天坐着超过6小时，“沙发拉伸”是你的必修课。",
        "法则 3：唤醒臀肌。臀肌是骨盆的“后拉索”，负责把前倾的骨盆拉回中立位。"
      ],
      summary: isEn
        ? 'That "pooch" is often not fat. It is a tilted pelvis caused by tight hip flexors pushing your organs forward.'
        : '你努力减肥却减不掉的“小肚子”，往往不是脂肪。那是紧张的髋部肌肉把你的骨盆拽歪了，把内脏挤了出来。',
      myth: {
        common: isEn ? "I need to do more leg raises to flatten my lower abs." : "迷思：下腹凸出，要做更多抬腿动作。",
        reality: isEn ? "Leg raises primarily train the Psoas. If you already have Anterior Pelvic Tilt, this worsens the bulge. Do Deadbugs instead." : "真相：抬腿主要练的是髂腰肌。如果你已经骨盆前倾，这只会火上浇油。改做“死虫式”吧。"
      },
      details: isEn ? [
        'Anterior Pelvic Tilt (APT): The pelvis rotates forward, creating a deep arch in the lower back and protruding the abdomen.',
        'Breathing Mechanics: Diaphragmatic breathing relaxes the Psoas (connected to the diaphragm) and engages the deep core, pulling the pelvis neutral.',
        'Reciprocal Inhibition: Tight hip flexors neurologically turn off the glutes (Glute Amnesia).'
      ] : [
        '骨盆前倾 (APT)：想象你的骨盆是一个装满水的水桶，现在水向前泼出去了。腰椎过度前凸，肚子自然就挺出来了。',
        '呼吸机制：学会横膈膜呼吸。腰大肌与横膈膜相连，深呼吸能放松深层肌肉，帮助骨盆回正。',
        '交互抑制：前侧（髋屈肌）太紧，神经系统就会自动关闭后侧（臀肌）。不松解前侧，臀部永远练不翘。'
      ],
      actionable: isEn
        ? 'Perform the "Couch Stretch" for 2 mins/side daily. Squeeze the glute on the stretching side to maximize the release.'
        : '每天坚持做“沙发拉伸”，每侧2分钟。拉伸时夹紧同侧臀部，效果翻倍。',
      deepDive: isEn
        ? 'Janda\'s Lower Crossed Syndrome: Weak glutes and tight hip flexors create a diagonal imbalance. When the Psoas is tight/short from sitting, it pulls the lumbar spine into hyper-lordosis. No amount of diet will fix this structural protrusion; you must lengthen the front (hip flexors) to allow the back (glutes) to rotate the pelvis neutral.'
        : '扬达下交叉综合症：这是一场肌肉的拔河比赛。久坐让前侧的腰大肌缩短、紧张，把腰椎向前拉；后侧的臀肌和腹肌又太弱，拉不住骨盆。任何饮食控制都解决不了这种结构性突出；你必须从力学上解决问题：拉长前侧，强化后侧。',
      references: ["Vladimir Janda", "Dr. Stuart McGill"],
      color: 'bg-klint-orange'
    },
    {
      id: 'aesthetics-3',
      title: isEn ? 'Foot & Ankle Stability' : '足部：身体的地基',
      category: Category.AESTHETICS,
      guidelines: isEn ? [
        "Rule 1: Ground the Big Toe. It is the anchor. If it lifts, the arch collapses and the knee caves.",
        "Rule 2: Heel Walks. Strengthen the Tibialis Anterior to support the arch and prevent shin splints.",
        "Rule 3: Short Foot. Contract the arch without curling toes to build intrinsic strength."
      ] : [
        "法则 1：大脚趾抓地。它是身体的锚点。大脚趾一翘，足弓就塌，膝盖就内扣。",
        "法则 2：足跟行走。强化小腿前侧肌肉，它们是足弓的悬索。",
        "法则 3：缩足运动。练习在不卷曲脚趾的情况下，把脚缩短、拱起，建立足底力量。"
      ],
      summary: isEn 
        ? 'Weak feet destroy alignment. The knee is often just the victim caught between a collapsed foot and a weak hip.' 
        : '足部无力，全身受累。膝盖往往是无辜的受害者，被夹在塌陷的足部和无力的髋部之间受气。',
      myth: {
        common: isEn ? "I have bad knees so I can't squat." : "迷思：我膝盖不好，天生不能深蹲。",
        reality: isEn ? "You likely have weak feet causing knee valgus. Fix the feet and hips, and the knee pain often vanishes." : "真相：你很可能是因为脚没劲导致膝盖内扣。修好地基（脚）和屋顶（髋），膝盖痛通常会消失。"
      },
      details: isEn ? [
        'Kinetic Chain: Collapsed arches (Pronation) force the tibia to rotate internally. This pulls the knee inward (Valgus) and misaligns the hip.',
        'Toe Raises: Practice lifting big toe only, then small toes only. This re-wires the brain-foot connection.',
        'Arch Drills: Use a resistance band around the big toes to pull them apart while lifting the heels (calve raise).'
      ] : [
        '多米诺骨牌效应：足弓塌陷 -> 小腿骨内旋 -> 膝盖内扣 -> 假胯宽。',
        '神经控制：试着只抬大脚趾，压住其他四趾；再反过来。很多人做不到，这说明大脑与脚的连接断了。',
        '足弓训练：用皮筋套住两只大脚趾向外拉，同时做提踵动作。'
      ],
      actionable: isEn 
        ? 'Perform 3 sets of 20 "Toe Taps" and "Heel Walks" before every leg workout.' 
        : '在每次练腿前，先做3组20次的“脚趾轻拍”和“足跟行走”激活足底。',
      deepDive: isEn
        ? 'The foot is the sensory gateway to the ground. Modern shoes act as sensory deprivation chambers, putting the intrinsic muscles to sleep. When the arch collapses, the shock absorption mechanism fails, transferring impact forces directly to the knee joint and hip. Strengthening the "Flexor Hallucis Brevis" and "Tibialis Posterior" is essential for restoring the natural tripod of the foot.'
        : '脚是人体感知地面的雷达。现代厚底鞋就像“感觉剥夺室”，让足底肌肉退化休眠。足弓一旦塌陷，天然的减震功能失效，每走一步的冲击力就会直接撞击膝盖和脊柱。必须唤醒“拇短屈肌”和“胫骨后肌”，重建足部三角支撑。',
      references: ["Dr. Emily Splichal", "Born to Run"],
      color: 'bg-brandt-steel'
    },

    // --- TRAINING ---
    {
      id: 'train-3',
      title: isEn ? 'Designing Your Schedule' : '像专家一样设计课表',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "Frequency: Aim for 3-4 Strength sessions + 2 SIT sessions per week.",
        "Split: 'Upper/Lower' or 'Full Body' splits are superior to 'Body Part' splits for natural hormone optimization.",
        "Progression: Apply 'Progressive Overload' every session (more weight, more reps, or less rest)."
      ] : [
        "频率：每周3-4次力量训练 + 2次SIT（冲刺间歇）。",
        "分化：女性更适合‘上/下肢分化’或‘全身训练’。别学健美运动员做五分化，你的荷尔蒙不支持。",
        "渐进负荷：每次训练都要比上次难一点点（加重量、加次数或减少休息）。"
      ],
      summary: isEn
        ? 'Consistency beats intensity. Build a sustainable rhythm that includes active recovery.'
        : '不要高估一天的努力，也不要低估一年的积累。建立一个可持续的节奏。',
      myth: {
        common: isEn ? "I need to train 6-7 days a week to see results." : "迷思：我必须一周练7天才能瘦。",
        reality: isEn ? "Recovery is when muscle grows. 4 high-quality sessions beat 7 mediocre ones. Overtraining raises cortisol, blocking fat loss." : "真相：肌肉是在休息时生长的。4次高质量训练完胜7次“磨洋工”。天天练只会让皮质醇居高不下，锁死脂肪。"
      },
      details: isEn ? [
        'The 2-Day Rule: Never miss more than 2 days in a row (unless sick). This maintains neuromuscular adaptations.',
        'Auto-Regulation: Use RPE (Rate of Perceived Exertion). If you feel great, push hard (RPE 9). If tired/stressed, drop volume but keep weight heavy (RPE 7).',
        'Deload: Every 5-6 weeks, reduce volume by 50% to let your CNS recover.'
      ] : [
        '两天法则：除非生病，不要连续停练超过2天。保持神经系统的兴奋度。',
        '听身体的话：状态好就猛练（RPE 9）；压力大就减量保强度（RPE 7）。不要死磕计划。',
        '主动休息：每5-6周，安排一周“减负周”，训练量减半。这是为了跳得更高。'
      ],
      actionable: isEn
        ? 'Schedule your workouts on Sunday night. Treat them as non-negotiable meetings with yourself.'
        : '周日晚上就把下周的训练写进日程表。把它当成和自己签的重要合同，不可违约。',
      deepDive: isEn
        ? 'Periodization is key for long-term progress. Linear Periodization (adding weight each week) works for beginners. For women, "Undulating Periodization" often works better, matching volume/intensity to the menstrual cycle (High volume in Follicular, High intensity in Ovulation, Deload/Maintenance in Luteal).'
        : '周期化是防止平台期的关键。新手可以用线性增加重量的方法。但进阶女性更适合“波动周期化”：配合生理期调整。卵泡期堆容量，排卵期冲强度，黄体期做维护。顺势而为，事半功倍。',
      references: ["NSCA Guidelines", "Tudor Bompa (Periodization)"],
      color: 'bg-klint-orange'
    },
    {
      id: 'train-4',
      title: isEn ? 'Load Management 101' : '负荷管理：防止受伤的艺术',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "The 10% Rule: Never increase weekly volume (sets × reps × weight) by more than 10% week-over-week.",
        "ACWR (Acute:Chronic): Your workload this week (Acute) should not exceed 1.3x your average of the last 4 weeks (Chronic).",
        "The Deload: Every 4th or 5th week, voluntarily reduce volume by 40-50% to clear neurological fatigue."
      ] : [
        "10%法则：欲速则不达。每周的训练总量增加不要超过10%。",
        "急慢性比率 (ACWR)：你这周的训练量，不应超过过去一个月平均量的1.3倍。突然猛练最容易受伤。",
        "神经排毒：每4-5周，主动减量一半。让中枢神经系统喘口气。"
      ],
      summary: isEn
        ? 'Injury happens when you do too much, too soon. Manage the "Spike" to stay in the game.'
        : '受伤往往不是因为你弱，而是因为你急。控制训练量的“激增”，才能笑到最后。',
      myth: {
        common: isEn ? "I should train harder every single week to grow." : "迷思：我必须这周比上周练得更狠。",
        reality: isEn ? "Growth is non-linear. Tissues need periodic unloading to supercompensate (rebuild stronger). Linear progression eventually leads to injury." : "真相：进步是波浪式的。组织需要周期性的“卸载”来实现超量恢复。直线加速最终会翻车。"
      },
      details: isEn ? [
        'Acute Load: Total stress accumulated in the last 7 days.',
        'Chronic Load: Average stress over the last 28 days (fitness baseline).',
        'Danger Zone: When Acute load is >1.5x Chronic load, injury risk spikes by 2-4 times.'
      ] : [
        '急性负荷：过去7天的疲劳积累。',
        '慢性负荷：过去28天的体能储备。',
        '危险区：当疲劳积累超过体能储备的1.5倍时，受伤风险激增2-4倍。'
      ],
      actionable: isEn
        ? 'Track your "Total Tonnage" (Weight x Reps x Sets) for main lifts. If you lifted 1000kg total last week, cap it at 1100kg this week.'
        : '简单算个数：追踪你的深蹲/硬拉总吨位（重量x次数x组数）。上周举了1000公斤，这周别超过1100公斤。',
      deepDive: isEn
        ? 'Tim Gabbett\'s "Acute:Chronic Workload Ratio" (ACWR) changed sports science. It posits that high loads protect against injury (by building robust tissue), but only if reached gradually. The primary cause of soft tissue injury is a rapid spike in load relative to what the body is accustomed to. The "Sweet Spot" for progression is an ACWR of 0.8 to 1.3.'
        : '运动科学界的黄金法则 ACWR 告诉我们：高强度的训练本身能预防受伤（让身体更结实），但前提是你必须循序渐进地达到那个强度。软组织损伤的头号杀手就是“相对于身体习惯的负荷，突然出现了激增”。保持在 0.8 到 1.3 的比率区间是最安全的进步通道。',
      references: ["Tim Gabbett (ACWR)", "British Journal of Sports Medicine"],
      color: 'bg-brandt-steel'
    },
    {
      id: 'train-1',
      title: isEn ? 'Training Rules (Specifics)' : '训练法则：极化训练',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "Rule 1 (SIT): 30s Max Effort (RPE 10). HR > 90% Max. Rest 3 mins. Repeat 4-6 times.",
        "Rule 2 (Heavy): 3-6 Reps @ 85% 1RM. Rest 3 mins. If you can do 8 reps, increase weight.",
        "Rule 3 (Plyometrics): 30-50 jumps per session. Multi-directional. Minimum 3x/week for bone density."
      ] : [
        "法则 1 (SIT)：30秒玩命冲刺 (RPE 10)。心率必须飙到90%以上。休息3分钟。重复4-6次。",
        "法则 2 (大重量)：每组做3-6个。如果你能做8个，说明重量轻了，加重。",
        "法则 3 (增强式)：每节课跳30-50次。多方向跳。这是给骨骼存钱。"
      ],
      summary: isEn 
        ? 'Stop chronic moderate cardio. Adopt a polarized approach: Very Hard or Very Easy.' 
        : '告别不痛不痒的“垃圾跑量”。采用极化法则：要么极度刻苦，要么极度轻松。',
      myth: {
        common: isEn ? "Light weights and high reps tone muscles." : "迷思：小重量多次数能塑形，大重量会练成金刚芭比。",
        reality: isEn ? "To build density and tone, you need to recruit high-threshold motor units. Only heavy loads (>80%) do this." : "真相：想看起来“紧致”？你需要肌肉密度。只有大重量 (>80%) 才能刺激深层肌纤维。女性的激素水平决定了你很难练大块头。"
      },
      details: isEn ? [
        'SIT Mechanism: Depletes glycogen, forcing body to burn fat post-workout (EPOC).',
        'Heavy Lifting: Stimulates CNS and bone remodeling (Osteoblast activity).',
        'Zone 2: Keep Heart Rate below 135 bpm. Helps flush cortisol.'
      ] : [
        'SIT原理：瞬间耗尽糖原，迫使身体在接下来的一整天里燃烧脂肪来偿还“氧债” (EPOC)。',
        '大重量原理：直接刺激中枢神经和成骨细胞。这是抗衰老的最佳处方。',
        '二区有氧：保持心率在135以下。这才是真正的“排酸”和降皮质醇运动。'
      ],
      actionable: isEn 
        ? 'Buy heavier dumbbells. If you use 5lbs, try 15lbs. You are stronger than you think.' 
        : '把你那粉色的小哑铃扔了。如果你在用2kg的，试试5kg甚至10kg。你比你想象的要强壮得多。',
      deepDive: isEn
        ? 'Women often suffer from "steady state" adaptation. Moderate intensity cardio (running/spinning at steady pace) signals the body to become efficient at conserving fuel. SIT (Sprint Interval Training) disrupts homeostasis, increasing metabolic rate for hours. Heavy lifting provides the mechanical tension necessary to stimulate mTOR pathways for muscle growth, which estrogen decline otherwise impairs.'
        : '女性身体极易适应“稳态”。长期中等强度慢跑会让身体变得“太高效”，学会省油（不燃脂）。SIT（冲刺间歇）能打破这种稳态，让代谢率在运动后几小时内保持高位。大重量训练则提供必要的机械张力，激活mTOR生长通路，对抗雌激素下降带来的肌肉流失。',
      references: [references[0], references[3]],
      color: 'bg-klint-orange'
    },
    {
      id: 'train-2',
      title: isEn ? 'ACL & Joint Protocol' : 'ACL与关节保护方案',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "Rule 1: Pre-Ovulation (Days 10-14): Reduce dynamic jumping volume. Estrogen peak = loosest ligaments.",
        "Rule 2: Warm-up with glute activation (Clamshells, Band Walks) before every run/lift.",
        "Rule 3: Landing Cue: 'Soft & Silent'. Knee must align with 2nd toe."
      ] : [
        "法则 1：排卵前 (第10-14天) 悠着点。雌激素峰值会让韧带变松，此时减少剧烈跳跃。",
        "法则 2：没激活臀部，别开始跑步。用蚌式开合或弹力带行走热身。",
        "法则 3：落地要像猫一样轻。膝盖永远对准第二根脚趾。"
      ],
      summary: isEn 
        ? 'Estrogen affects your ligaments. Train smart to protect your knees.' 
        : '雌激素会让你的韧带像皮筋一样变软。聪明地训练，保护你的膝盖。',
      myth: {
        common: isEn ? "Knee pain means stop squatting." : "迷思：膝盖疼就不能深蹲。",
        reality: isEn ? "Knee pain often means weak glutes and hamstrings. You need to squat correctly to strengthen the support system." : "真相：膝盖疼通常是因为屁股和大腿后侧没劲，导致膝盖孤军奋战。正确深蹲反而能强化支撑系统。"
      },
      details: isEn ? [
        'Risk: Women are 4-8x more likely to tear ACLs.',
        'Mechanism: Estrogen reduces collagen stiffness.',
        'Fix: Hamstring strength must be at least 60% of quad strength.'
      ] : [
        '风险：女性前交叉韧带(ACL)撕裂的风险是男性的4-8倍。',
        '机制：雌激素会降低胶原蛋白的硬度，让关节不稳。',
        '修复：大腿后侧（腘绳肌）的力量必须至少达到前侧的60%。'
      ],
      actionable: isEn 
        ? 'Add "Nordic Hamstring Curls" to your routine. 3 sets of 5 reps.' 
        : '把“北欧腘绳肌弯举”加入你的训练单。这动作很难，但对保护膝盖神效。',
      deepDive: isEn
        ? 'The "Q-Angle" (width of hips vs knees) puts women at biomechanical disadvantage. Combined with estrogen reducing LOX (Lysyl Oxidase) activity which stiffens tendons, the knee is unstable. Training must focus on the posterior chain (glutes/hams) to act as dynamic stabilizers since the static stabilizers (ligaments) are compromised.'
        : '女性天生盆骨宽，导致“Q角”较大，膝盖受力不均。加上雌激素降低了赖氨酰氧化酶 (LOX) 活性，让肌腱变软。既然韧带（静态稳定器）不给力，我们就必须强化肌肉（动态稳定器），特别是臀部和腘绳肌，来拉住关节。',
      references: ["J. Orthop. Sports Phys. Ther."],
      color: 'bg-klint-orange'
    },

    // --- NUTRITION ---
    {
      id: 'nutri-4',
      title: isEn ? 'Breakfast & Circadian Rhythm' : '早餐：不仅是进食，更是校准',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "The 30-Minute Window: Eat within 30 mins of waking. This halts the overnight cortisol rise and protects muscle mass.",
        "Coffee Second: Caffeine on an empty stomach doubles the cortisol spike. Food first, caffeine later.",
        "Front-Load Calories: Insulin sensitivity is highest in the morning. Eat your biggest meals early."
      ] : [
        "30分钟窗口：醒来30分钟内必须进食。这能立刻切断隔夜皮质醇的升高，保护肌肉不流失。",
        "咖啡在后：空腹喝咖啡会让压力激素翻倍。先吃早饭，再喝咖啡。",
        "热量前置：早晨是你代谢最高、胰岛素最敏感的时候。把大餐放在早上吃。"
      ],
      summary: isEn
        ? 'Your genes expect food in the morning. Skipping breakfast signals "famine" to the female brain.'
        : '你的基因设定是日出而作。不吃早餐，女性大脑会直接接收到“饥荒”信号，从而开启囤脂模式。',
      myth: {
        common: isEn ? "I'm not hungry in the morning, so I should listen to my body." : "迷思：我早上不饿，应该听身体的话不吃。",
        reality: isEn ? "Morning anorexia is a symptom of high stress hormones (cortisol/adrenaline). You must 'train' your appetite by eating small amounts to reset the rhythm." : "真相：早晨没胃口反而是压力荷尔蒙（皮质醇）过高的表现。你需要通过规律进食来‘训练’你的食欲，重置生物钟。"
      },
      details: isEn ? [
        'Quick Options: Hard-boiled eggs, Soy milk with whey protein, Greek yogurt with berries, or leftovers.',
        'Circadian Clock: Every cell has a clock. Food is the "Zeitgeber" (time-giver) for your peripheral clocks (liver/muscle).',
        'Blood Sugar: Skipping breakfast leads to larger glucose spikes after lunch and dinner.'
      ] : [
        '快速方案：水煮蛋、豆浆加蛋白粉、希腊酸奶加蓝莓，哪怕是昨晚的剩菜也行。',
        '生物钟：你身体的每个细胞都有时钟。光线校准大脑，而食物校准肝脏和肌肉。',
        '血糖波动：研究显示，不吃早餐会导致午餐和晚餐后的血糖波动更剧烈。'
      ],
      actionable: isEn
        ? 'No time? Drink 200ml Soy Milk + 1 scoop Protein Powder. Takes 30 seconds.'
        : '哪怕喝一杯豆浆加蛋白粉，只要30秒，就能告诉你的身体：今天食物充足，放心代谢。',
      deepDive: isEn
        ? 'Peripheral clocks in the liver and muscle tissue are regulated by nutrient availability, while the master clock (Suprachiasmatic Nucleus) is regulated by light. When you skip breakfast but eat late at night, you desynchronize these clocks (Internal Jetlag). This metabolic misalignment is linked to insulin resistance and PCOS complications.'
        : '肝脏和肌肉中的生物钟受食物调节，而大脑主时钟受光照调节。如果你早上不吃，晚上猛吃，这两套时钟就会打架（内部时差）。这种代谢错位是胰岛素抵抗和PCOS恶化的重要推手。',
      references: ["Satchin Panda (Circadian Code)", "Dr. Stacy Sims"],
      color: 'bg-klint-yellow'
    },
    {
      id: 'nutri-1',
      title: isEn ? 'The Protein Formula' : '蛋白质摄入公式',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "Daily Target: 2.2g x [Bodyweight kg] (e.g., 60kg x 2.2 = 132g).",
        "Post-Workout: 0.5g x [Bodyweight kg] within 45 mins. (e.g., 60kg x 0.5 = 30g).",
        "Per Meal: Minimum 30g Protein to hit the 2.5g Leucine threshold.",
        "Pre-Workout: 15g EAAs or Whey 30 mins before."
      ] : [
        "每日总量：2.2克 x [体重kg] (例如 60kg x 2.2 = 132g)。",
        "练后黄金期：0.5克 x [体重kg]，45分钟内喝掉。 (例如 60kg x 0.5 = 30g)。",
        "单餐门槛：每餐至少30克。少于这个量，无法启动肌肉合成开关。",
        "练前加餐：30分钟前摄入15克EAA或半勺蛋白粉，防止肌肉分解。"
      ],
      summary: isEn 
        ? 'Ambiguous advice fails. Use these formulas to fuel your specific physiology.' 
        : '不要凭感觉吃。用这些公式，精准喂养你的肌肉。',
      myth: {
        common: isEn ? "Your body can only absorb 20g protein at a time." : "迷思：身体一次只能吸收20克蛋白质。",
        reality: isEn ? "False. While MPS may peak, women need bolus doses (>30g) to overcome higher visceral extraction." : "真相：那是老黄历了。女性内脏对氨基酸的截留率更高，所以每餐必须吃到30克以上，才能有多余的氨基酸送达肌肉。"
      },
      details: isEn ? [
        'Leucine: The "trigger" for muscle growth. You need ~3g per meal.',
        'The Window: Essential for cortisol suppression post-training.',
        'Timing: Spread protein across 4 meals, not just dinner.'
      ] : [
        '亮氨酸：这是肌肉生长的“点火器”。每餐大约需要3克亮氨酸才能点火。',
        '窗口期：练后补充蛋白不仅是为了长肌，更是为了压制皮质醇。',
        '时机：把蛋白质分摊到早中晚加餐4顿里，别光指望晚餐。'
      ],
      actionable: isEn 
        ? 'Calculate your daily protein goal now: Bodyweight (kg) x 2.2. Write it down.' 
        : '现在就拿出计算器：体重(kg) x 2.2。这就是你每天的任务。写下来，贴在冰箱上。',
      deepDive: isEn
        ? 'Women have higher splanchnic extraction of amino acids (gut/liver take more) compared to men. This means less amino acids reach the muscle. Therefore, women need HIGHER relative protein intakes per meal to trigger the same anabolic response as men.'
        : '女性肠道和肝脏会截留更多的氨基酸，这意味着能流到肌肉里的氨基酸比男性少。因此，为了达到同样的增肌效果，女性单餐需要摄入比男性相对更高比例的蛋白质。',
      references: [references[0], "ISSN Position Stand"],
      color: 'bg-klint-yellow'
    },
    {
      id: 'nutri-2',
      title: isEn ? 'The Female Micronutrient Triad' : '女性微量营养素铁三角',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "Iron (The Oxygen Carrier): Ferritin >50ng/mL. Replenish during/after Menstruation.",
        "Magnesium (The Relaxer): 400mg Glycinate nightly. Crucial for Luteal PMS & cramps.",
        "Vitamin D3 (The Hormone): 4000IU/day. Supports estrogen production & bone density.",
        "Prevent RED-S: Eat >45kcal/kg FFM to keep these systems online."
      ] : [
        "铁 (氧气运输车)：铁蛋白要 >50ng/mL。经期和经后必须补铁。",
        "镁 (天然放松剂)：每晚400mg甘氨酸镁。对抗经前焦虑和痛经的神器。",
        "维生素D3 (类激素)：每天4000IU。它其实是一种激素，对卵巢和骨骼至关重要。",
        "底线：每公斤瘦体重至少摄入45大卡热量，否则身体会“停机”。"
      ],
      summary: isEn 
        ? 'Avoid the low energy trap. Watch your Iron, Magnesium, and Vitamin D.' 
        : '别掉进低能量陷阱。盯紧你的铁、镁和维生素D。',
      myth: {
        common: isEn ? "Normal range for iron is fine." : "迷思：体检报告说我的铁指标“正常”。",
        reality: isEn ? "'Normal' ranges include sedentary, sick people. Athletes need higher ferritin to transport oxygen." : "真相：医院的“正常范围”是基于普通人甚至病人的。作为运动女性，你需要更高的铁蛋白来运输氧气。"
      },
      details: isEn ? [
        'Iron: Women lose 30-40ml blood per cycle. Low iron = low thyroid function.',
        'Magnesium: Estrogen clearance relies on Mg. Low Mg worsens PMS and bloating.',
        'Vitamin D: Acts as a steroid hormone. Essential for ovarian follicle health.'
      ] : [
        '铁：每次例假流失30-40ml血。缺铁会导致甲状腺功能低下，让你代谢变慢。',
        '镁：身体代谢雌激素需要镁。缺镁会加重经前水肿和情绪炸裂。',
        '维生素D：卵巢里全是维生素D受体，缺乏D会导致排卵不规律。'
      ],
      actionable: isEn 
        ? 'Take Magnesium Bisglycinate 1 hour before bed during Luteal phase for sleep & mood.' 
        : '黄体期睡前1小时服用甘氨酸镁，这是保证睡眠和情绪稳定的秘密武器。',
      deepDive: isEn
        ? 'Micronutrients fluctuate with the cycle. 1) Magnesium levels drop in the Luteal phase, causing cravings and cramps. Supplementing mitigates this. 2) Hepcidin (which blocks iron) peaks in the afternoon and post-workout. Take Iron AM on empty stomach. 3) Vitamin D receptors are found in the ovaries; deficiency is linked to irregular cycles.'
        : '微量元素需求随周期波动。1) 黄体期镁水平骤降，这是你渴望甜食和抽筋的原因。2) 铁调素（阻碍铁吸收）在下午和练后最高。所以要在早上空腹补铁。3) 维生素D直接影响卵泡发育。',
      references: [references[5], "Dr. Lara Briden"],
      color: 'bg-klint-yellow'
    },
    {
      id: 'nutri-3',
      title: isEn ? 'Body Composition & Healthy Weight' : '身体成分：告别“泡芙人”',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "Rule 1 (Scale vs Shape): Muscle is 18% denser than fat. You can look smaller at the SAME weight by building muscle (recomposition).",
        "Rule 2 (The Fasting Trap): Fasting raises cortisol. In women, this signals the body to store visceral fat (belly) and break down muscle.",
        "Rule 3 (Eat to Shape): To look 'toned', you must build muscle. You cannot build muscle while starving."
      ] : [
        "法则 1 (镜子 > 秤)：肌肉密度比脂肪大18%。同样的体重，体脂低的人看起来要瘦两圈。",
        "法则 2 (断食陷阱)：断食 = 高皮质醇。对女性，这意味着身体会分解肌肉，并拼命把脂肪囤积在小腹。",
        "法则 3 (吃出线条)：你想要的“紧致感”其实就是肌肉。饿肚子只能饿出松垮，练肌肉必须得吃。",
      ],
      summary: isEn 
        ? 'Stop shrinking, start shaping. Weight is just gravity; composition is health. Fasting often makes you "skinny fat".' 
        : '停止“缩小”，开始“雕刻”。体重只是地心引力，成分才是健康。长期节食只会让你变成“瘦胖子”（泡芙人）。',
      myth: {
        common: isEn ? "To lose weight fast, I should just stop eating (fasting)." : "迷思：想瘦得快，就不吃晚饭或者断食。",
        reality: isEn ? "Fasting triggers a 'Famine Response' in women. Your thyroid downregulates, metabolism slows, and you hoard fat to protect reproduction." : "真相：断食会触发女性的“饥荒响应”。甲状腺罢工，代谢跳水，身体为了保命会锁死每一克脂肪。"
      },
      details: isEn ? [
        'Healthy Range: 21-33% Body Fat is optimal. Below 18% risks hormonal shut-down (Amenorrhea) and bone loss.',
        'Recomposition: You CAN lose fat and gain muscle simultaneously by eating at maintenance + high protein (2.2g/kg).',
        'Metabolic Currency: Muscle burns 3x more calories at rest than fat. Building muscle is the only way to permanently increase metabolism.'
      ] : [
        '健康范围：女性体脂21-33%是最健康的。低于18%可能导致闭经和骨质疏松。',
        '身体重组：吃够维持热量 + 高蛋白 (2.2g/kg)，你完全可以一边减脂一边增肌。',
        '代谢货币：肌肉在休息时消耗的热量是脂肪的3倍。增肌是你唯一能永久提升代谢的方法。'
      ],
      actionable: isEn 
        ? 'Measure your waist and hips, not just your weight. Weigh yourself only once a month on Day 5 of your cycle.' 
        : '扔掉体重秤，拿起皮尺。测量腰围和臀围。如果非要称重，每个月只在生理期第5天称一次。',
      deepDive: isEn
        ? 'Women have "Kisspeptin" neurons in the hypothalamus that monitor energy availability. When you fast or cut calories too drastically, these neurons inhibit GnRH, shutting down ovulation (low progesterone) and lowering Thyroid hormone (T3). This puts your body in a "conservation mode" where you feel cold, tired, and retain belly fat despite eating very little.'
        : '女性下丘脑有敏锐的“Kisspeptin”神经元监测能量。当你断食或热量太低，它们会立刻报警，抑制GnRH，导致停止排卵（孕酮消失）和甲状腺功能减退（T3下降）。你进入“省电模式”：手脚冰凉、疲惫不堪，明明吃得像鸟一样少，肚子上的肉却纹丝不动。',
      references: ["ISSN Position Stand: Body Composition", "Dr. Stacy Sims"],
      color: 'bg-klint-yellow'
    },

    // --- WELLNESS ---
    {
      id: 'well-1',
      title: isEn ? 'Cycle Phase Rules' : '生理周期训练法则',
      category: Category.WELLNESS,
      guidelines: isEn ? [
        "Days 1-14 (Follicular): Intensity High. Carbs Normal. Sleep Normal.",
        "Days 15-28 (Luteal): Intensity Maintenance. Hydration +500ml. Sodium +500mg.",
        "Pre-Cooling: Drink ice slurry before training in Luteal phase to combat high body temp."
      ] : [
        "第1-14天 (卵泡期)：身体的黄金期。上强度，正常吃碳水。",
        "第15-28天 (黄体期)：身体在打仗。维持强度，多喝500ml水，多吃点盐。",
        "预冷降温：黄体期体温高，练前喝点冰沙能显著提升表现。"
      ],
      summary: isEn 
        ? 'Your menstrual cycle is a vital sign. Adapt training to your phase.' 
        : '月经周期是你的第五大生命体征。顺应周期去训练，而不是对抗它。',
      myth: {
        common: isEn ? "PMS cravings are just weakness." : "迷思：经前想吃甜食是我意志力太差。",
        reality: isEn ? "Your metabolism rises 5-10% (100-200 kcal) in the luteal phase. Your body actually needs more fuel." : "真相：黄体期你的基础代谢上升了5-10% (100-200大卡)。你的身体确实缺油，想吃东西是正常的生理需求。"
      },
      details: isEn ? [
        'Follicular: Insulin sensitivity is high. Load carbs here.',
        'Luteal: High progesterone catabolizes muscle. Eat more protein.',
        'Hydration: Progesterone makes you excrete sodium. Salt your water.'
      ] : [
        '卵泡期：胰岛素敏感性高，吃下去的碳水容易变成能量而不是脂肪。',
        '黄体期：高孕酮会分解肌肉。这时候要多吃蛋白质保住肌肉。',
        '补水：孕酮会让你排出钠。水里加点盐，防止脱水。'
      ],
      actionable: isEn 
        ? 'In the week before your period, eat 200 kcal more per day (focus on complex carbs/protein).' 
        : '经前一周，每天多吃200大卡（复合碳水或蛋白质）。这是合法的“作弊餐”。',
      deepDive: isEn
        ? 'The Luteal phase mimics a "hot and humid" environment physiologically. Plasma volume drops, heart rate rises. Trying to hit PRs here is fighting physiology. Switch to steady state or hypertrophy work, and respect the need for cooling.'
        : '生理上，黄体期就像在高温高湿的环境里运动。血容量下降，心率飙升。这时候去冲极限重量是在和身体过不去。切换到稳态有氧或肌肥大训练，注意降温。',
      references: [references[0]],
      color: 'bg-klint-pink'
    },
    {
      id: 'well-2',
      title: isEn ? 'Sleep & Stress Protocols' : '睡眠与压力管理',
      category: Category.WELLNESS,
      infographic: 'sleep-protocol',
      guidelines: isEn ? [
        "Sleep Target: 8.5 hours minimum (Women need ~11 mins more than men).",
        "Luteal Cooling: Bedroom must be 18°C (65°F). Progesterone raises temp by 0.5°C.",
        "Stress Supps: Ashwagandha (600mg) + L-Theanine (200mg) post-dinner."
      ] : [
        "睡眠目标：至少8.5小时。科学表明，女性大脑运转更复杂，比男性多需约11分钟睡眠。",
        "黄体期降温：卧室要冷 (18°C)。孕酮让体温升高，不降温很难进入深睡。",
        "压力补剂：晚餐后试试南非醉茄 (600mg) + L-茶氨酸 (200mg)。"
      ],
      summary: isEn 
        ? 'Women need more sleep and different stress management techniques.' 
        : '女性的神经系统更敏感，需要更多的睡眠和更精细的压力管理。',
      myth: {
        common: isEn ? "Melatonin is safe for everyone." : "迷思：睡不着就吃褪黑素。",
        reality: isEn ? "Melatonin can suppress LH (Luteinizing Hormone). Use Tart Cherry Juice instead." : "真相：长期服用褪黑素可能抑制性激素。不如喝酸樱桃汁安全有效。"
      },
      details: isEn ? [
        'Sleep: Deep sleep is when HGH (Human Growth Hormone) is released.',
        'Stress: Cortisol steals from Progesterone production.',
        'Hygiene: No blue light 90 mins before bed.'
      ] : [
        '深睡的重要性：生长激素 (HGH) 只有在深度睡眠时才分泌，那是天然的美容针。',
        '压力：皮质醇会抢夺制造孕酮的原料，导致经期不调。',
        '光线卫生：睡前90分钟，关掉大灯和手机。'
      ],
      actionable: isEn 
        ? 'Drink 30ml Tart Cherry Juice Concentrate 30 mins before bed.' 
        : '睡前30分钟喝一点酸樱桃浓缩汁，天然提升睡眠质量。',
      deepDive: isEn
        ? 'Chronic high cortisol leads to "Pregnenolone Steal", where the body uses sex-hormone precursors to make more cortisol. This leads to anovulatory cycles (no ovulation) and low progesterone, causing PMS and anxiety.'
        : '长期高压导致“孕烯醇酮窃取”：身体为了制造抗压激素（皮质醇），挪用了制造性激素的原料。结果就是不排卵、低孕酮，以及严重的经前焦虑和失眠。',
      references: [references[5]],
      color: 'bg-klint-pink'
    },
    {
      id: 'well-3',
      title: isEn ? 'Cortisol Detox & Evening Routine' : '给皮质醇“排毒”：晚间流程',
      category: Category.WELLNESS,
      guidelines: isEn ? [
        "The 10-3-2-1 Rule: No caffeine 10h before, no food 3h before, no work 2h before, no screens 1h before.",
        "Physiological Sigh: Double inhale through nose, long exhale through mouth. Do this for 5 mins to manually drop heart rate.",
        "Environment: Pitch black room. Women have thinner eyelids and are more sensitive to light pollution."
      ] : [
        "10-3-2-1 法则：睡前10小时不喝咖啡，3小时不进食，2小时不谈工作，1小时不看屏幕。",
        "生理性叹气：鼻吸两次（一长一短），口呼一次长气。做5分钟，这能物理性降低心率。",
        "全黑环境：女性眼睑较薄，对光极度敏感。窗帘要遮光，指示灯贴掉。"
      ],
      summary: isEn 
        ? 'Mastering your HPA axis (Hypothalamic-Pituitary-Adrenal) is key. High cortisol specifically blocks progesterone receptors, worsening PMS.' 
        : '掌控你的压力轴（HPA轴）。高皮质醇会阻断孕酮受体，让你的经前综合症雪上加霜。',
      myth: {
        common: isEn ? "I can catch up on sleep on the weekend." : "迷思：平时熬夜，周末补觉就行。",
        reality: isEn ? "Social jetlag confuses your circadian clock, regulating hormones like ghrelin and leptin, causing Monday cravings." : "真相：这叫“社会时差”。它会扰乱饥饿素和瘦素，导致你周一疯狂想吃垃圾食品。"
      },
      details: isEn ? [
        'Sympathetic Overdrive: High intensity evening workouts keep cortisol high, preventing the body temperature drop needed for sleep.',
        'Glymphatic System: Your brain only "cleans" itself of neurotoxins during deep sleep. Alcohol blocks this process.',
        'Morning Light: View sunlight within 30 mins of waking to set the cortisol peak early, ensuring it drops by evening.'
      ] : [
        '交感兴奋：晚上剧烈运动会让皮质醇居高不下，身体凉不下来，自然睡不着。',
        '大脑排毒：大脑只有在深睡时才会启动“类淋巴系统”清除毒素。酒精会把这个清洁工关在门外。',
        '晨光效应：早起看太阳，能让皮质醇峰值提前出现，确保它在晚上准时下降。'
      ],
      actionable: isEn 
        ? 'Practice Yoga Nidra (NSDR) for 20 minutes if you cannot sleep. It provides the cognitive reset of 2 hours of sleep.' 
        : '睡不着？做20分钟的瑜伽休息术 (NSDR)。它能给你相当于2小时睡眠的大脑修复感。',
      deepDive: isEn
        ? 'Women are more susceptible to HPA axis dysregulation due to the interplay between ovarian hormones and stress hormones. Chronic cortisol steals the "precursor" pregnenolone, which the body prefers to convert into cortisol (for survival) rather than progesterone (for reproduction). This "Pregnenolone Steal" leads to estrogen dominance, anxiety, and insomnia. Regulating light exposure and using breathwork is the most direct way to signal safety to the female brain.'
        : '由于卵巢激素和压力激素相互影响，女性更容易压力失调。身体在压力下会优先制造皮质醇（保命），而不是孕酮（生殖）。这种“原材料被抢”的现象导致雌激素占优势、焦虑和失眠。用光照和呼吸法，是给女性大脑发送“安全信号”的最直接方式。',
      references: ["Huberman Lab", "Matthew Walker - Why We Sleep"],
      color: 'bg-klint-pink'
    },
    {
      id: 'well-4',
      title: isEn ? 'Circadian Rhythm Optimization' : '昼夜节律优化',
      category: Category.WELLNESS,
      guidelines: isEn ? [
        "Rule 1 (The Master Clock): Light enters the eye and signals the SCN (Suprachiasmatic Nucleus). You need 100k lux (sunlight) before 10am to anchor your cycle.",
        "Rule 2 (Temperature): Core body temp acts as a backup clock. Ovulation raises basal temp by 0.5°C, which can disrupt sleep depth. Counter with a cooling mattress or cool shower.",
        "Rule 3 (Shift Work): If you work nights, you MUST block blue light completely when sleeping during the day and take Melatonin/Glycine to signal 'night' chemically."
      ] : [
        "法则 1 (光照)：光是生物钟的校准器。上午10点前接触自然光，能锚定你的生理周期。",
        "法则 2 (温度)：体温是第二时钟。排卵后体温升高会干扰睡眠。睡前洗个温水澡（让身体散热）或使用降温床垫。",
        "法则 3 (倒班)：如果你上夜班，白天睡觉必须像吸血鬼一样避光，并补充甘氨酸来模拟夜晚信号。"
      ],
      summary: isEn 
        ? 'Your ovaries have their own clock. When your brain time (light) and body time (food/temp) mismatch, reproductive health suffers.' 
        : '你的卵巢有自己的时钟。当大脑的时间（光照）和身体的时间（进食/温度）对不上，卵巢就会受罪。',
      myth: {
        common: isEn ? "I'm a night owl." : "迷思：我是天生的夜猫子。",
        reality: isEn ? "Humans are diurnal. 'Night owl' tendencies are often delayed sleep phase syndrome caused by artificial light sensitivity." : "真相：人类是昼行性动物。所谓的夜猫子，大多是对人造光太敏感导致的生物钟后移。"
      },
      details: isEn ? [
        'Melatonin & Eggs: Melatonin is a powerful antioxidant that scavenges free radicals in the ovarian follicle. Suppressing it with light at night damages egg quality.',
        'Weekend Lag: Sleeping in 2 hours later on Saturday shifts your peripheral clocks, causing "Monday Morning Jetlag".',
        'Consistency: Regular wake times are more important than regular bedtimes.'
      ] : [
        '褪黑素护卵：褪黑素是卵泡的强力抗氧化剂。晚上玩手机抑制褪黑素，就是在伤害卵子质量。',
        '周末时差：周六睡懒觉超过2小时，会让你的内脏时钟错乱，造成“周一早晨综合症”。',
        '一致性：每天同一时间起床，比同一时间睡觉更重要。'
      ],
      actionable: isEn 
        ? 'Get outside for 5 minutes within 1 hour of waking, even if it is cloudy.' 
        : '醒来1小时内，去户外待5分钟。哪怕是阴天，自然光的强度也远超室内灯光。',
      deepDive: isEn
        ? 'Shift work is classified as a "probable carcinogen" by the WHO. For women, circadian misalignment is strongly linked to irregular cycles and fertility issues. The SCN regulates the GnRH surge that triggers ovulation. If the clock is confused, the surge can be blunted or timed incorrectly, leading to anovulation.'
        : '世卫组织将倒班工作列为“可能的致癌物”。昼夜节律失调与女性周期混乱和不孕密切相关。排卵指令 (GnRH) 受生物钟调控。时钟乱了，指令发不出来，自然就不排卵了。',
      references: ["Huberman Lab", "Satchin Panda"],
      color: 'bg-klint-pink'
    }
  ];
};

export const getCyclePhases = (lang: Language): CyclePhase[] => {
  const isEn = lang === 'en';
  return [
    {
      name: isEn ? 'Menstruation' : '月经期',
      days: isEn ? 'Days 1-5' : '第1-5天',
      hormones: isEn ? 'Estrogen & Progesterone Low' : '双激素低谷',
      focus: isEn 
        ? 'Phase 1: Deload. Use this week to master technique at 50-60% intensity. Walk 10k steps to aid pelvic circulation. Avoid heavy spinal loading if lower back pain is present.' 
        : '第一阶段：减负与向内关照。用50-60%的强度打磨技术。走够1万步以促进骨盆血液循环。如有腰痛，避免脊柱承重。',
      nutrition: isEn 
        ? 'Replenish Iron (Heme: Beef/Liver, Non-Heme: Lentils + Vit C). Increase Omega-3s (3g/day) to fight prostaglandins (cramps). Hydrate heavily.' 
        : '补血补气：多吃牛肉/肝脏（血红素铁）或扁豆+维C。增加Omega-3（3克/天）对抗前列腺素引发的痛经。大量喝水。',
      energy: isEn ? 'Lowest - Inward Focus' : '低谷 - 内省',
      symptoms: isEn ? 'Cramps, Fatigue, Lower Back Pain' : '痛经，易疲劳，下背酸痛'
    },
    {
      name: isEn ? 'Follicular' : '卵泡期',
      days: isEn ? 'Days 6-12' : '第6-12天',
      hormones: isEn ? 'Estrogen Rising' : '雌激素爬升',
      focus: isEn 
        ? 'Phase 2: Build. Estrogen is anabolic. Hit heavy compound lifts (Squats/Deadlifts) and true HIIT (SIT). Your pain tolerance and recovery speed are peaked.' 
        : '第二阶段：黄金窗口期。雌激素自带合成代谢属性。上大重量复合动作（深蹲/硬拉）和真正的HIIT。你的耐受力和恢复力都在巅峰。',
      nutrition: isEn 
        ? 'Carb Load. Insulin sensitivity is highest. Eat complex carbs (Oats/Rice) pre-workout. Creatine (5g) saturation is most effective now.' 
        : '碳水加载：胰岛素敏感性最高，吃下去的碳水就是能量。练前多吃燕麦/米饭。此时补充肌酸（5克）效果最好。',
      energy: isEn ? 'Rising - High' : '攀升 - 高能',
      symptoms: isEn ? 'Clear Mind, Lightness, Optimism' : '思维敏捷，身轻如燕，乐观'
    },
    {
      name: isEn ? 'Ovulation' : '排卵期',
      days: isEn ? 'Days 13-15' : '第13-15天',
      hormones: isEn ? 'Estrogen Peak, Testosterone Spike' : '雌激素峰值，睾酮小高峰',
      focus: isEn 
        ? 'Phase 3: Peak Performance. Testosterone spike = PR territory. Attempt max lifts but watch form closely (ACL risk is high due to laxity). Stop if knee feels unstable.' 
        : '第三阶段：巅峰表现。睾酮激增 = 破纪录的好时机。冲击极限重量，但要小心膝盖（韧带最松）。如果感觉关节不稳，立刻停下。',
      nutrition: isEn 
        ? 'Cruciferous Veggies (DIM) to metabolize excess estrogen. Hydrate well; water retention is common. Anti-inflammatory foods (Berries/Turmeric).' 
        : '排毒抗炎：多吃十字花科蔬菜（DIM）帮助代谢过高的雌激素。多喝水预防浮肿。多吃浆果/姜黄抗炎。',
      energy: isEn ? 'Peak - Social & Physical' : '峰值 - 社交与体能爆发',
      symptoms: isEn ? 'High Libido, Slight Body Temp Rise' : '性欲高涨，体温微升'
    },
    {
      name: isEn ? 'Luteal' : '黄体期',
      days: isEn ? 'Days 16-28' : '第16-28天',
      hormones: isEn ? 'Progesterone Dominant' : '孕酮主导',
      focus: isEn 
        ? 'Phase 4: Maintenance. Body temp is up (+0.5°C). Cardiovascular strain increases. Shift to steady state cardio (Zone 2) and hypertrophy rep ranges (8-12). Avoid failure.' 
        : '第四阶段：维持与御寒。体温升高，心率加快，身体负担重。转向稳态有氧（二区）和中等重量肌肥大训练。别在这个时候力竭。',
      nutrition: isEn 
        ? 'Stabilize Blood Sugar. Progesterone increases insulin resistance. Eat protein/fat heavy breakfasts. Magnesium (400mg) and Zinc to combat PMS. +200-300 kcal if hungry.' 
        : '稳糖稳情绪：孕酮让你对胰岛素不敏感。早餐多吃蛋白和脂肪。补充镁（400mg）和锌对抗经前综合症。饿了就多吃200大卡，别硬扛。',
      energy: isEn ? 'Waning - Steady then Drops' : '减退 - 先稳后降',
      symptoms: isEn ? 'Bloating, PMS, Breast Tenderness' : '腹胀，情绪波动，胸胀'
    }
  ];
};

export const getTemplates = (lang: Language): PlanTemplate[] => {
  const isEn = lang === 'en';
  return [
    {
      id: 'young-muscle',
      title: isEn ? 'The "Builder" Protocol (<40)' : '“肌肉构建”方案 (40岁以下)',
      description: isEn 
        ? 'Focus on hypertrophy (growth) and metabolic flexibility.' 
        : '利用荷尔蒙优势，专注于最大化肌肉生长和代谢灵活性。',
      workoutFocus: isEn ? [
        '3-4x Strength training to FAILURE (0-2 Reps in Reserve)',
        '2x HIIT sessions (Sprint 30s, Rest 2m)',
        'Plyometrics for bone banking'
      ] : [
        '3-4次 力量训练至接近力竭（保留0-2次余量）',
        '2次 HIIT（30秒全速冲刺，2分钟完全休息）',
        '增强式跳跃，为未来储备骨量'
      ],
      nutritionFocus: isEn ? [
        '15g Protein before workout',
        '30g Carbs before HIIT',
        '35g Protein within 45m post-workout'
      ] : [
        '练前15克蛋白质',
        'HIIT前必吃30克碳水',
        '练后45分钟内必须摄入35克蛋白质'
      ]
    },
    {
      id: 'older-strength',
      title: isEn ? 'The "Longevity" Protocol (40+)' : '“长寿抗衰”方案 (40岁以上)',
      description: isEn 
        ? 'Focus on CNS adaptation, bone density, and cortisol management.' 
        : '专注于神经系统适应性、维持骨密度和严格的皮质醇管理。',
      workoutFocus: isEn ? [
        '2-3x HEAVY Lifting (1-6 Reps, not necessarily to failure)',
        '2x SIT (Sprint Interval Training) for belly fat',
        'Daily Jump Training (10 mins) for bones'
      ] : [
        '2-3次 大重量举重（1-6次，刺激神经而非力竭）',
        '2次 SIT（短冲刺）精准打击腹部脂肪',
        '每日10分钟跳跃训练，硬化骨骼'
      ],
      nutritionFocus: isEn ? [
        'Higher protein needs: 40-60g post-workout',
        'Creatine (3-5g) is non-negotiable',
        'Anti-inflammatory foods (berries, greens)'
      ] : [
        '极高蛋白需求：练后40-60克',
        '肌酸（3-5克）是必需品，不是选修课',
        '抗炎饮食（深色浆果，绿叶菜）'
      ]
    }
  ];
};