export type ProductCategory = 'moghat' | 'slimming' | 'drinks' | 'bundles';

export interface Product {
  id: string;
  code: string;
  category: ProductCategory;
  image: string;
  accentColor: string;
  badgeColor: string;
  priceEGP: number;
  oldPriceEGP?: number;
  weightGrams: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  ar: {
    name: string;
    subtitle: string;
    description: string;
    benefits: string[];
    ingredients: string[];
    preparation: string;
    origin: string;
  };
  en: {
    name: string;
    subtitle: string;
    description: string;
    benefits: string[];
    ingredients: string[];
    preparation: string;
    origin: string;
  };
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zafran-moghat-01',
    code: 'MOGHAT-ZF',
    category: 'moghat',
    image: '/images/brand/zafran-moghat.jpg',
    accentColor: '#8B1E1E',
    badgeColor: '#A62626',
    priceEGP: 420,
    oldPriceEGP: 490,
    weightGrams: 500,
    rating: 4.9,
    reviewsCount: 342,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    ar: {
      name: 'مغات الزعفران الملكي',
      subtitle: 'بريميوم كواليتي — خلاصة جذور المغات بالزعفران الحر',
      description:
        'تحفة العربية للمغات الأكثر طلباً. جذور مغات بلدي منتقاة بعناية ومطحونة مع خيوط الزعفران الفاخر والتحويجة الملكية لمنح الطاقة والدفء والمذاق الأصيل.',
      benefits: [
        'غني بالكالسيوم والمعادن الطبيعية لتعزيز طاقة الجسم',
        'محضر بالزعفران الحر لرائحة زكية ومذاق ملكي متوازن',
        'مثالي للمناسبات السعيدة والضيافة العربية الأصيلة',
      ],
      ingredients: ['جذور مغات بلدي درجة أولى', 'زعفران حر', 'سمسم محمص', 'حلبة مطحونة منقاة', 'مكسرات وتحويجة خاصة'],
      preparation: 'تُحمص ملعقتان كبيرتان في السمن البلدي حتى تذهب الرائحة الذكية، ثم يُضاف الماء تدريجياً مع التقليب المستمر حتى القوام الكريمي.',
      origin: 'مصر — تحميص وتعبئة العربية للمغات',
    },
    en: {
      name: 'Royal Zafran Moghat',
      subtitle: 'Premium Quality — Authentic Moghat Roots Infused with Pure Saffron',
      description:
        'Our signature flagship blend. Hand-selected Egyptian Glossostemon bruguieri roots stone-milled with pure saffron threads and royal spices for deep nourishment and velvet warmth.',
      benefits: [
        'Rich in natural calcium, magnesium, and restorative botanicals',
        'Infused with authentic saffron strands for an unmistakable golden aroma',
        'Traditional celebratory and winter vitality elixir crafted to perfection',
      ],
      ingredients: ['Grade-A Egyptian Moghat Roots', 'Pure Saffron Threads', 'Roasted Sesame', 'Purified Fenugreek', 'Artisanal Spice Blend'],
      preparation: 'Simmer 2 tablespoons in pure clarified butter (ghee) until fragrant, slowly whisk in warm water or milk until velvety smooth, and garnish with nuts.',
      origin: 'Egypt — Roasted & Packed by Arabian Moghat',
    },
  },
  {
    id: 'herbs-73-02',
    code: 'HERBS 73',
    category: 'slimming',
    image: '/images/brand/herbs-73.jpg',
    accentColor: '#1F1F1F',
    badgeColor: '#2E2E2E',
    priceEGP: 360,
    oldPriceEGP: 410,
    weightGrams: 350,
    rating: 4.8,
    reviewsCount: 218,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    ar: {
      name: 'أعشاب تخسيس — HERBS 73',
      subtitle: 'تركيبة الأعشاب المصرية لحرق الدهون وتنسيق القوام',
      description:
        'خلطة HERBS 73 الاحترافية من العربية للمغات. توليفة متوازنة من 12 عشبة طبيعية تعمل على تحفيز معدل الحرق الطبيعي وتخليص الجسم من السوائل المحتبسة بأمان تام.',
      benefits: [
        'يرفع معدل التمثيل الغذائي وحرق الدهون المتراكمة طبيعياً',
        'خالٍ تماماً من أي إضافات كيميائية أو مواد حافظة',
        'يساعد على تحسين الهضم وتقليل الانتفاخ بعد الوجبات',
      ],
      ingredients: ['أوراق السنامكي المنقاة', 'شمر بري', 'قرفة سيلاني', 'زنجبيل مطحون', 'بردقوش جبلي', 'كمون بلدي'],
      preparation: 'تُضاف ملعقة صغيرة إلى كوب ماء مغلي، يُغطى لمدة 7 دقائق للحفاظ على الزيوت الطيارة، ويُشرب قبل الوجبة الرئيسية بنصف ساعة.',
      origin: 'مصر — توليفة عشبية طبيعية 100%',
    },
    en: {
      name: 'HERBS 73 — Egyptian Weight Loss Herbs',
      subtitle: 'Premium Botanical Metabolism & Sculpting Infusion',
      description:
        'Formulated with 12 synergistic Egyptian desert and Nile delta botanicals, HERBS 73 naturally supports thermogenesis, digestive lightness, and healthy weight management.',
      benefits: [
        'Stimulates natural metabolic rate and gentle fat oxidation',
        '100% pure whole-leaf and root botanicals with zero synthetic additives',
        'Soothes digestion and reduces post-meal bloating',
      ],
      ingredients: ['Purified Senna Leaves', 'Wild Fennel', 'Ceylon Cinnamon', 'Dried Ginger Root', 'Mountain Marjoram', 'Egyptian Cumin'],
      preparation: 'Steep 1 teaspoon in freshly boiled water covered for 7 minutes to preserve essential oils. Enjoy 30 minutes before main meals.',
      origin: 'Egypt — 100% Natural Herbal Formulation',
    },
  },
  {
    id: 'seeds-25-03',
    code: 'SEEDS 25',
    category: 'slimming',
    image: '/images/brand/seeds-25.jpg',
    accentColor: '#5C3422',
    badgeColor: '#6E3E29',
    priceEGP: 380,
    oldPriceEGP: 440,
    weightGrams: 400,
    rating: 4.9,
    reviewsCount: 189,
    inStock: true,
    isFeatured: true,
    ar: {
      name: 'أعشاب سد الشهية — SEEDS 25',
      subtitle: 'بذور وألياف طبيعية للشعور بالشبع الطويل والتحكم في الشهية',
      description:
        'تركيبة SEEDS 25 الغنية بالألياف النباتية الذائبة والبذور المصرية الكاملة التي تمنح شعوراً طبيعياً بالامتلاء وتمد الجسم بالعناصر الغذائية دون سعرات زائدة.',
      benefits: [
        'يمنح إحساساً طبيعياً بالشبع يدوم لساعات طويلة',
        'يضبط مستويات الطاقة ويقلل الرغبة في تناول السكريات',
        'غني بالأوميجا والألياف الداعمة لصحة الجهاز الهضمي',
      ],
      ingredients: ['قشور السيليوم النقية', 'بذور الشيا', 'بذور الكتان الذهبية', 'شوفان بري مطحون', 'مستخلص القرفة والهيل'],
      preparation: 'تُمزج ملعقة كبيرة في كوب ماء دافئ أو زبادي وتُتناول قبل الوجبة بـ 20 دقيقة مع شرب كوب ماء إضافي.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'SEEDS 25 — Egyptian Appetite Suppressant',
      subtitle: 'High-Fiber Artisanal Seed Matrix for Natural Satiety',
      description:
        'A nutrient-dense blend of soluble botanical fibers and roasted Egyptian seeds engineered to promote lasting fullness, curb cravings, and sustain clean daily energy.',
      benefits: [
        'Expands gently to provide natural, comfortable satiety for hours',
        'Curbs between-meal sugar cravings and stabilizes energy',
        'Packed with plant-based Omega-3s and prebiotic dietary fiber',
      ],
      ingredients: ['Pure Psyllium Husk', 'Chia Seeds', 'Golden Flaxseeds', 'Stone-Milled Wild Oats', 'Cardamom & Cinnamon Extract'],
      preparation: 'Stir 1 tablespoon into a tall glass of warm water or yogurt 20 minutes before meals, followed by an extra glass of water.',
      origin: 'Egypt — Arabian Moghat Apothecary',
    },
  },
  {
    id: 'tea-99-04',
    code: 'TEA 99',
    category: 'slimming',
    image: '/images/brand/tea-99.jpg',
    accentColor: '#3C6E8F',
    badgeColor: '#4882A8',
    priceEGP: 340,
    oldPriceEGP: 390,
    weightGrams: 300,
    rating: 4.8,
    reviewsCount: 276,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    ar: {
      name: 'شاي تخسيس — TEA 99',
      subtitle: 'شاي الأعشاب المصري المنقي للجسم والداعم للرشاقة',
      description:
        'شاي TEA 99 ذو المذاق المنعش واللطيف. يجمع بين أوراق الشاي الأخضر الجبلي وأعشاب الديتوكس المصرية ليمنحك خفة ونشاطاً يومياً مع دعم مستمر لإنقاص الوزن.',
      benefits: [
        'غني بمضادات الأكسدة الطبيعية لتنقية الجسم من السموم',
        'مذاق سلس ومنعش يمكن تناوله ساخناً أو بارداً بدون سكر',
        'يدعم توازن السوائل ويمنح نشاطاً ذهنياً وبدنياً صافياً',
      ],
      ingredients: ['أوراق شاي أخضر جبلي', 'نعناع فلفلي بلدي', 'كركديه أسواني نقي', 'ورق ليمون مجفف', 'زهرة البابونج'],
      preparation: 'يُنقع كيس أو ملعقة صغيرة في ماء ساخن (قبل الغليان) لمدة 4 دقائق للاستمتاع بمذاق نقي دون مرارة.',
      origin: 'مصر — تحضير وتعبئة العربية للمغات',
    },
    en: {
      name: 'TEA 99 — Egyptian Weight Loss Tea',
      subtitle: 'Refreshing Botanical Detox & Daily Lightness Blend',
      description:
        'A crisp, aromatic fusion of high-altitude green tea leaves, Aswan hibiscus notes, and Egyptian peppermint crafted for daily detox ritual and effortless weight balance.',
      benefits: [
        'Rich in catechins and natural antioxidants for daily cellular detox',
        'Smooth, naturally sweet herbal finish requiring zero added sugar',
        'Promotes fluid balance and calm, jitter-free mental clarity',
      ],
      ingredients: ['Mountain Green Tea Leaves', 'Egyptian Peppermint', 'Aswan Hibiscus Petals', 'Dried Lemongrass', 'Whole Chamomile Blossoms'],
      preparation: 'Infuse 1 teaspoon in hot water (85°C) for 4 minutes. Enjoy warm in the evening or chilled with a slice of lemon.',
      origin: 'Egypt — Packed by Arabian Moghat',
    },
  },
  {
    id: 'sobya-99-05',
    code: 'SOBYA 99',
    category: 'drinks',
    image: '/images/brand/store-interior.jpg',
    accentColor: '#9C7A44',
    badgeColor: '#B58E50',
    priceEGP: 280,
    weightGrams: 500,
    rating: 4.9,
    reviewsCount: 412,
    inStock: true,
    isBestSeller: true,
    ar: {
      name: 'سوبيا 99 — مشروب جوز الهند الفرعوني',
      subtitle: 'مشروب السوبيا الكريمي الأصلي بخلاصة جوز الهند الطبيعي',
      description:
        'كما يظهر في فروع العربية للمغات: سوبيا 99 الفاخرة المحضرة من أجود أنواع جوز الهند المبشور والحليب الكامل والفانيليا الطبيعية لقوام غني ومذاق لا يُقاوم.',
      benefits: [
        'قوام كريمي غني يذوب فوراً في الماء البارد أو الحليب',
        'محضر من جوز الهند الطبيعي بدون نكهات صناعية',
        'مشروب الضيافة المصري الأصيل المنعش في كل الفصول',
      ],
      ingredients: ['مسحوق جوز هند طبيعي مكثف', 'حليب مجفف كامل الدسم', 'نشا أرز نقي', 'فانيليا مدغشقر طبيعية', 'سكر قصب متوازن'],
      preparation: 'تُضرب ملعقتان كبيرتان في الخلاط مع كوب حليب بارد ومكعبات الثلج، وتُزين بالقرفة أو المكسرات.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Sobya 99 — Pharaonic Coconut Drink',
      subtitle: 'Velvety Heritage Egyptian Coconut & Vanilla Elixir',
      description:
        'As featured on our flagship store counter: Sobya 99 blends rich organic coconut cream, full-cream milk solids, and Madagascar vanilla into Egypt’s most beloved chilled drink.',
      benefits: [
        'Instantly whips into a frothy, rich coconut velvet drink',
        'Crafted with real coconut extract and zero artificial essences',
        'A refreshing heritage treat loved by the whole family',
      ],
      ingredients: ['Concentrated Natural Coconut Cream Powder', 'Full-Cream Milk Solids', 'Pure Rice Starch', 'Madagascar Vanilla Bean', 'Balanced Cane Sugar'],
      preparation: 'Blend 2 heaping tablespoons with chilled milk and ice cubes for 20 seconds until frothy. Top with a dusting of cinnamon.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'classic-moghat-06',
    code: 'MOGHAT-CL',
    category: 'moghat',
    image: '/images/brand/logo-banner.jpg',
    accentColor: '#C8A464',
    badgeColor: '#C8A464',
    priceEGP: 350,
    weightGrams: 500,
    rating: 4.8,
    reviewsCount: 164,
    inStock: true,
    ar: {
      name: 'المغات البلدي الذهبي الأصلي',
      subtitle: 'خلطة الجذور الذهبية الكلاسيكية بالتحويجة المصرية',
      description:
        'الخلطة التراثية التي تأسست عليها العربية للمغات. جذور مغات صافية مطحونة على الحجر مع التحويجة الذهبية المتوازنة لمن يعشقون طعم المغات الكلاسيكي.',
      benefits: [
        'طحن حجري يحافظ على الزيوت الطبيعية والقيمة الغذائية',
        'قوام مثالي ورائحة تعيد ذكريات البيوت المصرية الأصيلة',
        'مغلف في عبوة محكمة تحفظ الطزاجة لأطول فترة',
      ],
      ingredients: ['جذور مغات بلدي 100%', 'تحويجة ذهبية خاصة', 'سمسم أبيض محمص', 'بهارات دافئة منتقاة'],
      preparation: 'يُحمص في السمن البلدي على نار هادئة ثم يُضاف الماء الساخن تدريجياً ويُزين بالمكسرات.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Classic Golden Baladi Moghat',
      subtitle: 'Traditional Stone-Milled Egyptian Moghat Root Blend',
      description:
        'The foundational recipe of Arabian Moghat. Pure Glossostemon bruguieri roots slow-milled to preserve natural oils and blended with our signature golden spice medley.',
      benefits: [
        'Slow stone-milled to retain essential botanical oils and nutrients',
        'Silky consistency and nostalgic aroma of authentic Egyptian homes',
        'Sealed in heritage aroma-lock packaging for lasting freshness',
      ],
      ingredients: ['100% Egyptian Baladi Moghat Roots', 'Signature Golden Tahweega', 'Toasted White Sesame', 'Warm Aromatic Spices'],
      preparation: 'Toast gently in clarified butter over low heat, whisk in warm water, and crown with toasted almonds and hazelnuts.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'slimming-trio-07',
    code: 'BUNDLE-SLIM',
    category: 'bundles',
    image: '/images/brand/herbs-73.jpg',
    accentColor: '#C8A464',
    badgeColor: '#3C6E8F',
    priceEGP: 960,
    oldPriceEGP: 1080,
    weightGrams: 1050,
    rating: 5.0,
    reviewsCount: 97,
    inStock: true,
    isFeatured: true,
    ar: {
      name: 'مجموعة الرشاقة المتكاملة (HERBS 73 + SEEDS 25 + TEA 99)',
      subtitle: 'البرنامج الثلاثي المتكامل لحرق الدهون وسد الشهية والديتوكس',
      description:
        'احصل على الثلاثي الشهير من العربية للمغات في باقة واحدة موفرة: أعشاب HERBS 73 للحرق، بذور SEEDS 25 للشبع، وشاي TEA 99 للتنقية اليومية.',
      benefits: [
        'برنامج يومي متكامل يغطي الصباح، قبل الوجبات، والمساء',
        'توفير فوري 120 ج.م مقارنة بشراء العبوات منفردة',
        'نتائج متناغمة ومضمونة بمكونات طبيعية 100%',
      ],
      ingredients: ['عبوة HERBS 73 كاملة', 'عبوة SEEDS 25 كاملة', 'عبوة TEA 99 كاملة'],
      preparation: 'SEEDS 25 صباحاً، HERBS 73 قبل الغداء، وTEA 99 مساءً للاسترخاء والديتوكس.',
      origin: 'مصر — باقة العربية للمغات الرسمية',
    },
    en: {
      name: 'Complete Botanical Slimming Trio (HERBS 73 + SEEDS 25 + TEA 99)',
      subtitle: '3-Step Synergistic Ritual: Satiety, Metabolism & Evening Detox',
      description:
        'Experience our complete wellness program in one bundle: SEEDS 25 for morning satiety, HERBS 73 for metabolic burn, and TEA 99 for gentle evening cleansing.',
      benefits: [
        'Comprehensive 24-hour botanical routine for sustainable results',
        'Save 120 EGP compared to purchasing each box individually',
        'Includes printed bilingual daily wellness guide inside',
      ],
      ingredients: ['1x Full Box HERBS 73', '1x Full Box SEEDS 25', '1x Full Box TEA 99'],
      preparation: 'Enjoy SEEDS 25 in the morning, HERBS 73 before lunch, and TEA 99 as your soothing evening ritual.',
      origin: 'Egypt — Official Arabian Moghat Bundle',
    },
  },
  {
    id: 'royal-hospitality-08',
    code: 'BUNDLE-ROYAL',
    category: 'bundles',
    image: '/images/brand/zafran-moghat.jpg',
    accentColor: '#8B1E1E',
    badgeColor: '#C8A464',
    priceEGP: 640,
    oldPriceEGP: 700,
    weightGrams: 1000,
    rating: 4.9,
    reviewsCount: 128,
    inStock: true,
    ar: {
      name: 'صندوق الضيافة الملكي (مغات الزعفران + سوبيا 99)',
      subtitle: 'هدية التراث المصري الفاخرة للمناسبات والزيارات',
      description:
        'ثنائي الضيافة الأشهر في مصر: عبوة مغات الزعفران الملكي للدفء والمناسبات السعيدة مع عبوة سوبيا 99 الفرعونية المنعشة.',
      benefits: [
        'هدية مثالية فاخرة بتغليف العربية للمغات المميز',
        'تجمع بين المشروب الشتوي الدافئ والمشروب البارد المنعش',
        'توفير خاص مع شحن سريع لجميع المحافظات',
      ],
      ingredients: ['عبوة مغات الزعفران 500 جم', 'عبوة سوبيا 99 الفاخرة 500 جم'],
      preparation: 'تحضير تقليدي سريع لكل من المغات الساخن والسوبيا المثلجة.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Royal Hospitality Duo (Zafran Moghat + Sobya 99)',
      subtitle: 'The Ultimate Warm & Chilled Egyptian Heritage Gift Box',
      description:
        'Celebrate Egyptian generosity with our two most iconic creations: Royal Zafran Moghat for warm golden gatherings and Sobya 99 for chilled coconut refreshment.',
      benefits: [
        'Presented in our signature gold-foiled Mashrabiya gift packaging',
        'Pairs our best-selling hot elixir with our signature chilled beverage',
        'Exclusive bundle pricing with priority nationwide delivery',
      ],
      ingredients: ['1x Royal Zafran Moghat (500g)', '1x Sobya 99 Pharaonic Coconut Drink (500g)'],
      preparation: 'Includes traditional preparation cards for both hot Moghat and iced Sobya.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
];

// Full expanded catalog of 16 distinct products across categories for multi-page shop pagination
export const FULL_CATALOG_PRODUCTS: Product[] = [
  ...INITIAL_PRODUCTS,
  {
    id: 'zafran-moghat-family-09',
    code: 'MOGHAT-ZF-1KG',
    category: 'moghat',
    image: '/images/brand/zafran-moghat.jpg',
    accentColor: '#8B1E1E',
    badgeColor: '#A62626',
    priceEGP: 790,
    oldPriceEGP: 880,
    weightGrams: 1000,
    rating: 5.0,
    reviewsCount: 156,
    inStock: true,
    ar: {
      name: 'مغات الزعفران الملكي — العبوة العائلية 1 كجم',
      subtitle: 'حجم عائلي موفر للمناسبات والسبوع والضيافة الشتوية',
      description:
        'عبوة الكيلو العائلية من مغات الزعفران الملكي. مثالية للعائلات والمناسبات السعيدة مع حفظ كامل لنكهة الزعفران الحر والتحويجة الذهبية.',
      benefits: [
        'حجم عائلي 1000 جرام بتوفير خاص مقارنة بالعبوات المفردة',
        'يكفي لتحضير أكثر من 35 كوباً غنياً بالمغات الملكي',
        'تغليف مزدوج لحفظ الطزاجة والزيوت العطرية',
      ],
      ingredients: ['جذور مغات بلدي درجة أولى', 'زعفران حر مضاعف', 'سمسم محمص', 'تحويجة ملكية'],
      preparation: 'تُحمص ملعقتان كبيرتان لكل كوب في السمن البلدي ثم يُضاف الماء أو الحليب الدافئ.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Royal Zafran Moghat — 1KG Family Edition',
      subtitle: 'Value Family Size for Celebrations & Winter Gatherings',
      description:
        'Our 1000g family reserve of Royal Zafran Moghat. Double-sealed to preserve the pure saffron aroma and stone-milled root richness across 35+ servings.',
      benefits: [
        'Full 1KG reserve with built-in family savings',
        'Prepares over 35 velvety cups of traditional Saffron Moghat',
        'Double foil-lined aroma seal keeps spices fresh for months',
      ],
      ingredients: ['Grade-A Egyptian Moghat Roots', 'Double Saffron Threads', 'Roasted Sesame', 'Royal Spice Medley'],
      preparation: 'Simmer 2 tablespoons per cup in pure ghee, whisk in warm water or milk, and crown with nuts.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'herbs-73-intensive-10',
    code: 'HERBS 73-PRO',
    category: 'slimming',
    image: '/images/brand/herbs-73.jpg',
    accentColor: '#1F1F1F',
    badgeColor: '#2E2E2E',
    priceEGP: 650,
    oldPriceEGP: 720,
    weightGrams: 700,
    rating: 4.9,
    reviewsCount: 112,
    inStock: true,
    ar: {
      name: 'أعشاب تخسيس HERBS 73 — كورس الشهرين المكثف',
      subtitle: 'عبوة مضاعفة 700 جم لبرنامج تنسيق القوام المستمر',
      description:
        'كورس HERBS 73 المكثف الكافي لمدة 60 يوماً من الاستخدام المنتظم لتحفيز الحرق الطبيعي والوصول للوزن المثالي.',
      benefits: [
        'يكفي لمدة شهرين كاملين من الاستخدام اليومي المنتظم',
        'توليفة أعشاب مصرية نقية مطحونة طازجاً',
        'يدعم الهضم السليم ويمنع تراكم الدهون',
      ],
      ingredients: ['أوراق السنامكي المنقاة', 'شمر بري', 'قرفة سيلاني', 'زنجبيل مطحون', 'بردقوش جبلي'],
      preparation: 'كوب دافئ قبل الوجبة الرئيسية بنصف ساعة يومياً.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'HERBS 73 — 60-Day Intensive Course (700g)',
      subtitle: 'Double-Capacity Pack for Sustained Metabolic Support',
      description:
        'A full two-month supply of our signature HERBS 73 weight management formula for uninterrupted daily metabolic support.',
      benefits: [
        'Full 60-day course in one value double pack',
        'Freshly milled whole Egyptian herbs with zero fillers',
        'Supports consistent thermogenesis and digestive comfort',
      ],
      ingredients: ['Purified Senna Leaves', 'Wild Fennel', 'Ceylon Cinnamon', 'Dried Ginger Root', 'Mountain Marjoram'],
      preparation: 'Steep 1 teaspoon in boiled water for 7 minutes before main meals daily.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'seeds-25-travel-11',
    code: 'SEEDS 25-GO',
    category: 'slimming',
    image: '/images/brand/seeds-25.jpg',
    accentColor: '#5C3422',
    badgeColor: '#6E3E29',
    priceEGP: 230,
    weightGrams: 220,
    rating: 4.7,
    reviewsCount: 84,
    inStock: true,
    ar: {
      name: 'أعشاب سد الشهية SEEDS 25 — عبوة المكتب والسفر',
      subtitle: 'حجم عملي 220 جم للتحكم في الشهية أثناء العمل والتنقل',
      description:
        'عبوة عملية مدمجة من بذور وألياف SEEDS 25 لترافقك في العمل أو السفر وتضمن التزامك بنظامك الغذائي دون جوع.',
      benefits: [
        'حجم مثالي لحقيبة العمل أو السفر',
        'ألياف طبيعية سريعة الذوبان في الماء أو الزبادي',
        'تمنع الشعور بالجوع المفاجئ بين الوجبات',
      ],
      ingredients: ['قشور السيليوم النقية', 'بذور الشيا', 'بذور الكتان الذهبية', 'شوفان بري'],
      preparation: 'ملعقة كبيرة مع كوب ماء أو زبادي قبل الغداء بـ 20 دقيقة.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'SEEDS 25 — On-The-Go Travel Tin (220g)',
      subtitle: 'Compact Satiety Seed Matrix for Office & Travel',
      description:
        'Keep your nutrition routine effortless at work or on the road with our compact 220g SEEDS 25 travel pack.',
      benefits: [
        'Compact sealable box designed for office desks and travel bags',
        'Mixes effortlessly in water, smoothies, or yogurt',
        'Prevents midday hunger spikes naturally',
      ],
      ingredients: ['Pure Psyllium Husk', 'Chia Seeds', 'Golden Flaxseeds', 'Wild Oats'],
      preparation: 'Stir 1 tablespoon into water or yogurt 20 minutes before lunch.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'tea-99-evening-12',
    code: 'TEA 99-XL',
    category: 'slimming',
    image: '/images/brand/tea-99.jpg',
    accentColor: '#3C6E8F',
    badgeColor: '#4882A8',
    priceEGP: 580,
    oldPriceEGP: 640,
    weightGrams: 600,
    rating: 4.9,
    reviewsCount: 143,
    inStock: true,
    ar: {
      name: 'شاي تخسيس TEA 99 — العبوة الاقتصادية 600 جم',
      subtitle: 'ديتوكس يومي منعش صباحاً ومساءً بحجم مضاعف',
      description:
        'العبوة الاقتصادية الكبيرة من شاي TEA 99 المنقي للجسم، تجمع بين الشاي الأخضر الجبلي والنعناع البلدي والكركديه الأسواني.',
      benefits: [
        'ضعف الكمية بسعر اقتصادي موفر',
        'لطيف على المعدة وخالٍ من المرارة',
        'يعزز الاسترخاء المسائي وتنقية الجسم من السموم',
      ],
      ingredients: ['شاي أخضر جبلي', 'نعناع فلفلي بلدي', 'كركديه أسواني', 'زهرة البابونج'],
      preparation: 'يُنقع في ماء ساخن لمدة 4 دقائق ويُشرب بدون سكر.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'TEA 99 — Double Value Detox Reserve (600g)',
      subtitle: 'Morning & Evening Botanical Cleansing Tea in Bulk Size',
      description:
        'Enjoy twice the quantity of our soothing TEA 99 blend featuring mountain green tea, Aswan hibiscus, and Egyptian peppermint.',
      benefits: [
        'Double 600g capacity with built-in value pricing',
        'Zero bitterness—crafted for smooth unsweetened enjoyment',
        'Supports gentle overnight detoxification and calm digestion',
      ],
      ingredients: ['Mountain Green Tea', 'Egyptian Peppermint', 'Aswan Hibiscus', 'Chamomile Blossoms'],
      preparation: 'Infuse 1 teaspoon in 85°C hot water for 4 minutes.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'sobya-99-family-13',
    code: 'SOBYA 99-1KG',
    category: 'drinks',
    image: '/images/brand/store-interior.jpg',
    accentColor: '#9C7A44',
    badgeColor: '#B58E50',
    priceEGP: 510,
    oldPriceEGP: 560,
    weightGrams: 1000,
    rating: 4.9,
    reviewsCount: 230,
    inStock: true,
    ar: {
      name: 'سوبيا 99 الفرعونية — عبوة العائلة والولائم 1 كجم',
      subtitle: 'مشروب جوز الهند الطبيعي الكثيف للعزومات وشهر رمضان',
      description:
        'عبوة الكيلو من سوبيا 99 الشهيرة بجوز الهند الطبيعي والحليب كامل الدسم لتحضير أشهى مشروب بارد لجميع أفراد الأسرة.',
      benefits: [
        'تحضر أكثر من 40 كوباً من السوبيا الكريمية المثلجة',
        'غنية بجوز الهند المبشور الطبيعي والفانيليا',
        'تذوب سريعاً في الحليب أو الماء البارد',
      ],
      ingredients: ['جوز هند طبيعي مكثف', 'حليب كامل الدسم', 'فانيليا مدغشقر', 'سكر قصب متوازن'],
      preparation: 'تُخلط في الخلاط مع الحليب البارد والثلج وتُقدم فوراً.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Sobya 99 Pharaonic Coconut Drink — 1KG Feast Pack',
      subtitle: 'Family-Size Velvety Coconut & Madagascar Vanilla Blend',
      description:
        'Our 1KG family pack of Sobya 99 whips up over 40 tall glasses of frothy, chilled Egyptian coconut refreshment.',
      benefits: [
        'Yields 40+ chilled servings for family gatherings',
        'Real coconut cream extract and pure Madagascar vanilla',
        'Blends into a thick, creamy foam in seconds',
      ],
      ingredients: ['Natural Coconut Cream Powder', 'Full-Cream Milk Solids', 'Madagascar Vanilla', 'Cane Sugar'],
      preparation: 'Blend 2 tablespoons per glass with cold milk and ice cubes.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'moghat-nuts-luxury-14',
    code: 'MOGHAT-NUTS',
    category: 'moghat',
    image: '/images/brand/logo-banner.jpg',
    accentColor: '#C8A464',
    badgeColor: '#9C7A44',
    priceEGP: 460,
    weightGrams: 500,
    rating: 4.9,
    reviewsCount: 175,
    inStock: true,
    ar: {
      name: 'مغات المكسرات الملكي والسمسم المحمص',
      subtitle: 'خلطة المغات البلدي الغنية بالبندق واللوز والسمسم الذهبي',
      description:
        'مغات بلدي مطحون على الحجر وممزوج مسبقاً بقطع المكسرات المحمصة والسمسم البلدي لتجربة غنية جاهزة للتحضير الفوري.',
      benefits: [
        'يحتوي على مكسرات محمصة طازجة داخل العبوة',
        'يوفر وقت التحضير ويمنح قواماً غنياً ومقرمشاً',
        'مثالي كهدية فاخرة في المناسبات السعيدة',
      ],
      ingredients: ['جذور مغات بلدي', 'بندق ولوز مجروش', 'سمسم ذهبي محمص', 'تحويجة العربية للمغات'],
      preparation: 'يُحمص في السمن البلدي ويُضاف الماء الدافئ مع التقليب.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Royal Roasted Nut & Golden Sesame Moghat',
      subtitle: 'Stone-Milled Moghat Pre-Blended with Hazelnuts & Almonds',
      description:
        'An indulgent variation of our classic Baladi Moghat enriched with crushed roasted hazelnuts, almonds, and golden sesame seeds.',
      benefits: [
        'Pre-blended with freshly toasted nuts and golden sesame',
        'Rich texture and deep roasted aroma in every cup',
        'Crafted for celebratory gifting and winter warmth',
      ],
      ingredients: ['Egyptian Moghat Roots', 'Crushed Hazelnuts & Almonds', 'Golden Sesame', 'Signature Spice Blend'],
      preparation: 'Toast lightly in ghee, whisk in warm water, and serve immediately.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'duo-burn-satiety-15',
    code: 'BUNDLE-DUO',
    category: 'bundles',
    image: '/images/brand/seeds-25.jpg',
    accentColor: '#5C3422',
    badgeColor: '#1F1F1F',
    priceEGP: 670,
    oldPriceEGP: 740,
    weightGrams: 750,
    rating: 4.8,
    reviewsCount: 89,
    inStock: true,
    ar: {
      name: 'ثنائي التحكم والحرق (HERBS 73 + SEEDS 25)',
      subtitle: 'الجمع المثالي بين سد الشهية صباحاً وحرق الدهون قبل الوجبات',
      description:
        'باقة ثنائية تجمع بين عبوة SEEDS 25 للشبع الطويل وعبوة HERBS 73 لتنشيط الحرق الطبيعي بسعر موفر.',
      benefits: [
        'معادلة متوازنة للتحكم في كميات الطعام ورفع الحرق',
        'توفير 70 ج.م عند شراء الثنائي معاً',
        'مكونات عشبية وبذور طبيعية 100%',
      ],
      ingredients: ['عبوة HERBS 73 (350 جم)', 'عبوة SEEDS 25 (400 جم)'],
      preparation: 'SEEDS 25 صباحاً وHERBS 73 قبل الوجبة الرئيسية.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'Satiety & Burn Duo (HERBS 73 + SEEDS 25)',
      subtitle: 'Targeted 2-Box Combo for Appetite Control & Metabolism',
      description:
        'Pair our high-fiber SEEDS 25 appetite matrix with HERBS 73 thermogenic herbs for a focused two-step weight management routine.',
      benefits: [
        'Addresses both caloric intake and metabolic rate naturally',
        'Save 70 EGP compared to individual box prices',
        '100% pure plant seeds and whole herbs',
      ],
      ingredients: ['1x HERBS 73 Box (350g)', '1x SEEDS 25 Box (400g)'],
      preparation: 'Take SEEDS 25 in the morning and HERBS 73 30 minutes before lunch.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
  {
    id: 'grand-arabian-collection-16',
    code: 'BUNDLE-GRAND',
    category: 'bundles',
    image: '/images/brand/logo-banner.jpg',
    accentColor: '#C8A464',
    badgeColor: '#8B1E1E',
    priceEGP: 1590,
    oldPriceEGP: 1800,
    weightGrams: 2050,
    rating: 5.0,
    reviewsCount: 64,
    inStock: true,
    isFeatured: true,
    ar: {
      name: 'المجموعة الملكية الكاملة (5 عبوات من العربية للمغات)',
      subtitle: 'مغات الزعفران + سوبيا 99 + HERBS 73 + SEEDS 25 + TEA 99',
      description:
        'أفخم باقات العربية للمغات: تضم 5 عبوات أساسية تجمع بين الضيافة الملكية وبرنامج الرشاقة الكامل مع خصم خاص 210 ج.م.',
      benefits: [
        'تضم أشهر 5 منتجات من العربية للمغات في صندوق واحد',
        'توفير 210 ج.م مع شحن مجاني سريع لباب المنزل',
        'هدية متكاملة للبيت العصري تجمع الأصالة والعافية',
      ],
      ingredients: ['مغات الزعفران', 'سوبيا 99', 'HERBS 73', 'SEEDS 25', 'TEA 99'],
      preparation: 'دليل تحضير مطبوع مرفق داخل الصندوق لكل عبوة.',
      origin: 'مصر — العربية للمغات',
    },
    en: {
      name: 'The Grand Arabian Apothecary Chest (All 5 Signature Boxes)',
      subtitle: 'Zafran Moghat + Sobya 99 + HERBS 73 + SEEDS 25 + TEA 99',
      description:
        'Our crown jewel collection featuring all five flagship Arabian Moghat creations in one presentation chest with 210 EGP in savings.',
      benefits: [
        'Includes all 5 iconic boxes from our heritage and wellness lines',
        'Save 210 EGP with complimentary priority shipping',
        'Includes bilingual preparation & wellness ritual booklet',
      ],
      ingredients: ['Royal Zafran Moghat', 'Sobya 99', 'HERBS 73', 'SEEDS 25', 'TEA 99'],
      preparation: 'Complete preparation guide included inside the presentation chest.',
      origin: 'Egypt — Arabian Moghat',
    },
  },
];
