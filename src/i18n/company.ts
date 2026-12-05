import type { Lang } from "./landing";

// Bacero Solutions company page.
// Copy from bacero-brand: tagline, buyer message, positioning.
// In Romanian, buyers are addressed with "dumneavoastră".
// Strings may contain inline HTML (rendered with set:html).
export const company = {
	en: {
		metaTitle: "Bacero Solutions — Engineering tools that pay for themselves",
		metaDescription:
			"Bacero Solutions builds software for MEP engineers and BIM teams. Our tools give your engineers' hours back and keep errors off site, so they pay for themselves.",
		navProducts: "Products",
		navWhy: "Why Bacero",
		navContact: "Contact",
		heroLabel: "Software for MEP engineers and BIM teams",
		heroTitle: "Engineering tools that pay for themselves.",
		heroSub:
			"Every hour your engineers spend on work a tool can do costs you money. Our tools give those hours back and keep errors off site, so they pay for themselves.",
		heroPrimary: "Explore our products",
		heroSecondary: "Why Bacero",

		productsLabel: "Products",
		productsTitle: "Our tools",
		productsDesc:
			"Add-ins that take the repetitive, fiddly work out of design, so engineers can get on with engineering.",
		mepLabel: "Add-in for Autodesk® Revit® · 2023&ndash;2027",
		mepPitch:
			"For teams designing service-heavy buildings, MEP Opening Marker places every opening exactly where it belongs. Unlike doing it by hand, nothing is missed and nothing is misplaced.",
		mepPoints: [
			"Pipes, ducts and cable trays",
			"Walls and structural frames",
			"Linked models, no binding needed",
			"Openings marked for approval before anything is cut",
			"Combine Openings for openings close together",
		],
		mepMore: "Learn more",
		mepDocs: "Documentation",
		productsMore: "More tools are on the way.",

		whyLabel: "Why Bacero",
		whyTitle: "Design buildings, not software.",
		whyDesc:
			"Engineering firms weigh us against three alternatives. Here is how we compare.",
		why: [
			{
				label: "Instead of",
				title: "Working by hand",
				desc: "Manual work costs time and is easy to get wrong. Time is money, and so is every error that reaches site. Our tools automate that work.",
			},
			{
				label: "Instead of",
				title: "In-house scripts",
				desc: "Scripts take programming skill, and good software engineers are hard to find. We are experienced software engineers, so you can leave the software to us and concentrate on designing buildings.",
			},
			{
				label: "Instead of",
				title: "Big vendors",
				desc: "We are small and flexible, and we listen to our users. We build for local standards and for how the work is really organised: an opening is marked, then approved, and only then cut.",
			},
		],

		contactLabel: "Contact",
		contactTitle: "Let's talk",
		contactDesc:
			"Questions about our tools, licences for your team, or a problem you'd like a tool for: write to us.",
	},
	ro: {
		metaTitle: "Bacero Solutions — Instrumente de inginerie care se plătesc singure",
		metaDescription:
			"Bacero Solutions creează software pentru inginerii MEP și echipele BIM. Instrumentele noastre vă dau înapoi orele inginerilor și țin erorile departe de șantier, așa că se plătesc singure.",
		navProducts: "Produse",
		navWhy: "De ce Bacero",
		navContact: "Contact",
		heroLabel: "Software pentru ingineri MEP și echipe BIM",
		heroTitle: "Instrumente de inginerie care se plătesc singure.",
		heroSub:
			"Fiecare oră pe care inginerii dumneavoastră o petrec pe o muncă pe care o poate face un instrument vă costă bani. Instrumentele noastre vă dau orele înapoi și țin erorile departe de șantier, așa că se plătesc singure.",
		heroPrimary: "Descoperiți produsele",
		heroSecondary: "De ce Bacero",

		productsLabel: "Produse",
		productsTitle: "Instrumentele noastre",
		productsDesc:
			"Add-in-uri care preiau munca repetitivă și migăloasă din proiectare, ca inginerii să se poată ocupa de inginerie.",
		mepLabel: "Add-in pentru Autodesk® Revit® · 2023&ndash;2027",
		mepPitch:
			"Pentru echipele care proiectează clădiri cu multe instalații, MEP Opening Marker plasează fiecare gol exact unde trebuie. Spre deosebire de lucrul manual, nimic nu este omis și nimic nu este poziționat greșit.",
		mepPoints: [
			"Țevi, tubulaturi și jgheaburi de cabluri",
			"Pereți și grinzi structurale",
			"Modele legate, fără bind",
			"Goluri marcate pentru aprobare, înainte de orice execuție",
			"Combină goluri, pentru golurile apropiate",
		],
		mepMore: "Aflați mai multe",
		mepDocs: "Documentație",
		productsMore: "Urmează și alte instrumente.",

		whyLabel: "De ce Bacero",
		whyTitle: "Proiectați clădiri, nu software.",
		whyDesc:
			"Firmele de inginerie ne compară cu trei alternative. Iată cum ne situăm.",
		why: [
			{
				label: "În loc de",
				title: "Lucrul manual",
				desc: "Lucrul manual costă timp și se greșește ușor. Timpul înseamnă bani, la fel și fiecare eroare care ajunge pe șantier. Instrumentele noastre automatizează această muncă.",
			},
			{
				label: "În loc de",
				title: "Scripturi interne",
				desc: "Scripturile cer programatori, iar inginerii software buni se găsesc greu. Noi suntem ingineri software cu experiență, așa că dumneavoastră vă puteți concentra pe proiectarea clădirilor.",
			},
			{
				label: "În loc de",
				title: "Furnizorii mari",
				desc: "Suntem mici, flexibili și ne ascultăm utilizatorii. Construim pentru standardele locale și pentru felul în care se lucrează cu adevărat: un gol este marcat, apoi aprobat și abia apoi executat.",
			},
		],

		contactLabel: "Contact",
		contactTitle: "Să vorbim",
		contactDesc:
			"Întrebări despre instrumentele noastre, licențe pentru echipa dumneavoastră sau o problemă pentru care v-ar trebui un instrument: scrieți-ne.",
	},
} satisfies Record<Lang, unknown>;
