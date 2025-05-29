export function validateJSONStructure(dataCards, langCards) {
  const dataKeys = Object.keys(dataCards);
  const langKeys = Object.keys(langCards);

  const missingInLang = dataKeys.filter(key => !langKeys.includes(key));
  const extraInLang = langKeys.filter(key => !dataKeys.includes(key));

  if (missingInLang.length || extraInLang.length) {
    console.warn("🛑 Card key mismatch detected:");
    if (missingInLang.length) {
      console.warn("→ Missing in lang:", missingInLang);
    }
    if (extraInLang.length) {
      console.warn("→ Extra in lang:", extraInLang);
    }
  } else {
    console.log("✅ Card structure validated – keys match!");
  }
}
