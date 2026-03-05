import { db } from "./storage";
import { poems } from "@shared/schema";

const samplePoems = [
  {
    title: "the space between breaths",
    content: `there is a place i go
when the world grows too loud,
a space between breaths
where silence wears a crown.

i find it in the pause
before a sentence ends,
in the moment your eyes close
and the universe suspends.

it lives in morning light
that spills across the floor,
in the quiet understanding
of a half-open door.

some say time is a river
that carries us along,
but i have learned to linger
in the spaces between song.`,
    epigraph: "for the quiet ones",
    collection: "whispered things",
    dateWritten: "autumn, 2024",
    sortOrder: 1,
  },
  {
    title: "paper boats",
    content: `we folded our secrets into paper boats
and set them down the rain-swollen gutters,
watched them carry our confessions
past the houses of strangers.

yours was creased with apologies,
mine with the names of things
i wanted but never said aloud—
small hungers, bright and winged.

the water took them both
the same way evening takes the light:
gently, without asking permission,
into something we call night.`,
    collection: "whispered things",
    dateWritten: "winter, 2024",
    sortOrder: 2,
  },
  {
    title: "on keeping bees",
    content: `my grandmother kept bees
the way some people keep promises—
with steady hands and a faith
that sweetness would come.

she said the trick is stillness.
if you are calm enough,
they will mistake you for a flower
and tell you everything.

i think of her in grocery stores
when i hold a jar of honey up to light,
how gold looks different
when you know what it cost.`,
    epigraph: "in memory of M.",
    collection: "root & bone",
    dateWritten: "spring, 2025",
    sortOrder: 3,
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
    collection: "root & bone",
    dateWritten: "summer, 2025",
    sortOrder: 4,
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
    sortOrder: 5,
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
    sortOrder: 6,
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
    sortOrder: 7,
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
