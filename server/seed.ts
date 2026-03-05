import { db } from "./storage";
import { poems } from "@shared/schema";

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
he’s found his match.`,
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
but that doesn’t stop its smile 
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

export async function seedPoems() {
  const existing = await db.select().from(poems);
  if (existing.length > 0) {
    return;
  }

  for (const poem of samplePoems) {
    await db.insert(poems).values(poem);
  }

  console.log(`Seeded ${samplePoems.length} poems`);
}
