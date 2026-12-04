// =========================================
// 定数・風景カテゴリ基準・世界のシード座標
// =========================================
const ITEMS_PER_PAGE = 30;
const AUTO_SEARCH_DELAY_MS = 650;

// 誤爆しにくい厳選キーワード（単語境界マッチングで判定）
const BASE_CATEGORY_RULES = {
  "都市": [
    "city", "cities", "urban", "downtown", "skyscraper", "skyscrapers", "street", "streets",
    "avenue", "boulevard", "metropolis", "townscape", "cityscape", "plaza", "square",
    "station", "harbor", "harbour", "port", "pier", "skyline", "district", "neighborhood"
  ],
  "海・水辺": [
    "seashore", "seaside", "coast", "coastal", "coastline", "ocean", "sea", "beach", "beaches",
    "lake", "lakes", "lakeside", "river", "rivers", "riverside", "waterfall", "waterfalls",
    "lagoon", "bay", "island", "islands", "coral", "fjord", "strait", "canal", "pond", "harbor", "harbour"
  ],
  "山・自然": [
    "alp", "alps", "alpine", "mountain", "mountains", "mount", "valley", "valleys", "volcano",
    "peak", "peaks", "summit", "canyon", "gorge", "ridge", "cliff", "cliffs", "plateau",
    "highland", "highlands", "hill", "hills", "mountainous", "rock formation"
  ],
  "砂漠・荒野": [
    "desert", "deserts", "dune", "dunes", "sand dune", "arid", "mesa", "butte", "badlands",
    "steppe", "savanna", "oasis", "canyonlands", "wadi"
  ],
  "森林・緑地": [
    "forest", "forests", "woodland", "woods", "jungle", "rainforest", "tree", "trees",
    "park", "parks", "meadow", "grassland", "garden", "gardens", "grove", "foliage", "botanical"
  ],
  "雪・氷": [
    "snow", "snowy", "snowfall", "snow-covered", "ice", "icy", "glacier", "glaciers",
    "winter", "frost", "arctic", "antarctic", "tundra", "ski", "skiing", "frozen", "iceberg"
  ],
  "歴史・建築": [
    "castle", "castles", "palace", "palaces", "church", "churches", "cathedral", "temple", "temples",
    "shrine", "shrines", "mosque", "ruins", "monument", "fortress", "citadel", "monastery",
    "basilica", "pagoda", "historic", "historical", "heritage", "architecture", "bridge", "tower"
  ],
  "空・夜景": [
    "night", "nightscape", "nighttime", "sunset", "sunrise", "aurora", "northern lights",
    "starry", "stars", "milky way", "twilight", "dusk", "dawn", "illuminated", "illumination",
    "neon", "evening", "afterglow", "rainbow"
  ]
};

// 位置情報を持たない風景・景観・季節単語の英語展開補助
const SCENERY_SYNONYMS = {
  "夜景": ["night", "nightscape", "illuminated", "illumination", "city lights", "twilight", "dusk", "skyline", "evening"],
  "夕焼け": ["sunset", "dusk", "twilight", "afterglow", "evening", "horizon"],
  "朝焼け": ["sunrise", "dawn", "morning glow", "daybreak", "horizon"],
  "星空": ["starry", "stars", "milky way", "night sky", "astro", "constellation"],
  "オーロラ": ["aurora", "northern lights", "aurora borealis", "aurora australis"],
  "雲海": ["sea of clouds", "cloud sea", "clouds", "mist", "fog", "overcast"],
  "虹": ["rainbow", "double rainbow"],
  "桜": ["cherry blossom", "sakura", "blossom", "hanami", "spring"],
  "紅葉": ["autumn", "fall", "foliage", "maple", "ginkgo", "autumn leaves", "autumn colors"],
  "雪景色": ["snow", "snowy", "winter", "frost", "snowfall", "snow-covered"],
  "新緑": ["fresh green", "greenery", "foliage", "forest", "spring", "leaves"],
  "花畑": ["flower field", "flowers", "blossom", "garden", "tulip", "lavender", "sunflower", "meadow"],
  "滝": ["waterfall", "cascade", "falls"],
  "渓谷": ["valley", "gorge", "canyon", "ravine"],
  "海岸": ["coast", "seashore", "beach", "shoreline", "cliff", "bay"],
  "島": ["island", "islet", "archipelago"],
  "湖": ["lake", "lagoon", "pond", "lakeside", "reflection"],
  "川": ["river", "stream", "canal", "waterway", "riverside"],
  "山": ["mountain", "mount", "peak", "alp", "ridge", "summit", "highland"],
  "森": ["forest", "woodland", "woods", "grove", "trees"],
  "砂漠": ["desert", "dune", "sand dunes", "arid"],
  "街並み": ["street", "townscape", "cityscape", "old town", "alley", "district", "buildings"],
  "建物": ["building", "architecture", "castle", "palace", "church", "cathedral", "temple", "shrine", "tower", "museum", "historic"],
  "城": ["castle", "fortress", "citadel", "palace", "chateau"],
  "橋": ["bridge", "viaduct", "aqueduct", "suspension bridge"],
  "神社": ["shrine", "torii", "shinto", "sanctuary"],
  "寺": ["temple", "pagoda", "monastery", "buddhist"],
  "教会": ["church", "cathedral", "chapel", "basilica"],
  "灯台": ["lighthouse", "beacon"],
  "遺跡": ["ruins", "ancient", "archaeological", "monument", "historic"]
};

const SUGGEST_PLACE_HINTS = [
  { name: "東京", subLabel: "日本", rank: 100 },
  { name: "東京湾", subLabel: "日本", rank: 95 },
  { name: "東京大学", subLabel: "日本・東京", rank: 93 },
  { name: "東京タワー", subLabel: "日本・東京", rank: 92 },
  { name: "東京スカイツリー", subLabel: "日本・東京", rank: 91 },
  { name: "京都", subLabel: "日本", rank: 99 },
  { name: "大阪", subLabel: "日本", rank: 98 },
  { name: "北海道", subLabel: "日本", rank: 97 },
  { name: "沖縄", subLabel: "日本", rank: 96 },
  { name: "富士山", subLabel: "日本", rank: 97 },
  { name: "パリ", subLabel: "フランス", rank: 100 },
  { name: "フランス", subLabel: "ヨーロッパ", rank: 99 },
  { name: "イタリア", subLabel: "ヨーロッパ", rank: 98 },
  { name: "ローマ", subLabel: "イタリア", rank: 98 },
  { name: "ヴェネツィア", subLabel: "イタリア", rank: 96 },
  { name: "スイス", subLabel: "ヨーロッパ", rank: 98 },
  { name: "ロンドン", subLabel: "イギリス", rank: 100 },
  { name: "イギリス", subLabel: "ヨーロッパ", rank: 98 },
  { name: "ニューヨーク", subLabel: "アメリカ", rank: 100 },
  { name: "アメリカ", subLabel: "北米", rank: 99 },
  { name: "スペイン", subLabel: "ヨーロッパ", rank: 97 },
  { name: "バルセロナ", subLabel: "スペイン", rank: 97 },
  { name: "ドイツ", subLabel: "ヨーロッパ", rank: 97 },
  { name: "モロッコ", subLabel: "アフリカ", rank: 96 },
  { name: "マラケシュ", subLabel: "モロッコ", rank: 93 },
  { name: "シャウエン", subLabel: "モロッコ", rank: 92 },
  { name: "エジプト", subLabel: "アフリカ", rank: 96 },
  { name: "ギリシャ", subLabel: "ヨーロッパ", rank: 96 },
  { name: "サントリーニ", subLabel: "ギリシャ", rank: 95 },
  { name: "アイスランド", subLabel: "ヨーロッパ", rank: 96 },
  { name: "ノルウェー", subLabel: "ヨーロッパ", rank: 95 },
  { name: "トルコ", subLabel: "ユーラシア", rank: 95 },
  { name: "イスタンブール", subLabel: "トルコ", rank: 95 },
  { name: "韓国", subLabel: "アジア", rank: 97 },
  { name: "ソウル", subLabel: "韓国", rank: 97 },
  { name: "台湾", subLabel: "アジア", rank: 96 },
  { name: "台北", subLabel: "台湾", rank: 96 },
  { name: "タイ", subLabel: "アジア", rank: 95 },
  { name: "シンガポール", subLabel: "アジア", rank: 96 },
  { name: "オーストラリア", subLabel: "オセアニア", rank: 97 },
  { name: "ニュージーランド", subLabel: "オセアニア", rank: 96 },
  { name: "カナダ", subLabel: "北米", rank: 97 },
  { name: "ペルー", subLabel: "南米", rank: 94 },
  { name: "マチュピチュ", subLabel: "ペルー", rank: 95 },
  { name: "ブラジル", subLabel: "南米", rank: 95 }
];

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
// 単語境界・正規表現キャッシュヘルパー（誤爆防止）
// =========================================
const wordRegexCache = new Map();

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesStrictKeyword(textLower, keywordLower) {
  if (!textLower || !keywordLower) return false;
  if (/^[a-z0-9\s'-]+$/i.test(keywordLower)) {
    let rx = wordRegexCache.get(keywordLower);
    if (!rx) {
      rx = new RegExp(`\\b${escapeRegExp(keywordLower)}\\b`, "i");
      wordRegexCache.set(keywordLower, rx);
    }
    return rx.test(textLower);
  }
  return textLower.includes(keywordLower);
}

// =========================================
// 非英語タイトル判定＆双方向自動翻訳
// =========================================
const titleTranslationCache = new Map();
const queryToEnCache = new Map();
let titleTranslateQueue = [];
let isTranslatingTitles = false;

function needsJapaneseTranslation(title) {
  const trimmed = title.trim();
  if (!trimmed) return false;

  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(trimmed)) {
    return false;
  }

  if (/[^\u0000-\u007F]/.test(trimmed)) {
    const nonAsciiLetters = trimmed.match(/[^\u0000-\u007F]/g) || [];
    const hasNonLatinScript = nonAsciiLetters.some(ch => !/[\u00C0-\u024F\u2010-\u2027]/.test(ch));
    if (hasNonLatinScript) return true;

    if (/[àâäæçéèêëîïôœùûüÿñáíóú¿¡ßäöü]/i.test(trimmed)) {
      return true;
    }
  }

  const nonEnglishMarkers = /\b(le|la|les|des|du|une|sur|dans|avec|sans|pour|par|château|église|place|pont|gare|tour|rue|avenue|musée|palais|vue|depuis|vers|der|die|das|den|dem|und|mit|von|aus|für|auf|über|schloss|kirche|brücke|platz|straße|rathaus|bahnhof|el|los|las|del|con|por|para|sobre|iglesia|puente|plaza|calle|castillo|palacio|il|lo|gli|della|delle|degli|sul|sulla|piazza|ponte|chiesa|castello|palazzo|veduta)\b/i;
  if (nonEnglishMarkers.test(trimmed)) {
    return true;
  }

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
  } catch (e) {}
  return text;
}

async function translateQueryToEnglish(text) {
  const key = text.trim();
  if (!key) return "";
  if (queryToEnCache.has(key)) return queryToEnCache.get(key);

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(key)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Translate HTTP error");
    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map(seg => seg?.[0] || "").join("").trim()
      : "";

    if (translated) {
      queryToEnCache.set(key, translated);
      return translated;
    }
  } catch (e) {}
  return "";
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

  if (!lightbox.classList.contains("hidden")) {
    const currentItem = state.currentPageItems[state.currentLightboxIndex];
    if (currentItem && currentItem.id === photo.id) {
      lightboxTitle.textContent = photo.title;
    }
  }
}

// =========================================
// 風景単語の英語・関連語展開（軽量版）
// =========================================
const dynamicConceptCache = new Map();

async function resolveSceneryLexicon(rawQuery) {
  const clean = rawQuery.trim();
  const cacheKey = clean.toLowerCase();
  if (!clean) return { primaryEn: "", searchTerms: [], tokens: [] };
  if (dynamicConceptCache.has(cacheKey)) {
    return dynamicConceptCache.get(cacheKey);
  }

  const tokens = new Set([cacheKey]);
  const searchTerms = [];
  const subParts = clean.split(/[\s、,・]+/).filter(Boolean);
  subParts.forEach(p => tokens.add(p));

  for (const [catName, words] of Object.entries(BASE_CATEGORY_RULES)) {
    if (catName.toLowerCase().includes(cacheKey) || cacheKey.includes(catName.toLowerCase())) {
      words.forEach(w => {
        tokens.add(w);
        if (searchTerms.length < 4 && !searchTerms.includes(w)) {
          searchTerms.push(w);
        }
      });
    }
  }

  for (const [jpWord, enList] of Object.entries(SCENERY_SYNONYMS)) {
    if (jpWord === cacheKey || (cacheKey.length >= 2 && (jpWord.includes(cacheKey) || cacheKey.includes(jpWord)))) {
      enList.forEach(w => {
        tokens.add(w.toLowerCase());
        if (searchTerms.length < 4 && !searchTerms.includes(w.toLowerCase())) {
          searchTerms.push(w.toLowerCase());
        }
      });
    }
  }

  let primaryEn = /^[a-z0-9\s'-]+$/i.test(clean) ? cacheKey : (searchTerms[0] || "");
  if (!primaryEn) {
    const translated = await translateQueryToEnglish(clean);
    if (translated) {
      primaryEn = translated.toLowerCase().replace(/^the\s+/i, "").trim();
    }
  }

  if (primaryEn) {
    tokens.add(primaryEn);
    if (!searchTerms.includes(primaryEn)) {
      searchTerms.unshift(primaryEn);
    }
    primaryEn.split(/[\s,-]+/).forEach(w => {
      if (w.length >= 3 && !["the", "and", "for", "with", "of", "view"].includes(w)) {
        tokens.add(w);
      }
    });

    try {
      const res = await fetch(`https://api.datamuse.com/words?ml=${encodeURIComponent(primaryEn)}&max=12`);
      if (res.ok) {
        const list = await res.json();
        list.forEach(item => {
          const w = (item.word || "").toLowerCase().trim();
          if (w.length >= 3) tokens.add(w);
        });
      }
    } catch (e) {}
  }

  const result = {
    primaryEn,
    searchTerms: searchTerms.slice(0, 4),
    tokens: Array.from(tokens)
  };
  dynamicConceptCache.set(cacheKey, result);
  return result;
}

// =========================================
// OpenStreetMap Nominatim API 境界ポリゴン・場所自動取得
// =========================================
const nominatimPlaceCache = new Map();

function isPointInRing(lat, lon, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];

    const intersect = ((yi > lon) !== (yj > lon)) &&
      (lat < (xj - xi) * (lon - yi) / ((yj - yi) || 1e-12) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function normalizeGeoJSONToPolygons(geojson) {
  if (!geojson || !geojson.type || !geojson.coordinates) return [];
  const convertRing = (ring) => ring.map(coord => [Number(coord[1]), Number(coord[0])]);

  if (geojson.type === "Polygon") {
    return [geojson.coordinates.map(convertRing)];
  }
  if (geojson.type === "MultiPolygon") {
    return geojson.coordinates.map(poly => poly.map(convertRing));
  }
  return [];
}

function isPointInGeoPolygons(lat, lon, polygons) {
  if (!polygons || polygons.length === 0) return false;
  for (const poly of polygons) {
    const outerRing = poly[0];
    if (!outerRing || !isPointInRing(lat, lon, outerRing)) continue;

    let inHole = false;
    for (let h = 1; h < poly.length; h++) {
      if (isPointInRing(lat, lon, poly[h])) {
        inHole = true;
        break;
      }
    }
    if (!inHole) return true;
  }
  return false;
}

function isNarrowPlaceQuery(placeName, osmCategory = "", osmType = "", addressType = "") {
  const narrowSuffixes = /(湾|湖|島|岬|浜|海岸|港|駅|空港|橋|塔|城|寺|神社|宮|公園|園|山|岳|滝|渓谷|温泉|大学|学院|学園|学校|博物館|美術館|図書館|劇場|ホール|スタジアム|ドーム|市場|通り|町|村|区|台場|みなとみらい|bay|lake|island|cape|beach|harbor|port|station|airport|bridge|tower|castle|temple|shrine|park|mount|peak|falls|valley|university|college|museum|stadium|hall)$/i;
  const narrowTypes = ["bay", "water", "lake", "island", "islet", "cape", "beach", "harbour", "station", "aerodrome", "bridge", "tower", "castle", "park", "attraction", "monument", "peak", "suburb", "neighbourhood", "quarter", "university", "college", "school", "museum"];
  return (
    narrowSuffixes.test(placeName.trim()) ||
    narrowTypes.includes(osmType) ||
    narrowTypes.includes(addressType) ||
    ["natural", "waterway", "amenity", "tourism", "historic", "railway", "aeroway"].includes(osmCategory)
  );
}

async function resolvePlaceWithNominatim(placeName) {
  const cacheKey = placeName.trim().toLowerCase();
  if (nominatimPlaceCache.has(cacheKey)) {
    return nominatimPlaceCache.get(cacheKey);
  }

  if (SCENERY_SYNONYMS[placeName.trim()]) {
    return null;
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(placeName)}&format=jsonv2&polygon_geojson=1&polygon_threshold=0.001&namedetails=1&addressdetails=1&limit=8`;
    const res = await fetch(url, {
      headers: { "Accept-Language": "ja,en" }
    });
    if (!res.ok) throw new Error(`Nominatim HTTP ${res.status}`);
    const results = await res.json();

    if (Array.isArray(results) && results.length > 0) {
      const qLower = cacheKey;
      const ranked = [...results].sort((a, b) => {
        const majorCats = ["boundary", "place", "natural", "waterway", "amenity", "tourism", "historic", "landuse"];
        const aMajor = majorCats.includes(a.category) ? 0 : 1;
        const bMajor = majorCats.includes(b.category) ? 0 : 1;
        if (aMajor !== bMajor) return aMajor - bMajor;

        const aIsCountry = a.addresstype === "country" ? 0 : 1;
        const bIsCountry = b.addresstype === "country" ? 0 : 1;
        if (aIsCountry !== bIsCountry) return aIsCountry - bIsCountry;

        const aName = (a.name || "").toLowerCase();
        const bName = (b.name || "").toLowerCase();
        const aExact = aName === qLower ? 0 : 1;
        const bExact = bName === qLower ? 0 : 1;
        if (aExact !== bExact) return aExact - bExact;

        return (b.importance || 0) - (a.importance || 0);
      });

      const best = ranked[0];
      const centerLat = Number(best.lat);
      const centerLon = Number(best.lon);
      const bb = best.boundingbox;
      let south = bb ? Number(bb[0]) : centerLat - 0.15;
      let north = bb ? Number(bb[1]) : centerLat + 0.15;
      let west = bb ? Number(bb[2]) : centerLon - 0.15;
      let east = bb ? Number(bb[3]) : centerLon + 0.15;

      const polygons = normalizeGeoJSONToPolygons(best.geojson);
      const isCountry = best.addresstype === "country" || (best.category === "boundary" && Number(best.place_rank) <= 4);
      const isNarrow = !isCountry && isNarrowPlaceQuery(placeName, best.category, best.type, best.addresstype);

      if (Math.abs(north - south) < 0.008) {
        const pad = isNarrow ? 0.015 : 0.12;
        south = centerLat - pad;
        north = centerLat + pad;
      }
      if (Math.abs(east - west) < 0.008) {
        const pad = isNarrow ? 0.015 : 0.12;
        west = centerLon - pad;
        east = centerLon + pad;
      }

      const nd = best.namedetails || {};
      const enName = nd["name:en"] || nd["int_name"] || "";
      const aliasNames = Object.values(nd).filter(v => typeof v === "string" && v.trim().length >= 2);
      const displayName = nd["name:ja"] || best.name || placeName;

      const resolved = {
        displayName,
        enName,
        aliasNames,
        centerLat,
        centerLon,
        bounds: { south, north, west, east },
        polygons,
        isCountry,
        isNarrow,
        countryCode: best.address?.country_code || ""
      };
      nominatimPlaceCache.set(cacheKey, resolved);
      return resolved;
    }
  } catch (err) {}

  try {
    const geoRes = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(placeName)}&limit=8`);
    const geoData = await geoRes.json();
    if (geoData?.features?.length) {
      const f = geoData.features[0];
      const [centerLon, centerLat] = f.geometry.coordinates;
      const props = f.properties || {};
      const isCountry = props.osm_value === "country";
      const isNarrow = !isCountry && isNarrowPlaceQuery(placeName, props.osm_key || "", props.osm_value || "", "");
      let south, north, west, east;
      if (props.extent?.length === 4) {
        const [minLon, minLat, maxLon, maxLat] = props.extent;
        south = Math.min(minLat, maxLat);
        north = Math.max(minLat, maxLat);
        west = Math.min(minLon, maxLon);
        east = Math.max(minLon, maxLon);
      } else {
        const span = isNarrow ? 0.025 : 0.22;
        south = centerLat - span; north = centerLat + span;
        west = centerLon - span; east = centerLon + span;
      }
      return {
        displayName: props.name || placeName,
        enName: "",
        aliasNames: [],
        centerLat,
        centerLon,
        bounds: { south, north, west, east },
        polygons: [],
        isCountry,
        isNarrow,
        countryCode: (props.countrycode || "").toLowerCase()
      };
    }
  } catch (e) {}

  return null;
}

// =========================================
// 状態管理
// =========================================
const state = {
  allPhotos: [],
  seenIds: new Set(),
  locationQuery: "",
  locationTitleTokens: [],
  activePlaceMeta: null,
  activeRegionName: "世界中",
  attrQuery: "",
  dynamicAttrTokens: [],
  dynamicAttrSearchTerms: [],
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
let justFinishedComposition = false;
let autoSearchDebounceTimer = null;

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

// カード上およびライトボックス内の「属性タグ」「国名・地域名」がクリック可能であることを示すスタイルを注入
(function injectInteractiveBadgeStyles() {
  if (document.getElementById("interactive-badge-style")) return;
  const styleEl = document.createElement("style");
  styleEl.id = "interactive-badge-style";
  styleEl.textContent = `
    .photo-card .tag-badge,
    #lightbox-attrs .tag-badge {
      cursor: pointer;
      transition: transform 0.15s ease, background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
      user-select: none;
    }
    .photo-card .tag-badge:hover,
    #lightbox-attrs .tag-badge:hover {
      transform: translateY(-1px);
      background-color: var(--accent, #2563eb);
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }
    .photo-card .tag-badge:active,
    #lightbox-attrs .tag-badge:active {
      transform: translateY(0);
    }
    .clickable-place-part {
      cursor: pointer;
      border-radius: 4px;
      padding: 1px 3px;
      margin: 0 -2px;
      transition: color 0.15s ease, background-color 0.15s ease;
    }
    .clickable-place-part:hover {
      color: var(--accent, #2563eb);
      background-color: rgba(37, 99, 235, 0.1);
      text-decoration: underline;
    }
  `;
  document.head.appendChild(styleEl);
})();

// =========================================
// 入力完了時の自動検索スケジューラ
// =========================================
function cancelAutoSearch() {
  if (autoSearchDebounceTimer) {
    clearTimeout(autoSearchDebounceTimer);
    autoSearchDebounceTimer = null;
  }
}

function scheduleAutoSearch(delay = AUTO_SEARCH_DELAY_MS) {
  cancelAutoSearch();
  autoSearchDebounceTimer = setTimeout(() => {
    autoSearchDebounceTimer = null;
    if (isComposingIME) return;

    const newLoc = locationInput.value.trim();
    const newAttr = attributeInput.value.trim();
    if (newLoc === state.locationQuery && newAttr === state.attrQuery) return;

    executeSearch({ autoScroll: false, keepSuggestions: true });
  }, delay);
}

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
      cancelAutoSearch();
      locationInput.value = item.name;
      hideSuggestions();
      executeSearch({ autoScroll: true });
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
  const localMatches = SUGGEST_PLACE_HINTS.filter(p => p.name.toLowerCase().includes(qLower));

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
        const isMajorPlace = ["country", "state", "city", "town", "bay", "water", "island", "university"].includes(props.osm_value);
        return {
          name: name,
          subLabel: sub,
          rank: isMajorPlace ? 75 : 40
        };
      })
      .filter(Boolean);

    const merged = sortSuggestionsByLengthAndFame([...localMatches, ...apiItems], q).slice(0, 8);
    if (locationInput.value.trim() === q && document.activeElement === locationInput) {
      renderSuggestions(merged);
    }
  } catch (err) {}
}

locationInput.addEventListener("input", () => {
  clearTimeout(suggestDebounceTimer);
  const val = locationInput.value;
  if (val.trim() === "") {
    hideSuggestions();
  } else {
    suggestDebounceTimer = setTimeout(() => {
      updateLocationSuggestions(val);
    }, 120);
  }

  if (!isComposingIME) {
    scheduleAutoSearch();
  }
});

attributeInput.addEventListener("input", () => {
  if (!isComposingIME) {
    scheduleAutoSearch();
  }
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
  } else if (e.key === "Enter" && activeSuggestIndex >= 0 && !isComposingIME) {
    e.preventDefault();
    cancelAutoSearch();
    locationInput.value = currentSuggestions[activeSuggestIndex].name;
    hideSuggestions();
    executeSearch({ autoScroll: true });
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
// 高精度・重み付き風景AI分類＆再判定エンジン
// =========================================
async function initAIModel() {
  try {
    if (typeof mobilenet === "undefined") return;
    // alpha: 1.0 のフル精度モデルを使用して風景認識精度を向上
    aiModel = await mobilenet.load({ version: 2, alpha: 1.0 });
    processAIQueue();
    if (state.attrQuery) reevaluateAllPhotosForAttribute(state.attrQuery);
  } catch (err) {}
}

/**
 * タイトル（重み3）・詳細カテゴリ（重み2）・解説文（重み1）を単語境界付きで採点し、
 * 確からしい風景タグだけを信頼度順に返す（強制「山・自然」付与は廃止）
 */
function scoreMetadataAttributes(title, categories, description = "") {
  const tLower = (title || "").toLowerCase();
  const cLower = (categories || "").toLowerCase();
  const dLower = (description || "").toLowerCase();

  const scores = new Map();

  for (const [attr, keywords] of Object.entries(BASE_CATEGORY_RULES)) {
    let score = 0;
    for (const kw of keywords) {
      if (matchesStrictKeyword(tLower, kw)) score += 3;
      if (matchesStrictKeyword(cLower, kw)) score += 2;
      if (matchesStrictKeyword(dLower, kw)) score += 1;
    }
    if (score >= 2) {
      scores.set(attr, score);
    }
  }

  return scores;
}

function getSortedAttributesFromScores(scoresMap) {
  return Array.from(scoresMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(entry => entry[0]);
}

function getActiveSearchTokens(rawAttrQuery) {
  const kw = rawAttrQuery.trim().toLowerCase();
  if (!kw) return [];

  const tokens = new Set([kw]);
  (state.dynamicAttrTokens || []).forEach(t => {
    if (t && t.length >= 2) tokens.add(t.toLowerCase());
  });

  kw.split(/[\s、,・]+/).forEach(part => {
    if (part.length >= 2) tokens.add(part);
  });

  return Array.from(tokens);
}

async function classifyPhotoWithAI(photoObj, targetAttrQuery = "") {
  // ベーススコア（タイトル・カテゴリ・解説文）を保持
  const scoresMap = new Map(photoObj.tagScores || []);

  if (aiModel && !photoObj.aiAnalyzed) {
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = photoObj.thumbUrl;
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
      });
      const predictions = await aiModel.classify(img, 5);
      // 確信度（probability）が 18% 以上の信頼できる予測だけを採用し、ノイズ予測を切り捨てる
      const confidentPredictions = predictions.filter(p => (p.probability || 0) >= 0.18);
      photoObj.rawPredictions = confidentPredictions.map(p => p.className.toLowerCase());

      confidentPredictions.forEach(pred => {
        const label = pred.className.toLowerCase();
        const aiWeight = pred.probability >= 0.45 ? 4 : 3;

        for (const [attr, keywords] of Object.entries(BASE_CATEGORY_RULES)) {
          if (keywords.some(kw => matchesStrictKeyword(label, kw))) {
            scoresMap.set(attr, (scoresMap.get(attr) || 0) + aiWeight);
          }
        }
      });
      photoObj.aiAnalyzed = true;
    } catch (e) {
      photoObj.aiAnalyzed = true;
    }
  }

  photoObj.tagScores = scoresMap;
  const rankedAttrs = getSortedAttributesFromScores(scoresMap);

  if (targetAttrQuery) {
    const cleanAttrLabel = targetAttrQuery.trim();
    const expandedTokens = getActiveSearchTokens(cleanAttrLabel);
    const searchableCorpus = [
      photoObj.originalTitle,
      photoObj.title,
      photoObj.categories,
      photoObj.description || "",
      ...(photoObj.rawPredictions || []),
      ...rankedAttrs
    ].join(" ").toLowerCase();

    if (expandedTokens.some(token => matchesStrictKeyword(searchableCorpus, token))) {
      // 検索中キーワードに一致した場合は最優先で先頭に配置
      photoObj.attributes = [cleanAttrLabel, ...rankedAttrs.filter(a => a !== cleanAttrLabel)];
      return;
    }
  }

  photoObj.attributes = rankedAttrs;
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

  fetchProgress.textContent = `「${cleanQuery}」の風景キーワードを展開中...`;
  const lexicon = await resolveSceneryLexicon(cleanQuery);
  if (myAttrSession !== attrReevalSessionId) return;

  state.dynamicAttrTokens = lexicon.tokens;
  state.dynamicAttrSearchTerms = lexicon.searchTerms;

  const locationMatched = state.allPhotos.filter(p => matchesLocationOnly(p));
  const others = state.allPhotos.filter(p => !matchesLocationOnly(p));
  const candidates = [...locationMatched, ...others];

  if (candidates.length > 0) {
    fetchProgress.textContent = `「${cleanQuery}」の風景を再判定中...`;
    const batchSize = 6;
    for (let i = 0; i < candidates.length; i += batchSize) {
      if (myAttrSession !== attrReevalSessionId) return;
      const batch = candidates.slice(i, i + batchSize);
      await Promise.all(batch.map(p => classifyPhotoWithAI(p, cleanQuery)));
      renderCurrentPage(false);
      await new Promise(r => setTimeout(r, 15));
    }
  }

  if (lexicon.searchTerms.length > 0 && myAttrSession === attrReevalSessionId) {
    fetchProgress.textContent = `「${cleanQuery}」の風景写真を収集中...`;
    if (state.locationQuery && state.activePlaceMeta) {
      const placeEn = state.activePlaceMeta.enName || state.locationTitleTokens.find(t => /^[a-z\s'-]+$/i.test(t)) || "";
      if (placeEn) {
        await Promise.all(
          lexicon.searchTerms.slice(0, 2).map(term =>
            fetchByTitleKeyword(
              `${placeEn} ${term}`,
              state.activeRegionName,
              { lat: state.activePlaceMeta.centerLat, lon: state.activePlaceMeta.centerLon },
              state.activePlaceMeta,
              true
            )
          )
        );
      }
    } else if (!state.locationQuery) {
      await fetchSceneryPhotosFromCommons(lexicon, cleanQuery);
    }
  }

  if (myAttrSession === attrReevalSessionId) {
    isReevaluatingAttr = false;
    fetchProgress.textContent = "";
    renderCurrentPage(false);
  }
}

// =========================================
// データ取得（座標検索 ＋ 位置情報なし風景検索 ＋ 詳細メタデータ取得）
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

function stripHtmlTags(rawHtml) {
  if (!rawHtml) return "";
  return String(rawHtml).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function parseWikimediaPages(pages, defaultRegionLabel, placeMeta = null, fallbackCoord = null, allowNoCoord = false) {
  let addedCount = 0;

  pages.forEach(page => {
    if (state.seenIds.has(page.pageid)) return;
    const info = page.imageinfo?.[0];
    const coord = page.coordinates?.[0];

    if (!info) return;
    if (!coord && !fallbackCoord && !allowNoCoord) return;

    const displayUrl = info.thumburl || info.url;
    const fullUrl = info.url || info.thumburl;
    if (!displayUrl) return;
    if (/\.(svg|pdf|ogg|webm|mp4|djvu|tif|tiff)$/i.test(fullUrl)) return;

    const hasExactCoord = Boolean(coord);
    const lat = coord ? Number(coord.lat) : (fallbackCoord ? Number(fallbackCoord.lat) : null);
    const lon = coord ? Number(coord.lon) : (fallbackCoord ? Number(fallbackCoord.lon) : null);
    const cleanTitle = page.title.replace(/^File:/, "").replace(/\.[^/.]+$/, "");
    const catNames = (page.categories || []).map(c => c.title.replace(/^Category:/, "")).join(" ");

    const ext = info.extmetadata || {};
    const descriptionText = stripHtmlTags(
      `${ext.ObjectName?.value || ""} ${ext.ImageDescription?.value || ""} ${ext.Categories?.value || ""}`
    );

    const metaLower = `${cleanTitle} ${catNames} ${descriptionText}`.toLowerCase();

    if (placeMeta?.polygons?.length > 0 && hasExactCoord) {
      const insidePoly = isPointInGeoPolygons(lat, lon, placeMeta.polygons);
      const titleMatch = (placeMeta.keywords || []).some(kw => matchesStrictKeyword(metaLower, kw));
      if (placeMeta.isCountry ? !insidePoly : (!insidePoly && !titleMatch)) {
        return;
      }
    }

    state.seenIds.add(page.pageid);

    const tagScores = scoreMetadataAttributes(cleanTitle, catNames, descriptionText);
    const initialAttrs = getSortedAttributesFromScores(tagScores);

    const photoObj = {
      id: page.pageid,
      fileName: page.title,
      originalTitle: cleanTitle,
      title: cleanTitle,
      categories: catNames,
      description: descriptionText,
      regionTag: defaultRegionLabel,
      lat: lat,
      lon: lon,
      hasExactCoord: hasExactCoord,
      thumbUrl: displayUrl,
      fullUrl: fullUrl,
      tagScores: tagScores,
      attributes: initialAttrs,
      rawPredictions: [],
      aiAnalyzed: false
    };

    if (state.attrQuery) {
      const cleanAttr = state.attrQuery.trim();
      const expanded = getActiveSearchTokens(cleanAttr);
      if (expanded.some(t => matchesStrictKeyword(metaLower, t))) {
        photoObj.attributes = [cleanAttr, ...photoObj.attributes.filter(a => a !== cleanAttr)];
      }
    }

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

async function fetchChunkAtCoord(lat, lon, regionLabel, placeMeta = null, radiusMeters = 10000) {
  if (placeMeta?.polygons?.length > 0 && !isPointInGeoPolygons(lat, lon, placeMeta.polygons)) {
    return 0;
  }

  const clampedRadius = Math.max(1000, Math.min(10000, Math.round(radiusMeters)));
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${lat}|${lon}&ggsradius=${clampedRadius}&ggslimit=50&ggsnamespace=6&prop=imageinfo|coordinates|categories&iiprop=url|extmetadata&iiextmetadatafilter=ImageDescription|ObjectName|Categories&iiurlwidth=600&cllimit=30&format=json&origin=*`;
  const data = await safeFetchWikimedia(apiUrl);
  const pages = data.query?.pages ? Object.values(data.query.pages) : [];
  return parseWikimediaPages(pages, regionLabel, placeMeta, null, false);
}

async function fetchByTitleKeyword(keyword, regionLabel, fallbackCoord, placeMeta = null, allowNoCoord = true) {
  const q = keyword.trim();
  if (!q) return 0;

  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=40&prop=imageinfo|coordinates|categories&iiprop=url|extmetadata&iiextmetadatafilter=ImageDescription|ObjectName|Categories&iiurlwidth=600&cllimit=30&format=json&origin=*`;
  const data = await safeFetchWikimedia(apiUrl);
  const pages = data.query?.pages ? Object.values(data.query.pages) : [];
  return parseWikimediaPages(pages, regionLabel, placeMeta, fallbackCoord, allowNoCoord);
}

async function fetchSceneryPhotosFromCommons(lexicon, jpLabel) {
  const terms = lexicon.searchTerms.length > 0 ? lexicon.searchTerms : [lexicon.primaryEn];
  if (!terms[0]) return;

  const regionLabel = `世界中の「${jpLabel}」`;
  const queries = terms.slice(0, 3).map(t => `${t} filetype:bitmap`);

  await Promise.all(
    queries.map(async (q) => {
      const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=40&prop=imageinfo|coordinates|categories&iiprop=url|extmetadata&iiextmetadatafilter=ImageDescription|ObjectName|Categories&iiurlwidth=600&cllimit=30&format=json&origin=*`;
      const data = await safeFetchWikimedia(apiUrl);
      const pages = data.query?.pages ? Object.values(data.query.pages) : [];
      return parseWikimediaPages(pages, regionLabel, null, null, true);
    })
  );
}

// =========================================
// ストリーミング収集＆エリア探索（Nominatim自動ポリゴン取得）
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

async function buildLocationTitleTokens(placeName, placeMeta) {
  const tokens = new Set();
  const addToken = (t) => {
    const clean = (t || "").trim().toLowerCase();
    if (clean.length >= 2) tokens.add(clean);
  };

  addToken(placeName);
  if (placeMeta) {
    addToken(placeMeta.displayName);
    addToken(placeMeta.enName);
    if (placeMeta.enName) {
      addToken(placeMeta.enName.replace(/^the\s+/i, ""));
    }
    (placeMeta.aliasNames || []).slice(0, 6).forEach(addToken);
  }

  if (!placeMeta?.enName) {
    const enTranslated = await translateQueryToEnglish(placeName);
    if (enTranslated) {
      addToken(enTranslated);
      addToken(enTranslated.replace(/^the\s+/i, ""));
    }
  }

  return Array.from(tokens);
}

async function crawlSpecificLocation(placeName) {
  stopGlobalAutoStream();
  const mySession = ++searchSessionId;

  streamBadge.textContent = `「${placeName}」を表示中`;
  fetchProgress.textContent = `「${placeName}」の情報を取得中...`;

  try {
    const placeMeta = await resolvePlaceWithNominatim(placeName);
    if (mySession !== searchSessionId) return;

    const titleTokens = await buildLocationTitleTokens(placeName, placeMeta);
    if (mySession !== searchSessionId) return;

    if (!placeMeta) {
      state.locationTitleTokens = titleTokens;
      state.activePlaceMeta = null;
      state.activeRegionName = placeName;
      updateAreaHeading();
      renderCurrentPage(true);

      const enTerm = titleTokens.find(t => /^[a-z0-9\s'-]+$/i.test(t)) || placeName;
      fetchProgress.textContent = `「${placeName}」の風景写真を検索中...`;
      await Promise.all([
        fetchByTitleKeyword(placeName, placeName, null, null, true),
        fetchByTitleKeyword(`${enTerm} filetype:bitmap`, placeName, null, null, true)
      ]);
      fetchProgress.textContent = "";
      streamBadge.textContent = placeName;
      return;
    }

    const centerLat = placeMeta.centerLat;
    const centerLon = placeMeta.centerLon;
    const bounds = placeMeta.bounds;
    const displayName = placeMeta.displayName;
    const isNarrow = placeMeta.isNarrow;
    const isCountry = placeMeta.isCountry;

    state.locationTitleTokens = titleTokens;
    state.activePlaceMeta = { ...placeMeta, keywords: titleTokens };
    state.activeRegionName = displayName;

    updateAreaHeading();
    renderCurrentPage(true);

    const searchRadiusMeters = isNarrow ? 2500 : 10000;
    const fallbackCoord = { lat: centerLat, lon: centerLon };

    const enPrimary = placeMeta.enName || titleTokens.find(t => /^[a-z\s'-]+$/i.test(t)) || "";
    const titleSearchQueries = isCountry && enPrimary
      ? [enPrimary]
      : Array.from(new Set([placeName, ...(enPrimary ? [enPrimary] : [])]));

    if (state.attrQuery && enPrimary) {
      const lexicon = await resolveSceneryLexicon(state.attrQuery);
      state.dynamicAttrTokens = lexicon.tokens;
      state.dynamicAttrSearchTerms = lexicon.searchTerms;
      lexicon.searchTerms.slice(0, 2).forEach(term => {
        titleSearchQueries.push(`${enPrimary} ${term}`);
      });
    }

    fetchProgress.textContent = `「${displayName}」の風景を読み込み中...`;

    await Promise.all([
      fetchChunkAtCoord(centerLat, centerLon, displayName, state.activePlaceMeta, searchRadiusMeters),
      ...titleSearchQueries.map(q => fetchByTitleKeyword(q, displayName, fallbackCoord, state.activePlaceMeta, true))
    ]);
    if (mySession !== searchSessionId) return;

    const { south, north, west, east } = bounds;
    const latSpan = Math.abs(north - south);
    const lonSpan = Math.abs(east - west);
    const steps = (latSpan > 2 || lonSpan > 2) ? 6 : (isNarrow ? 2 : 3);

    const validPoints = [];
    for (let i = 0; i < steps; i++) {
      for (let j = 0; j < steps; j++) {
        const ptLat = south + (latSpan * (i + 0.5)) / steps;
        const ptLon = west + (lonSpan * (j + 0.5)) / steps;

        if (placeMeta.polygons?.length > 0 && !isPointInGeoPolygons(ptLat, ptLon, placeMeta.polygons)) {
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
      await fetchChunkAtCoord(pt.lat, pt.lon, displayName, state.activePlaceMeta, searchRadiusMeters);
    }

    fetchProgress.textContent = "";
    streamBadge.textContent = `${displayName}`;
  } catch (err) {
    fetchProgress.textContent = "読み込み中に問題が発生しました";
  }
}

// =========================================
// Nominatim 境界ポリゴン ＋ 風景キーワード照合フィルタリング
// =========================================
function matchesPhotoTitleWithLocation(photo) {
  const tokens = state.locationTitleTokens;
  if (!tokens || tokens.length === 0) return false;

  const titleCorpus = `${photo.originalTitle} ${photo.title} ${photo.categories} ${photo.description || ""}`.toLowerCase();
  return tokens.some(tok => matchesStrictKeyword(titleCorpus, tok));
}

function matchesLocationOnly(photo) {
  const locKw = state.locationQuery.trim().toLowerCase();
  if (!locKw) return true;

  const meta = state.activePlaceMeta;
  const titleDirectMatch = matchesPhotoTitleWithLocation(photo);

  if (meta) {
    if (meta.polygons && meta.polygons.length > 0) {
      if (photo.hasExactCoord && photo.lat !== null && photo.lon !== null) {
        const insidePoly = isPointInGeoPolygons(photo.lat, photo.lon, meta.polygons);
        return meta.isCountry ? insidePoly : (insidePoly || titleDirectMatch);
      }
      return titleDirectMatch;
    }

    if (titleDirectMatch) return true;
    if (photo.lat === null || photo.lon === null) return false;

    const { south, north, west, east } = meta.bounds;
    const inBox =
      photo.lat >= south && photo.lat <= north &&
      photo.lon >= west && photo.lon <= east;
    if (!inBox) return false;

    if (meta.isNarrow) {
      const metaLower = `${photo.originalTitle} ${photo.title} ${photo.categories} ${photo.regionTag}`.toLowerCase();
      const hasKeyword = (meta.keywords || []).some(kw => matchesStrictKeyword(metaLower, kw));
      const distDeg = Math.hypot(photo.lat - meta.centerLat, photo.lon - meta.centerLon);
      if (!hasKeyword && distDeg > 0.025) {
        return false;
      }
    }
    return true;
  }

  return (
    titleDirectMatch ||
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

  const expanded = getActiveSearchTokens(attrKw);
  const corpus = [
    ...photo.attributes,
    ...(photo.rawPredictions || []),
    photo.originalTitle,
    photo.title,
    photo.categories,
    photo.description || ""
  ].join(" ").toLowerCase();

  return expanded.some(token => matchesStrictKeyword(corpus, token));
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

// =========================================
// クリック可能な「国名・地域名」「属性タグ」描画ヘルパー
// =========================================
function searchByLocationTag(placeLabel) {
  const cleanPlace = (placeLabel || "").trim();
  if (!cleanPlace || cleanPlace === "世界中" || cleanPlace.startsWith("世界中の「")) return;

  cancelAutoSearch();
  if (!lightbox.classList.contains("hidden")) {
    closeLightbox();
  }
  state.onlyFavorites = false;
  favFilterBtn.classList.remove("active");

  locationInput.value = cleanPlace;
  executeSearch({ autoScroll: true });
}

function searchByAttributeTag(tagLabel) {
  const cleanTag = (tagLabel || "").trim();
  if (!cleanTag) return;

  cancelAutoSearch();
  if (!lightbox.classList.contains("hidden")) {
    closeLightbox();
  }
  state.onlyFavorites = false;
  favFilterBtn.classList.remove("active");

  attributeInput.value = cleanTag;
  executeSearch({ autoScroll: true });
}

function renderClickableLocation(container, regionTag, includePin = true) {
  container.innerHTML = "";
  const label = (regionTag || "").trim();

  if (includePin) {
    container.appendChild(document.createTextNode("📍 "));
  }

  if (!label || label === "世界中" || label.startsWith("世界中の「")) {
    container.appendChild(document.createTextNode(label));
    return;
  }

  const parts = label.split("・").map(p => p.trim()).filter(Boolean);
  parts.forEach((part, idx) => {
    if (idx > 0) {
      container.appendChild(document.createTextNode("・"));
    }
    const span = document.createElement("span");
    span.className = "clickable-place-part";
    span.textContent = part;
    span.setAttribute("role", "button");
    span.setAttribute("tabindex", "0");
    span.title = `「${part}」の風景を検索`;

    span.addEventListener("click", (e) => {
      e.stopPropagation();
      searchByLocationTag(part);
    });
    span.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        searchByLocationTag(part);
      }
    });

    container.appendChild(span);
  });
}

function renderAttributeTagBadges(container, attributes, maxCount = 3) {
  const list = maxCount ? (attributes || []).slice(0, maxCount) : (attributes || []);
  const sig = list.join("|");
  if (container.dataset.tagsSignature === sig) return;
  container.dataset.tagsSignature = sig;

  container.innerHTML = "";
  list.forEach(attr => {
    const tagEl = document.createElement("span");
    tagEl.className = "tag-badge";
    tagEl.textContent = attr;
    tagEl.setAttribute("role", "button");
    tagEl.setAttribute("tabindex", "0");
    tagEl.title = `「${attr}」の風景を検索`;

    tagEl.addEventListener("click", (e) => {
      e.stopPropagation();
      searchByAttributeTag(attr);
    });
    tagEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        searchByAttributeTag(attr);
      }
    });

    container.appendChild(tagEl);
  });
}

function createPhotoCardElement(photo) {
  const isFav = state.favorites.includes(photo.id);

  const card = document.createElement("article");
  card.className = "photo-card";
  card.dataset.id = photo.id;
  card.innerHTML = `
    <div class="card-image-wrap">
      <img src="${photo.thumbUrl}" alt="${photo.title}" loading="lazy">
      <button class="card-fav-btn ${isFav ? "active" : ""}" aria-label="お気に入り">♥</button>
    </div>
    <div class="card-body">
      <div class="card-location"></div>
      <h3 class="card-title">${photo.title}</h3>
      <div class="card-tags"></div>
    </div>
  `;

  const locEl = card.querySelector(".card-location");
  renderClickableLocation(locEl, photo.regionTag, true);

  const tagsEl = card.querySelector(".card-tags");
  renderAttributeTagBadges(tagsEl, photo.attributes, 3);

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
      renderAttributeTagBadges(container, photo.attributes, 3);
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
  renderClickableLocation(lightboxCoords, item.regionTag, true);
  lightboxTitle.textContent = item.title;
  renderClickableLocation(lightboxRegion, item.regionTag, false);

  if (item.hasExactCoord && item.lat !== null && item.lon !== null) {
    lightboxExactCoord.textContent = `${item.lat.toFixed(4)}°, ${item.lon.toFixed(4)}°`;
    lightboxGmap.href = `https://www.google.com/maps?q=${item.lat},${item.lon}`;
    lightboxGmap.textContent = "Google マップで場所を見る ↗";
  } else {
    lightboxExactCoord.textContent = "ジオタグなし（アーカイブ写真）";
    lightboxGmap.href = `https://commons.wikimedia.org/wiki/${encodeURIComponent(item.fileName || ("File:" + item.originalTitle))}`;
    lightboxGmap.textContent = "Wikimedia Commons で詳細を見る ↗";
  }

  renderAttributeTagBadges(lightboxAttrs, item.attributes, 4);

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

async function executeSearch(options = {}) {
  const { autoScroll = true, keepSuggestions = false } = options;

  cancelAutoSearch();
  if (!keepSuggestions || document.activeElement !== locationInput) {
    hideSuggestions();
  }

  const newLoc = locationInput.value.trim();
  const newAttr = attributeInput.value.trim();
  const locationChanged = newLoc !== state.locationQuery;
  const attrChanged = newAttr !== state.attrQuery;

  state.locationQuery = newLoc;
  state.attrQuery = newAttr;
  state.currentPage = 1;

  if (newAttr === "") {
    state.dynamicAttrTokens = [];
    state.dynamicAttrSearchTerms = [];
  }

  if (autoScroll) {
    document.getElementById("gallery-section").scrollIntoView({ behavior: "smooth" });
  }

  if (newAttr !== "" && (attrChanged || locationChanged)) {
    reevaluateAllPhotosForAttribute(newAttr);
  }

  if (locationChanged) {
    state.activePlaceMeta = null;
    state.locationTitleTokens = [];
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
  executeSearch({ autoScroll: true });
});

[locationInput, attributeInput].forEach(inputEl => {
  inputEl.addEventListener("compositionstart", () => {
    isComposingIME = true;
    cancelAutoSearch();
  });
  inputEl.addEventListener("compositionend", () => {
    isComposingIME = false;
    justFinishedComposition = true;
    setTimeout(() => {
      justFinishedComposition = false;
    }, 60);
    scheduleAutoSearch();
  });
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !isComposingIME && !e.isComposing && !justFinishedComposition && activeSuggestIndex < 0) {
      e.preventDefault();
      executeSearch({ autoScroll: true });
    }
  });
});

function resetToHome() {
  cancelAutoSearch();
  locationInput.value = "";
  attributeInput.value = "";
  hideSuggestions();
  state.locationQuery = "";
  state.attrQuery = "";
  state.dynamicAttrTokens = [];
  state.dynamicAttrSearchTerms = [];
  state.activePlaceMeta = null;
  state.locationTitleTokens = [];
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

// =========================================
// Google Analytics アクセス解析の注意書き（画面右下）
// =========================================
(function initAnalyticsNotice() {
  if (document.getElementById("ga-privacy-notice")) return;

  const style = document.createElement("style");
  style.textContent = `
    #ga-privacy-notice {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 900;
      max-width: 340px;
      padding: 7px 11px;
      border-radius: 8px;
      font-size: 11px;
      line-height: 1.45;
      color: rgba(30, 41, 59, 0.82);
      background: rgba(255, 255, 255, 0.82);
      border: 1px solid rgba(148, 163, 184, 0.35);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
      display: flex;
      align-items: center;
      gap: 8px;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    [data-theme="dark"] #ga-privacy-notice {
      color: rgba(226, 232, 240, 0.82);
      background: rgba(15, 23, 42, 0.8);
      border-color: rgba(148, 163, 184, 0.22);
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    }
    #ga-privacy-notice a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 2px;
      white-space: nowrap;
      opacity: 0.9;
    }
    #ga-privacy-notice a:hover {
      opacity: 1;
    }
    #ga-privacy-close {
      background: none;
      border: none;
      color: inherit;
      opacity: 0.55;
      cursor: pointer;
      font-size: 13px;
      line-height: 1;
      padding: 2px 4px;
      flex-shrink: 0;
    }
    #ga-privacy-close:hover {
      opacity: 1;
    }
    #ga-privacy-notice.minimized {
      padding: 4px 9px;
      opacity: 0.72;
      cursor: pointer;
    }
    #ga-privacy-notice.minimized:hover {
      opacity: 1;
    }
    @media (max-width: 600px) {
      #ga-privacy-notice {
        right: 10px;
        bottom: 10px;
        max-width: calc(100vw - 20px);
        font-size: 10px;
      }
    }
  `;
  document.head.appendChild(style);

  const box = document.createElement("aside");
  box.id = "ga-privacy-notice";
  box.setAttribute("aria-label", "アクセス解析に関するお知らせ");

  const renderExpanded = () => {
    box.classList.remove("minimized");
    box.innerHTML = `
      <span>
        当サイトではアクセス解析のため Google アナリティクス（Cookie）を使用しています。個人は特定されません。
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">詳細 ↗</a>
      </span>
      <button id="ga-privacy-close" type="button" aria-label="注意書きを折りたたむ" title="小さくする">×</button>
    `;
    box.querySelector("#ga-privacy-close").addEventListener("click", (e) => {
      e.stopPropagation();
      sessionStorage.setItem("ga_notice_minimized", "1");
      renderMinimized();
    });
  };

  const renderMinimized = () => {
    box.classList.add("minimized");
    box.innerHTML = `<span>アクセス解析について</span>`;
  };

  box.addEventListener("click", () => {
    if (box.classList.contains("minimized")) {
      sessionStorage.removeItem("ga_notice_minimized");
      renderExpanded();
    }
  });

  if (sessionStorage.getItem("ga_notice_minimized") === "1") {
    renderMinimized();
  } else {
    renderExpanded();
  }

  document.body.appendChild(box);
})();