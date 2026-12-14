export type Lang = "en" | "ro";

export const languages: Record<Lang, string> = {
	en: "English",
	ro: "Română",
};

// MEP Opening Marker product page.
// Vocabulary (bacero-brand DECISIONS.md): add-in, never plugin; opening (gol), never void;
// intersection (intersecție); the product is "MEP Opening Marker", with spaces.
// Strings may contain inline HTML (rendered with set:html).
export const landing = {
	en: {
		metaTitle: "MEP Opening Marker for Autodesk Revit — Place openings automatically",
		metaDescription:
			"MEP Opening Marker finds where pipes, ducts and cable trays cross walls, floors and structural frames, and places the openings in Revit automatically, also in linked Revit and IFC models. Save hours on every BIM project.",
		metaKeywords:
			"Revit add-in, MEP, BIM, openings, automatic detection, pipe intersections, duct intersections, cable tray, wall openings, floor openings, IFC",
		ogDescription:
			"Stop placing openings by hand. MEP Opening Marker finds where MEP elements cross walls, floors and structural frames, and places the openings automatically.",
		twitterDescription: "Stop placing openings by hand. Automate MEP openings in Revit.",
		navHome: "MEP Opening Marker home",
		navFeatures: "Features",
		navHow: "How It Works",
		navPricing: "Pricing",
		navDocs: "Documentation",
		navChangelog: "Changelog",
		buy: "Buy",
		heroBadge: "Add-in for Autodesk® Revit®",
		newsBadge: "New in 2.0",
		newsText: "Redesigned settings with a live preview",
		heroTitle: "Stop placing openings by hand.",
		heroSub:
			"Save hours, not minutes. MEP Opening Marker finds where pipes, ducts and cable trays cross walls, floors and structural frames, and places the openings automatically &mdash; also in linked Revit and IFC models.",
		heroSecondary: "See How It Works",
		proofOneClick: "One-click execution",
		freeTrial: "30-day free trial",
		problemLabel: "The Problem",
		problemTitle: "Placing openings shouldn't take days",
		problemDesc:
			"Spend your day engineering, not on repetitive, fiddly work. MEP Opening Marker does that part exactly, with nothing missed.",
		withoutTitle: "Without MEP Opening Marker",
		withoutDesc: "Placing openings by hand is the bottleneck every MEP team knows too well.",
		withoutItems: [
			"Hours spent finding intersections by hand",
			"Missed openings leading to costly rework on site",
			"Inconsistent opening sizes across the project",
			"Tedious coordination between disciplines",
		],
		withTitle: "With MEP Opening Marker",
		withDesc:
			"Every intersection of MEP elements with walls, floors and structural frames found automatically &mdash; in the active model, in Revit links and in IFC links.",
		withItems: [
			"All intersections found in seconds",
			"No missed openings, no rework",
			"Consistent, rule-based opening sizes with configurable offsets",
			"One-click execution for the entire project",
		],
		featuresLabel: "Features",
		featuresTitle: "Everything you need to automate openings",
		featuresDesc: "Built for MEP engineers who value precision and efficiency.",
		features: [
			{
				title: "Intersection Detection",
				desc: "Finds pipes, ducts and cable trays crossing walls, floors and structural frames, using solid boolean operations.",
			},
			{
				title: "Rectangular &amp; Round Openings",
				desc: "Rectangular or round openings in walls, vertical openings in floors. Set the clearance, see it in the live preview, and write discipline, status and revision data to every opening.",
			},
			{
				title: "Revit &amp; IFC Links",
				desc: "Finds hosts in the active model, in linked Revit models and in IFC models from any authoring tool, such as Tekla, Archicad or Allplan. No need to bind links first.",
			},
			{
				title: "Revit 2023 &ndash; 2027",
				desc: "Works in the Revit versions your team already uses.",
			},
			{
				title: "One-Click Execution",
				desc: "Select your elements and click Mark Openings. Openings are placed with the right size and position.",
			},
			{
				title: "Combine Openings",
				desc: "Merge two or more overlapping openings into a single, correctly sized opening with one click.",
			},
		],
		howLabel: "How It Works",
		howTitle: "Three steps. That's it.",
		howDesc: "From selection to placed openings in under a minute.",
		steps: [
			{
				title: "Select MEP Elements",
				desc: "Pick the pipes, ducts or cable trays you want to process &mdash; or select the entire model.",
			},
			{
				title: "Click Mark Openings",
				desc: "MEP Opening Marker finds every intersection with walls, floors and structural frames.",
			},
			{
				title: "Openings Are Placed",
				desc: "Correctly sized and positioned openings appear in your model, marked for approval.",
			},
		],
		pricingLabel: "Pricing",
		pricingTitle: "Simple, transparent pricing",
		pricingDesc: "One plan. Everything included. No hidden fees.",
		pricingSub: "Per year per user",
		pricingFeatures: [
			"Unlimited projects",
			"Pipes, ducts &amp; cable trays",
			"Walls, floors &amp; structural frames",
			"Revit &amp; IFC links",
			"Revit 2023 &ndash; 2027",
			"Combine Openings",
			"Priority email support",
			"Free updates included",
		],
	},
	ro: {
		metaTitle: "MEP Opening Marker pentru Autodesk Revit — Plasează golurile automat",
		metaDescription:
			"MEP Opening Marker găsește intersecțiile dintre țevi, tubulaturi și jgheaburi de cabluri și pereți, planșee sau grinzi structurale și plasează golurile în Revit automat, inclusiv în modelele Revit și IFC legate. Economisește ore întregi la fiecare proiect BIM.",
		metaKeywords:
			"add-in Revit, MEP, BIM, goluri, detectare automată, intersecții țevi, intersecții tubulatură, jgheaburi de cabluri, goluri în pereți, goluri în planșee, IFC",
		ogDescription:
			"Nu mai plasa golurile manual. MEP Opening Marker găsește intersecțiile MEP cu pereți, planșee și grinzi structurale și plasează golurile automat.",
		twitterDescription: "Nu mai plasa golurile manual. Automatizează golurile MEP în Revit.",
		navHome: "MEP Opening Marker – Acasă",
		navFeatures: "Funcționalități",
		navHow: "Cum funcționează",
		navPricing: "Preț",
		navDocs: "Documentație",
		navChangelog: "Noutăți",
		buy: "Cumpără",
		heroBadge: "Add-in pentru Autodesk® Revit®",
		newsBadge: "Nou în 2.0",
		newsText: "Setări reproiectate, cu previzualizare live",
		heroTitle: "Nu mai plasa golurile manual.",
		heroSub:
			"Economisește ore, nu minute. MEP Opening Marker găsește intersecțiile dintre țevi, tubulaturi și jgheaburi de cabluri și pereți, planșee sau grinzi structurale și plasează golurile automat &mdash; inclusiv în modelele Revit și IFC legate.",
		heroSecondary: "Vezi cum funcționează",
		proofOneClick: "Execuție dintr-un singur clic",
		freeTrial: "Perioadă de probă gratuită de 30 de zile",
		problemLabel: "Problema",
		problemTitle: "Plasarea golurilor nu ar trebui să dureze zile",
		problemDesc:
			"Petrece-ți ziua proiectând, nu făcând muncă repetitivă și migăloasă. MEP Opening Marker face partea asta exact, fără să rateze nimic.",
		withoutTitle: "Fără MEP Opening Marker",
		withoutDesc:
			"Plasarea manuală a golurilor este blocajul pe care fiecare echipă MEP îl cunoaște prea bine.",
		withoutItems: [
			"Ore pierdute căutând manual intersecțiile",
			"Goluri omise care duc la refaceri costisitoare pe șantier",
			"Dimensiuni neuniforme ale golurilor în cadrul proiectului",
			"Coordonare anevoioasă între discipline",
		],
		withTitle: "Cu MEP Opening Marker",
		withDesc:
			"Fiecare intersecție a elementelor MEP cu pereți, planșee și grinzi structurale, găsită automat &mdash; în modelul activ, în legăturile Revit și în legăturile IFC.",
		withItems: [
			"Toate intersecțiile găsite în câteva secunde",
			"Niciun gol omis, nicio refacere",
			"Dimensionare uniformă, bazată pe reguli, cu decalaje configurabile",
			"Execuție dintr-un singur clic pentru întregul proiect",
		],
		featuresLabel: "Funcționalități",
		featuresTitle: "Tot ce ai nevoie pentru a automatiza golurile",
		featuresDesc: "Creat pentru inginerii MEP care pun preț pe precizie și eficiență.",
		features: [
			{
				title: "Detectarea intersecțiilor",
				desc: "Găsește țevile, tubulaturile și jgheaburile de cabluri care intersectează pereți, planșee și grinzi structurale, folosind operații booleene pe solide.",
			},
			{
				title: "Goluri rectangulare și rotunde",
				desc: "Goluri rectangulare sau rotunde în pereți, goluri verticale în planșee. Setează distanța liberă, vezi rezultatul în previzualizarea live și scrie disciplina, statusul și revizia pe fiecare gol.",
			},
			{
				title: "Legături Revit și IFC",
				desc: "Găsește elementele gazdă în modelul activ, în modelele Revit legate și în modelele IFC din orice program de proiectare, precum Tekla, Archicad sau Allplan. Nu este nevoie să faci bind la legături înainte.",
			},
			{
				title: "Revit 2023 &ndash; 2027",
				desc: "Funcționează în versiunile de Revit pe care echipa ta le folosește deja.",
			},
			{
				title: "Execuție dintr-un singur clic",
				desc: "Selectează elementele și apasă Mark Openings. Golurile sunt plasate cu dimensiunea și poziția corecte.",
			},
			{
				title: "Combină goluri",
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
				title: "Apasă Mark Openings",
				desc: "MEP Opening Marker găsește fiecare intersecție cu pereții, planșeele și grinzile structurale.",
			},
			{
				title: "Golurile sunt plasate",
				desc: "Goluri dimensionate și poziționate corect apar în modelul tău, marcate pentru aprobare.",
			},
		],
		pricingLabel: "Preț",
		pricingTitle: "Preț simplu și transparent",
		pricingDesc: "Un singur plan. Totul inclus. Fără costuri ascunse.",
		pricingSub: "Pe an, per utilizator",
		pricingFeatures: [
			"Proiecte nelimitate",
			"Țevi, tubulaturi și jgheaburi de cabluri",
			"Pereți, planșee și grinzi structurale",
			"Legături Revit și IFC",
			"Revit 2023 &ndash; 2027",
			"Combină goluri",
			"Suport prioritar prin e-mail",
			"Actualizări gratuite incluse",
		],
	},
} satisfies Record<Lang, unknown>;
