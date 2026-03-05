import { db } from "./storage";
import { poems, writings } from "@shared/schema";

const samplePoems = [
  {
    title: "eclipse",
    content: `the crescent is simply just
the moon without her lover
but she never frets
for she is certain
that they will return 
for the next phase.`,
    epigraph: "there are no shadows without light",
    collection: "celestial cosmos",
    dateWritten: "winter, 2024",
    sortOrder: 1,
  },
  {
    title: "a silent conversation",
    content: `she talks to the moon. every night. 
looks up towards the sky, 
speaking to the bright figure. 
because no one else will understand how she can feel 
so lonely while not being alone. 
feeling like an outcast 
while the rest of the stars twinkle. 
the moon is her companion.`,
    epigraph: "everything and nothing at all",
    collection: "celestial cosmos",
    dateWritten: "winter, 2023",
    sortOrder: 2,
  },


  {
    title: "his current",
    content: `sagittarius A* takes his time 
pulling harder and faster 
finding his prized possessions within the mix 
of billions of celestial objects 
looking for the special something 
they feel the connection too
they feel the force, the energy, the spark, 
but before they know it
looking to their right and left
others 
just like them 
with the same hopes 
of becoming his special being 
of being the reason for the ashes and colors
of being a part of something bigger
of finally being noticed by the entire galaxy 
as they get closer and closer 
racing and competing 
feeling the heat, the adrenaline, the hope
almost there
he's found his match.`,
    epigraph: "a black hole that's not empty",
    collection: "celestial cosmos",
    dateWritten: "summer, 2025",
    sortOrder: 3,
  },

  {
    title: "the spark of life",
    content: `among the chaos of space
a black hole resides 
lonely, dark and dull, the spark once there 
now just a memory 
hope dwindling, swallowed with the doubt and darkness 
through the abyss, a glimmer of light 
a sliver of faith, gold rays beaming through the shadows 
the murk of thousands of years
being severed in a second 
a star
gleaming and confident 
shimmering and shining with potential 
reflecting onto the black hole 
as it remembers what it once was 
as the star drifts closer 
a glimpse of blackness flickers in its center 
just for a moment 
but that doesn't stop its smile 
as the two objects collide
the glorious radiance consuming them both 
becoming one 
their love and connection 
igniting light that will continue 
forevermore.`,
    epigraph: "forming nothing while being everything",
    collection: "celestial cosmos",
    dateWritten: "summer, 2025",
    sortOrder: 4,
  },
  
  {
    title: "when hearts touch",
    content: `to hug is one of the most loving gestures
two people in a tender embrace
hearts touching
and connecting
saying so much 
with no words at all`,
    collection: "the little things",
    dateWritten: "spring, 2025",
    sortOrder: 5,
  },
  {
    title: "cartography of small things",
    content: `i am learning to map
the country of your collarbone,
the archipelago of freckles
along your left shoulder.

there are rivers here
i have no names for,
valleys that hum
with a frequency only skin can hear.

i chart the distance
between your laughter and your silence—
a territory so vast
it takes a whole life to cross.

every day i discover
new borders, new horizons,
and i begin again
this atlas of attention.`,
    collection: "the little things",
    dateWritten: "summer, 2025",
    sortOrder: 6,
  },
  {
    title: "instructions for a rainy afternoon",
    content: `first, open a window—
not all the way, just enough
for the sound to enter
like a guest who knows the house.

boil water.
let the kettle sing
its one old song.

then sit.
not to do anything,
but to practice the ancient art
of being a body in a room
while the sky empties itself
of all that it was holding.

notice how the rain
doesn't apologize
for interrupting the day.

notice how the day
doesn't seem to mind.`,
    collection: "daily devotions",
    dateWritten: "february, 2025",
    sortOrder: 7,
  },
  {
    title: "what the mirror knows",
    content: `the mirror knows your morning face—
the one before you assemble
your features into something presentable,
before you decide which version to wear.

it has seen you cry
with your mouth open,
ugly and honest.
it has seen you practice bravery.

it holds no judgment,
only light,
and the light says:
here you are again.

still here.
still becoming.`,
    collection: "daily devotions",
    dateWritten: "january, 2025",
    sortOrder: 8,
  },
  {
    title: "letter to no one",
    content: `dear you,
or whoever you are
when no one is watching—

i wanted to tell you
that the sky did something extraordinary today.
it turned the colour of an apricot
and i had no one to show.

so i'm writing it down
in case you need proof
that beauty still arrives
uninvited, unannounced,
wearing the exact shade
of something you once loved.

yours,
the one who noticed.`,
    dateWritten: "march, 2025",
    sortOrder: 9,
  },
];

const sampleWritings = [
  {
    title: "The Lantern Keeper",
    content: `There was a woman who lived at the edge of a town no one visited anymore. She kept a lantern burning in her window, not because she expected anyone to come, but because she believed that light, once lit, had a responsibility to stay.

The town had emptied slowly, the way a river dries — first the edges, then the center. Families packed their things into cars and drove toward cities with names that sounded like promises. But the woman stayed. She had made a deal with the house, she said, and she intended to keep it.

Every evening, she filled the lantern with oil she pressed from sunflowers she grew in the yard. The flowers were taller than her by midsummer, their broad faces tracking the sun like loyal dogs watching their owner cross a field. She spoke to them sometimes, not in words exactly, but in the language of tending — water at dawn, weeding at dusk, a gentle hand on a drooping stem.

The lantern threw its light across the porch and into the road, which was more grass than gravel now. Moths came, of course, and sometimes a fox would pause at the edge of the glow, its eyes two bright coins, before vanishing into the dark.

One autumn, a traveler appeared. He was young and tired, with dust on his boots and a question in his face. He saw the light from half a mile away and walked toward it the way a person walks toward a memory they can't quite place.

"Why do you keep it burning?" he asked, standing at the edge of the porch.

The woman considered this. She had been asked before, years ago, by the last neighbor to leave. She had given a different answer then — something about safety, about being seen. But time had worn that answer smooth, and underneath it she found a truer one.

"Because the dark doesn't need any help," she said.

The traveler stayed the night. In the morning, he left, but he carried the light with him — not in his hands, but in the way he walked, which was slower now, and more deliberate, as though he had learned that some things are worth pausing for.

The woman watched him go from her porch. Then she turned to her sunflowers, which were beginning to bow their heads toward seed, and she thought about how everything that gives light eventually learns to let go of it.

She filled the lantern anyway.`,
    type: "story",
    epigraph: "for those who tend what others leave behind",
    dateWritten: "autumn, 2024",
    sortOrder: 1,
  },
  {
    title: "On the Practice of Slowness",
    content: `I have been thinking about slowness. Not laziness — that is a different animal, one that sleeps in the tall grass and startles when you step too close. Slowness is deliberate. It is the act of choosing to move through the world at a pace that allows you to actually see it.

We have built a civilization on speed. Fast food, fast fashion, fast answers. We carry devices in our pockets that deliver the whole of human knowledge in fractions of a second, and we are annoyed when they take too long. We have confused velocity with value, as though the worth of a life could be measured by how quickly it was lived.

But consider the things that matter most. A friendship is not built in a day. A garden does not bloom on command. The best conversations are the ones with long pauses in them, where both people are thinking, really thinking, about what the other has said.

I learned this from bread. Not the kind that comes in plastic bags with an expiration date printed in optimistic ink, but the kind you make with your hands — flour, water, salt, time. Bread dough does not care about your schedule. It rises when it rises. You can punch it down and it will rise again, patient as a saint.

The first time I baked bread, I was twenty-three and living alone in a city that moved like a river in flood. Everything was urgent. Everything was now. I found a recipe that said "let the dough rest for two hours" and I thought: who has two hours? But I was lonely, and loneliness makes you willing to try things you would otherwise dismiss.

So I waited. I sat in my kitchen and watched the dough through the clear bowl, and something in me settled. It was the first time in months I had done nothing and felt no guilt about it. The dough was my permission slip. I was not wasting time; I was baking.

Since then I have become a student of slowness. I walk when I could drive. I write letters when I could text. I read books that are longer than they need to be, because I have come to believe that efficiency is not always a virtue. Sometimes the point is the journey. Sometimes the extra pages are where the real story lives.

There is a Japanese concept called "ma" — the space between. It is the silence between notes that makes music. The pause between breaths that makes us alive. We are so afraid of emptiness that we fill every gap with noise, but the gaps are where meaning lives.

I am not suggesting we abandon progress. I am suggesting we stop confusing busyness with purpose. That we learn to sit with the dough and watch it rise. That we remember: the things that last are the things that took time.`,
    type: "essay",
    dateWritten: "spring, 2025",
    sortOrder: 2,
  },
  {
    title: "The Clockmaker's Daughter",
    content: `My father fixed clocks the way a surgeon fixes hearts — with steady hands and a belief that everything broken was just a thing that had forgotten how to work.

His workshop smelled of oil and brass and the particular kind of dust that accumulates in rooms where time is taken apart and put back together. Clocks lined every wall, every shelf, every surface. Some ticked. Some didn't. All of them, he said, were still keeping time — just not the kind you could read on a dial.

I grew up inside that sound. The ticking was my lullaby, my background music, the rhythm beneath every homework assignment and every whispered phone call with friends. When I left for college, the silence of my dorm room kept me awake for weeks. I had not realized until then that I had been raised inside a heartbeat.

He taught me things without meaning to. That patience is not passive — it is the most active form of love. That the smallest gear in a clock is often the most important. That when something stops working, the answer is almost never to throw it away.

"People are like clocks," he told me once, bent over a pocket watch from 1903. "They stop for all kinds of reasons. Sometimes a spring breaks. Sometimes they just need winding. The trick is figuring out which."

He wound everyone he met. Not with tools, but with attention. He listened the way he worked — carefully, completely, as though the person speaking were a mechanism he was trying to understand. People left his shop feeling repaired, though they had come in only to drop off a clock.

When he died, the clocks in his workshop stopped one by one, as though they knew. I wound them again, but they sounded different without him there. The ticking was the same, but the silence between the ticks had changed. It was heavier now. It held more.

I kept the workshop. I don't fix clocks — I never learned the mechanics — but I sit in there sometimes, among the quiet faces and still hands, and I listen to the ones that are still running. They sound like him. They sound like the particular kind of stubbornness that refuses to believe anything is ever truly finished.

Sometimes I wind the ones that have stopped, just to hear them start again. It never lasts. They run for a day, maybe two, and then fall silent. But for those few hours, the room sounds the way it used to, and I am small again, sitting on a stool in the corner, watching my father bring things back to life.`,
    type: "story",
    epigraph: "for my father, who fixed more than clocks",
    dateWritten: "winter, 2025",
    sortOrder: 3,
  },
];

export async function seedPoems() {
  const existingPoems = await db.select().from(poems);
  if (existingPoems.length === 0) {
    for (const poem of samplePoems) {
      await db.insert(poems).values(poem);
    }
    console.log(`Seeded ${samplePoems.length} poems`);
  }

  const existingWritings = await db.select().from(writings);
  if (existingWritings.length === 0) {
    for (const writing of sampleWritings) {
      await db.insert(writings).values(writing);
    }
    console.log(`Seeded ${sampleWritings.length} writings`);
  }
}
