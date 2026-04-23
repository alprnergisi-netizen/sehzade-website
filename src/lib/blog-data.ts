export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "origins-of-the-kebab",
    title: "The Origins of the Kebab: From Central Asia to Your Plate",
    description:
      "The kebab is one of the world's oldest cooking traditions. Discover how nomadic Central Asian tribes first cooked meat over fire — and how that simple technique became a global phenomenon.",
    publishedAt: "2026-03-20",
    readTime: "6 min read",
    category: "Turkish Food Culture",
    excerpt:
      "Before the kebab became street food, it was survival food. Follow its journey from the steppes of Central Asia, through the Ottoman Empire, to the restaurants of Melbourne.",
    content: [
      {
        type: "p",
        text: "Few foods in the world carry as much history as the kebab. What began as a practical cooking method for nomadic warriors has evolved over more than a thousand years into one of the most varied and beloved food traditions on earth. To understand the kebab is to understand Turkish culture itself.",
      },
      {
        type: "h2",
        text: "Where Did the Kebab Come From?",
      },
      {
        type: "p",
        text: "The kebab's origins lie in the vast steppes of Central Asia, where Turkic nomads roamed with their herds of sheep and cattle. These groups needed to travel light — and they needed to cook quickly over open fires with minimal equipment. Skewering meat on a sword or stick and holding it over hot coals was the obvious solution. This is likely how the şiş (skewer) kebab was born.",
      },
      {
        type: "p",
        text: "As Turkic peoples migrated westward and established empires across Anatolia and the Middle East, their cooking techniques came with them. By the time the Ottoman Empire was at its height in the 15th and 16th centuries, kebab had already become a sophisticated culinary tradition, not just a field cooking method.",
      },
      {
        type: "h2",
        text: "The Ottoman Palace Kitchen and the Rise of Kebab Craft",
      },
      {
        type: "p",
        text: "The Topkapi Palace kitchens in Istanbul — which at their peak employed over 1,300 staff to feed the Sultan's court — elevated kebab from soldier's food to royal cuisine. Palace chefs developed dozens of regional variations, experimenting with marinades, spice blends, and cooking techniques. The kebab became a symbol of Ottoman power and refinement.",
      },
      {
        type: "p",
        text: "Different regions of the Ottoman Empire developed their own signature kebabs. The city of Adana in the south gave its name to the spicy minced lamb Adana kebab. Bursa produced the İskender, where döner meat is served over bread with tomato sauce and browned butter. Each city's variation reflects local ingredients, tastes, and traditions.",
      },
      {
        type: "h2",
        text: "The Döner: Possibly the Most Influential Food Invention in History",
      },
      {
        type: "p",
        text: "The döner kebab — meat stacked on a vertical rotating spit — was invented in Bursa in the 19th century by İskender Efendi (the same man whose family later created the İskender kebab). The vertical spit was a revolutionary idea: it allowed large quantities of meat to be cooked evenly, sliced to order, and served quickly. It was essentially the world's first fast food system.",
      },
      {
        type: "p",
        text: "Turkish immigrants brought the döner to Germany in the 1970s, where it became the döner kebab sandwich now consumed by hundreds of millions of people across Europe. Greek immigrants adapted it into the gyros. Arab communities developed the shawarma. All three trace back directly to Ottoman Turkish cuisine.",
      },
      {
        type: "h2",
        text: "Types of Turkish Kebab and What Makes Each Unique",
      },
      {
        type: "ul",
        items: [
          "Şiş Kebab — cubes of marinated lamb or chicken grilled over charcoal. The original.",
          "Adana Kebab — hand-minced spiced lamb on a flat skewer, named after the southern Turkish city.",
          "Urfa Kebab — similar to Adana but milder, from the city of Şanlıurfa.",
          "İskender Kebab — döner slices over pide bread, topped with tomato sauce and browned butter. Invented in Bursa.",
          "Döner Kebab — marinated meat on a rotating vertical spit, the ancestor of gyros and shawarma.",
          "Testi Kebab — slow-cooked in a sealed clay pot, a specialty of Cappadocia.",
        ],
      },
      {
        type: "h2",
        text: "Kebab Culture in Turkey Today",
      },
      {
        type: "p",
        text: "In Turkey, kebab is not fast food — it's a serious culinary tradition. Dedicated kebab restaurants called 'kebapçı' are judged on the quality of their meat sourcing, the skill of their ocakbaşı (grill master), and the freshness of their accompaniments. A great kebab restaurant earns its reputation over generations.",
      },
      {
        type: "p",
        text: "At Şehzade Kebab & Bakehouse, we bring that tradition to Melbourne. Our kebabs are made fresh daily with premium marinated meats, grilled to order. Whether it's our Adana, shish, or mixed grill plate — every dish is a connection to thousands of years of Turkish culinary history.",
      },
    ],
  },
  {
    slug: "lahmacun-turkish-street-food-history",
    title: "Lahmacun: The 1,000-Year-Old Street Food You Need to Know",
    description:
      "Lahmacun has been eaten across Anatolia and the Middle East for over a thousand years. Discover its ancient origins, how it became Turkey's favourite street food, and the right way to eat it.",
    publishedAt: "2026-03-18",
    readTime: "5 min read",
    category: "Turkish Food Culture",
    excerpt:
      "Long before pizza, there was lahmacun. This ancient flatbread from the heart of Anatolia is one of the world's oldest and most satisfying street foods — and it's made fresh every day at Şehzade.",
    content: [
      {
        type: "p",
        text: "In the bazaars of Istanbul, the street corners of Gaziantep, and the bakeries of Adana, there is always a stack of lahmacun — thin, crispy, fragrant, fresh from a wood-fired oven. It is one of the most ancient and democratic foods in Turkish culture: affordable, portable, deeply satisfying, and almost universally loved.",
      },
      {
        type: "h2",
        text: "Ancient Origins: Meat on Bread",
      },
      {
        type: "p",
        text: "The word lahmacun comes from the Arabic 'lahm bi ajeen' — literally 'meat with dough'. Its origins trace to the cuisines of the Levant and Anatolia, where flatbreads topped with minced meat and spices have been baked in clay ovens for well over a thousand years. Some food historians trace versions of this dish to ancient Mesopotamia.",
      },
      {
        type: "p",
        text: "As the Ottoman Empire expanded and blended the culinary traditions of the Arab world, the Caucasus, and Central Asia, lahmacun became firmly embedded in the food culture of what is now southeastern Turkey — particularly the cities of Gaziantep, Urfa, and Adana, which are still considered the homes of the finest lahmacun.",
      },
      {
        type: "h2",
        text: "What Makes Lahmacun Different from Pizza",
      },
      {
        type: "p",
        text: "The superficial comparison to pizza is understandable — both involve dough with toppings baked in a hot oven. But lahmacun is fundamentally different in almost every way. The dough is paper-thin and unleavened, designed to crisp completely through in a very hot oven in just a few minutes. There is no cheese, no tomato sauce, and no thick base.",
      },
      {
        type: "p",
        text: "The topping — a fine paste of minced lamb or beef, onion, tomato, parsley, red pepper paste, and spices — is rubbed directly into the dough before baking, not placed on top of a sauce. It becomes almost part of the bread itself. The result is something completely its own: light, crispy, intensely flavoured.",
      },
      {
        type: "h2",
        text: "Regional Variations Across Turkey",
      },
      {
        type: "p",
        text: "Lahmacun varies significantly by region. In Gaziantep — Turkey's culinary capital — the topping tends to be spicier and is often made with finely ground fatty lamb, producing a richer result. In Urfa, the spice level is more restrained. In Istanbul, you'll find crisper, lighter versions designed to be eaten quickly.",
      },
      {
        type: "p",
        text: "Regional pride around lahmacun is fierce in Turkey. Gaziantep locals will tell you, politely but firmly, that nobody else makes it correctly. Urfans will disagree. The debate has been running for centuries.",
      },
      {
        type: "h2",
        text: "The Ritual of Eating Lahmacun",
      },
      {
        type: "p",
        text: "How you eat lahmacun matters. The traditional method is almost ceremonial: you squeeze fresh lemon juice generously over the surface, scatter fresh parsley and sliced red onion across it, optionally add a few dried chilli flakes, then roll the whole thing tightly into a cylinder and eat it while it's still hot and the base still has its crunch.",
      },
      {
        type: "ul",
        items: [
          "Squeeze half a lemon generously across the surface",
          "Scatter fresh flat-leaf parsley and thinly sliced onion",
          "Add a pinch of dried chilli flakes if you like warmth",
          "Roll from one end into a tight cylinder",
          "Eat immediately — lahmacun waits for no one",
        ],
      },
      {
        type: "h2",
        text: "Lahmacun at Şehzade",
      },
      {
        type: "p",
        text: "Our lahmacun at Şehzade is made fresh every day using our traditional spiced lamb recipe, baked in our stone oven to order. At $9.00, it represents extraordinary value — and it's one of our most ordered dishes for good reason. If you've never tried it, start here.",
      },
    ],
  },
  {
    slug: "pide-the-bread-of-turkey",
    title: "Pide: The Bread That Has Fed Turkiye for Centuries",
    description:
      "Pide is more than boat-shaped bread with toppings. It's a cultural institution — the centrepiece of Ramadan meals, the staple of Turkish bakeries, and a window into Anatolia's ancient bread-making traditions.",
    publishedAt: "2026-03-15",
    readTime: "6 min read",
    category: "Turkish Food Culture",
    excerpt:
      "Every culture has a bread that defines it. For Turkey, that bread is pide — soft, oven-blistered, filled with the ingredients of each region. Here is its story.",
    content: [
      {
        type: "p",
        text: "In Turkey, bread is sacred. The old Anatolian saying 'ekmek parçası' — a piece of bread — is used to mean something precious, something earned. And among all the breads of Turkey, pide holds a special place. It is the bread of celebration, the bread of Ramadan, the bread of the family table.",
      },
      {
        type: "h2",
        text: "The Ancient Bread Traditions of Anatolia",
      },
      {
        type: "p",
        text: "Anatolia — the landmass that makes up most of modern Turkey — is one of the oldest agricultural regions on earth. Wheat has been cultivated here for at least 10,000 years. The art of bread-making in this region predates written history. Flatbreads baked on hot stones or in clay ovens were a staple of life across the ancient civilisations that called Anatolia home: the Hittites, the Phrygians, the Greeks, the Romans, and eventually the Turks.",
      },
      {
        type: "p",
        text: "When the Seljuk Turks arrived in Anatolia in the 11th century and the Ottoman Empire eventually consolidated its rule, they absorbed and refined the bread traditions they found — adding their own techniques, their Central Asian influences, and the resources of an empire that controlled the world's spice trade.",
      },
      {
        type: "h2",
        text: "What Is Pide?",
      },
      {
        type: "p",
        text: "Pide (pronounced 'pee-deh') is a leavened flatbread made from wheat dough, shaped into a long oval, filled with toppings, and baked in a wood-fired or stone oven at very high heat. The edges of the dough are folded up and pinched at the ends, creating the boat shape that holds the filling in place.",
      },
      {
        type: "p",
        text: "The word pide itself is derived from the Greek 'pitta', reflecting the deep cultural exchange across the eastern Mediterranean over centuries. But the Turkish pide has evolved into something distinctly its own — richer, heavier, and more elaborately filled than its Greek and Levantine cousins.",
      },
      {
        type: "h2",
        text: "Pide and Ramadan: A Sacred Connection",
      },
      {
        type: "p",
        text: "In Turkey, the most important pide is not the filled variety — it's Ramazan pidesi: a round, soft, dimpled flatbread brushed with egg wash and sesame seeds, baked in enormous quantities during the holy month of Ramadan. Every neighbourhood in Turkey has a dedicated pide bakery, and during Ramadan the queues stretch around the block in the hour before iftar (the breaking of the fast).",
      },
      {
        type: "p",
        text: "The tradition of eating fresh pide at iftar is centuries old. The Ottoman court would distribute pide to the poor each evening during Ramadan — a practice of community generosity that continues in many forms today.",
      },
      {
        type: "h2",
        text: "Regional Pide Variations Across Turkey",
      },
      {
        type: "p",
        text: "Turkey's pide culture varies dramatically by region. In the Black Sea city of Trabzon, pide is made with locally caught anchovies (hamsi) — a completely different flavour profile to the lamb-filled pide of central Anatolia. In Samsun, another Black Sea city, the boat shape is more open and the filling is more generously mounded.",
      },
      {
        type: "ul",
        items: [
          "Kıymalı pide — spiced minced lamb or beef, the classic filling found everywhere",
          "Kaşarlı pide — melted kaşar cheese, simple and addictive",
          "Sucuklu yumurtalı pide — spiced Turkish sausage with egg, a breakfast favourite",
          "Trabzon pidesi — Black Sea style with local anchovies and butter",
          "Karışık pide — mixed fillings, typically meat, vegetables, and cheese",
        ],
      },
      {
        type: "h2",
        text: "The Pide Baker's Craft",
      },
      {
        type: "p",
        text: "A skilled pide baker — called a 'pideci' — is held in genuine respect in Turkey. The craft requires understanding dough fermentation, the behaviour of high-heat stone ovens, and the timing required to cook the filling and the bread simultaneously without burning one or undercooking the other. Good pideciler are sought out and celebrated.",
      },
      {
        type: "h2",
        text: "Pide at Şehzade Kebab & Bakehouse",
      },
      {
        type: "p",
        text: "Our pide at Şehzade is made to order, fresh from our stone oven. Our Şehzade Etli Pide — our signature lamb pide — is one of our two most-liked dishes and represents the soul of what we do. Each pide is a piece of this ancient tradition, brought to Melbourne's north.",
      },
    ],
  },
  {
    slug: "meze-culture-turkey-art-of-sharing",
    title: "Meze: Understanding Turkey's Deep Culture of Shared Eating",
    description:
      "Meze is far more than a starter course. In Turkish culture, it's a ritual, a philosophy, and a way of bringing people together. Discover the history and meaning of Turkey's most social food tradition.",
    publishedAt: "2026-03-10",
    readTime: "5 min read",
    category: "Turkish Food Culture",
    excerpt:
      "In Turkey, the best meals are slow meals. Meze — the tradition of small shared dishes eaten together — is a window into what Turkish hospitality really means.",
    content: [
      {
        type: "p",
        text: "If you want to understand Turkish culture, watch how Turks eat together. There is no rushing, no individual plates plonked down in isolation, no eating and leaving. A proper Turkish meal begins with meze — a spread of small dishes placed at the centre of the table, shared by everyone, accompanied by conversation, tea, and time. This is not a starter course. This is a philosophy.",
      },
      {
        type: "h2",
        text: "What Is Meze?",
      },
      {
        type: "p",
        text: "The word meze (also spelled mezze) comes from the Persian 'mazze', meaning taste or snack. It refers to a collection of small dishes served together, designed to be shared. Meze exists across the eastern Mediterranean and the Middle East — in Greek, Lebanese, Arabic, and Persian cuisines — but the Turkish version has its own distinct character, rooted in the Ottoman palace tradition and the culture of the meyhane (Turkish tavern).",
      },
      {
        type: "p",
        text: "Turkish meze can be cold or hot, simple or elaborate. Cold meze might include hummus, haydari (a thick strained yoghurt dip with herbs), cacık (yoghurt with cucumber and mint), sigara böreği (crispy cheese pastry cigars), or mercimek köftesi (spiced lentil patties). Hot meze might include sucuk (pan-fried spiced sausage), midye tava (fried mussels), or grilled halloumi.",
      },
      {
        type: "h2",
        text: "The Ottoman Roots of Meze Culture",
      },
      {
        type: "p",
        text: "The elaborate meze tradition in Turkey has deep Ottoman roots. The Ottoman palace was famous for its extraordinary banquets, where dozens of dishes would be presented simultaneously — reflecting the empire's access to ingredients, spices, and cooking traditions from across three continents. This culture of abundance and variety filtered down from the palace to the broader population over centuries.",
      },
      {
        type: "p",
        text: "The meyhane — a traditional Turkish eating and drinking house — was the primary venue for meze culture in urban Ottoman life. These establishments served raki (anise spirit) alongside an ever-expanding parade of small dishes. The tradition was about lingering, conversation, and community. Some meyhane sessions in Istanbul are known to last four or five hours.",
      },
      {
        type: "h2",
        text: "Meze as Hospitality",
      },
      {
        type: "p",
        text: "In Turkish culture, hospitality is not just a courtesy — it's a moral obligation. The concept of 'misafirperverlik' (guest-friendliness) runs deep. A guest who arrives at a Turkish home, expected or not, will immediately be offered tea, then food. The table will fill with whatever is available. Sending a guest away hungry is a source of shame.",
      },
      {
        type: "p",
        text: "Meze embodies this hospitality instinct perfectly. When you don't know how hungry someone is, or what they like, or how long they'll stay — you put many small things on the table and let them eat what they choose. It is a generous, inclusive way to feed people, and it reflects a culture that values togetherness over efficiency.",
      },
      {
        type: "h2",
        text: "How to Eat Meze the Turkish Way",
      },
      {
        type: "ul",
        items: [
          "Order several cold meze dishes to arrive first — these are shared across the whole table",
          "Tear pide or flatbread to scoop dips and spreads, rather than using a spoon",
          "Hot meze follows after the cold — it's not all served at once",
          "Eat slowly and talk; meze is conversation food, not speed food",
          "Main dishes come later — meze is not the whole meal, it sets the tone for one",
        ],
      },
      {
        type: "h2",
        text: "Meze at Şehzade",
      },
      {
        type: "p",
        text: "Our meze selection at Şehzade reflects the authentic Turkish tradition: haydari, hummus, cacık, sigara böreği, and more — made fresh daily. Whether you're sharing with the table or building your own meal across several dishes, our meze is the right way to start. Pull up a chair, order a tea, and take your time.",
      },
    ],
  },
  {
    slug: "history-of-baklava-turkish-sweets",
    title: "Baklava and Beyond: The History of Turkish Sweets and Pastry",
    description:
      "Baklava is not just a dessert — it's a 600-year-old Ottoman legacy. Discover the fascinating history of Turkish sweets, from palace kitchens to neighbourhood pastry shops, and why they remain unmatched.",
    publishedAt: "2026-03-05",
    readTime: "6 min read",
    category: "Turkish Food Culture",
    excerpt:
      "The Ottoman Empire built one of history's great sweet-making traditions. Baklava, künefe, Turkish delight, and more — here's where they came from and what makes them extraordinary.",
    content: [
      {
        type: "p",
        text: "Of all the things the Ottoman Empire gave the world, its sweet-making tradition may be the most universally beloved. Baklava, künefe, Turkish delight (lokum), helva, and dozens of syrup-soaked pastries have spread from Istanbul across the globe — and remain, centuries later, among the most distinctive and seductive confections in world cuisine.",
      },
      {
        type: "h2",
        text: "The Ottoman Palace Sweet Tradition",
      },
      {
        type: "p",
        text: "The Topkapi Palace in Istanbul had an entire section of its kitchen complex dedicated to sweets — the Helvahane, or 'helva house'. This was not a side operation. At its peak, the Helvahane employed dozens of specialist confectioners who produced sweets not just for the Sultan's table but as gifts to foreign dignitaries, rewards for military victories, and distributions during religious celebrations.",
      },
      {
        type: "p",
        text: "The Ottoman palace's access to sugar, nuts, rose water, and spices from across its vast empire allowed its confectioners to develop extraordinary techniques. Many of the sweets we enjoy today were refined or created in the Topkapi kitchens and then spread through the empire as Ottoman culture expanded.",
      },
      {
        type: "h2",
        text: "The History of Baklava",
      },
      {
        type: "p",
        text: "Baklava — layers of paper-thin filo pastry with chopped nuts, baked and drenched in syrup or honey — is one of the most disputed dishes in food history. Turks, Greeks, Arabs, Armenians, and Persians all claim it as their own. The historical evidence points to the Ottoman palace as the place where baklava was refined into its current form, though its roots are older.",
      },
      {
        type: "p",
        text: "The city of Gaziantep in southeastern Turkey is today considered the capital of baklava. Antep fıstığı — the small, intensely flavoured local pistachio — is the defining ingredient of Gaziantep baklava, and the city's baklava makers take extraordinary pride in their craft. Gaziantep baklava received a Geographical Indication (GI) status from the European Union in 2013, much to the delight of Turks and the irritation of their neighbours.",
      },
      {
        type: "h2",
        text: "Künefe: The Cheese Dessert That Defies Expectations",
      },
      {
        type: "p",
        text: "Künefe (also known as kanafeh) is one of the most unusual and spectacular desserts in the Turkish repertoire: shredded wheat pastry packed with unsalted stretchy cheese, baked in a copper pan until golden and crispy, then soaked in sugar syrup and topped with crushed pistachios. It is served hot, with the cheese pulling in long strings as you cut into it.",
      },
      {
        type: "p",
        text: "Its origins lie in the Levant — in the Palestinian city of Nablus and across what is now Syria and Lebanon — but künefe spread through the Ottoman Empire and became a beloved fixture of southern Turkish cuisine, particularly in Hatay, Gaziantep, and Antakya. Today it is made and adored from Istanbul to Melbourne.",
      },
      {
        type: "h2",
        text: "Turkish Delight: A Sweet with a Story",
      },
      {
        type: "p",
        text: "Lokum — known in English as 'Turkish delight' after a British merchant named it so in the 18th century — has been made in Turkey since at least the 15th century. It was invented, according to tradition, in Istanbul by a confectioner named Hacı Bekir, who opened his shop in the city in 1777. His shop still exists on İstiklal Caddesi in Istanbul, run by his descendants.",
      },
      {
        type: "p",
        text: "Traditional lokum is made from starch and sugar syrup, flavoured with rose water, mastic, lemon, or pomegranate, and studded with pistachios, hazelnuts, or walnuts. The mass-produced, gelatine-based versions sold in tourist shops worldwide are a pale imitation. A proper Istanbul lokum is soft, fragrant, and entirely different.",
      },
      {
        type: "h2",
        text: "Why Turkish Sweets Are Made the Way They Are",
      },
      {
        type: "p",
        text: "Turkish desserts are almost always intensely sweet — often drenched in syrup — and this is not an accident. Sugar was historically a luxury item in the Ottoman world, and sweet foods were associated with celebration, generosity, and abundance. Offering someone something sweet was a gesture of welcome and goodwill. The Turkish phrase 'tatlı ye, tatlı konuş' — 'eat something sweet, speak sweetly' — captures this cultural connection between sweetness and kindness.",
      },
      {
        type: "h2",
        text: "Sweets at Şehzade",
      },
      {
        type: "p",
        text: "Our künefe at Şehzade is made fresh and served hot — the proper way, with that irreplaceable pull of warm cheese beneath the crispy golden crust. It is the dessert we are most proud of, and the one our customers most frequently say they dream about. Come and try it — and taste a small piece of Ottoman culinary history.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
