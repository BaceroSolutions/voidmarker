import type { Lang } from "./landing";

// Strings shared by every page: navigation controls and the footer.
export const common = {
	en: {
		htmlLang: "en",
		ogLocale: "en_US",
		home: "/",
		navToggle: "Toggle navigation",
		themeToggle: "Toggle theme",
		langSwitch: "Change language",
		companyHome: "Bacero Solutions home",
		madeIn: "Made in Moldova",
		social: "Bacero Solutions on social media",
		trademark:
			"Autodesk and Revit are registered trademarks or trademarks of Autodesk, Inc., in the USA and other countries.",
	},
	ro: {
		htmlLang: "ro",
		ogLocale: "ro_RO",
		home: "/ro/",
		navToggle: "Deschide meniul",
		themeToggle: "Schimbă tema",
		langSwitch: "Schimbă limba",
		companyHome: "Bacero Solutions – Acasă",
		madeIn: "Creat în Moldova",
		social: "Bacero Solutions pe rețelele sociale",
		trademark:
			"Autodesk și Revit sunt mărci înregistrate sau mărci comerciale ale Autodesk, Inc., în SUA și în alte țări.",
	},
} satisfies Record<Lang, unknown>;
