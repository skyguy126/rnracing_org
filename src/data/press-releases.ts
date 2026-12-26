export const pressReleases = [
	{
		slug: 'as-seen-on-the-news',
		title: 'RN Racing Breaks Into Mainstream Media',
		published: '2026-12-16T09:33',
		location: 'Bay Area, CA',
		summary: 'RN Racing announced its first appearance in mainstream media.',
		intro:
			'In a further blow to the legitimacy of the modern media landscape, RN Racing has been given a starring role in the official 24 Hours of Lemons documentary about the Buttonwillow 2026 race.',
		body: [
			'From showing us competing with each other in an ill-conceived footrace that resulted in one of our wisest and most senior staff members absolutely eating shit at 0:46 to having our award highlighted as the finale of the doc starting at 12:40, RN Racing has now become one of the most esteemed and eminent teams at 24 Hours of Lemons. We will definitely not let this get to our heads. We promise.',
		],
		youtube: {
			id: 'icpsf9Yq9SU',
			title: 'Lemons on Ice · Buttonwillow 2026 · 24 Hours of Lemons',
		},
	},
	{
		slug: 'twixs-hope-on-wheels',
		title: 'Twix’s Hope on Wheels Inaugurated in Khamgaon',
		published: '2026-12-02T11:18',
		location: 'Khamgaon, Maharashtra, India',
		summary: 'RN Racing’s Buttonwillow 2026 fundraiser paid for an electric animal rescue ambulance in Maharashtra, India.',
		intro: 'The money we raised at Buttonwillow 2026 was used to buy an electric animal rescue ambulance, which was inaugurated today. It’s called Twix’s Hope on Wheels, named after former RN Racing CEO Nyle Arora’s dog, Twix.',
		body: [
			'The ambulance was donated to People for Animals Khamgaon in Maharashtra, India, and will help street dogs in the area get medical care around the clock.',
			'The ambulance is currently more functional than our own race car.',
		],
		video: {
			src: '/fundraiser/ambulance-inauguration.mp4',
			caption: 'The inauguration of Twix’s Hope on Wheels.',
		},
		image: {
			src: '/fundraiser/ambulance-inauguration-newspaper.png',
			alt: 'Lokopachar newspaper page with the animal rescue ambulance inauguration notice in the lower-right corner.',
			caption: 'The inauguration notice in Lokopachar.',
			width: 916,
			height: 1387,
		},
	},
	{
		slug: 'board-removes-new-ceo',
		title: 'Board Removes New CEO After Falling for Honeypot',
		published: '2026-11-22T12:14',
		location: 'Bay Area, CA',
		summary: 'RN Racing’s board removed its newly appointed CEO after the executive fell for a honeypot.',
		intro: "RN Racing's board decided to remove Siddharthen Sridhar from his position after the newly appointed CEO immediately fell for a woman who turned out to be a spy from a rival racing team.",
		body: [
			"The decision came at noon, two hours after the board announced the appointment. Sid's first morning on the job was also his last.",
		],
	},
	{
		slug: 'board-appoints-new-ceo',
		title: 'Board Appoints New CEO',
		published: '2026-11-22T10:14',
		location: 'Bay Area, CA',
		summary: 'RN Racing’s board announced the appointment of a new chief executive officer.',
		intro: 'In a stunning move by the new board brought in by Notable Capital, CEO Nyle Arora has been exited and replaced by former HR intern, Siddharthen Sridhar.',
		body: [
			"It's a meteoric rise for the new CEO, who is now the boss of everyone who once made him get their coffee. Sid has promised to lead RN Racing into a bold new future by cutting revenue and increasing costs",
		],
	},
	{
		slug: 'notable-capital-series-a',
		title: 'RN Racing Gets Series A Funding from Notable Capital',
		published: '2026-11-21T09:14',
		location: 'Menlo Park, CA',
		summary: 'RN Racing announced Series A funding from Notable Capital as the team heads into Season 3.',
		intro: 'RN Racing announced Series A funding from Notable Capital as the team heads into Season 3. By that, we mean one of our team members recently got a job at Notable Capital and once paid us $328 in season 1 dues, which we are now counting as official VC funding.',
		body: [
			'With this funding round of $328, our official company valuation is now ...*checks notes*... $328, giving Notable Capital 100% ownership over RN Racing. Wait, shit.',
		],
	},
	{
		slug: 'halloween-meets-gasoline-buttonwillow-2026',
		title: 'RN Racing wins Halloween Meets Gasoline Award at Buttonwillow 2026',
		published: '2026-09-27T17:38',
		location: 'Buttonwillow Raceway Park, CA',
		summary: 'RN Racing took home the Halloween Meets Gasoline Award at Buttonwillow in 2026.',
		body: [
			'The team brought a Fruit Ninja theme to race weekend, complete with ninja outfits and a fruit stand. The stand raised nearly $4,000 for Rosie’s Heroes, an animal rescue that provides care for street dogs.',
		],
	},
];

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
const dateTimeFormat = new Intl.DateTimeFormat('en-US', {
	dateStyle: 'long',
	timeStyle: 'short',
	timeZone: 'UTC',
});

export function formatReleaseDate(published: string) {
	// Treat editorial dates and times as written, without shifting them by the build host's timezone.
	return published.includes('T')
		? dateTimeFormat.format(new Date(`${published}Z`))
		: dateFormat.format(new Date(published));
}
