import type { RawProduct } from "./raw-products";

function unsplash(id: string): string {
  return `https://images.unsplash.com/${id}?w=900&h=900&fit=crop&q=80`;
}

// Curated, category-accurate real photo IDs (Unsplash free tier), grouped by product type.
const BUCKETS: Record<string, string[]> = {
  // Pet — dog
  "dry-dog-food": ["photo-1676193866128-03a926df76ef", "photo-1695023267262-7f4ab64152b2"],
  "wet-dog-food": ["photo-1676193866128-03a926df76ef", "photo-1695023267262-7f4ab64152b2"],
  "dog-treats": ["photo-1761486691834-cd4925ad60b3", "photo-1761660304474-d921d4d3f49d"],
  "dog-bed": ["photo-1653638390484-bc1c263ce9e4", "photo-1601758123927-4f7acc7da589"],
  "dog-toy": ["photo-1477884143921-51d0a574ee09", "photo-1681415722741-55dfc018d056"],
  "dog-harness": ["photo-1581597359121-0f69057e2fb1", "photo-1616999335345-c22d297a2fc1"],
  // Pet — cat
  "dry-cat-food": ["photo-1764576504536-dbdfa4cb1d9a", "photo-1774797405267-7c452cb85652"],
  "wet-cat-food": ["photo-1779489648734-f51f31da894a", "photo-1764576504536-dbdfa4cb1d9a"],
  "cat-litter": ["photo-1727510153658-643787acb16a", "photo-1572252821143-035a024857ac"],
  "cat-toy": ["photo-1609533440656-68c27fc2862d", "photo-1545249390-6bdfa286032f"],
  "cat-tree": ["photo-1601758065893-25c11bfa69b5", "photo-1759568572593-41dabc3b6029"],
  "cat-treats": ["photo-1774797405267-7c452cb85652", "photo-1764576504536-dbdfa4cb1d9a"],
  // Pet — bird
  "bird-seed": ["photo-1761724179585-b5a22c8634ea", "photo-1761724332781-3f2c938a0d0b"],
  "bird-cage": ["photo-1546840125-ba012c71366f", "photo-1552826580-0d47cf898dee"],
  "bird-perch": ["photo-1762849283503-9247032c7017", "photo-1633753256524-cd7cfa12d202"],
  "bird-supplement": ["photo-1761724179585-b5a22c8634ea", "photo-1603529387711-5de5b3e6e799"],
  // Pet — fish
  "fish-food": ["photo-1647862622825-97c260fcbc84", "photo-1606137029647-71daa7c9c5c8"],
  "aquarium-equipment": ["photo-1691387824643-227cc84127cf", "photo-1550479125-d6ec537f108e"],
  "aquarium-light": ["photo-1758854486633-95d4be711750", "photo-1758854486625-2ef3d73853fc"],
  "aquarium-plants": ["photo-1754848128322-7f0980d9e914", "photo-1578313097818-dfe8d38aa758"],
  // Pet — small animal
  hay: ["photo-1688565915204-0529f5ceefd1", "photo-1738504821302-0901a5c2b5d9"],
  "small-animal-bedding": ["photo-1657398756153-fdcf62327b1c", "photo-1657399621130-67f3e1bd8da7"],
  "hamster-cage": ["photo-1657399621130-67f3e1bd8da7", "photo-1625899890010-6d4a6039e37b"],
  "guinea-pig-food": ["photo-1548767797-d8c844163c4c", "photo-1512087499053-023f060e2cea"],
  "small-pet-toy": ["photo-1708204930605-1a7192230a6d", "photo-1754921506553-9f0be3d8e87e"],
  "rabbit-hutch": ["photo-1779888379252-bff170958332", "photo-1611601361616-43a49bc718bd"],
  "exercise-ball": ["photo-1708204930605-1a7192230a6d", "photo-1754921506553-9f0be3d8e87e"],

  // Grocery — snacks
  chips: ["photo-1641693148759-843d17ceac24", "photo-1528751014936-863e6e7a319c"],
  "snack-bar": ["photo-1633360821154-1935fb5671e6", "photo-1763080348919-0a4969e31afc"],
  crackers: ["photo-1636986196800-501029e4758d", "photo-1612740005009-98eaff469844"],
  "trail-mix": ["photo-1671981200629-014c03829abb", "photo-1660439639799-cf80d7dfda54"],
  popcorn: ["photo-1642520075943-b5ca77921357", "photo-1642520075943-b5ca77921357"],
  "roasted-nuts": ["photo-1742524252643-d1f3fddd8cca", "photo-1575399872095-9363bf262e64"],
  granola: ["photo-1641536885341-301aeb52f1c0", "photo-1724441980123-aca7911329d0"],

  // Grocery — organic
  "olive-oil": ["photo-1666694890460-37ec16b0df47", "photo-1552592074-ea7a91b851b3"],
  quinoa: ["photo-1615865417491-9941019fbc00", "photo-1649000475401-6bc57e7ecf48"],
  honey: ["photo-1558642452-9d2a7deb7f62", "photo-1642067958024-1a2d9f836920"],
  oats: ["photo-1722882270575-f437c338a4de", "photo-1676289124506-bdce1e1acc97"],
  spinach: ["photo-1576045057995-568f588f82fb", "photo-1578283326173-fbb0f83b59b2"],
  "almond-butter": ["photo-1608797178974-15b35a64ede9", "photo-1594069213067-8996d741badb"],
  eggs: ["photo-1639194335563-d56b83f0060c", "photo-1516448620398-c5f44bf9f441"],

  // Grocery — beverages
  coffee: ["photo-1685798830559-c116586a0d33", "photo-1671225142630-6fd7deff0def"],
  "cold-brew": ["photo-1536638455623-a35d0fa09ab9", "photo-1562878423-eb50aaa70328"],
  "sparkling-water": ["photo-1650412034038-c44b0ac9af0d", "photo-1639591223721-1918a24935f9"],
  tea: ["photo-1642530008574-a67f77e39a13", "photo-1605618826115-fb9e775cfb40"],
  "orange-juice": ["photo-1587015990127-424b954e38b5", "photo-1640213505284-21352ee0d76b"],
  "chai-latte": ["photo-1536638455623-a35d0fa09ab9", "photo-1611477948234-a3c27435c72b"],
  "sports-drink": ["photo-1648313021325-d81f28d57824", "photo-1580955027067-8ef70ef0c1cf"],

  // Grocery — pantry
  rice: ["photo-1743674452796-ad8d0cf38005", "photo-1705147289789-6df2593f1b1e"],
  "pasta-sauce": ["photo-1598103466091-d1e35f5822c7", "photo-1578844877890-10686cb6c66e"],
  pasta: ["photo-1612966893103-790e549a2ab1", "photo-1612966874574-e0a92ad2bc43"],
  sugar: ["photo-1706524077178-e6e3c49233ad", "photo-1565428442362-847c68dd6537"],
  seasoning: ["photo-1611255951322-7ba28f02b2d5", "photo-1757802261964-a8e03ed98981"],
  "peanut-butter": ["photo-1564988208558-9270de7c5848", "photo-1554835928-9c3d97feed53"],
  broth: ["photo-1605880980331-20a711b27338", "photo-1684866907269-2248f7334a09"],

  // Grocery — breakfast
  cereal: ["photo-1654923064926-be7e64267a31", "photo-1574484292000-0dde0fb1b228"],
  "pancake-mix": ["photo-1541288097308-7b8e3f58c4c6", "photo-1528207776546-365bb710ee93"],
  "maple-syrup": ["photo-1740423099949-b0dfcabd91ce", "photo-1678174472163-543b1704eb24"],
  oatmeal: ["photo-1722882270575-f437c338a4de", "photo-1638813133218-4367bd8123f6"],
  "toaster-pastry": ["photo-1702742322469-36315505728f", "photo-1635348965813-fa7d0dfb99d2"],
  "breakfast-sausage": ["photo-1533060328534-2db4d2602877", "photo-1695089026973-c1067361d0e1"],

  // Household — cleaning
  "spray-cleaner": ["photo-1550963295-019d8a8a61c5", "photo-1610389473058-fd68ad1d8bac"],
  "disinfecting-wipes": ["photo-1584738623349-6e95a4064ef1", "photo-1584738623330-4c446ac78300"],
  "microfiber-cloth": ["photo-1777655789747-9644d9596287", "photo-1761934658331-2e00b20dc6c6"],
  "rubber-gloves": ["photo-1616360072047-70557844db53", "photo-1631832722590-d09f1f8c85fc"],

  // Household — kitchen
  "paper-towels": ["photo-1699377179823-d5975d237b4e", "photo-1608494133726-bb93324274c8"],
  "aluminum-foil": ["photo-1617565084935-4e63d2a1b241", "photo-1617565085177-76528740191d"],
  "trash-bags": ["photo-1606037150583-fb842a55bae7", "photo-1584921467312-99ff98cc2ebd"],
  "storage-containers": ["photo-1576729388723-8699e1a2bb23", "photo-1606859191214-25806e8e2423"],
  "parchment-paper": ["photo-1601662528567-526cd06f6582", "photo-1686806372892-6a18b402bcef"],
  "dish-soap": ["photo-1590610994353-7b0e7546e681", "photo-1649005011845-ef225c89da86"],
  "storage-bags": ["photo-1576729388723-8699e1a2bb23", "photo-1606859191214-25806e8e2423"],

  // Household — bathroom
  "toilet-paper": ["photo-1584556812945-a6830379555b", "photo-1583496597549-0fd8b25e34e2"],
  "facial-tissue": ["photo-1607516531499-9e57ef94a9d9", "photo-1609840112990-4265448268d1"],
  "bath-towels": ["photo-1760722974657-f64bce2f9cc5", "photo-1639298109207-5a9ccc254481"],
  "hand-soap": ["photo-1616622236995-cb00e537365e", "photo-1725940889761-35d90aead72d"],
  "bath-mat": ["photo-1687526360728-f1af24aac201", "photo-1588425737388-0a32c46bd842"],
  "toilet-cleaner": ["photo-1550963295-019d8a8a61c5", "photo-1610389473058-fd68ad1d8bac"],

  // Household — laundry
  "laundry-detergent": ["photo-1649005011845-ef225c89da86", "photo-1718205638706-1517259a63d4"],
  "fabric-softener": ["photo-1764242191304-9bafa618c3c4", "photo-1624372635277-283042097f31"],
  "dryer-sheets": ["photo-1714058957722-06d4f925dd39", "photo-1594394490968-27be98131d4c"],
  "laundry-basket": ["photo-1639739767611-cc582846849f", "photo-1582735689369-4fe89db7114c"],
};

interface Rule {
  bucket: string;
  test: (name: string) => boolean;
}

const RULES: Record<string, Rule[]> = {
  "dog-products": [
    { bucket: "dog-treats", test: (n) => /treat|chew stick|dental/.test(n) && !/toy/.test(n) },
    { bucket: "dog-bed", test: (n) => /bed/.test(n) },
    { bucket: "dog-toy", test: (n) => /toy/.test(n) },
    { bucket: "dog-harness", test: (n) => /harness/.test(n) },
    { bucket: "wet-dog-food", test: (n) => /wet.*food|pate/.test(n) },
    { bucket: "dry-dog-food", test: () => true },
  ],
  "cat-products": [
    { bucket: "cat-litter", test: (n) => /litter/.test(n) },
    { bucket: "cat-tree", test: (n) => /tree|scratching/.test(n) },
    { bucket: "cat-toy", test: (n) => /toy|wand/.test(n) },
    { bucket: "cat-treats", test: (n) => /treat/.test(n) },
    { bucket: "wet-cat-food", test: (n) => /wet.*food|pate/.test(n) },
    { bucket: "dry-cat-food", test: () => true },
  ],
  "bird-supplies": [
    { bucket: "bird-cage", test: (n) => /cage/.test(n) },
    { bucket: "bird-perch", test: (n) => /perch|toy/.test(n) },
    { bucket: "bird-supplement", test: (n) => /cuttlebone|calcium/.test(n) },
    { bucket: "bird-seed", test: () => true },
  ],
  "fish-supplies": [
    { bucket: "aquarium-light", test: (n) => /light/.test(n) },
    { bucket: "aquarium-plants", test: (n) => /plant/.test(n) },
    { bucket: "aquarium-equipment", test: (n) => /filter|conditioner|vacuum|gravel/.test(n) },
    { bucket: "fish-food", test: () => true },
  ],
  "small-animal-supplies": [
    { bucket: "hay", test: (n) => /hay/.test(n) },
    { bucket: "small-animal-bedding", test: (n) => /bedding/.test(n) },
    { bucket: "rabbit-hutch", test: (n) => /hutch/.test(n) },
    { bucket: "hamster-cage", test: (n) => /cage|habitat/.test(n) },
    { bucket: "exercise-ball", test: (n) => /exercise ball/.test(n) },
    { bucket: "small-pet-toy", test: (n) => /toy|chew/.test(n) },
    { bucket: "guinea-pig-food", test: () => true },
  ],
  snacks: [
    { bucket: "chips", test: (n) => /chip/.test(n) },
    { bucket: "crackers", test: (n) => /cracker/.test(n) },
    { bucket: "trail-mix", test: (n) => /trail mix/.test(n) },
    { bucket: "popcorn", test: (n) => /popcorn/.test(n) },
    { bucket: "roasted-nuts", test: (n) => /peanut|nut/.test(n) },
    { bucket: "granola", test: (n) => /granola/.test(n) },
    { bucket: "snack-bar", test: () => true },
  ],
  "organic-foods": [
    { bucket: "olive-oil", test: (n) => /olive oil/.test(n) },
    { bucket: "quinoa", test: (n) => /quinoa/.test(n) },
    { bucket: "honey", test: (n) => /honey/.test(n) },
    { bucket: "oats", test: (n) => /oat/.test(n) },
    { bucket: "spinach", test: (n) => /spinach/.test(n) },
    { bucket: "almond-butter", test: (n) => /almond butter/.test(n) },
    { bucket: "eggs", test: (n) => /egg/.test(n) },
  ],
  beverages: [
    { bucket: "coffee", test: (n) => /coffee/.test(n) && !/cold brew/.test(n) },
    { bucket: "cold-brew", test: (n) => /cold brew/.test(n) },
    { bucket: "sparkling-water", test: (n) => /sparkling water/.test(n) },
    { bucket: "tea", test: (n) => /tea/.test(n) },
    { bucket: "orange-juice", test: (n) => /orange juice|juice/.test(n) },
    { bucket: "chai-latte", test: (n) => /chai/.test(n) },
    { bucket: "sports-drink", test: (n) => /sports drink|electrolyte/.test(n) },
  ],
  pantry: [
    { bucket: "olive-oil", test: (n) => /olive oil/.test(n) },
    { bucket: "rice", test: (n) => /rice/.test(n) },
    { bucket: "pasta-sauce", test: (n) => /sauce/.test(n) },
    { bucket: "pasta", test: (n) => /pasta|penne/.test(n) },
    { bucket: "sugar", test: (n) => /sugar/.test(n) },
    { bucket: "seasoning", test: (n) => /salt|pepper|seasoning/.test(n) },
    { bucket: "peanut-butter", test: (n) => /peanut butter/.test(n) },
    { bucket: "broth", test: (n) => /broth/.test(n) },
  ],
  breakfast: [
    { bucket: "cereal", test: (n) => /cereal/.test(n) },
    { bucket: "pancake-mix", test: (n) => /pancake|waffle/.test(n) },
    { bucket: "maple-syrup", test: (n) => /maple syrup/.test(n) },
    { bucket: "oatmeal", test: (n) => /oatmeal/.test(n) },
    { bucket: "toaster-pastry", test: (n) => /toaster pastr/.test(n) },
    { bucket: "granola", test: (n) => /granola/.test(n) },
    { bucket: "breakfast-sausage", test: (n) => /sausage/.test(n) },
  ],
  cleaning: [
    { bucket: "disinfecting-wipes", test: (n) => /wipes/.test(n) },
    { bucket: "microfiber-cloth", test: (n) => /cloth/.test(n) },
    { bucket: "rubber-gloves", test: (n) => /glove/.test(n) },
    { bucket: "spray-cleaner", test: () => true },
  ],
  kitchen: [
    { bucket: "paper-towels", test: (n) => /paper towel/.test(n) },
    { bucket: "aluminum-foil", test: (n) => /foil/.test(n) },
    { bucket: "trash-bags", test: (n) => /trash bag/.test(n) },
    { bucket: "storage-containers", test: (n) => /storage container/.test(n) },
    { bucket: "parchment-paper", test: (n) => /parchment/.test(n) },
    { bucket: "dish-soap", test: (n) => /dish soap/.test(n) },
    { bucket: "storage-bags", test: (n) => /storage bag|sandwich bag/.test(n) },
  ],
  bathroom: [
    { bucket: "toilet-paper", test: (n) => /bath tissue|toilet paper/.test(n) },
    { bucket: "facial-tissue", test: (n) => /facial tissue/.test(n) },
    { bucket: "bath-towels", test: (n) => /towel/.test(n) },
    { bucket: "hand-soap", test: (n) => /hand soap/.test(n) },
    { bucket: "bath-mat", test: (n) => /bath mat/.test(n) },
    { bucket: "toilet-cleaner", test: (n) => /toilet bowl|toilet cleaner/.test(n) },
    { bucket: "toilet-cleaner", test: () => true },
  ],
  laundry: [
    { bucket: "laundry-detergent", test: (n) => /detergent|bleach/.test(n) },
    { bucket: "fabric-softener", test: (n) => /fabric softener|scent booster/.test(n) },
    { bucket: "dryer-sheets", test: (n) => /dryer sheet/.test(n) },
    { bucket: "laundry-basket", test: (n) => /mesh|stain remover/.test(n) },
    { bucket: "laundry-detergent", test: () => true },
  ],
};

function resolveBucket(raw: RawProduct): string {
  const name = raw.name.toLowerCase();
  const rules = RULES[raw.subcategory];
  if (rules) {
    for (const rule of rules) {
      if (rule.test(name)) return rule.bucket;
    }
  }
  return "dry-dog-food";
}

export function getCuratedImages(raw: RawProduct): string[] {
  const bucket = resolveBucket(raw);
  const ids = BUCKETS[bucket] ?? BUCKETS["dry-dog-food"];
  const urls = ids.map(unsplash);
  return [urls[0], urls[1] ?? urls[0], urls[0], urls[1] ?? urls[0]];
}
