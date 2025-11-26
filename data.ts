import { Category, ContentSection, CyclePhase, PlanTemplate, Language, FoodGuideData } from './types';

// --- System Instruction for Gemini ---
export const getSystemInstruction = (lang: Language) => `
You are an expert AI coach for "FemmePhysio".
Current Language: ${lang === 'zh' ? 'Chinese (Simplified)' : 'English'}

Your core database of rules (Do not deviate):
1. **Protein Formula**: Daily = 2.0g-2.2g per kg of bodyweight. Post-workout = 0.4g-0.5g per kg.
2. **Leucine Threshold**: Every meal must contain >2.5g Leucine to trigger MPS (Muscle Protein Synthesis).
3. **Training Intensity**: 
   - SIT (Sprint Interval): 30s Max Effort (RPE 10) + 2-3m Rest.
   - Heavy Lifting: 85%+ 1RM (3-6 reps). 
4. **Recovery**: 
   - Follicular Phase: High intensity tolerance.
   - Luteal Phase: Heat intolerance, needs hydration + electrolytes.
5. **RED-S**: Minimum 40-45 kcal/kg Fat Free Mass.

Response Guidelines:
- Answer in ${lang === 'zh' ? 'Chinese' : 'English'}.
- Use specific numbers. No "eat more", say "eat X grams".
`;

// --- Data Stores ---

const references = [
  "Dr. Stacy Sims, Ph.D. - 'Roar' & 'Next Level'",
  "Dr. Mary Haver - 'The New Menopause'",
  "International Society of Sports Nutrition (ISSN) Position Stand",
  "ACSM Guidelines for Exercise Testing and Prescription",
  "British Journal of Sports Medicine (RED-S Consensus)"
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
      { name: "乳清/豌豆分离蛋白", reason: "公式：练后 0.5克/公斤体重。必须含 >2.5克亮氨酸。" },
      { name: "十字花科蔬菜", reason: "剂量：每天2杯。含DIM，代谢‘坏’雌激素 (4-羟基雌酮)。" },
      { name: "Omega-3 脂肪", reason: "剂量：每日2-3克 EPA/DHA。细胞膜流动性必需。" },
      { name: "快碳 (葡萄糖)", reason: "时机：HIIT前2小时摄入 0.5克/公斤体重。果糖（水果）作为HIIT燃料太慢。" },
      { name: "一水肌酸", reason: "剂量：每日5克。在高强度状态下缓冲ATP所必需。" },
      { name: "酸樱桃汁", reason: "时机：睡前30分钟。增加天然褪黑素以助恢复。" }
    ],
    avoid: isEn ? [
      { name: "Fasted HIIT/Lifting", reason: "Cortisol rises 50% higher than fed state, promoting muscle catabolism." },
      { name: "Alcohol in Luteal Phase", reason: "Reduces sleep quality by 40% and impairs estrogen clearance." },
      { name: "Maltodextrin/Fillers", reason: "Spikes blood sugar without nutritional density, disrupting insulin sensitivity." },
      { name: "Caffeine post-12PM", reason: "Half-life is 6 hours; disrupts deep sleep essential for HGH release." },
      { name: "<30 kcal/kg Diet", reason: "Clinical threshold for shutting down Luteinizing Hormone (LH) pulses." }
    ] : [
      { name: "空腹HIIT/举重", reason: "皮质醇比进食状态高出50%，促进肌肉分解。" },
      { name: "黄体期饮酒", reason: "降低40%睡眠质量，并损害雌激素清除。" },
      { name: "麦芽糊精/填充剂", reason: "造成血糖飙升却无营养密度，破坏胰岛素敏感性。" },
      { name: "中午12点后咖啡因", reason: "半衰期为6小时；干扰HGH释放所需的深度睡眠。" },
      { name: "<30 kcal/kg 饮食", reason: "关闭黄体生成素 (LH) 脉冲的临床临界值。" }
    ]
  };
};

export const getContentData = (lang: Language): ContentSection[] => {
  const isEn = lang === 'en';
  
  return [
    // --- PHYSIOLOGY ---
    {
      id: 'physio-1',
      title: isEn ? 'Not a Small Man' : '你不是缩小版的男人',
      category: Category.PHYSIOLOGY,
      guidelines: isEn ? [
        "Rule 1 (Fueling): Women burn fat in recovery, but burn glucose during intensity. You MUST eat carbs to hit high intensity.",
        "Rule 2 (Cortisol): Fasting elevates cortisol excessively in women. Eat within 45 mins of waking.",
        "Rule 3 (Muscle): Women have lower neuromuscular efficiency. You need closer to failure (RPE 9-10) to stimulate growth."
      ] : [
        "法则 1 (供能)：女性在恢复期燃烧脂肪，但在高强度运动中燃烧葡萄糖。必须吃碳水才能达到高强度。",
        "法则 2 (皮质醇)：空腹会导致女性皮质醇过度升高。醒来后45分钟内进食。",
        "法则 3 (肌肉)：女性的神经肌肉效率较低。你需要更接近力竭 (RPE 9-10) 才能刺激生长。"
      ],
      summary: isEn 
        ? 'Women possess a distinct physiological architecture. We are oxidative machines with specific hormonal needs.' 
        : '女性拥有独特的生理结构。我们是氧化机器，有着特定的荷尔蒙需求。',
      myth: {
        common: isEn ? "Calories In, Calories Out is all that matters." : "卡路里摄入小于消耗就是一切。",
        reality: isEn ? "Low Energy Availability (LEA) downregulates metabolic rate and thyroid function immediately in women." : "低能量可用性 (LEA) 会立即下调女性的代谢率和甲状腺功能。"
      },
      details: isEn ? [
        'Muscle Fibers: Women have more Type I fibers. Rest periods can be shorter (1-2 mins) for hypertrophy.',
        'Metabolism: IMCL (Intramyocellular Lipids) are used more efficiently by women.',
        'Stress: Fasting triggers "starvation response" faster in women than men.'
      ] : [
        '肌纤维：女性拥有更多I型纤维。肌肥大训练的组间休息可以更短（1-2分钟）。',
        '代谢：女性更有效地利用肌细胞内脂质 (IMCL)。',
        '压力：空腹在女性身上比男性更快触发“饥饿反应”。'
      ],
      actionable: isEn 
        ? 'Eat 20g protein before 9AM. This anchors your circadian cortisol rhythm.' 
        : '在上午9点前摄入20克蛋白质。这能锚定你的昼夜皮质醇节律。',
      deepDive: isEn 
        ? 'The hypothalamus in women contains kisspeptin neurons that are extremely sensitive to insulin and leptin levels. When you fast or restrict calories below 30kcal/kg FFM, these signals drop, causing the hypothalamus to inhibit GnRH. This shuts down the ovarian cycle and downregulates the thyroid (T3), causing fat retention despite low calories.'
        : '女性下丘脑含有对胰岛素和瘦素水平极度敏感的kisspeptin神经元。当你空腹或将热量限制在30kcal/kg瘦体重以下时，这些信号下降，导致下丘脑抑制GnRH。这会关闭卵巢周期并下调甲状腺素 (T3)，导致即使摄入低热量也会囤积脂肪。',
      references: [references[0], references[4]],
      color: 'bg-klint-blue'
    },

    // --- TRAINING ---
    {
      id: 'train-1',
      title: isEn ? 'Training Rules (Specifics)' : '训练法则 (具体参数)',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "Rule 1 (SIT): 30s Max Effort (RPE 10). HR > 90% Max. Rest 3 mins. Repeat 4-6 times.",
        "Rule 2 (Heavy): 3-6 Reps @ 85% 1RM. Rest 3 mins. If you can do 8 reps, increase weight.",
        "Rule 3 (Plyometrics): 30-50 jumps per session. Multi-directional. Minimum 3x/week for bone density."
      ] : [
        "法则 1 (SIT)：30秒最大努力 (RPE 10)。心率 > 90%最大值。休息3分钟。重复4-6次。",
        "法则 2 (大重量)：3-6次重复 @ 85% 1RM。休息3分钟。如果你能做8次，加重。",
        "法则 3 (增强式)：每节课30-50次跳跃。多方向。每周至少3次以增加骨密度。"
      ],
      summary: isEn 
        ? 'Stop chronic moderate cardio. Adopt a polarized approach: Very Hard or Very Easy.' 
        : '停止长期的中等强度有氧。采用极化法则：极度刻苦或极度轻松。',
      myth: {
        common: isEn ? "Light weights and high reps tone muscles." : "小重量多次数能塑形肌肉。",
        reality: isEn ? "To build density and tone, you need to recruit high-threshold motor units. Only heavy loads (>80%) do this." : "要增加密度和塑形，你需要募集高阈值运动单位。只有大重量 (>80%) 才能做到这一点。"
      },
      details: isEn ? [
        'SIT Mechanism: Depletes glycogen, forcing body to burn fat post-workout (EPOC).',
        'Heavy Lifting: Stimulates CNS and bone remodeling (Osteoblast activity).',
        'Zone 2: Keep Heart Rate below 135 bpm. Helps flush cortisol.'
      ] : [
        'SIT机制：耗尽糖原，迫使身体在练后燃烧脂肪 (EPOC)。',
        '大重量：刺激中枢神经系统和骨骼重塑 (成骨细胞活性)。',
        '二区有氧：保持心率低于 135 bpm。有助于代谢皮质醇。'
      ],
      actionable: isEn 
        ? 'Buy heavier dumbbells. If you use 5lbs, try 15lbs. You are stronger than you think.' 
        : '买更重的哑铃。如果你用5磅，试试15磅。你比你想象的更强壮。',
      deepDive: isEn
        ? 'Women often suffer from "steady state" adaptation. Moderate intensity cardio (running/spinning at steady pace) signals the body to become efficient at conserving fuel. SIT (Sprint Interval Training) disrupts homeostasis, increasing metabolic rate for hours. Heavy lifting provides the mechanical tension necessary to stimulate mTOR pathways for muscle growth, which estrogen decline otherwise impairs.'
        : '女性经常遭受“稳态”适应的困扰。中等强度有氧（稳态跑步/骑行）向身体发出信号，要求提高节省燃料的效率。SIT（冲刺间歇训练）破坏稳态，使代谢率提高数小时。大重量训练提供必要的机械张力来刺激肌肉生长的mTOR通路，否则雌激素下降会削弱这一过程。',
      references: [references[0], references[3]],
      color: 'bg-klint-orange'
    },
    {
      id: 'train-2',
      title: isEn ? 'ACL & Joint Protocol' : 'ACL与关节方案',
      category: Category.TRAINING,
      guidelines: isEn ? [
        "Rule 1: Pre-Ovulation (Days 10-14): Reduce dynamic jumping volume. Estrogen peak = loosest ligaments.",
        "Rule 2: Warm-up with glute activation (Clamshells, Band Walks) before every run/lift.",
        "Rule 3: Landing Cue: 'Soft & Silent'. Knee must align with 2nd toe."
      ] : [
        "法则 1：排卵前 (第10-14天)：减少动态跳跃量。雌激素峰值 = 韧带最松。",
        "法则 2：每次跑步/举重前，用臀部激活（蚌式开合，弹力带行走）热身。",
        "法则 3：落地提示：‘轻盈且无声’。膝盖必须对准第二根脚趾。"
      ],
      summary: isEn 
        ? 'Estrogen affects your ligaments. Train smart to protect your knees.' 
        : '雌激素影响你的韧带。聪明训练以保护膝盖。',
      myth: {
        common: isEn ? "Knee pain means stop squatting." : "膝盖痛意味着停止深蹲。",
        reality: isEn ? "Knee pain often means weak glutes and hamstrings. You need to squat correctly to strengthen the support system." : "膝盖痛通常意味着臀部和腘绳肌无力。你需要正确深蹲来加强支撑系统。"
      },
      details: isEn ? [
        'Risk: Women are 4-8x more likely to tear ACLs.',
        'Mechanism: Estrogen reduces collagen stiffness.',
        'Fix: Hamstring strength must be at least 60% of quad strength.'
      ] : [
        '风险：女性撕裂ACL的可能性高出4-8倍。',
        '机制：雌激素降低胶原蛋白硬度。',
        '方案：腘绳肌力量必须至少达到股四头肌力量的60%。'
      ],
      actionable: isEn 
        ? 'Add "Nordic Hamstring Curls" to your routine. 3 sets of 5 reps.' 
        : '将“北欧腘绳肌弯举”加入你的训练。3组，每组5次。',
      deepDive: isEn
        ? 'The "Q-Angle" (width of hips vs knees) puts women at biomechanical disadvantage. Combined with estrogen reducing LOX (Lysyl Oxidase) activity which stiffens tendons, the knee is unstable. Training must focus on the posterior chain (glutes/hams) to act as dynamic stabilizers since the static stabilizers (ligaments) are compromised.'
        : '“Q角”（臀部与膝盖的宽度比）使女性处于生物力学劣势。结合雌激素降低使肌腱硬化的LOX（赖氨酰氧化酶）活性，膝盖变得不稳定。训练必须专注于后链（臀部/腘绳肌）作为动态稳定器，因为静态稳定器（韧带）受损。',
      references: ["J. Orthop. Sports Phys. Ther."],
      color: 'bg-klint-orange'
    },

    // --- NUTRITION ---
    {
      id: 'nutri-1',
      title: isEn ? 'The Protein Formula' : '蛋白质公式',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "Daily Target: 2.2g x [Bodyweight kg] (e.g., 60kg x 2.2 = 132g).",
        "Post-Workout: 0.5g x [Bodyweight kg] within 45 mins. (e.g., 60kg x 0.5 = 30g).",
        "Per Meal: Minimum 30g Protein to hit the 2.5g Leucine threshold.",
        "Pre-Workout: 15g EAAs or Whey 30 mins before."
      ] : [
        "每日目标：2.2克 x [体重kg] (例如 60kg x 2.2 = 132g)。",
        "练后目标：0.5克 x [体重kg]，45分钟内。 (例如 60kg x 0.5 = 30g)。",
        "每餐目标：至少30克蛋白质以达到2.5克亮氨酸阈值。",
        "练前目标：30分钟前摄入15克EAAs或乳清。"
      ],
      summary: isEn 
        ? 'Ambiguous advice fails. Use these formulas to fuel your specific physiology.' 
        : '模糊的建议没用。使用这些公式来为你的特定生理机能供能。',
      myth: {
        common: isEn ? "Your body can only absorb 20g protein at a time." : "身体一次只能吸收20克蛋白质。",
        reality: isEn ? "False. While MPS may peak, women need bolus doses (>30g) to overcome higher visceral extraction." : "错。虽然MPS可能达到峰值，但女性需要大剂量 (>30g) 来克服更高的内脏提取。"
      },
      details: isEn ? [
        'Leucine: The "trigger" for muscle growth. You need ~3g per meal.',
        'The Window: Essential for cortisol suppression post-training.',
        'Timing: Spread protein across 4 meals, not just dinner.'
      ] : [
        '亮氨酸：肌肉生长的“扳机”。每餐需要约3克。',
        '窗口期：对练后抑制皮质醇至关重要。',
        '时机：将蛋白质分摊到4餐中，而不仅仅是晚餐。'
      ],
      actionable: isEn 
        ? 'Calculate your daily protein goal now: Bodyweight (kg) x 2.2. Write it down.' 
        : '现在计算你的每日蛋白目标：体重(kg) x 2.2。写下来。',
      deepDive: isEn
        ? 'Women have higher splanchnic extraction of amino acids (gut/liver take more) compared to men. This means less amino acids reach the muscle. Therefore, women need HIGHER relative protein intakes per meal to trigger the same anabolic response as men.'
        : '与男性相比，女性的氨基酸内脏提取率更高（肠道/肝脏吸收更多）。这意味着到达肌肉的氨基酸更少。因此，女性每餐需要相对更高的蛋白质摄入量，才能触发与男性相同的合成代谢反应。',
      references: [references[0], "ISSN Position Stand"],
      color: 'bg-klint-yellow'
    },
    {
      id: 'nutri-2',
      title: isEn ? 'Iron, D3 & RED-S' : '铁, D3 与 RED-S',
      category: Category.NUTRITION,
      guidelines: isEn ? [
        "RED-S Prevention: Eat >45 kcal per kg of Fat Free Mass.",
        "Iron Target: Ferritin levels must be >50 ng/mL for performance. >100 ng/mL is optimal.",
        "Vitamin D3: 4000-5000 IU/day + K2 (100mcg) for bone absorption.",
        "Creatine: 5g Daily. Non-negotiable."
      ] : [
        "预防RED-S：每公斤瘦体重摄入 >45 kcal。",
        "铁目标：铁蛋白水平必须 >50 ng/mL 以保证运动表现。 >100 ng/mL 为最佳。",
        "维生素D3：每日 4000-5000 IU + K2 (100mcg) 以助骨骼吸收。",
        "肌酸：每日5克。没商量。"
      ],
      summary: isEn 
        ? 'Avoid the low energy trap. Watch your Iron and Vitamin D.' 
        : '避免低能量陷阱。关注你的铁和维生素D。',
      myth: {
        common: isEn ? "Normal range for iron is fine." : "铁指标在正常范围内就行。",
        reality: isEn ? "'Normal' ranges include sedentary, sick people. Athletes need higher ferritin to transport oxygen." : "‘正常’范围包括久坐和患病人群。运动员需要更高的铁蛋白来运输氧气。"
      },
      details: isEn ? [
        'Hepcidin: Increases post-exercise, blocking iron absorption. Take iron AM, exercise PM, or wait 3 hrs.',
        'Energy: <30kcal/kg FFM stops bone formation within 5 days.',
        'Creatine: Improves cognitive function during sleep deprivation.'
      ] : [
        '铁调素：运动后升高，阻碍铁吸收。早上补铁，下午运动，或间隔3小时。',
        '能量：<30kcal/kg 瘦体重会在5天内停止骨骼形成。',
        '肌酸：改善睡眠不足时的认知功能。'
      ],
      actionable: isEn 
        ? 'Take Iron supplements every OTHER day to maximize absorption (hepcidin pathway).' 
        : '每隔一天服用铁补剂以最大化吸收（铁调素通路）。',
      deepDive: isEn
        ? 'Hepcidin is an inflammatory marker that blocks iron absorption. Exercise raises hepcidin. Taking iron immediately post-workout is useless. Take it on alternate mornings away from coffee (tannins block absorption).'
        : '铁调素是一种阻碍铁吸收的炎症标志物。运动会升高铁调素。练后立即补铁是无用的。在不喝咖啡的隔天早上服用（单宁会阻碍吸收）。',
      references: [references[5]],
      color: 'bg-klint-yellow'
    },

    // --- WELLNESS ---
    {
      id: 'well-1',
      title: isEn ? 'Cycle Phase Rules' : '生理周期法则',
      category: Category.WELLNESS,
      guidelines: isEn ? [
        "Days 1-14 (Follicular): Intensity High. Carbs Normal. Sleep Normal.",
        "Days 15-28 (Luteal): Intensity Maintenance. Hydration +500ml. Sodium +500mg.",
        "Pre-Cooling: Drink ice slurry before training in Luteal phase to combat high body temp."
      ] : [
        "第1-14天 (卵泡期)：高强度。碳水正常。睡眠正常。",
        "第15-28天 (黄体期)：维持强度。补水 +500ml。钠 +500mg。",
        "预冷：黄体期训练前喝冰沙以对抗高体温。"
      ],
      summary: isEn 
        ? 'Your menstrual cycle is a vital sign. Adapt training to your phase.' 
        : '月经周期是生命体征。根据周期调整训练。',
      myth: {
        common: isEn ? "PMS cravings are just weakness." : "经前渴望只是意志薄弱。",
        reality: isEn ? "Your metabolism rises 5-10% (100-200 kcal) in the luteal phase. Your body actually needs more fuel." : "黄体期你的代谢率上升5-10% (100-200大卡)。你的身体确实需要更多燃料。"
      },
      details: isEn ? [
        'Follicular: Insulin sensitivity is high. Load carbs here.',
        'Luteal: High progesterone catabolizes muscle. Eat more protein.',
        'Hydration: Progesterone makes you excrete sodium. Salt your water.'
      ] : [
        '卵泡期：胰岛素敏感性高。多吃碳水。',
        '黄体期：高孕酮分解肌肉。多吃蛋白质。',
        '补水：孕酮让你排出钠。给水加盐。'
      ],
      actionable: isEn 
        ? 'In the week before your period, eat 200 kcal more per day (focus on complex carbs/protein).' 
        : '经期前一周，每天多吃200大卡（主要是复合碳水/蛋白质）。',
      deepDive: isEn
        ? 'The Luteal phase mimics a "hot and humid" environment physiologically. Plasma volume drops, heart rate rises. Trying to hit PRs here is fighting physiology. Switch to steady state or hypertrophy work, and respect the need for cooling.'
        : '黄体期在生理上模拟了“炎热潮湿”的环境。血浆容量下降，心率上升。试图在这里破纪录是在对抗生理机能。切换到稳态或肌肥大训练，并尊重降温的需求。',
      references: [references[0]],
      color: 'bg-klint-pink'
    },
    {
      id: 'well-2',
      title: isEn ? 'Sleep & Stress Protocols' : '睡眠与压力方案',
      category: Category.WELLNESS,
      guidelines: isEn ? [
        "Sleep Target: 8.5 hours minimum (Women need ~11 mins more than men).",
        "Luteal Cooling: Bedroom must be 18°C (65°F). Progesterone raises temp by 0.5°C.",
        "Stress Supps: Ashwagandha (600mg) + L-Theanine (200mg) post-dinner."
      ] : [
        "睡眠目标：至少8.5小时 (女性比男性多需约11分钟)。",
        "黄体期降温：卧室必须 18°C (65°F)。孕酮使体温升高 0.5°C。",
        "压力补剂：晚餐后服用南非醉茄 (600mg) + L-茶氨酸 (200mg)。"
      ],
      summary: isEn 
        ? 'Women need more sleep and different stress management techniques.' 
        : '女性需要更多睡眠和不同的压力管理技巧。',
      myth: {
        common: isEn ? "Melatonin is safe for everyone." : "褪黑素对每个人都安全。",
        reality: isEn ? "Melatonin can suppress LH (Luteinizing Hormone). Use Tart Cherry Juice instead." : "褪黑素可能抑制黄体生成素 (LH)。改用酸樱桃汁。"
      },
      details: isEn ? [
        'Sleep: Deep sleep is when HGH (Human Growth Hormone) is released.',
        'Stress: Cortisol steals from Progesterone production.',
        'Hygiene: No blue light 90 mins before bed.'
      ] : [
        '睡眠：深度睡眠是生长激素 (HGH) 释放的时候。',
        '压力：皮质醇会窃取孕酮的生成原料。',
        '卫生：睡前90分钟无蓝光。'
      ],
      actionable: isEn 
        ? 'Drink 30ml Tart Cherry Juice Concentrate 30 mins before bed.' 
        : '睡前30分钟喝30毫升酸樱桃浓缩汁。',
      deepDive: isEn
        ? 'Chronic high cortisol leads to "Pregnenolone Steal", where the body uses sex-hormone precursors to make more cortisol. This leads to anovulatory cycles (no ovulation) and low progesterone, causing PMS and anxiety.'
        : '长期高皮质醇导致“孕烯醇酮窃取”，身体利用性激素前体制造更多皮质醇。这导致无排卵周期和低孕酮，引发经前综合症和焦虑。',
      references: [references[5]],
      color: 'bg-klint-pink'
    },

    // --- LIFESPAN ---
    {
      id: 'life-1',
      title: isEn ? 'Menopause (40+)' : '更年期 (40+)',
      category: Category.LIFESPAN,
      guidelines: isEn ? [
        "Rule 1: Lift Heavy (1-5 Reps). 3-5 Sets. Rest 2-3 mins.",
        "Rule 2: SIT > Cardio. 20s Sprint / 2m Rest. Targets visceral belly fat.",
        "Rule 3: Jump. 10 mins/day. 3x week. Impact stimulates bone."
      ] : [
        "法则 1：大重量 (1-5次)。3-5组。休息2-3分钟。",
        "法则 2：SIT > 有氧。20秒冲刺 / 2分钟休息。针对内脏腹部脂肪。",
        "法则 3：跳跃。每天10分钟。每周3次。冲击刺激骨骼。"
      ],
      summary: isEn 
        ? 'Estrogen decline changes the rules. Lift heavy, jump often.' 
        : '随着雌激素下降，刺激必须改变。大重量，多跳跃。',
      myth: {
        common: isEn ? "Yoga is best for menopause." : "瑜伽最适合更年期。",
        reality: isEn ? "Yoga reduces stress but DOES NOT build bone or muscle. You need heavy load to prevent frailty." : "瑜伽减轻压力，但**不能**构建骨骼或肌肉。你需要大负荷来防止虚弱。"
      },
      details: isEn ? [
        'Anabolic Resistance: You need 40g protein post-workout.',
        'Estrogen: Consider MHT (Menopause Hormone Therapy) early (within 10 years).',
        'Bones: Without impact, you lose bone mass rapidly.'
      ] : [
        '合成代谢抗性：练后需要40克蛋白质。',
        '雌激素：尽早考虑激素疗法 (MHT)（10年内）。',
        '骨骼：没有冲击，骨量会迅速流失。'
      ],
      actionable: isEn 
        ? 'Prioritize "Multi-directional" jumping (skater jumps) to load the femoral neck.' 
        : '优先进行“多方向”跳跃（滑冰跳）以负荷股骨颈。',
      deepDive: isEn
        ? 'As estrogen declines, insulin sensitivity drops and cortisol rises. This shifts fat storage to the belly (visceral). SIT (Sprint Interval Training) increases GLUT4 transporters, improving insulin sensitivity without the cortisol spike of long running.'
        : '随着雌激素下降，胰岛素敏感性下降，皮质醇上升。这会将脂肪存储转移到腹部（内脏）。SIT（冲刺间歇训练）增加GLUT4转运体，在不引起长跑那种皮质醇激增的情况下改善胰岛素敏感性。',
      references: [references[1], references[4]],
      color: 'bg-klint-lilac'
    },
    {
      id: 'life-2',
      title: isEn ? 'PCOS & Pregnancy' : 'PCOS & 孕期',
      category: Category.LIFESPAN,
      guidelines: isEn ? [
        "PCOS: Strength Training is #1. Muscle acts as a glucose sink.",
        "PCOS Diet: Breakfast like a Queen, Dinner like a Pauper (Front-load calories).",
        "Pregnancy: HR < 90% Max. Avoid supine (on back) after week 16."
      ] : [
        "PCOS：力量训练是第一位。肌肉充当葡萄糖汇。",
        "PCOS饮食：早餐像女王，晚餐像乞丐（热量前置）。",
        "孕期：心率 < 90% 最大值。16周后避免仰卧。",
      ],
      summary: isEn 
        ? 'Managing PCOS and Pregnancy with science.' 
        : '用科学管理PCOS和孕期。',
      myth: {
        common: isEn ? "Cut carbs to zero for PCOS." : "PCOS要零碳水。",
        reality: isEn ? "Low carb raises cortisol. Choose slow carbs (beans/oats) and time them around workouts." : "低碳水会升高皮质醇。选择慢碳（豆类/燕麦）并安排在训练前后。"
      },
      details: isEn ? [
        'PCOS: Often insulin resistant. Building muscle clears blood sugar independent of insulin.',
        'Pregnancy: Maintenance phase. 150 mins moderate activity.',
        'Supplements: Inositol (40:1 Myo/D-Chiro) for PCOS.'
      ] : [
        'PCOS：通常胰岛素抵抗。增肌可以不依赖胰岛素清除血糖。',
        '孕期：维持阶段。150分钟中等强度活动。',
        '补剂：肌醇 (40:1 Myo/D-Chiro) 用于PCOS。'
      ],
      actionable: isEn 
        ? 'PCOS: Walk 10 mins after every meal to blunt blood sugar spike.' 
        : 'PCOS：每餐后散步10分钟以平缓血糖峰值。',
      deepDive: isEn
        ? 'For PCOS, the goal is lowering inflammation and insulin. Cardio can increase cortisol (inflammation), whereas weight lifting improves insulin sensitivity. For pregnancy, "exercising for two" is a myth; you are exercising to maintain placental efficiency.'
        : '对于PCOS，目标是降低炎症和胰岛素。有氧运动可能增加皮质醇（炎症），而举重改善胰岛素敏感性。对于怀孕，“为两个人运动”是迷思；你是为了维持胎盘效率而运动。',
      references: [references[5]],
      color: 'bg-klint-lilac'
    }
  ];
};

export const getCyclePhases = (lang: Language): CyclePhase[] => {
  const isEn = lang === 'en';
  return [
    {
      name: isEn ? 'Follicular' : '卵泡期',
      days: isEn ? 'Days 1-12' : '第1-12天',
      hormones: isEn ? 'Estrogen Rising' : '雌激素上升',
      focus: isEn ? 'High Intensity, Heavy Lifting, PRs' : '高强度，大重量，破纪录',
      nutrition: isEn ? 'Regular carbs for high output.' : '正常碳水支持高消耗。'
    },
    {
      name: isEn ? 'Ovulation' : '排卵期',
      days: isEn ? 'Days 13-15' : '第13-15天',
      hormones: isEn ? 'Estrogen Peak, Testosterone Spike' : '雌激素峰值，睾酮激增',
      focus: isEn ? 'Peak Strength, watch ACLs' : '力量巅峰，注意膝盖韧带',
      nutrition: isEn ? 'Hydration is key.' : '补水是关键。'
    },
    {
      name: isEn ? 'Luteal' : '黄体期',
      days: isEn ? 'Days 16-28' : '第16-28天',
      hormones: isEn ? 'Progesterone Dominant' : '孕酮主导',
      focus: isEn ? 'Recovery, steady state, deload' : '恢复，稳态运动，减负',
      nutrition: isEn ? 'More protein, magnesium.' : '更多蛋白质，补充镁。'
    }
  ];
};

export const getTemplates = (lang: Language): PlanTemplate[] => {
  const isEn = lang === 'en';
  return [
    {
      id: 'young-muscle',
      title: isEn ? 'The "Builder" Protocol (<40)' : '“构建者”方案 (40岁以下)',
      description: isEn 
        ? 'Focus on hypertrophy (growth) and metabolic flexibility.' 
        : '专注于肌肥大（生长）和代谢灵活性。',
      workoutFocus: isEn ? [
        '3-4x Strength training to FAILURE (0-2 Reps in Reserve)',
        '2x HIIT sessions (Sprint 30s, Rest 2m)',
        'Plyometrics for bone banking'
      ] : [
        '3-4次 力量训练至力竭（保留0-2次重复）',
        '2次 HIIT（冲刺30秒，休息2分钟）',
        '增强式训练（跳跃）储备骨量'
      ],
      nutritionFocus: isEn ? [
        '15g Protein before workout',
        '30g Carbs before HIIT',
        '35g Protein within 45m post-workout'
      ] : [
        '练前15克蛋白质',
        'HIIT前30克碳水',
        '练后45分钟内摄入35克蛋白质'
      ]
    },
    {
      id: 'older-strength',
      title: isEn ? 'The "Longevity" Protocol (40+)' : '“长寿”方案 (40岁以上)',
      description: isEn 
        ? 'Focus on CNS adaptation, bone density, and cortisol management.' 
        : '专注于中枢神经适应、骨密度和皮质醇管理。',
      workoutFocus: isEn ? [
        '2-3x HEAVY Lifting (1-6 Reps, not necessarily to failure)',
        '2x SIT (Sprint Interval Training) for belly fat',
        'Daily Jump Training (10 mins) for bones'
      ] : [
        '2-3次 大重量举重（1-6次重复，不一定力竭）',
        '2次 SIT（冲刺间歇）对抗腹部脂肪',
        '每日跳跃训练（10分钟）保护骨骼'
      ],
      nutritionFocus: isEn ? [
        'Higher protein needs: 40-60g post-workout',
        'Creatine (3-5g) is non-negotiable',
        'Anti-inflammatory foods (berries, greens)'
      ] : [
        '更高蛋白需求：练后40-60克',
        '肌酸（3-5克）必不可少',
        '抗炎食物（浆果，绿叶菜）'
      ]
    }
  ];
};