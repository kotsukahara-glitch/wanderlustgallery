// =========================================
// 定数・属性マッピング・世界のシード座標
// =========================================
const ITEMS_PER_PAGE = 30;

const ATTRIBUTE_RULES = {
  "都市": ["city", "urban", "downtown", "skyscraper", "street", "bridge", "tower", "building", "metropolis", "town", "plaza", "station", "harbor", "port", "pier", "viaduct", "tokyo", "paris", "new york", "london", "skyline", "architecture"],
  "海・水辺": ["seashore", "coast", "ocean", "sea", "beach", "lake", "river", "waterfall", "lagoon", "bay", "island", "coral", "boat", "ship", "sandbar", "promontory", "cliff", "water", "fjord", "harbour"],
  "山・自然": ["alp", "mountain", "valley", "volcano", "peak", "hill", "canyon", "ridge", "glacier", "rock", "plateau", "highland", "mount", "fuji", "andes", "himalaya", "landscape", "nature"],
  "砂漠・荒野": ["desert", "dune", "sand", "arid", "mesa", "butte", "badlands", "steppe", "savanna", "sahara", "namib", "atacama", "gobi"],
  "森林・緑地": ["forest", "woodland", "jungle", "rainforest", "tree", "park", "meadow", "grassland", "garden", "grove", "foliage", "woods", "amazon", "green"],
  "雪・氷": ["snow", "ice", "glacier", "winter", "frost", "arctic", "tundra", "ski", "frozen", "iceberg", "iceland", "alps"],
  "歴史・建築": ["castle", "palace", "church", "cathedral", "temple", "shrine", "mosque", "ruins", "monument", "fortress", "monastery", "arch", "dome", "museum", "historic", "heritage"],
  "空・夜景": ["night", "sunset", "sunrise", "aurora", "sky", "star", "twilight", "dusk", "dawn", "cloud", "illuminated", "neon", "milky way"]
};

const CUSTOM_ATTR_SYNONYMS = {
  "建物": ["building", "architecture", "house", "castle", "palace", "church", "cathedral", "temple", "shrine", "mosque", "tower", "skyscraper", "museum", "hall", "monastery", "fortress", "facade", "roof", "dome", "arch", "villa", "chateau", "mansion", "hotel", "station", "library", "theater", "theatre", "barn", "cottage", "structure", "monument"],
  "建築": ["building", "architecture", "castle", "palace", "church", "cathedral", "temple", "shrine", "mosque", "tower", "dome", "arch", "monument", "historic", "chateau"],
  "橋": ["bridge", "viaduct", "aqueduct", "overpass", "pier", "suspension"],
  "城": ["castle", "fortress", "citadel", "palace", "chateau"],
  "教会": ["church", "cathedral", "chapel", "basilica", "abbey", "monastery"],
  "寺": ["temple", "shrine", "pagoda", "sanctuary"],
  "神社": ["shrine", "torii", "temple", "sanctuary"],
  "塔": ["tower", "spire", "minaret", "lighthouse", "skyscraper", "belfry"],
  "海": ["sea", "ocean", "seashore", "coast", "beach", "bay", "lagoon", "coral", "harbor", "wave"],
  "川": ["river", "stream", "creek", "canal", "waterway", "gorge"],
  "湖": ["lake", "pond", "lagoon", "reservoir", "loch"],
  "滝": ["waterfall", "cascade", "falls"],
  "山": ["mountain", "alp", "peak", "volcano", "ridge", "hill", "highland", "summit", "cliff"],
  "森": ["forest", "woodland", "jungle", "rainforest", "tree", "woods", "grove"],
  "花": ["flower", "blossom", "garden", "tulip", "rose", "cherry", "lavender", "botanical"],
  "雪": ["snow", "ice", "glacier", "winter", "frost", "frozen", "snowy"],
  "夜景": ["night", "illuminated", "neon", "twilight", "dusk", "evening", "cityscape", "skyline"],
  "夕焼け": ["sunset", "sunrise", "dusk", "dawn", "twilight", "horizon"],
  "空": ["sky", "cloud", "sunset", "sunrise", "aurora", "star", "horizon"]
};

const FAMOUS_PLACES = [
  { name: "東京湾", country: "日本", lat: 35.5350, lon: 139.8750, bounds: [35.25, 35.67, 139.65, 140.10], narrow: true, keywords: ["tokyo bay", "東京湾", "odaiba", "お台場", "yokohama", "横浜", "rainbow bridge", "レインボーブリッジ", "haneda", "羽田", "chiba", "千葉", "kisarazu", "木更津", "bay", "harbor", "port", "sea", "ferry", "ship", "bridge", "coast"], rank: 96 },
  { name: "お台場", country: "日本・東京", lat: 35.6267, lon: 139.7753, radius: 0.025, narrow: true, keywords: ["odaiba", "お台場", "daiba", "台場", "tokyo bay", "rainbow bridge"], rank: 92 },
  { name: "横浜みなとみらい", country: "日本・神奈川", lat: 35.4576, lon: 139.6325, radius: 0.025, narrow: true, keywords: ["minato mirai", "みなとみらい", "yokohama", "横浜"], rank: 91 },
  { name: "江ノ島", country: "日本・神奈川", lat: 35.2998, lon: 139.4803, radius: 0.02, narrow: true, keywords: ["enoshima", "江ノ島", "江の島", "fujisawa", "shonan"], rank: 90 },
  { name: "琵琶湖", country: "日本・滋賀", lat: 35.2600, lon: 136.1000, bounds: [34.98, 35.53, 135.85, 136.30], narrow: true, keywords: ["biwa", "琵琶湖", "otsu", "大津", "hikone", "彦根", "lake"], rank: 92 },
  { name: "瀬戸内海", country: "日本", lat: 34.2500, lon: 133.4000, bounds: [33.85, 34.75, 131.80, 135.00], narrow: true, keywords: ["seto", "瀬戸内", "island", "sea", "naoshima", "直島", "shodoshima", "小豆島", "onomichi", "尾道"], rank: 91 },
  { name: "パリ", country: "フランス", lat: 48.8566, lon: 2.3522, radius: 0.12, rank: 100 },
  { name: "パリのエッフェル塔", country: "フランス", lat: 48.8584, lon: 2.2945, radius: 0.02, narrow: true, keywords: ["eiffel", "エッフェル"], rank: 90 },
  { name: "パリ・モンマルトル", country: "フランス", lat: 48.8867, lon: 2.3431, radius: 0.02, narrow: true, keywords: ["montmartre", "モンマルトル", "sacre-coeur"], rank: 85 },
  { name: "フランス", country: "ヨーロッパ", lat: 46.6, lon: 2.3, radius: 4.5, rank: 99 },
  { name: "東京", country: "日本", lat: 35.6762, lon: 139.6503, radius: 0.25, rank: 100 },
  { name: "東京タワー", country: "日本", lat: 35.6586, lon: 139.7454, radius: 0.015, narrow: true, keywords: ["tokyo tower", "東京タワー", "shiba", "芝公園"], rank: 88 },
  { name: "東京スカイツリー", country: "日本", lat: 35.7101, lon: 139.8107, radius: 0.015, narrow: true, keywords: ["skytree", "スカイツリー", "sumida", "墨田"], rank: 87 },
  { name: "京都", country: "日本", lat: 35.0116, lon: 135.7681, radius: 0.18, rank: 98 },
  { name: "大阪", country: "日本", lat: 34.6937, lon: 135.5023, radius: 0.18, rank: 96 },
  { name: "北海道", country: "日本", lat: 43.2203, lon: 142.8635, radius: 2.0, rank: 95 },
  { name: "沖縄", country: "日本", lat: 26.2124, lon: 127.6809, radius: 0.5, rank: 94 },
  { name: "富士山", country: "日本", lat: 35.3606, lon: 138.7274, radius: 0.12, narrow: true, keywords: ["fuji", "富士"], rank: 97 },
  { name: "日本", country: "アジア", lat: 36.2, lon: 138.2, radius: 8.0, rank: 99 },
  { name: "ローマ", country: "イタリア", lat: 41.9028, lon: 12.4964, radius: 0.18, rank: 99 },
  { name: "ミラノ", country: "イタリア", lat: 45.4642, lon: 9.1900, radius: 0.16, rank: 93 },
  { name: "ヴェネツィア", country: "イタリア", lat: 45.4408, lon: 12.3155, radius: 0.08, narrow: true, rank: 96 },
  { name: "フィレンツェ", country: "イタリア", lat: 43.7696, lon: 11.2558, radius: 0.12, rank: 94 },
  { name: "イタリア", country: "ヨーロッパ", lat: 42.5, lon: 12.5, radius: 4.5, rank: 98 },
  { name: "ロンドン", country: "イギリス", lat: 51.5074, lon: -0.1278, radius: 0.22, rank: 100 },
  { name: "イギリス", country: "ヨーロッパ", lat: 53.5, lon: -2.0, radius: 4.0, rank: 97 },
  { name: "ニューヨーク", country: "アメリカ", lat: 40.7128, lon: -74.0060, radius: 0.22, rank: 100 },
  { name: "ロサンゼルス", country: "アメリカ", lat: 34.0522, lon: -118.2437, radius: 0.28, rank: 95 },
  { name: "サンフランシスコ", country: "アメリカ", lat: 37.7749, lon: -122.4194, radius: 0.16, rank: 92 },
  { name: "ハワイ", country: "アメリカ", lat: 20.7984, lon: -156.3319, radius: 1.5, rank: 96 },
  { name: "グランドキャニオン", country: "アメリカ", lat: 36.1069, lon: -112.1129, radius: 0.25, narrow: true, rank: 93 },
  { name: "アメリカ", country: "北米", lat: 39.8, lon: -98.5, radius: 15.0, rank: 99 },
  { name: "バルセロナ", country: "スペイン", lat: 41.3851, lon: 2.1734, radius: 0.16, rank: 97 },
  { name: "マドリード", country: "スペイン", lat: 40.4168, lon: -3.7038, radius: 0.18, rank: 93 },
  { name: "スペイン", country: "ヨーロッパ", lat: 40.2, lon: -3.7, radius: 4.0, rank: 96 },
  { name: "ベルリン", country: "ドイツ", lat: 52.5200, lon: 13.4050, radius: 0.18, rank: 95 },
  { name: "ミュンヘン", country: "ドイツ", lat: 48.1351, lon: 11.5820, radius: 0.16, rank: 91 },
  { name: "ドイツ", country: "ヨーロッパ", lat: 51.1, lon: 10.4, radius: 3.5, rank: 96 },
  { name: "スイス", country: "ヨーロッパ", lat: 46.8, lon: 8.2, radius: 1.5, rank: 97 },
  { name: "チューリッヒ", country: "スイス", lat: 47.3769, lon: 8.5417, radius: 0.14, rank: 90 },
  { name: "ツェルマット", country: "スイス", lat: 46.0207, lon: 7.7491, radius: 0.08, narrow: true, rank: 89 },
  { name: "ウィーン", country: "オーストリア", lat: 48.2082, lon: 16.3738, radius: 0.16, rank: 94 },
  { name: "プラハ", country: "チェコ", lat: 50.0755, lon: 14.4378, radius: 0.15, rank: 94 },
  { name: "アムステルダム", country: "オランダ", lat: 52.3676, lon: 4.9041, radius: 0.15, rank: 94 },
  { name: "サントリーニ", country: "ギリシャ", lat: 36.3932, lon: 25.4615, radius: 0.12, narrow: true, rank: 95 },
  { name: "アテネ", country: "ギリシャ", lat: 37.9838, lon: 23.7275, radius: 0.15, rank: 92 },
  { name: "ギリシャ", country: "ヨーロッパ", lat: 39.0, lon: 22.0, radius: 3.0, rank: 94 },
  { name: "イスタンブール", country: "トルコ", lat: 41.0082, lon: 28.9784, radius: 0.2, rank: 95 },
  { name: "カッパドキア", country: "トルコ", lat: 38.6431, lon: 34.8289, radius: 0.18, narrow: true, rank: 91 },
  { name: "アイスランド", country: "ヨーロッパ", lat: 64.9, lon: -19.0, radius: 2.5, rank: 96 },
  { name: "レイキャビク", country: "アイスランド", lat: 64.1466, lon: -21.9426, radius: 0.14, rank: 89 },
  { name: "ノルウェー", country: "ヨーロッパ", lat: 61.5, lon: 8.5, radius: 4.0, rank: 93 },
  { name: "ソウル", country: "韓国", lat: 37.5665, lon: 126.9780, radius: 0.18, rank: 97 },
  { name: "韓国", country: "アジア", lat: 36.5, lon: 127.8, radius: 2.0, rank: 96 },
  { name: "台北", country: "台湾", lat: 25.0330, lon: 121.5654, radius: 0.15, rank: 95 },
  { name: "台湾", country: "アジア", lat: 23.7, lon: 121.0, radius: 1.5, rank: 95 },
  { name: "バンコク", country: "タイ", lat: 13.7563, lon: 100.5018, radius: 0.18, rank: 95 },
  { name: "シンガポール", country: "アジア", lat: 1.3521, lon: 103.8198, radius: 0.15, rank: 96 },
  { name: "ドバイ", country: "アラブ首長国連邦", lat: 25.2048, lon: 55.2708, radius: 0.18, rank: 95 },
  { name: "エジプト", country: "アフリカ", lat: 26.8, lon: 30.8, radius: 4.0, rank: 94 },
  { name: "カイロ", country: "エジプト", lat: 30.0444, lon: 31.2357, radius: 0.18, rank: 92 },
  { name: "シドニー", country: "オーストラリア", lat: -33.8688, lon: 151.2093, radius: 0.2, rank: 95 },
  { name: "オーストラリア", country: "オセアニア", lat: -25.2, lon: 133.7, radius: 12.0, rank: 96 },
  { name: "ニュージーランド", country: "オセアニア", lat: -41.5, lon: 173.0, radius: 4.5, rank: 95 },
  { name: "バンクーバー", country: "カナダ", lat: 49.2827, lon: -123.1207, radius: 0.18, rank: 92 },
  { name: "カナダ", country: "北米", lat: 56.1, lon: -106.3, radius: 12.0, rank: 96 },
  { name: "マチュピチュ", country: "ペルー", lat: -13.1631, lon: -72.5450, radius: 0.06, narrow: true, rank: 95 },
  { name: "ペルー", country: "南米", lat: -9.2, lon: -75.0, radius: 5.0, rank: 92 },
  { name: "リオデジャネイロ", country: "ブラジル", lat: -22.9068, lon: -43.1729, radius: 0.18, rank: 94 }
];

const COUNTRY_PROFILES = {
  "france": {
    aliases: ["フランス", "france"],
    en: "France",
    bounds: [41.3, 51.1, -5.2, 9.6],
    center: [46.6, 2.3],
    polygon: [
      [51.1, 2.5], [50.0, 4.8], [49.45, 6.0], [49.0, 8.2],
      [47.6, 7.55], [46.9, 6.4], [46.2, 6.0], [45.9, 6.85],
      [45.1, 6.7], [44.2, 6.9], [43.78, 7.5], [43.1, 6.6],
      [43.3, 3.5], [42.4, 3.15], [42.7, 0.5], [43.35, -1.8],
      [45.6, -1.3], [47.3, -2.6], [48.4, -4.9], [48.7, -3.5],
      [48.65, -1.6], [49.7, -2.0], [49.4, 0.1], [50.95, 1.85]
    ],
    excludeKeywords: ["switzerland", "swiss", "geneva", "lausanne", "valais", "belgium", "germany", "italy", "spain", "luxembourg", "andorra", "monaco"]
  },
  "switzerland": {
    aliases: ["スイス", "switzerland"],
    en: "Switzerland",
    bounds: [45.8, 47.82, 5.95, 10.5],
    center: [46.8, 8.2],
    polygon: [
      [47.55, 7.58], [47.7, 8.6], [47.5, 9.6], [46.8, 10.48],
      [46.2, 10.1], [45.83, 9.0], [46.15, 8.4], [45.87, 7.15],
      [46.2, 6.0], [46.95, 6.45]
    ],
    excludeKeywords: ["france", "french", "italy", "italian", "germany", "german", "austria", "austrian", "liechtenstein"]
  },
  "italy": {
    aliases: ["イタリア", "italy"],
    en: "Italy",
    bounds: [36.6, 47.1, 6.6, 18.5],
    center: [42.5, 12.5],
    polygon: [
      [45.9, 6.85], [46.5, 8.5], [46.9, 10.5], [47.08, 12.2],
      [46.6, 13.7], [45.6, 13.8], [44.8, 12.3], [43.6, 13.6],
      [41.9, 16.1], [40.1, 18.5], [37.9, 15.7], [36.7, 15.1],
      [38.0, 12.5], [40.8, 14.0], [41.8, 12.2], [43.8, 10.2],
      [44.4, 8.9], [43.8, 7.55], [45.1, 6.75]
    ],
    excludeKeywords: ["france", "switzerland", "swiss", "austria", "slovenia", "croatia", "greece"]
  },
  "japan": {
    aliases: ["日本", "japan"],
    en: "Japan",
    bounds: [24.0, 45.6, 122.9, 145.8],
    center: [36.2, 138.2],
    polygon: [
      [45.6, 141.9], [43.4, 145.9], [41.5, 141.6], [38.3, 141.7],
      [35.0, 141.0], [34.5, 137.0], [33.4, 135.9], [32.7, 133.0],
      [31.0, 130.6], [24.0, 122.8], [26.8, 128.4], [33.5, 129.4],
      [35.5, 133.0], [37.5, 137.0], [40.5, 139.7], [43.3, 140.2]
    ],
    excludeKeywords: ["korea", "china", "taiwan", "russia"]
  },
  "uk": {
    aliases: ["イギリス", "uk", "united kingdom", "england"],
    en: "United Kingdom",
    bounds: [49.9, 60.9, -8.6, 1.8],
    center: [53.5, -2.0],
    polygon: [
      [58.7, -3.1], [57.6, -1.7], [55.8, -2.0], [52.8, 1.8],
      [51.1, 1.5], [50.0, -5.8], [51.9, -5.4], [53.4, -4.7],
      [54.6, -8.2], [55.3, -6.2], [58.6, -5.1]
    ],
    excludeKeywords: ["france", "ireland", "belgium", "netherlands"]
  },
  "germany": {
    aliases: ["ドイツ", "germany"],
    en: "Germany",
    bounds: [47.27, 55.06, 5.87, 15.04],
    center: [51.1, 10.4],
    polygon: [
      [54.9, 8.4], [54.5, 13.7], [51.0, 15.05], [49.0, 13.8],
      [47.5, 13.0], [47.27, 10.2], [47.6, 7.6], [49.1, 8.1],
      [49.5, 6.4], [51.0, 5.87], [53.4, 7.0]
    ],
    excludeKeywords: ["france", "switzerland", "austria", "czech", "poland", "denmark", "netherlands", "belgium"]
  },
  "spain": {
    aliases: ["スペイン", "spain"],
    en: "Spain",
    bounds: [36.0, 43.8, -9.3, 4.3],
    center: [40.2, -3.7],
    polygon: [
      [43.8, -7.9], [43.4, -1.8], [42.4, 3.3], [39.5, 3.0],
      [36.7, -2.2], [36.0, -5.6], [37.2, -7.5], [41.9, -9.0]
    ],
    excludeKeywords: ["france", "portugal", "morocco", "andorra"]
  }
};

const WORLD_SEED_POINTS = [
  { name: "スイス・アルプス", lat: 46.5775, lon: 7.9052 },
  { name: "ギリシャ・サントリーニ", lat: 36.3932, lon: 25.4615 },
  { name: "アメリカ・グランドキャニオン", lat: 36.1069, lon: -112.1129 },
  { name: "アイスランド", lat: 64.1466, lon: -21.9426 },
  { name: "日本・東京", lat: 35.6762, lon: 139.6503 },
  { name: "イタリア・ローマ", lat: 41.9028, lon: 12.4964 },
  { name: "フランス・パリ", lat: 48.8566, lon: 2.3522 },
  { name: "ペルー・マチュピチュ", lat: -13.1631, lon: -72.5450 },
  { name: "ニュージーランド", lat: -45.0312, lon: 168.6626 },
  { name: "トルコ・イスタンブール", lat: 41.0082, lon: 28.9784 }
];

// =========================================
// 非英語タイトル判定＆日本語自動翻訳エンジン
// =========================================
const titleTranslationCache = new Map();
let titleTranslateQueue = [];
let isTranslatingTitles = false;

/**
 * タイトルが「すでに英語」または「すでに日本語」なら false（翻訳不要）、
 * 英語以外の外国語（フランス語・ドイツ語・スペイン語・イタリア語・中国語・韓国語・キリル文字等）なら true（日本語訳が必要）を返す
 */
function needsJapaneseTranslation(title) {
  const trimmed = title.trim();
  if (!trimmed) return false;

  // 1. すでに日本語（ひらがな・カタカナ）が含まれていれば翻訳不要
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(trimmed)) {
    return false;
  }

  // 2. 日本語以外の非ラテン文字（キリル文字・ハングル・アラビア文字・タイ文字・ギリシャ文字・漢字のみの中国語など）が含まれる場合は翻訳対象
  if (/[^\u0000-\u007F]/.test(trimmed)) {
    // 英語で使われる一般的な記号（ダッシュ・アポストロフィ等）やアクセント付き外来語のみかチェック
    const nonAsciiLetters = trimmed.match(/[^\u0000-\u007F]/g) || [];
    const hasNonLatinScript = nonAsciiLetters.some(ch => !/[\u00C0-\u024F\u2010-\u2027]/.test(ch));
    if (hasNonLatinScript) return true;

    // ラテン拡張文字（é, è, à, ç, ü, ö, ä, ñ, ß 等）が含まれていればフランス語・ドイツ語・スペイン語等と判定して翻訳対象
    if (/[àâäæçéèêëîïôœùûüÿñáíóú¿¡ßäöü]/i.test(trimmed)) {
      return true;
    }
  }

  // 3. 基本ASCII文字のみの場合：フランス語・ドイツ語・スペイン語・イタリア語などの頻出機能語が含まれていれば非英語として翻訳対象にする
  const nonEnglishMarkers = /\b(le|la|les|des|du|une|sur|dans|avec|sans|pour|par|château|église|place|pont|gare|tour|rue|avenue|musée|palais|vue|depuis|vers|der|die|das|den|dem|und|mit|von|aus|für|auf|über|schloss|kirche|brücke|platz|straße|rathaus|bahnhof|el|los|las|del|con|por|para|sobre|iglesia|puente|plaza|calle|castillo|palacio|il|lo|gli|della|delle|degli|sul|sulla|piazza|ponte|chiesa|castello|palazzo|veduta)\b/i;
  if (nonEnglishMarkers.test(trimmed)) {
    return true;
  }

  // 上記以外は英語（または固有名詞・数字）なのでそのまま維持
  return false;
}

async function translateTextToJapanese(text) {
  if (titleTranslationCache.has(text)) {
    return titleTranslationCache.get(text);
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ja&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Translate HTTP error");
    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map(seg => seg?.[0] || "").join("").trim()
      : "";

    if (translated) {
      titleTranslationCache.set(text, translated);
      return translated;
    }
  } catch (e) {
    // 通信失敗時は元のタイトルを維持
  }
  return text;
}

function enqueueTitleTranslation(photoObj) {
  if (!needsJapaneseTranslation(photoObj.originalTitle)) return;

  if (titleTranslationCache.has(photoObj.originalTitle)) {
    photoObj.title = titleTranslationCache.get(photoObj.originalTitle);
    return;
  }

  titleTranslateQueue.push(photoObj);
  processTitleTranslationQueue();
}

async function processTitleTranslationQueue() {
  if (isTranslatingTitles) return;
  isTranslatingTitles = true;

  while (titleTranslateQueue.length > 0) {
    // 現在画面に表示中の写真を優先して先に翻訳
    titleTranslateQueue.sort((a, b) => {
      const aVisible = state.renderedPageIds.includes(a.id) ? 0 : 1;
      const bVisible = state.renderedPageIds.includes(b.id) ? 0 : 1;
      return aVisible - bVisible;
    });

    const batch = titleTranslateQueue.splice(0, 4);
    await Promise.all(
      batch.map(async (photo) => {
        const jaTitle = await translateTextToJapanese(photo.originalTitle);
        photo.title = jaTitle;
        updateCardTitleInDOM(photo);
      })
    );
    await new Promise(r => setTimeout(r, 80));
  }

  isTranslatingTitles = false;
}

function updateCardTitleInDOM(photo) {
  const card = galleryGrid.querySelector(`.photo-card[data-id="${photo.id}"]`);
  if (card) {
    const titleEl = card.querySelector(".card-title");
    const imgEl = card.querySelector("img");
    if (titleEl && titleEl.textContent !== photo.title) {
      titleEl.textContent = photo.title;
    }
    if (imgEl && imgEl.alt !== photo.title) {
      imgEl.alt = photo.title;
    }
  }

  // ライトボックスで開いている写真ならそちらの題名も即時反映
  if (!lightbox.classList.contains("hidden")) {
    const currentItem = state.currentPageItems[state.currentLightboxIndex];
    if (currentItem && currentItem.id === photo.id) {
      lightboxTitle.textContent = photo.title;
    }
  }
}

// =========================================
// 幾何学判定・狭域地名判定
// =========================================
function isPointInPolygon(lat, lon, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];

    const intersect = ((yi > lon) !== (yj > lon)) &&
      (lat < (xj - xi) * (lon - yi) / ((yj - yi) || 1e-12) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function findCountryProfile(inputText) {
  const key = inputText.trim().toLowerCase();
  for (const profile of Object.values(COUNTRY_PROFILES)) {
    if (profile.aliases.includes(key)) return profile;
  }
  return null;
}

function findFamousPlaceExact(inputText) {
  const key = inputText.trim().toLowerCase();
  return FAMOUS_PLACES.find(p => p.name.toLowerCase() === key) || null;
}

function isNarrowPlaceQuery(placeName, osmValue = "") {
  const narrowSuffixes = /(湾|湖|島|岬|浜|海岸|港|駅|空港|橋|塔|城|寺|神社|宮|公園|園|山|岳|滝|渓谷|温泉|町|村|区|台場|みなとみらい|bay|lake|island|cape|beach|harbor|port|station|airport|bridge|tower|castle|temple|shrine|park|mount|peak|falls|valley)$/i;
  const narrowOsmTypes = ["bay", "water", "lake", "island", "islet", "cape", "beach", "harbour", "station", "aerodrome", "bridge", "tower", "castle", "park", "attraction", "monument", "peak", "suburb", "neighbourhood", "quarter"];
  return narrowSuffixes.test(placeName.trim()) || narrowOsmTypes.includes(osmValue);
}

// =========================================
// 状態管理
// =========================================
const state = {
  allPhotos: [],
  seenIds: new Set(),
  locationQuery: "",
  activeProfile: null,
  activeBounds: null,
  activeNarrowMeta: null,
  activeRegionName: "世界中",
  attrQuery: "",
  onlyFavorites: false,
  favorites: JSON.parse(localStorage.getItem("wanderlust_stream_favs") || "[]"),
  darkMode: localStorage.getItem("wanderlust_theme") === "dark",
  currentPage: 1,
  currentPageItems: [],
  renderedPageIds: [],
  lastRenderedTotalPages: 0,
  currentLightboxIndex: 0,
  worldSeedIndex: 0,
  isGlobalStreaming: true
};

let aiModel = null;
let aiQueue = [];
let isProcessingAI = false;
let isReevaluatingAttr = false;
let streamTimer = null;
let searchSessionId = 0;
let attrReevalSessionId = 0;
let isComposingIME = false;

// =========================================
// DOM要素取得
// =========================================
const galleryGrid = document.getElementById("gallery-grid");
const paginationEl = document.getElementById("pagination");
const emptyState = document.getElementById("empty-state");
const areaLabel = document.getElementById("area-label");
const resultsCount = document.getElementById("results-count");
const fetchProgress = document.getElementById("fetch-progress");
const streamBadge = document.getElementById("stream-badge");

const locationInput = document.getElementById("location-input");
const suggestDropdown = document.getElementById("location-suggestions");
const attributeInput = document.getElementById("attribute-input");
const resetAllBtn = document.getElementById("reset-all-btn");
const favFilterBtn = document.getElementById("fav-filter-btn");
const favCountSpan = document.getElementById("fav-count");
const themeToggleBtn = document.getElementById("theme-toggle");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCoords = document.getElementById("lightbox-coords");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxAttrs = document.getElementById("lightbox-attrs");
const lightboxRegion = document.getElementById("lightbox-region");
const lightboxExactCoord = document.getElementById("lightbox-exact-coord");
const lightboxGmap = document.getElementById("lightbox-gmap");
const lightboxFavBtn = document.getElementById("lightbox-fav-btn");
const lightboxFavText = document.getElementById("lightbox-fav-text");

// =========================================
// 地名オートコンプリート
// =========================================
let suggestAbortController = null;
let suggestDebounceTimer = null;
let currentSuggestions = [];
let activeSuggestIndex = -1;

function hideSuggestions() {
  suggestDropdown.classList.add("hidden");
  suggestDropdown.innerHTML = "";
  currentSuggestions = [];
  activeSuggestIndex = -1;
}

function renderSuggestions(items) {
  currentSuggestions = items;
  activeSuggestIndex = -1;

  if (!items || items.length === 0) {
    hideSuggestions();
    return;
  }

  suggestDropdown.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "suggest-item";
    li.setAttribute("role", "option");
    li.innerHTML = `
      <span class="suggest-name">${item.name}</span>
      <span class="suggest-sub">${item.subLabel || ""}</span>
    `;
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      locationInput.value = item.name;
      hideSuggestions();
    });
    suggestDropdown.appendChild(li);
  });

  suggestDropdown.classList.remove("hidden");
}

function sortSuggestionsByLengthAndFame(list, query) {
  const q = query.trim().toLowerCase();
  const seen = new Set();
  const unique = [];

  for (const item of list) {
    const key = item.name.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  return unique.sort((a, b) => {
    const aName = a.name.toLowerCase();
    const bName = b.name.toLowerCase();

    const aStarts = aName.startsWith(q) ? 0 : 1;
    const bStarts = bName.startsWith(q) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;

    const lenDiff = a.name.length - b.name.length;
    if (lenDiff !== 0) return lenDiff;

    return (b.rank || 0) - (a.rank || 0);
  });
}

async function updateLocationSuggestions(rawInput) {
  const q = rawInput.trim();
  if (q === "") {
    hideSuggestions();
    return;
  }

  const qLower = q.toLowerCase();
  const localMatches = FAMOUS_PLACES
    .filter(p => p.name.toLowerCase().includes(qLower))
    .map(p => ({
      name: p.name,
      subLabel: p.country,
      rank: p.rank,
      preset: p
    }));

  const initialSorted = sortSuggestionsByLengthAndFame(localMatches, q).slice(0, 8);
  renderSuggestions(initialSorted);

  if (suggestAbortController) suggestAbortController.abort();
  suggestAbortController = new AbortController();

  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=12`;
    const res = await fetch(url, { signal: suggestAbortController.signal });
    const data = await res.json();

    if (!data?.features?.length) return;

    const apiItems = data.features
      .map(f => {
        const props = f.properties || {};
        const name = props.name || props.city || props.country;
        if (!name) return null;
        if (!name.toLowerCase().includes(qLower)) return null;

        const sub = [props.state, props.country].filter(Boolean).join(", ");
        const isMajorPlace = ["country", "state", "city", "town", "bay", "water", "island"].includes(props.osm_value);
        return {
          name: name,
          subLabel: sub,
          rank: isMajorPlace ? 75 : 40
        };
      })
      .filter(Boolean);

    const merged = sortSuggestionsByLengthAndFame([...localMatches, ...apiItems], q).slice(0, 8);
    if (locationInput.value.trim() === q) {
      renderSuggestions(merged);
    }
  } catch (err) {}
}

locationInput.addEventListener("input", () => {
  clearTimeout(suggestDebounceTimer);
  const val = locationInput.value;
  if (val.trim() === "") {
    hideSuggestions();
    return;
  }
  suggestDebounceTimer = setTimeout(() => {
    updateLocationSuggestions(val);
  }, 120);
});

locationInput.addEventListener("blur", () => {
  setTimeout(hideSuggestions, 160);
});

locationInput.addEventListener("keydown", (e) => {
  if (suggestDropdown.classList.contains("hidden") || currentSuggestions.length === 0) return;

  const items = suggestDropdown.querySelectorAll(".suggest-item");
  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeSuggestIndex = (activeSuggestIndex + 1) % items.length;
    items.forEach((el, i) => el.classList.toggle("active", i === activeSuggestIndex));
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeSuggestIndex = (activeSuggestIndex - 1 + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("active", i === activeSuggestIndex));
  } else if (e.key === "Enter" && activeSuggestIndex >= 0) {
    e.preventDefault();
    locationInput.value = currentSuggestions[activeSuggestIndex].name;
    hideSuggestions();
  } else if (e.key === "Escape") {
    hideSuggestions();
  }
});

// =========================================
// テーマ・お気に入り
// =========================================
function applyTheme() {
  const sunIcon = document.getElementById("sun-icon");
  const moonIcon = document.getElementById("moon-icon");
  if (state.darkMode) {
    document.documentElement.setAttribute("data-theme", "dark");
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
  } else {
    document.documentElement.removeAttribute("data-theme");
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
  }
}

function toggleFavorite(id, event) {
  if (event) event.stopPropagation();
  const idx = state.favorites.indexOf(id);
  const isNowFav = idx === -1;
  if (isNowFav) state.favorites.push(id);
  else state.favorites.splice(idx, 1);

  localStorage.setItem("wanderlust_stream_favs", JSON.stringify(state.favorites));
  favCountSpan.textContent = state.favorites.length;

  if (state.onlyFavorites) {
    renderCurrentPage(true);
  } else {
    const cardBtn = galleryGrid.querySelector(`.photo-card[data-id="${id}"] .card-fav-btn`);
    if (cardBtn) cardBtn.classList.toggle("active", isNowFav);
    if (!lightbox.classList.contains("hidden")) {
      lightboxFavBtn.classList.toggle("active", isNowFav);
      lightboxFavText.textContent = isNowFav ? "お気に入り済み" : "お気に入り";
    }
  }
}

// =========================================
// 画像分類・再判定エンジン
// =========================================
async function initAIModel() {
  try {
    if (typeof mobilenet === "undefined") return;
    aiModel = await mobilenet.load({ version: 2, alpha: 0.5 });
    processAIQueue();
    if (state.attrQuery) reevaluateAllPhotosForAttribute(state.attrQuery);
  } catch (err) {}
}

function quickPredictAttributes(title, categories) {
  const detected = new Set();
  const text = `${title} ${categories}`.toLowerCase();
  for (const [attr, keywords] of Object.entries(ATTRIBUTE_RULES)) {
    if (keywords.some(kw => text.includes(kw))) detected.add(attr);
  }
  if (detected.size === 0) detected.add("山・自然");
  return Array.from(detected);
}

function expandAttributeKeywords(rawAttrQuery) {
  const kw = rawAttrQuery.trim().toLowerCase();
  if (!kw) return [];

  const tokens = new Set([kw]);
  for (const [catName, words] of Object.entries(ATTRIBUTE_RULES)) {
    if (catName.toLowerCase().includes(kw) || kw.includes(catName.toLowerCase())) {
      words.forEach(w => tokens.add(w));
    }
  }
  for (const [jpWord, enWords] of Object.entries(CUSTOM_ATTR_SYNONYMS)) {
    if (jpWord.includes(kw) || kw.includes(jpWord)) {
      enWords.forEach(w => tokens.add(w));
    }
  }
  return Array.from(tokens);
}

async function classifyPhotoWithAI(photoObj, targetAttrQuery = "") {
  const detected = new Set(photoObj.attributes);

  if (aiModel && !photoObj.aiAnalyzed) {
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = photoObj.thumbUrl;
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
      });
      const predictions = await aiModel.classify(img, 8);
      photoObj.rawPredictions = predictions.map(p => p.className.toLowerCase());

      photoObj.rawPredictions.forEach(label => {
        for (const [attr, keywords] of Object.entries(ATTRIBUTE_RULES)) {
          if (keywords.some(kw => label.includes(kw))) detected.add(attr);
        }
      });
      photoObj.aiAnalyzed = true;
    } catch (e) {
      photoObj.aiAnalyzed = true;
    }
  }

  if (targetAttrQuery) {
    const cleanAttrLabel = targetAttrQuery.trim();
    const expandedKeywords = expandAttributeKeywords(cleanAttrQuery);
    const searchableCorpus = [
      photoObj.originalTitle,
      photoObj.title,
      photoObj.categories,
      ...(photoObj.rawPredictions || []),
      ...Array.from(detected)
    ].join(" ").toLowerCase();

    if (expandedKeywords.some(token => searchableCorpus.includes(token))) {
      detected.add(cleanAttrLabel);
    }
  }

  photoObj.attributes = Array.from(detected);
}

async function processAIQueue() {
  if (isProcessingAI) return;
  isProcessingAI = true;
  while (aiQueue.length > 0) {
    const batch = aiQueue.splice(0, 5);
    await Promise.all(batch.map(p => classifyPhotoWithAI(p, state.attrQuery)));
    if (state.attrQuery) renderCurrentPage(false);
    else updateVisibleCardTags();
    await new Promise(r => setTimeout(r, 20));
  }
  isProcessingAI = false;
}

async function reevaluateAllPhotosForAttribute(attrQuery) {
  const cleanQuery = attrQuery.trim();
  if (!cleanQuery) return;

  const myAttrSession = ++attrReevalSessionId;
  isReevaluatingAttr = true;

  const locationMatched = state.allPhotos.filter(p => matchesLocationOnly(p));
  const others = state.allPhotos.filter(p => !matchesLocationOnly(p));
  const candidates = [...locationMatched, ...others];

  if (candidates.length === 0) {
    isReevaluatingAttr = false;
    return;
  }

  fetchProgress.textContent = `「${cleanQuery}」の風景を絞り込み中...`;

  const batchSize = 6;
  for (let i = 0; i < candidates.length; i += batchSize) {
    if (myAttrSession !== attrReevalSessionId) return;
    const batch = candidates.slice(i, i + batchSize);
    await Promise.all(batch.map(p => classifyPhotoWithAI(p, cleanQuery)));
    renderCurrentPage(false);
    await new Promise(r => setTimeout(r, 15));
  }

  isReevaluatingAttr = false;
  fetchProgress.textContent = "";
  renderCurrentPage(false);
}

// =========================================
// データ取得
// =========================================
function fetchWikimediaJSONP(url) {
  return new Promise((resolve, reject) => {
    const callbackName = "wm_cb_" + Math.round(1000000 * Math.random());
    const script = document.createElement("script");
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("タイムアウト"));
    }, 10000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[callbackName] = (data) => {
      cleanup();
      resolve(data);
    };

    script.src = `${url}&callback=${callbackName}`;
    script.onerror = () => {
      cleanup();
      reject(new Error("接続エラー"));
    };
    document.body.appendChild(script);
  });
}

async function safeFetchWikimedia(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    return await fetchWikimediaJSONP(url.replace("&origin=*", ""));
  }
}

function parseWikimediaPages(pages, defaultRegionLabel, countryProfile = null) {
  let addedCount = 0;

  pages.forEach(page => {
    if (state.seenIds.has(page.pageid)) return;
    const info = page.imageinfo?.[0];
    const coord = page.coordinates?.[0];

    if (!info || !coord) return;

    const displayUrl = info.thumburl || info.url;
    const fullUrl = info.url || info.thumburl;
    if (!displayUrl) return;
    if (/\.(svg|pdf|ogg|webm|mp4|djvu|tif|tiff)$/i.test(fullUrl)) return;

    const lat = Number(coord.lat);
    const lon = Number(coord.lon);
    const cleanTitle = page.title.replace(/^File:/, "").replace(/\.[^/.]+$/, "");
    const catNames = (page.categories || []).map(c => c.title.replace(/^Category:/, "")).join(" ");
    const metaLower = `${cleanTitle} ${catNames}`.toLowerCase();

    if (countryProfile) {
      if (countryProfile.polygon && !isPointInPolygon(lat, lon, countryProfile.polygon)) {
        return;
      }
      if (countryProfile.excludeKeywords?.some(ex => metaLower.includes(ex))) {
        return;
      }
    }

    state.seenIds.add(page.pageid);

    const initialAttrs = quickPredictAttributes(cleanTitle, catNames);
    const photoObj = {
      id: page.pageid,
      originalTitle: cleanTitle,
      title: cleanTitle,
      categories: catNames,
      regionTag: defaultRegionLabel,
      lat: lat,
      lon: lon,
      thumbUrl: displayUrl,
      fullUrl: fullUrl,
      attributes: initialAttrs,
      rawPredictions: [],
      aiAnalyzed: false
    };

    if (state.attrQuery) {
      const expanded = expandAttributeKeywords(state.attrQuery);
      if (expanded.some(t => metaLower.includes(t))) {
        photoObj.attributes.push(state.attrQuery.trim());
      }
    }

    // 英語以外のタイトルの場合は日本語へ自動翻訳をキューイング（英語はそのまま）
    enqueueTitleTranslation(photoObj);

    state.allPhotos.push(photoObj);
    aiQueue.push(photoObj);
    addedCount++;
  });

  if (addedCount > 0) {
    renderCurrentPage(false);
    processAIQueue();
  }
  return addedCount;
}

async function fetchChunkAtCoord(lat, lon, regionLabel, countryProfile = null, radiusMeters = 10000) {
  if (countryProfile?.polygon && !isPointInPolygon(lat, lon, countryProfile.polygon)) {
    return 0;
  }

  const clampedRadius = Math.max(1000, Math.min(10000, Math.round(radiusMeters)));
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${lat}|${lon}&ggsradius=${clampedRadius}&ggslimit=50&ggsnamespace=6&prop=imageinfo|coordinates|categories&iiprop=url&iiurlwidth=600&cllimit=12&format=json&origin=*`;
  const data = await safeFetchWikimedia(apiUrl);
  const pages = data.query?.pages ? Object.values(data.query.pages) : [];
  return parseWikimediaPages(pages, regionLabel, countryProfile);
}

// =========================================
// ストリーミング収集＆エリア探索
// =========================================
function startGlobalAutoStream() {
  stopGlobalAutoStream();
  state.isGlobalStreaming = true;
  streamBadge.textContent = "世界中の風景を探索中";

  const pullNextWorldBatch = async () => {
    if (!state.isGlobalStreaming) return;

    const seed = WORLD_SEED_POINTS[state.worldSeedIndex % WORLD_SEED_POINTS.length];
    state.worldSeedIndex++;

    if (!isReevaluatingAttr) {
      fetchProgress.textContent = `ピックアップ: ${seed.name}`;
    }
    try {
      await fetchChunkAtCoord(seed.lat, seed.lon, seed.name, null, 10000);
    } catch (err) {}

    if (state.isGlobalStreaming) {
      streamTimer = setTimeout(pullNextWorldBatch, 1500);
    }
  };

  pullNextWorldBatch();
}

function stopGlobalAutoStream() {
  state.isGlobalStreaming = false;
  if (streamTimer) {
    clearTimeout(streamTimer);
    streamTimer = null;
  }
}

async function crawlSpecificLocation(placeName) {
  stopGlobalAutoStream();
  const mySession = ++searchSessionId;

  streamBadge.textContent = `「${placeName}」を表示中`;
  fetchProgress.textContent = `「${placeName}」の風景を読み込み中...`;

  try {
    let south, north, west, east, centerLat, centerLon, displayName;
    let isNarrow = false;
    let narrowKeywords = [];
    const profile = findCountryProfile(placeName);
    const famousPlace = findFamousPlaceExact(placeName);

    if (profile) {
      [south, north, west, east] = profile.bounds;
      [centerLat, centerLon] = profile.center;
      displayName = placeName;
      state.activeProfile = profile;
      state.activeNarrowMeta = null;
    } else if (famousPlace) {
      state.activeProfile = null;
      centerLat = famousPlace.lat;
      centerLon = famousPlace.lon;
      displayName = famousPlace.name;
      isNarrow = Boolean(famousPlace.narrow);
      narrowKeywords = famousPlace.keywords || [];

      if (famousPlace.bounds) {
        [south, north, west, east] = famousPlace.bounds;
      } else {
        const r = famousPlace.radius || 0.2;
        south = centerLat - r;
        north = centerLat + r;
        west = centerLon - r;
        east = centerLon + r;
      }
    } else {
      state.activeProfile = null;
      const geoRes = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(placeName)}&limit=10`);
      const geoData = await geoRes.json();

      if (!geoData?.features?.length) {
        fetchProgress.textContent = `「${placeName}」が見つかりませんでした`;
        streamBadge.textContent = "該当エリアなし";
        return;
      }

      const qLower = placeName.trim().toLowerCase();
      const rankedFeatures = [...geoData.features].sort((a, b) => {
        const aName = (a.properties?.name || "").toLowerCase();
        const bName = (b.properties?.name || "").toLowerCase();

        const aExact = aName === qLower ? 0 : 1;
        const bExact = bName === qLower ? 0 : 1;
        if (aExact !== bExact) return aExact - bExact;

        const aDiff = Math.abs(aName.length - qLower.length);
        const bDiff = Math.abs(bName.length - qLower.length);
        if (aDiff !== bDiff) return aDiff - bDiff;

        const majorTags = ["country", "state", "city", "town", "village", "island", "bay", "water"];
        const aMajor = majorTags.includes(a.properties?.osm_value) ? 0 : 1;
        const bMajor = majorTags.includes(b.properties?.osm_value) ? 0 : 1;
        return aMajor - bMajor;
      });

      const feature = rankedFeatures[0];
      [centerLon, centerLat] = feature.geometry.coordinates;
      displayName = feature.properties.name || feature.properties.country || placeName;
      isNarrow = isNarrowPlaceQuery(placeName, feature.properties?.osm_value || "");

      if (feature.properties.extent && feature.properties.extent.length === 4) {
        const [minLon, minLat, maxLon, maxLat] = feature.properties.extent;
        south = Math.min(minLat, maxLat);
        north = Math.max(minLat, maxLat);
        west = Math.min(minLon, maxLon);
        east = Math.max(minLon, maxLon);
      } else {
        const span = isNarrow ? 0.03 : 0.22;
        south = centerLat - span; north = centerLat + span;
        west = centerLon - span; east = centerLon + span;
      }

      if (isNarrow) {
        narrowKeywords = [placeName.toLowerCase(), displayName.toLowerCase()];
      }
    }

    if (mySession !== searchSessionId) return;

    state.activeBounds = { south, north, west, east };
    state.activeNarrowMeta = isNarrow
      ? { centerLat, centerLon, keywords: narrowKeywords }
      : null;
    state.activeRegionName = displayName;
    updateAreaHeading();
    renderCurrentPage(true);

    const searchRadiusMeters = isNarrow ? 3000 : 10000;

    await fetchChunkAtCoord(centerLat, centerLon, displayName, profile, searchRadiusMeters);
    if (mySession !== searchSessionId) return;

    const latSpan = Math.abs(north - south);
    const lonSpan = Math.abs(east - west);
    const steps = (latSpan > 2 || lonSpan > 2) ? 6 : (isNarrow ? 2 : 3);

    const validPoints = [];
    for (let i = 0; i < steps; i++) {
      for (let j = 0; j < steps; j++) {
        const ptLat = south + (latSpan * (i + 0.5)) / steps;
        const ptLon = west + (lonSpan * (j + 0.5)) / steps;

        if (profile?.polygon && !isPointInPolygon(ptLat, ptLon, profile.polygon)) {
          continue;
        }
        validPoints.push({ lat: ptLat, lon: ptLon });
      }
    }

    validPoints.sort((a, b) => Math.hypot(a.lat - centerLat, a.lon - centerLon) - Math.hypot(b.lat - centerLat, b.lon - centerLon));

    for (let idx = 0; idx < validPoints.length; idx++) {
      if (mySession !== searchSessionId) return;
      const pt = validPoints[idx];
      fetchProgress.textContent = `各地の風景を取得中 (${idx + 1}/${validPoints.length})`;
      await fetchChunkAtCoord(pt.lat, pt.lon, displayName, profile, searchRadiusMeters);
    }

    fetchProgress.textContent = "";
    streamBadge.textContent = `${displayName}`;
  } catch (err) {
    fetchProgress.textContent = "読み込み中に問題が発生しました";
  }
}

// =========================================
// 位置情報照合つきフィルタリング＆差分追記レンダリング
// =========================================
function matchesLocationOnly(photo) {
  const locKw = state.locationQuery.trim().toLowerCase();
  if (!locKw) return true;

  if (state.activeProfile?.polygon) {
    const insideCountry = isPointInPolygon(photo.lat, photo.lon, state.activeProfile.polygon);
    if (!insideCountry) return false;

    const metaLower = `${photo.originalTitle} ${photo.categories}`.toLowerCase();
    if (state.activeProfile.excludeKeywords?.some(ex => metaLower.includes(ex))) {
      return false;
    }
    return true;
  }

  if (state.activeBounds) {
    const { south, north, west, east } = state.activeBounds;
    const inBox =
      photo.lat >= south && photo.lat <= north &&
      photo.lon >= west && photo.lon <= east;
    if (!inBox) return false;

    if (state.activeNarrowMeta) {
      const metaLower = `${photo.originalTitle} ${photo.title} ${photo.categories} ${photo.regionTag}`.toLowerCase();
      const inlandNoise = ["shinjuku", "新宿", "shibuya", "渋谷", "ikebukuro", "池袋", "ueno", "上野", "akihabara", "秋葉原", "hachioji", "八王子", "kichijoji", "吉祥寺"];
      if (inlandNoise.some(w => metaLower.includes(w))) {
        return false;
      }
      if (state.activeNarrowMeta.keywords.length > 0) {
        const hasKeyword = state.activeNarrowMeta.keywords.some(kw => metaLower.includes(kw));
        const distDeg = Math.hypot(
          photo.lat - state.activeNarrowMeta.centerLat,
          photo.lon - state.activeNarrowMeta.centerLon
        );
        if (!hasKeyword && distDeg > 0.03) {
          return false;
        }
      }
    }
    return true;
  }

  return (
    photo.regionTag.toLowerCase().includes(locKw) ||
    photo.title.toLowerCase().includes(locKw) ||
    photo.originalTitle.toLowerCase().includes(locKw)
  );
}

function matchesAttributeOnly(photo) {
  const attrKw = state.attrQuery.trim().toLowerCase();
  if (!attrKw) return true;

  if (photo.attributes.some(a => a.toLowerCase().includes(attrKw))) {
    return true;
  }

  const expanded = expandAttributeKeywords(attrKw);
  const corpus = [
    ...photo.attributes,
    ...(photo.rawPredictions || []),
    photo.originalTitle,
    photo.title,
    photo.categories
  ].join(" ").toLowerCase();

  return expanded.some(token => corpus.includes(token));
}

function getMatchedPhotos() {
  return state.allPhotos.filter(photo => {
    if (state.onlyFavorites && !state.favorites.includes(photo.id)) return false;
    return matchesLocationOnly(photo) && matchesAttributeOnly(photo);
  });
}

function updateAreaHeading() {
  if (state.onlyFavorites) {
    areaLabel.textContent = "お気に入りの風景";
    return;
  }
  const loc = state.locationQuery.trim();
  const attr = state.attrQuery.trim();

  if (loc && attr) {
    areaLabel.textContent = `${loc} ・「${attr}」の風景`;
  } else if (loc) {
    areaLabel.textContent = `${loc} の風景`;
  } else if (attr) {
    areaLabel.textContent = `世界中の「${attr}」の風景`;
  } else {
    areaLabel.textContent = "世界中の風景";
  }
}

function createPhotoCardElement(photo) {
  const isFav = state.favorites.includes(photo.id);
  const tagsHtml = photo.attributes
    .map(attr => `<span class="tag-badge">${attr}</span>`)
    .join("");

  const card = document.createElement("article");
  card.className = "photo-card";
  card.dataset.id = photo.id;
  card.innerHTML = `
    <div class="card-image-wrap">
      <img src="${photo.thumbUrl}" alt="${photo.title}" loading="lazy">
      <button class="card-fav-btn ${isFav ? "active" : ""}" aria-label="お気に入り">♥</button>
    </div>
    <div class="card-body">
      <div class="card-location">📍 ${photo.regionTag}</div>
      <h3 class="card-title">${photo.title}</h3>
      <div class="card-tags">${tagsHtml}</div>
    </div>
  `;

  card.addEventListener("click", () => {
    const currentIdx = state.currentPageItems.findIndex(p => p.id === photo.id);
    if (currentIdx !== -1) openLightbox(currentIdx);
  });
  card.querySelector(".card-fav-btn").addEventListener("click", (e) => toggleFavorite(photo.id, e));
  return card;
}

function renderCurrentPage(forceReset = false) {
  updateAreaHeading();

  const matched = getMatchedPhotos();
  const totalMatched = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / ITEMS_PER_PAGE));

  if (state.currentPage > totalPages) {
    state.currentPage = totalPages;
    forceReset = true;
  }

  const startIdx = (state.currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, totalMatched);
  const nextPageItems = matched.slice(startIdx, endIdx);
  state.currentPageItems = nextPageItems;

  resultsCount.textContent = `${totalMatched.toLocaleString()} 枚`;

  const hasFilter = state.locationQuery !== "" || state.attrQuery !== "" || state.onlyFavorites;
  resetAllBtn.classList.toggle("hidden", !hasFilter);

  if (totalMatched === 0) {
    galleryGrid.innerHTML = "";
    state.renderedPageIds = [];
    state.lastRenderedTotalPages = 0;
    galleryGrid.classList.add("hidden");
    emptyState.classList.remove("hidden");
    paginationEl.innerHTML = "";
    return;
  }

  galleryGrid.classList.remove("hidden");
  emptyState.classList.add("hidden");

  const canAppendOnly =
    !forceReset &&
    state.renderedPageIds.length > 0 &&
    nextPageItems.length >= state.renderedPageIds.length &&
    state.renderedPageIds.every((id, idx) => nextPageItems[idx].id === id);

  if (canAppendOnly) {
    const newItems = nextPageItems.slice(state.renderedPageIds.length);
    newItems.forEach(photo => {
      galleryGrid.appendChild(createPhotoCardElement(photo));
      state.renderedPageIds.push(photo.id);
    });
  } else {
    galleryGrid.innerHTML = "";
    state.renderedPageIds = [];
    nextPageItems.forEach(photo => {
      galleryGrid.appendChild(createPhotoCardElement(photo));
      state.renderedPageIds.push(photo.id);
    });
  }

  if (state.lastRenderedTotalPages !== totalPages || forceReset) {
    renderPagination(totalPages);
    state.lastRenderedTotalPages = totalPages;
  }
}

function updateVisibleCardTags() {
  galleryGrid.querySelectorAll(".photo-card").forEach(card => {
    const id = Number(card.dataset.id);
    const photo = state.allPhotos.find(p => p.id === id);
    if (!photo || !photo.aiAnalyzed) return;
    const container = card.querySelector(".card-tags");
    if (container) {
      const nextHtml = photo.attributes.map(attr => `<span class="tag-badge">${attr}</span>`).join("");
      if (container.innerHTML !== nextHtml) {
        container.innerHTML = nextHtml;
      }
    }
  });
}

function renderPagination(totalPages) {
  paginationEl.innerHTML = "";
  if (totalPages <= 1) return;

  const createBtn = (label, page, disabled = false, active = false) => {
    const btn = document.createElement("button");
    btn.className = `page-btn ${active ? "active" : ""}`;
    btn.textContent = label;
    btn.disabled = disabled;
    btn.addEventListener("click", () => {
      state.currentPage = page;
      renderCurrentPage(true);
      document.getElementById("gallery-section").scrollIntoView({ behavior: "smooth" });
    });
    return btn;
  };

  paginationEl.appendChild(createBtn("‹ 前へ", state.currentPage - 1, state.currentPage === 1));
  const maxVisible = 9;
  let start = Math.max(1, state.currentPage - 4);
  let end = Math.min(totalPages, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);

  for (let p = start; p <= end; p++) {
    paginationEl.appendChild(createBtn(`${p}`, p, false, p === state.currentPage));
  }
  paginationEl.appendChild(createBtn("次へ ›", state.currentPage + 1, state.currentPage === totalPages));
}

// =========================================
// ライトボックス・検索実行イベント
// =========================================
function openLightbox(index) {
  state.currentLightboxIndex = index;
  const item = state.currentPageItems[index];
  if (!item) return;

  lightboxImg.src = item.fullUrl;
  lightboxCoords.textContent = `📍 ${item.regionTag}`;
  lightboxTitle.textContent = item.title;
  lightboxRegion.textContent = item.regionTag;
  lightboxExactCoord.textContent = `${item.lat.toFixed(4)}°, ${item.lon.toFixed(4)}°`;
  lightboxGmap.href = `https://www.google.com/maps?q=${item.lat},${item.lon}`;
  lightboxAttrs.innerHTML = item.attributes.map(a => `<span class="tag-badge">${a}</span>`).join("");

  const isFav = state.favorites.includes(item.id);
  lightboxFavBtn.classList.toggle("active", isFav);
  lightboxFavText.textContent = isFav ? "お気に入り済み" : "お気に入り";

  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

async function executeSearch() {
  hideSuggestions();

  const newLoc = locationInput.value.trim();
  const newAttr = attributeInput.value.trim();
  const locationChanged = newLoc !== state.locationQuery;
  const attrChanged = newAttr !== state.attrQuery;

  state.locationQuery = newLoc;
  state.attrQuery = newAttr;
  state.currentPage = 1;

  document.getElementById("gallery-section").scrollIntoView({ behavior: "smooth" });

  if (newAttr !== "" && (attrChanged || locationChanged)) {
    reevaluateAllPhotosForAttribute(newAttr);
  }

  if (locationChanged) {
    state.activeBounds = null;
    state.activeProfile = null;
    state.activeNarrowMeta = null;
    if (newLoc === "") {
      renderCurrentPage(true);
      startGlobalAutoStream();
    } else {
      renderCurrentPage(true);
      await crawlSpecificLocation(newLoc);
      if (state.attrQuery !== "") {
        await reevaluateAllPhotosForAttribute(state.attrQuery);
      }
    }
  } else {
    renderCurrentPage(true);
  }
}

document.getElementById("hero-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  executeSearch();
});

[locationInput, attributeInput].forEach(inputEl => {
  inputEl.addEventListener("compositionstart", () => {
    isComposingIME = true;
  });
  inputEl.addEventListener("compositionend", () => {
    isComposingIME = false;
  });
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !isComposingIME && activeSuggestIndex < 0) {
      e.preventDefault();
      executeSearch();
    }
  });
});

function resetToHome() {
  locationInput.value = "";
  attributeInput.value = "";
  hideSuggestions();
  state.locationQuery = "";
  state.attrQuery = "";
  state.activeBounds = null;
  state.activeProfile = null;
  state.activeNarrowMeta = null;
  state.onlyFavorites = false;
  favFilterBtn.classList.remove("active");
  state.currentPage = 1;
  renderCurrentPage(true);
  if (!state.isGlobalStreaming) startGlobalAutoStream();
}

resetAllBtn.addEventListener("click", resetToHome);
document.getElementById("logo-home").addEventListener("click", (e) => {
  e.preventDefault();
  resetToHome();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

favFilterBtn.addEventListener("click", () => {
  state.onlyFavorites = !state.onlyFavorites;
  favFilterBtn.classList.toggle("active", state.onlyFavorites);
  state.currentPage = 1;
  renderCurrentPage(true);
});

themeToggleBtn.addEventListener("click", () => {
  state.darkMode = !state.darkMode;
  localStorage.setItem("wanderlust_theme", state.darkMode ? "dark" : "light");
  applyTheme();
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => {
  const len = state.currentPageItems.length;
  if (len > 0) openLightbox((state.currentLightboxIndex - 1 + len) % len);
});
document.getElementById("lightbox-next").addEventListener("click", () => {
  const len = state.currentPageItems.length;
  if (len > 0) openLightbox((state.currentLightboxIndex + 1) % len);
});
lightboxFavBtn.addEventListener("click", () => {
  const item = state.currentPageItems[state.currentLightboxIndex];
  if (item) toggleFavorite(item.id);
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    const len = state.currentPageItems.length;
    if (len > 0) openLightbox((state.currentLightboxIndex - 1 + len) % len);
  }
  if (e.key === "ArrowRight") {
    const len = state.currentPageItems.length;
    if (len > 0) openLightbox((state.currentLightboxIndex + 1) % len);
  }
});

// 起動
applyTheme();
favCountSpan.textContent = state.favorites.length;
initAIModel();
startGlobalAutoStream();