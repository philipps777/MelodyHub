import { baseStrings } from "../i18n/translations";

const DEEPL_URL = "https://api-free.deepl.com/v2/translate";
const API_KEY = import.meta.env.VITE_DEEPL_API_KEY;
const STORAGE_PREFIX = "melodyhub-i18n-";

function toDeepLLang(uiLang) {
  if (uiLang === "ua") return "UK";
  if (uiLang === "en") return "EN";
  return "RU";
}

export async function getUiStrings(language) {
  if (language === "ru") {
    return baseStrings;
  }

  const cacheKey = `${STORAGE_PREFIX}${language}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && Object.keys(baseStrings).every((k) => parsed[k])) {
        return parsed;
      }
    }
  } catch {
    // игнорируем битый кэш
  }

  if (!API_KEY) {
    return baseStrings;
  }

  const keys = Object.keys(baseStrings);
  const values = Object.values(baseStrings);

  const body = new URLSearchParams();
  body.set("source_lang", "RU");
  body.set("target_lang", toDeepLLang(language));
  values.forEach((text) => body.append("text", text));

  const response = await fetch(DEEPL_URL, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${API_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`DeepL HTTP ${response.status}`);
  }

  const data = await response.json();
  const translatedList = data.translations || [];

  const result = {};
  keys.forEach((key, index) => {
    result[key] = translatedList[index]?.text || baseStrings[key];
  });

  try {
    localStorage.setItem(cacheKey, JSON.stringify(result));
  } catch {
    // игнорируем переполнение localStorage
  }

  return result;
}