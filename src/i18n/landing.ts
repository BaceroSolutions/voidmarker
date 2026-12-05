export type Lang = "en" | "ro";

export const languages: Record<Lang, string> = {
	en: "English",
	ro: "Română",
};

// Strings may contain inline HTML (rendered with set:html).
export const landing = {
	en: {
		htmlLang: "en",
		ogLocale: "en_US",
		metaTitle: "MEPOpeningMarker — Automate Void Openings in Revit",
		metaDescription:
			"MEPOpeningMarker automatically detects MEP-wall intersections and places void openings in Revit. Save hours on every BIM project.",
		metaKeywords:
			"Revit plugin, MEP, BIM, void openings, automatic detection, pipe intersections, duct intersections, cable tray, wall openings",
		ogDescription:
			"Stop marking voids manually. MEPOpeningMarker detects MEP-wall intersections and places openings automatically.",
		twitterDescription:
			"Stop marking voids manually. Automate MEP void openings in Revit.",
		navHome: "MEPOpeningMarker Home",
		navToggle: "Toggle navigation",
		themeToggle: "Toggle theme",
		langSwitch: "Change language",
		navFeatures: "Features",
		navHow: "How It Works",
		navPricing: "Pricing",
		buy: "Buy",
		heroBadge: "Revit Plugin for BIM/MEP",
		heroTitle: 'Automate void openings<br />in <span class="highlight">Revit</span>',
		heroSub:
			"Save hours, not minutes. MEPOpeningMarker detects intersections between MEP elements and walls or structural frames, and places void openings automatically &mdash; including across linked documents.",
		heroSecondary: "See How It Works",
		proofOneClick: "One-click execution",
		freeTrial: "30-day free trial",
		problemLabel: "The Problem",
		problemTitle: "Void marking shouldn't take hours",
		problemDesc:
			"MEP engineers spend countless hours on a task that should be automatic. We built a better way.",
		withoutTitle: "Without MEPOpeningMarker",
		withoutDesc: "Manual void marking is the bottleneck every MEP team knows too well.",
		withoutItems: [
			"Hours spent manually identifying intersections",
			"Missed openings leading to costly on-site rework",
			"Inconsistent void sizes across the project",
			"Tedious coordination between disciplines",
		],
		withTitle: "With MEPOpeningMarker",
		withDesc:
			"Automatic detection of every MEP intersection with walls and structural frames &mdash; in active and linked documents.",
		withItems: [
			"All intersections detected in seconds",
			"Zero missed openings, zero rework",
			"Consistent, rule-based void sizing with configurable offsets",
			"One-click execution for the entire project",
		],
		featuresLabel: "Features",
		featuresTitle: "Everything you need to automate voids",
		featuresDesc: "Built specifically for MEP professionals who value precision and efficiency.",
		features: [
			{
				title: "Smart Intersection Detection",
				desc: "Automatically detects pipes, ducts, and cable trays intersecting with walls and structural frames using solid boolean operations.",
			},
			{
				title: "Rectangular &amp; Round Voids",
				desc: "Choose between rectangular and round void shapes. Configure offsets, approximation steps, and discipline labels to match your project standards.",
			},
			{
				title: "Linked Document Support",
				desc: "Detects intersections across both the active document and all linked Revit models. No need to bind links first.",
			},
			{
				title: "Revit 2023 &ndash; 2027",
				desc: "Seamless integration with your BIM workflow.",
			},
			{
				title: "One-Click Execution",
				desc: "Select your elements, click execute. Voids are placed instantly with correct sizing and positioning. It's that simple.",
			},
			{
				title: "Combine Voids",
				desc: "Merge two or more overlapping void markings into a single, correctly sized opening with one click.",
			},
		],
		howLabel: "How It Works",
		howTitle: "Three steps. That's it.",
		howDesc: "From selection to placed voids in under a minute.",
		steps: [
			{
				title: "Select MEP Elements",
				desc: "Pick the pipes, ducts, or cable trays you want to process &mdash; or select the entire model.",
			},
			{
				title: "Click Execute",
				desc: "Hit the button. MEPOpeningMarker scans for every wall intersection automatically.",
			},
			{
				title: "Voids Are Placed",
				desc: "Correctly sized and positioned void openings appear in your model instantly.",
			},
		],
		pricingLabel: "Pricing",
		pricingTitle: "Simple, transparent pricing",
		pricingDesc: "One plan. Everything included. No hidden fees.",
		pricingSub: "Per Year per user",
		pricingFeatures: [
			"Unlimited projects",
			"Pipes, ducts &amp; cable trays",
			"Linked document support",
			"Revit 2023 &ndash; 2027 compatibility",
			"Combine voids feature",
			"Priority email support",
			"Free updates included",
		],
		madeIn: "Made in Moldova",
		trademark: "Autodesk and Revit are registered trademarks or trademarks of Autodesk, Inc., in the USA and other countries.",
	},
	ro: {
		htmlLang: "ro",
		ogLocale: "ro_RO",
		metaTitle: "MEPOpeningMarker — Automatizează golurile de trecere în Revit",
		metaDescription:
			"MEPOpeningMarker detectează automat intersecțiile dintre instalațiile MEP și pereți și plasează golurile de trecere în Revit. Economisește ore întregi la fiecare proiect BIM.",
		metaKeywords:
			"plugin Revit, MEP, BIM, goluri de trecere, detectare automată, intersecții țevi, intersecții tubulatură, jgheaburi de cabluri, goluri în pereți",
		ogDescription:
			"Nu mai marca golurile manual. MEPOpeningMarker detectează intersecțiile MEP-pereți și plasează golurile automat.",
		twitterDescription:
			"Nu mai marca golurile manual. Automatizează golurile de trecere MEP în Revit.",
		navHome: "MEPOpeningMarker – Acasă",
		navToggle: "Deschide meniul",
		themeToggle: "Schimbă tema",
		langSwitch: "Schimbă limba",
		navFeatures: "Funcționalități",
		navHow: "Cum funcționează",
		navPricing: "Preț",
		buy: "Cumpără",
		heroBadge: "Plugin Revit pentru BIM/MEP",
		heroTitle: 'Automatizează golurile<br />de trecere în <span class="highlight">Revit</span>',
		heroSub:
			"Economisește ore, nu minute. MEPOpeningMarker detectează intersecțiile dintre elementele MEP și pereți sau grinzi structurale și plasează automat golurile de trecere &mdash; inclusiv în documentele legate.",
		heroSecondary: "Vezi cum funcționează",
		proofOneClick: "Execuție dintr-un singur clic",
		freeTrial: "Perioadă de probă gratuită de 30 de zile",
		problemLabel: "Problema",
		problemTitle: "Marcarea golurilor nu ar trebui să dureze ore",
		problemDesc:
			"Inginerii MEP petrec nenumărate ore pe o sarcină care ar trebui să fie automată. Noi am creat o soluție mai bună.",
		withoutTitle: "Fără MEPOpeningMarker",
		withoutDesc:
			"Marcarea manuală a golurilor este blocajul pe care fiecare echipă MEP îl cunoaște prea bine.",
		withoutItems: [
			"Ore pierdute identificând manual intersecțiile",
			"Goluri omise care duc la refaceri costisitoare pe șantier",
			"Dimensiuni neuniforme ale golurilor în cadrul proiectului",
			"Coordonare anevoioasă între discipline",
		],
		withTitle: "Cu MEPOpeningMarker",
		withDesc:
			"Detectarea automată a fiecărei intersecții MEP cu pereți și grinzi structurale &mdash; în documentul activ și în cele legate.",
		withItems: [
			"Toate intersecțiile detectate în câteva secunde",
			"Zero goluri omise, zero refaceri",
			"Dimensionare uniformă, bazată pe reguli, cu decalaje configurabile",
			"Execuție dintr-un singur clic pentru întregul proiect",
		],
		featuresLabel: "Funcționalități",
		featuresTitle: "Tot ce ai nevoie pentru a automatiza golurile",
		featuresDesc:
			"Creat special pentru profesioniștii MEP care pun preț pe precizie și eficiență.",
		features: [
			{
				title: "Detectare inteligentă a intersecțiilor",
				desc: "Detectează automat țevile, tubulaturile și jgheaburile de cabluri care intersectează pereți și grinzi structurale, folosind operații booleene pe solide.",
			},
			{
				title: "Goluri rectangulare și rotunde",
				desc: "Alege între goluri rectangulare și rotunde. Configurează decalajele, pașii de aproximare și etichetele de disciplină conform standardelor proiectului tău.",
			},
			{
				title: "Suport pentru documente legate",
				desc: "Detectează intersecțiile atât în documentul activ, cât și în toate modelele Revit legate. Nu este nevoie să faci bind la legături înainte.",
			},
			{
				title: "Revit 2023 &ndash; 2027",
				desc: "Integrare perfectă în fluxul tău de lucru BIM.",
			},
			{
				title: "Execuție dintr-un singur clic",
				desc: "Selectează elementele, apasă Execute. Golurile sunt plasate instantaneu, cu dimensiuni și poziții corecte. Atât de simplu.",
			},
			{
				title: "Combinarea golurilor",
				desc: "Unește două sau mai multe goluri suprapuse într-un singur gol, dimensionat corect, dintr-un singur clic.",
			},
		],
		howLabel: "Cum funcționează",
		howTitle: "Trei pași. Atât.",
		howDesc: "De la selecție la goluri plasate în mai puțin de un minut.",
		steps: [
			{
				title: "Selectează elementele MEP",
				desc: "Alege țevile, tubulaturile sau jgheaburile de cabluri pe care vrei să le procesezi &mdash; sau selectează întregul model.",
			},
			{
				title: "Apasă Execute",
				desc: "Apasă butonul. MEPOpeningMarker caută automat fiecare intersecție cu pereții.",
			},
			{
				title: "Golurile sunt plasate",
				desc: "Goluri de trecere dimensionate și poziționate corect apar instantaneu în modelul tău.",
			},
		],
		pricingLabel: "Preț",
		pricingTitle: "Preț simplu și transparent",
		pricingDesc: "Un singur plan. Totul inclus. Fără costuri ascunse.",
		pricingSub: "Pe an, per utilizator",
		pricingFeatures: [
			"Proiecte nelimitate",
			"Țevi, tubulaturi și jgheaburi de cabluri",
			"Suport pentru documente legate",
			"Compatibil cu Revit 2023 &ndash; 2027",
			"Funcția de combinare a golurilor",
			"Suport prioritar prin e-mail",
			"Actualizări gratuite incluse",
		],
		madeIn: "Creat în Moldova",
		trademark: "Autodesk și Revit sunt mărci înregistrate sau mărci comerciale ale Autodesk, Inc., în SUA și în alte țări.",
	},
} satisfies Record<Lang, unknown>;
