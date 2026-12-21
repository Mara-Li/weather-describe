import en from "./locales/en.json" with { type: "json" };
import fr from "./locales/fr.json" with { type: "json" };

export const resources = {
	fr: { translation: fr },
	en: { translation: en },
};

export type Language = "en" | "fr";
