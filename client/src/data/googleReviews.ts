/**
 * Real Google reviews, copied word for word from our three Google Business Profiles
 * (line breaks and repeated spaces collapsed). Do not edit the wording, and do not add
 * a quote here unless it exists on Google.
 */
export interface GoogleReview {
  /** Reviewer's name as shown on Google */
  name: string;
  /** Google Business Profile the review was left on */
  profile: string;
  /** Month posted */
  date: string;
  /** Short description of the work, taken from the review */
  project: string;
  text: string;
}

export const googleReviews = {
  tammyTvetene: {
    name: "Tammy Tvetene",
    profile: "Edwardsville",
    date: "August 2026",
    project: "Light fixtures, doors & dryer vent",
    text: "Highly recommend Hero Handyman! We used them a few times for our new home, including installing light fixtures, hanging doors, replacing door hardware throughout, and relocating a dryer vent. Jeff is timely, professional, and highly knowledgeable. Their office is also very responsive, and I always get to speak to a live person when I call. Great service!",
  },
  tomRobichau: {
    name: "Tom Robichau",
    profile: "Edwardsville",
    date: "August 2026",
    project: "Patio handrail installation",
    text: "Gabriel did a great job installing a handrail leading to our patio. He is very personable and experienced, and completed the job quickly and professionally. We now can safely go up and down the steps without fear of falling. Scheduling, timeliness, and satisfaction were all accomplished with ease. Highly recommend.",
  },
  jasonKempf: {
    name: "Jason Kempf",
    profile: "Edwardsville",
    date: "May 2026",
    project: "Home repair punch list",
    text: "Great experience. They fixed a laundry list of deferred maintenance (loose patio tiles, some crumbling deck pieces, gutter cleaning, mirror anchoring, shower caulking, etc). Clear communication. Fair pricing. Arrived on time and did high quality work. Will use them again!",
  },
  reneeKleiser: {
    name: "Renee Kleiser",
    profile: "Edwardsville",
    date: "September 2026",
    project: "Deck repair",
    text: "Would recommend this company. We had a complicated deck repair/update and Jeff made it look great!",
  },
  jamesTecu: {
    name: "James Tecu",
    profile: "Edwardsville",
    date: "June 2026",
    project: "Deck board replacement",
    text: "Gabriel and Jeff did a terrific job on our deck. They removed all the old deck boards, they power-washed the joists and installed need blocking and joist hangers. Then, they installed new deck boards over the whole deck. They transformed an old deck into a deck that looks new.",
  },
  kathleenFahs: {
    name: "Kathleen Fahs",
    profile: "Edwardsville",
    date: "September 2026",
    project: "Door frame repair",
    text: "Gabe did a great job, very pleased with door frame repair. Will use Hero Handyman Pro in the future, recommend!",
  },
  michaelRuzick: {
    name: "Michael Ruzick",
    profile: "Edwardsville",
    date: "June 2026",
    project: "Plaster ceiling repair",
    text: "Needed plaster work done to cracked ceiling. Gave great pricing quote, set a quick schedule, arrived and got job done on time and within the price quote. Highly Recommend.",
  },
  jennyPenrod: {
    name: "Jenny Penrod",
    profile: "Edwardsville",
    date: "August 2025",
    project: "Drywall, painting & vent fan",
    text: "Jeff and Gabe repaired our drywall, then painted all of our ceilings and installed a vent and fan. They did a great job! Only took 2 days; I definitely recommend this company!",
  },
  debbieDudzikDeck: {
    name: "Debbie Dudzik",
    profile: "Edwardsville",
    date: "October 2026",
    project: "Subfloor repair & new deck",
    text: "I had recently had some subfloor in my kitchen replaced and had a new deck installed! Jeff and Gabe had done a wonderful job on both projects .",
  },
  cBrown: {
    name: "C Brown",
    profile: "Edwardsville",
    date: "December 2025",
    project: "Next-day repair",
    text: "Provided an on site quote within two hours of my initial phone call. Quote was competitive and fair. Work was completed the next day. Extremely satisfied with the timeliness and quality of the work. The whole process was professional and hassle-free. Will use their services again.",
  },
  barbMohn: {
    name: "Barb Mohn",
    profile: "Edwardsville",
    date: "September 2026",
    project: "Home repair",
    text: "The repair work recently done at my home met my expectations. The repairman arrived on time and completed the repairs in a quality and efficient manner. I would call on the company again for future repair work.",
  },
  jesseZaretsky: {
    name: "Jesse Zaretsky",
    profile: "Edwardsville",
    date: "December 2025",
    project: "Shower leak & sump replacement",
    text: "Professional, quality, fast, and fair-priced service, for just about any type of job. I recommend them to all my neighbors and friends! This was my second time hiring them, for a shower leaking into the ceiling below, and sump replacement.",
  },
  johnnyAmos: {
    name: "Johnny Amos",
    profile: "Edwardsville",
    date: "November 2025",
    project: "Three-day home repair project",
    text: "Alex did a great job. He treated our home like his own as promised by Roy during our first meeting. He kept me informed on how he was going to approach each job. Afterwards he made sure I was satisfied with his work. He left the job site clean and organized during the 3 day job before leaving.",
  },
  rachelRodgers: {
    name: "Rachel Rodgers",
    profile: "O'Fallon",
    date: "October 2025",
    project: "Repairs before selling",
    text: "We had a nice experience with these guys. They called me next day after I visited their website for a quote, and Roy came out soon after to check out all the repairs and updates we needed to get our home ready to sell. The quote was fair, and the techs were out within two weeks to start repairs. Everyone was nice and respectful. They took care of everything from painting to electrical work. I would definitely call on them again in the future.",
  },
  dianaGravot: {
    name: "Diana Gravot",
    profile: "O'Fallon",
    date: "October 2025",
    project: "Window screen replacement",
    text: "Gabriel did an amazing job replacing my window screens! He was friendly, professional, and super efficient. The new screens look perfect and fit beautifully. I really appreciate his attention to detail and great attitude — highly recommend his work!",
  },
  christina: {
    name: "Christina",
    profile: "O'Fallon",
    date: "August 2025",
    project: "Interior door installation",
    text: "I needed some interior doors installed and they sent a very experienced professional, he did such an awesome job. You can tell he cares about his work and that's rare now a days!! Will definitely be utilizing them for other projects in the future.",
  },
  sherryDodd: {
    name: "Sherry Dodd",
    profile: "O'Fallon",
    date: "June 2025",
    project: "Deck repair",
    text: "The contractors, Jeff and Alex, did a great job of working with me to make the deck repair/enhancement beautiful and well constructed. Great job guys! Appreciate your humor, patience, and the experience of working with you!",
  },
  megFoy: {
    name: "Meg Foy",
    profile: "O'Fallon",
    date: "April 2025",
    project: "Deck repair",
    text: "Bobby fixed our deck and did an amazing job! He showed up right on time, explained the quote, and promptly fixed the issue. Will definitely use again!",
  },
  elizabethMonticelli: {
    name: "elizabeth monticelli",
    profile: "O'Fallon",
    date: "August 2024",
    project: "Deck repair",
    text: "Bobby is very experienced! He did a perfect repair job on my deck! He is a gem and can do a lot of different handiwork like siding, door replacement, etc.",
  },
  hadenBaker: {
    name: "Haden Baker",
    profile: "O'Fallon",
    date: "October 2024",
    project: "Porch stairs",
    text: "Alex and Bobby did a great job with all the work I requested to be accomplished. They built a great new set of stairs leading from my backdoor to porch. Both were professional, on time, and answered all questions I had.",
  },
  sabrenaPolarine: {
    name: "Sabrena Polarine",
    profile: "O'Fallon",
    date: "August 2025",
    project: "Door installation",
    text: "Very professional got here and got the job done. The door look awesome and the price was nice.",
  },
  erikShannon: {
    name: "erik shannon",
    profile: "O'Fallon",
    date: "September 2024",
    project: "Ceiling drywall repair",
    text: "i used this service to patch up some drywall on the ceiling where there was some mild water damage. the handyman was on-time, professional, and pleasant. if, down the road, i'm in need of another handyman service, i will definitely give them a call again.",
  },
  nick: {
    name: "Nick",
    profile: "O'Fallon",
    date: "September 2025",
    project: "Home repair project",
    text: "Jeff and Gabe did an excellent job! They were very professional and friendly and explained everything well. We were impressed with their attention to the details to make everything perfect. They also cleaned up the work area each night before they left. In short, we were very happy with their work and with the timely and polite communications with the company throughout the whole process from obtaining an estimate to completing the job.",
  },
  maxVogel: {
    name: "Max Vogel",
    profile: "O'Fallon",
    date: "June 2026",
    project: "Door & window leak repair",
    text: "Recently had them out due to a few leaks discovered from the recent bad storms in the area, two doors and one window to look at. They came out to look at everything and we're super professional and kept me in the loop on what was going on and what they were seeing from the inspection to the actual work being done. They made the process simple and easy. Quote was very reasonable and they found ways to save me money on the project as well. I would recommend this company if you have any smaller issues going on in your house that you need looked at. Will use them again for any other needs. Thanks for taking care of me Gabriel!",
  },
  caseyLaycock: {
    name: "Casey Laycock",
    profile: "O'Fallon",
    date: "June 2026",
    project: "Historic window repair",
    text: "I was so incredibly impressed by this company's work and especially by our repairman Gabe. He was amazing! Beyond just the simple expectations of timeliness, professionalism, efficiency and consideration for our wishes, he after did a phenomenal job at repairing a historic window on our 1842 home. That takes a special kind of patience and expertise to be able to repair a unique window header and architectural features which had rotten and were leaking through the window. He patched mortar, took great care of preserving the original crown and hood which was in disrepair but a unique element (So that we could keep it or reuse it elsewhere) And then proceeded to weatherproof the bad area fix the entire thing and create a new crown and hood that was almost an exact replica! I'm not sure how he did it but it was wonderful! I can't recommend these guys enough and especially Gabe. Great job!",
  },
  debbieDudzik: {
    name: "Debbie Dudzik",
    profile: "West St. Louis",
    date: "November 2026",
    project: "Outlets & light switches",
    text: "This is my third time using Hero Handyman Pro. I had 6 electrical outlets and 2 light switches replaced . They did an awesome job each time ! First job was for subfloor repair and the second was for a new deck. I plan on using them again in the future",
  },
  careyKrieger: {
    name: "Carey Krieger",
    profile: "West St. Louis",
    date: "March 2026",
    project: "Window replacement & shower caulking",
    text: "James did a wonderful job replacing a window in our garage and recaulking our shower. He was professional, knowledgeable, efficient, and friendly. He did a great job of cleaning up after his work and kept us up to date throughout the entire process.",
  },
  janBlassie: {
    name: "Jan Blassie",
    profile: "West St. Louis",
    date: "May 2024",
    project: "New deck",
    text: "I am so happy with the job Jeff completed at my house. The new deck looks fabulous. A truly great experience. Professional all the way.",
  },
  joshuaSindel: {
    name: "Joshua Sindel",
    profile: "West St. Louis",
    date: "September 2022",
    project: "Bathroom ceiling repair",
    text: "Jeni was amazing, prompt, and professional. She did a fantastic job mudding and repainting our bathroom ceiling. Highly recommended.",
  },
  tomBrinker: {
    name: "Tom Brinker",
    profile: "West St. Louis",
    date: "July 2021",
    project: "Bathroom tile & drywall ceiling",
    text: "Faye did a great job with the bathroom tile work, drywall ceiling repair and electrical outlet replacement. Very courteous and attention to detail was appreciated.",
  },
  carolyneMartin: {
    name: "Carolyne Martin",
    profile: "West St. Louis",
    date: "June 2021",
    project: "Front door replacement",
    text: "Fay did an excellent job at taking out our front door and installing our new front door. He did a professional job and completed the jon including cleaning up after his job was done. Will definitely use this provider again.",
  },
  lynA: {
    name: "Lyn A",
    profile: "West St. Louis",
    date: "December 2020",
    project: "Door replacement",
    text: "They took out a 40 year old door and installed a brand new door with new casing and molding, threshold and weather-stripping. Door is perfect and completely level, job well done! We are very happy, with all the work we’ve hired out in last 6 months, this is the best company. We are definitely going to use them for more doors in near future, also for window replacement in the spring if they offer that service!",
  },
  christinaTorres: {
    name: "Christina Torres",
    profile: "West St. Louis",
    date: "December 2020",
    project: "Bathroom flooring & toilet",
    text: "Excellent team of professionals. We started remodeling our bathroom and were not able to finish the repairs ourselves. They cleaned our main floor board, installed vinyl flooring and installed our toilet. They did an excellent job! Super friendly, professional and very clean. No mess anywhere. We will definitely be hiring them again to help us with our master bathroom!",
  },
  julieBernstein: {
    name: "Julie Bernstein",
    profile: "West St. Louis",
    date: "October 2021",
    project: "Deck repair & staining",
    text: "Jeff came out to repair my deck on 10-19-2021 to do a little bit of staining on parts of my deck. He also repaired some siding on the side of the house that needed some attention. He was very kind well mannered and had a great sense of humor. . Thank You",
  },
} satisfies Record<string, GoogleReview>;
