// UUMF Poems & Readings — edit this file to add or update poems.
// Both handbook.html and booklet.html render from this array automatically.
//
// TO ADD A POEM — copy a poem block and paste before the closing ];
// text: use backticks for multi-line; blank line between stanzas
// context: optional subtitle/attribution shown alongside author

const poems = [
  {
    title: "Dark of Winter",
    author: "Words by Shelly Jackson Denham",
    context: "Used at winter gatherings & renewal weekends",
    text: `Dark of winter, soft and still,
Your quiet calm surrounds me.
Let my thoughts go where they will,
Ease my mind profoundly
And then my soul will sing a song,
A blessed song of love eternal.
Gentle darkness soft and still
Bring your quiet to me.

Darkness, soothe my weary eyes,
That I may see more clearly.
When my heart with sorrow cries,
Comfort and caress me.
And then my soul may hear a voice,
A still small voice of love eternal.
Darkness, when my fears arise,
Let your peace flow through me.`
  },
  {
    title: "525 · Web",
    author: "Denise Levertov",
    context: "",
    text: `Intricate and untraceable weaving and interweaving, dark strand with light:
Designed, beyond
All spiderly contrivance, To link, not to entrap:
Elation, grief, joy, contrition, entwined;
shaking, changing, forever forming, transforming:
All praise, all praise to the great web.`
  },
  {
    title: "526 · Trembling with Joy",
    author: "Inuit Shaman Uvavnuk",
    context: "",
    text: `The great sea has set me in motion,
set me adrift,
moving me like a weed in a river.
The sky and the strong wind have moved the spirit inside me
till I am carried away
trembling with joy.`
  },
  {
    title: "527 · Immortality",
    author: "Richard Jefferies",
    context: "",
    text: `It is eternity now.
I am in the midst of it.
It is about me, in the sunshine;
I am in it, as the butterfly in the light-laden air.
Nothing has to come,
It is now.
Now is eternity,
Now is the immortal life.`
  },
  {
    title: "528 · I've Known Rivers",
    author: "Langston Hughes",
    context: "",
    text: `I've known rivers:
I've known rivers ancient as the world and older than the flow of human blood in human veins.
My soul has grown deep like the rivers.

I bathed in the Euphrates when dawns were young.
I built my hut near the Congo and it lulled me to sleep.
I looked upon the Nile and raised the pyramids above it.
I heard the singing of the Mississippi when Abe Lincoln went down to New Orleans,
and I've seen its muddy bosom turn all golden in the sunset.

I've known rivers:
Ancient, dusky rivers.

My soul has grown deep like the rivers.`
  },
  {
    title: "529 · The Stream of Life",
    author: "Rabindranath Tagore",
    context: "",
    text: `The same stream of life that runs through my veins night and day runs through the world and dances in rhythmic measures.
It is the same life that shoots in joy through the dust of the earth in numberless blades of grass and breaks into tumultuous waves of leaves and flowers.
It is the same life that is rocked in the ocean-cradle of birth and death, in ebb and in flow.
I feel my limbs are made glorious by the touch of this world of life.
And my pride is from the life-throb of ages dancing in my blood this moment.`
  },
  {
    title: "530 · Out of the Stars",
    author: "Robert T. Weston",
    context: "",
    text: `Out of the stars in their flight, out of the dust of eternity, here have we come,
Stardust and sunlight, mingling through time and through space.
Out of the stars have we come, up from time;
Out of the stars have we come.

Time out of time before time in the vastness of space, earth spun to orbit the sun,
Earth with the thunder of mountains newborn, the boiling of seas.
Earth warmed by sun, lit by sunlight:
This is our home;
Out of the stars have we come.

Mystery hidden in mystery, back through all time;
Mystery rising from rocks in the storm and the sea.
Out of the stars, rising from rocks and the sea, kindled by sunlight on earth, arose life.
Ponder this thing in your heart; ponder with awe:
Out of the sea to the land, out of the shallows came ferns.
Out of the sea to the land, up from darkness to light,
Rising to walk and to fly, out of the sea trembled life.
Ponder this thing in your heart, life up from sea:
Eyes to behold, throats to sing, mates to love.
Life from the sea, warmed by sun, washed by rain, life from within, giving birth, rose to love.

This is the wonder of time, this is the marvel of space;
Out of the stars swung the earth; life upon earth rose to love.
This is the marvel of life, rising to see and to know;
Out of your heart, cry wonder: sing that we live.`
  },
  {
    active: false,
    title: "429 · Come into this Place",
    author: "William F. Schulz",
    context: "Singing the Living Tradition, Reading 429 — OCR'd from UUMF Binder 2, p.01; needs proofreading",
    text: `Come into this place of peac
and let its silence heal your spirit;
Come into this place of memory
and let its history warm you soul;
Come into this place of prophecy

and power
and let its vision change you I
heart.
William F. Schultz

ae`
  },
  {
    active: false,
    title: "Commitment",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.03; needs proofreading",
    text: `Until one is committed
there is hesitancy; the chance to draw back.
Always ineffectiveness.
Concerning all acts of initiative and creation,
there is one elementary truth,
the ignorance of which kills countless ideas
and splendid plans:
that the moment one definitely commits oneself,
then Providence moves too.
All sorts of things occur to help one
that would otherwise never have occurred.
A whole stream of events issues from the
decision,
raising in one’s favor all manner
of unforeseen incidents and meetings
and material assistanc
which no man could have dreamt
would have come his way.
W.N. Murray
The Scottish Himalayan Expedition- 1951
v`
  },
  {
    active: false,
    title: "Connection",
    author: "Malidoma Some",
    context: "OCR'd from UUMF Binder 2, p.04; needs proofreading",
    text: `Human beings long for connection, .

and our sense of usefulness derives

from that feeling of connectedness.

When we are connected to our own purpose,
to the community around us,
a and to our spiritual wisdom,
2; we are.able to love an
act with authentic effectiveness.`
  },
  {
    active: false,
    title: "Dark Waters",
    author: "Beowolf",
    context: "OCR'd from UUMF Binder 2, p.05; needs proofreading",
    text: `They live in secret places, windy
cliffs, wolf dens where water pours
from the rocks, then runs underground
where mist steams like black clouds,
and the groves of trees growing out over their lake
are all covered with frozen spra
I and wind down snakelike roots that reach as far
I as the water and help keep it dark.
I ds At night that lake Burns like a torch. &
No one knows its bottom,
no wisdom reaches such depths
A deer, hunted through the woods by packs of hounds..
a stag with great horns, though driven through the forest
from faraway places,
prefers to die on those shores,
refuses to save it’s own life in that water.
It isn’t far, nor is ita pleasant spot.`
  },
  {
    active: false,
    title: "Deep Peace of the Running Wave",
    author: "Adapted from Gaelic Runes",
    context: "OCR'd from UUMF Binder 2, p.06; needs proofreading",
    text: `Deep peace of the running wave to you.
Deep peace of the flowing air to you.
Deep peace of the quiet earth to you.
Deep peace of the shining stars to you.
Deep peace of the infinite peac to you.
Adapted from Gaelic Runes`
  },
  {
    active: false,
    title: "Depends on Me",
    author: "Paul Schwalm",
    context: "OCR'd from UUMF Binder 2, p.07; needs proofreading",
    text: `Where am I going?
How can I move forward‘
Who can I trust?
This depends on me.
How am I wounded?
Who will help to heal me?
How shall I live?
I This depends on me.
My voice is opening. I
Who shall listen to me‘
What shall I say?
I This depends on me.
My heart is yearning.
Can I share these feelings?
Whom shall I love?
This depends on me.
\\bP`
  },
  {
    active: false,
    title: "Empathy",
    author: "Len Pellettieri",
    context: "OCR'd from UUMF Binder 2, p.09; needs proofreading",
    text: `Everybody’s talking about friendship

Everybody wants to have more friends

And everybody knows the way to get more I
Ig to listen all the way until the end.

Don’t just start then quickly yell your yay/nay

Or tell me what you think I want to hear

But listen deep to what you think I’m feeling

And that will bring us laughter or a tear.

But listen deep to what you think I’m feeling

And that will bring us laughter or a tear.`
  },
  {
    active: false,
    title: "Every Breath Taken In",
    author: "Robert Bly",
    context: "OCR'd from UUMF Binder 2, p.10; needs proofreading",
    text: `Every breath taken in by the
manwho loves,
~ and the woman who loves,
goes to fill the wate tank
where the spirit horses drink.
Robert Bly`
  },
  {
    active: false,
    title: "Even after all this tin",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.11; needs proofreading",
    text: `the sun never says to the
earth....

You owe me”

Look what happens with a
love like that...

I It lights the whole sky.
Hafiz
oe et`
  },
  {
    active: false,
    title: "7 Fictetiitese wrote (and he should know!)",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.12; needs proofreading",
    text: `Ever since there hav
men, man has given himself
over to too little joy. That
alone, my brothers, is our
Original sin.
_ I should believe only in a
~~ God who understood how to
dance." I
; - me An ‘-
— wae`
  },
  {
    active: false,
    title: "David Whyte",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.13; needs proofreading",
    text: `Your great mistake is to act the drama as if you were a
As if life were a progressive and cunning crime with no
witness to the tiny hidden transgressions.
To feel abandoned is to deny the intimacy of your surroundings.
Surely, even you, at times, have felt the grand array:
The swelling presence, and the chorus, crowding out your solo voice.
You must note the way the soap dish enables you,

Or the window latch grants you freedom.

Alertness is the hidden discipline of familiarity.

The stairs are your mentor of things to come,

The doors have always been there to frighten you and invite you,
And the tiny speaker in the phone is your dream-ladder to divinity.
Put down the weight of your aloneness and ease into the conversation.
The kettle is singing even as it pours you a drink,

And the cooking pots have left their arrogant aloofness and seen
the good in you at last.

All the birds and creatures of the world are unutterably themselves.
Everything is waiting for you.`
  },
  {
    active: false,
    title: "\\ pa fe aN ee",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.14; needs proofreading",
    text: `- Mourn the Phoenix dying
-_, then stop. —
Siftthe warm ashes, — .
wet them with yourtears,
~ then burn! ee 2
The Phoenix rises, =
notin our eyes, :
‘but fromthe embers_of our
# — it flies in the living memory,
Gn the flaming links we are`
  },
  {
    active: false,
    title: "The Earth Where We Stand",
    author: "UU Men's Fellowship",
    context: "Working Together to Build Community — OCR'd from UUMF Binder 2, p.15; needs proofreading",
    text: `ne The Earth Where We Stand
Sx Working Together to Build Community
ag
os One of the ways the UU Men’s Fellowship is different from gS
SS almost any other group in the “Men’s Movement” is our emphasis on Re
$3 building community. We do not just go off to a retreat once a year, &
8% enjoying a scant weekend of intimacy only to return to our ingrained §&
ay patterns of separation and invulnerability for the rest of the year. 5s
&% Instead, we create opportunities to practice our intimacy skills, week &&
SS in and week out, with a whole range of service and support activities. Re
oy We sponsor a growing number of closed support groups, that 3
$8 allow men to form strong bonds of friendship with other men.Some &
SS of these support groups have been meeting continually for nearly ten &3
SS years. In such a group men can experience deep levels of trust and Re
~ $8 affection that literally change their lives. We also offer an Open 24
a Men’s Support Group, meeting once a month on the second Thurs- a
@5 day, to allow new men to “test the waters” and find put if sucha &
SX group is right for them. SF
RS We also offer a wide range of programs on the fourth Monday - ox
ne of each month, ranging from discussion to ritual, and even playtime. <
5a To tie it all together and keep things running, we convene a RZ
$= Steering Committee meeting on the second Monday of each month. &&
; 3 This is arguably the most amazing business meeting you might ever eS
8 attend -- our check-in time has become a remarkable expression of RS
§8 sharing and caring that can erupt at any moment in tears or laughter. &
§& And all of these meetings are open to any man who would like to BS
3a attend. =x
ne In this community we seek to build a masculinity that is open, §&
38 inclusive, nonviolent, and heart-centered. We invite all men to join us is
Sx as we discover this path together. eS`
  },
  {
    active: false,
    title: "Enough Words?",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.16; needs proofreading",
    text: `How does a part of the world leave the world?
How can wetness leave water?
Don’t try to put out a fire
by throwing on more fire!
Don’t wash a wound with blood!
No matter how fast you run,
your shadow more than keeps up.
Sometimes, it’s in front!
Only full, overhead sun
diminishes your shadow.
But that shadow has been serving you!
What hurts you, blesses you.
Darkness is your candle.
Your boundaries are your quest.
I can explain this, but it would break
the glass cover on your heart,
and there’s no fixing that.
You must have shadow and light source both.
Listen, and lay your head under the tree of awe.
When from that tree, feathers and wings sprout
on you, be quieter than a dove.`
  },
  {
    active: false,
    title: "Eyes are Rou d",
    author: "S",
    context: "OCR'd from UUMF Binder 2, p.17; needs proofreading",
    text: `Oak Dog- 2017
I Eyes are round
profoundly so eye meat ewe 7
Gazing into the darkened orb
To aquaint that v st
I look into
in too
in two
your face`
  },
  {
    active: false,
    title: "FACING FEAR",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.18; needs proofreading",
    text: `Once there was a young warrior. His tez
him that he had to do battle with fear. He dic
do that. It seemed too aggressive; it was scat
seemed unfriendly. But the teacher said he h
7 and gave him the instructions for the battle.

The day arrived. The student warrior stood on one
side, and fear stood on the other. The warrior was
feeling very small, and fear was looking big.and
wrathful. They both had their weapons. The young
warrior roused himself and went toward fear,
prostrated three times, and said, “May I have
permission to go into battle with you?”

Fear said, “Thank you for showing me so much
, respect that you would ask my permission.” Then the
young warrior said, “How can I defeat your?”

There was a slight hesitation. Fear replied, “My
weapons are that I talk fast, and I get very close to your
face. Then you get completely unnerved, and you do
whatever I say.
Ifyou don’t do what I tell you, I have no power.
You can listen to me, and you can have respect for me.
You can even be convinced by me. BUT, if you don’t do
what I say, I have no power.

In that way, the student warrior learned how to
defeat fear.

Pema Chodron, When Things Fall Apart , p34-5`
  },
  {
    active: false,
    title: ". Faith V",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.19; needs proofreading",
    text: `Raised to believe to live-in fear,
That heaven and hell are far to near.
___ But this faith and fear-to me.seemed.odd, to 22 - I
I could not believe in fear of God. *
So faith for me had gone astray, I
But still I seeked to find a way. I
To know that Life was so much more,
And lack of faith burned my core. I
This community was my saving grace,
To feel the-love.as-common-place.—. ~~... - --——- 7
Embraced in vision of Global Heart, I I
And to my new friends that will never part.
Now 1 know I am Divine, . .
With faith I thought I would never find. be
So this path I take with Peace, I
Will bring me wholeness and will not cease, —
The Energy and Oneness for All, :
I’m back in Life and I’ll take this call. I
The Faith I seeked but could not see,
Was always right here inside of me. 7 C I`
  },
  {
    active: false,
    title: "\"Aman must goon aquest",
    author: "ZZ",
    context: "OCR'd from UUMF Binder 2, p.21; needs proofreading",
    text: `- I todiseover the sacred fire,
in the sanctuary ofjgis,own bell:

to te de mgt a a

I to fuel the blaze'n'the hearth . I.

I to rekindle his ardor for the earth. —_ I

2 ne. Sean en, Fire the Belly Or Being nibh } ¥`
  },
  {
    active: false,
    title: "Feeling Fucked Up",
    author: "Etheridge Knight",
    context: "OCR'd from UUMF Binder 2, p.22; needs proofreading",
    text: `Lord she’s he’s gone done left me
done packed up and split
and I with no way to make her him come back
and everywhere the world is bare
bright bone white crystal sand glistens
dope death dead dying and jiving
drove her/him away
made her him take her his laughter and her his smiles
and her his softness and her his midnight sighs-
Fuck Coltrane and music
and clouds drifting in the sky
- Fuck the sea and trees and the sky and birds
And alligators and all the animals that roam the eart
Fuck marx and mao
fuck fidel and nkrumah and Democracy and co nism
fuck smack and pot
And red ripe tomatoes
fuck joseph fuck mary fuck god jesus and all the disciples
fuck fanon nixon and malcolm
fuck the revolution
fuck freedom
fuck the whole muthafucking thing
All I want now is my woman _ partner back
So my soul can sing
sh`
  },
  {
    active: false,
    title: "For a Falling Brot",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.23; needs proofreading",
    text: `written by Tom Winnett
(in memory of Kevin J. Riley)
spring 2010
BROTHERS:
When it’s time to fix my name
to the box
Sound the chalice, light the flame
Call out my name
loud and clear so all can hear
Raise your voices in strength
To claim me for the ages
as one who:
Loved and lived
laughed and cried.

In those moments when my face or name
Crosses you thoughts....
remember me
for the time shared,
the love dared.

Love me for my heart
As I have loved yours.`
  },
  {
    active: false,
    title: "« yoo For All who see God",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.24; needs proofreading",
    text: `For all who see God,
a may God go with you.
For all who embrace life,
a may life return your affection.
q For all who seek aright path,
q may a way be found...
q And the courage to take it,
a step by step.
“ . Robert Mary Doss`
  },
  {
    active: false,
    title: "For Our World",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.25; needs proofreading",
    text: `We need to stop.
Just stop.
Stop for a moment

Before anybody

Says or does anything
That may hurt anyone else.
We need to be silent.
Just silent.

Silent for a moment

Before we forever lose

The blessing of songs

That grow in our hearts.

We need to notice.

Just notice.

Notice for a moment

Before the future slips away

- Into ashes and dust of humility.

Stop, be silent, and notice

In so many ways, we are the same.

Our differences are unique treasures.
We have, we are, a mosaic of gifts

To nurture, to offer, to accept.

We need to be.

Just be.

Be for a moment
Kind and gentle, innocent and trusting,
Like children and lambs,

Never judging or vengeful

Like the judging and vengeful.

And now, let us pray,

Differently, yet together,

Before there is no earth, no life, ;
No chance for peace.

Mattie J.T. Stepanek, September 12, 2001 7 ft`
  },
  {
    active: false,
    title: "Faicunsne 4 ee",
    author: "VAL IIELS",
    context: "OCR'd from UUMF Binder 2, p.26; needs proofreading",
    text: `2
Friendship of a
that cannot easily uv
reversed tomorrow
must have its roots in
common interests
and shared beliefs.
.) (Barbara Tuchman, 1912 G€“ 1989)
Shared by Alan Nicol`
  },
  {
    active: false,
    title: "Friendship",
    author: "\"New Hen-Deeper Hunger",
    context: "OCR'd from UUMF Binder 2, p.27; needs proofreading",
    text: `The best way for us to heal
our brother wounds and
befrienc-ourbrotirer fears &...-
‘s to spend time sharing aches
and aspirations, telling our
_ real stories, face-to-face,
brother to brother, as peers
in supportive, open places. -`
  },
  {
    active: false,
    title: "® Friendship.",
    author: "New Menpecoeclidagees",
    context: "OCR'd from UUMF Binder 2, p.28; needs proofreading",
    text: `The best way for us to heal
our brother wounds and
i fears &....
‘s to spend time sharing aches
: and aspirations, telling our
. real stories, face-to-face,
brother to brother, as peers
in supportive, open places. I`
  },
  {
    active: false,
    title: "TO THE FOUR DIRECTIONS",
    author: "Joan Goodwin",
    context: "OCR'd from UUMF Binder 2, p.29; needs proofreading",
    text: `_......(UU Hymnbook #446)
[Suggested by, TOMAS FIRLE]
Spirit of the East, spirit of air,
of morning and springtime:
Be with us as the sun rises,
in times of beginning,
times of planting.
Inspire us with the fresh breath of courage oe
as we go forth into new adventures.
ote sea 5 = == ~~ “Spirit of the South, spirit of fire, I). : =
of noontime and summer: ~ a
Be with us through the heart of the _d
_. and help us to be ever growing.
- ae Warm us with strength
i _ and energy for the work that awaits us.
: “ Spirit of the West, spirit of water,
of evening and autumn:
Be with us as.the sun sets _
i ; ; ‘and help:us to enjoy a rich harvest.
t , Flow through us with a cooling.,
healing quietaess and bring us peace.
Spirit of the North, spirit of earth,
; of nighttime and winter:
, “Be with us in the darkness,
in the time of gestation.
Ground us in the wisdom of the changing seasons
as we celebrate the spiraling journey of our lives.
a 3 - Draft of March 22, 1994`
  },
  {
    active: false,
    title: "7 Gamble Poem 1",
    author: "Oak Dog",
    context: "OCR'd from UUMF Binder 2, p.30; needs proofreading",
    text: `I stuck my neck out
From the warmth I knew..... what a gamble
I stuck my hand out
To reach you...... what a gamble
I opened my ears -
To learn what is true..... what a gamble
I trusted someone
Through and through.... what a gamble
The Doctor gave me a slap
My mother gave me the Clap
All I hear was a lot of crap
My reward, a cold dirt nap..... what a gambl
So hug me tight
Look in my eye
In the end
All words are lies
Just like in the alley
We roll them bones
Men in a circle
So they are not alone
It is not about winning
New baby’s shoes
lam here for the losing
These awful Blues
So hug me tight
Look in my eye
In the end
All words are lies... what a gamble
<> -
a`
  },
  {
    active: false,
    title: "Respecting Ethnic And. Cuttural Heritage = sien Prot",
    author: "",
    context: "OCR'd from UUMF Binder 2, p.31; needs proofreading",
    text: `. sod q : =
REACH @©)Ce
3 =! I
MultiCulturavG.
(oy AWS
e5t “ Do We Have as Much Sense as a Goose’
This spring when you see geese heading back north for the sur
‘ a"V" formation, you might be interested in knowing what scier
discovered about why they fly that way. It has been learned that as each bird
flaps its wings, it creates an uplift for the bird immediately following.
By flying in a "V" formation, the whole flock adds at least 71% greater flying range
than if each bird flew on its own. BASIC TRUTH #1: PEOPI WHO SHARE A
COMMON DIRECTION AND SENSE OF COMMUNITY CAN GET WHERE THEY
ARE GOING QUICKER AND EASIER BECAUSE THEY ARE TRAVELING ON THE
THRUST OF ONE ANOTHER.
Whenever a goose falls out of formation, it suddenly feels the drag and resistance
of trying to go it alone and quickly gets back into formation to take advantage of
the lifting power of the bird immediately in front. BASIC TR #2: IF WE HAVE
AS MUCH SENSE AS A GOOSE, WE WILL STAY IN FOR¥ TION WITH THOSE
WHO ARE HEADED THE SAME WAY WE ARE GOING.
{ When the lead goose gets tired, it rotates back in the wing and another goose ilies
Point. BASIC TRUTH #3: IT PAYS TO TAKE TURNS DOING HARD JOBS - WITH
PEOPLE OR WITH GEESE FLYING NORTH.
The geese honk from behind to encourage those up front to keep up their speed.
~—-- ~ —-BASIC TRUTH #4:..WE-NEED TO BE CAREFUL WHAT WE SA Y WHEN WE HONK
FROM BEHIND.
Finally, when a goose gets sick or is wounded by gunshot and falls out, two geese
fall out of formation and follow it down to provide help and protection. They stay
with it until it is either able to fly or until it is dead, and ther they launch out on
their own or with another formation to catch up with their group. FINAL TRUTH:
IF WE HAVE THE SENSE OF A GOOSE WE WILL STAND B EACH OTHER
LIKE THAT,
Adapted from Seattle Rotary Invocation - 1/13/88
Todd H. Fast, Sr.
& REACH Center e 180 Nickerson St., Suite 212, Seattle, WA 98109 e (206) 284-8584 = . Cy`
  },
  {
    active: false,
    title: "God in the Burrito",
    author: "Joe Camp",
    context: "OCR'd from UUMF Binder 3, p.02; needs proofreading",
    text: `He prayed at a burrito.
He sat at a fast-food stand
lowered his head
folded his hands
and prayed at a burrito.
At first the words fell almost silently
dripping on top
and running down the sides
of the lard-soaked paper-wrapped savory.
As his prayer progressed
his voice rose to a bright stage whisper
he began gesticulating
and was seized
with an inexplicable fervency
that left nary a taco enchilada
or tortilla in the place
untouched by the rasp
of protracted blessing.

God replied to him from within the burrito
with a strange burrito voice
so different from Charleton Heston's
that the man didn't recognize it
didn't hear it.

God said:
Stop blessing this burrito.
It is a meal and nothing more.
Better to thank the cow
who was force-fed slaughtered
and ground to shards for your pleasure.

Stop it, I beg you.
Save the air in your lungs
for speaking truth in difficult places.
Use the effort of language
to fashion words of liberation
that free the victims of rage and abuse.
Wrap your fervor
around acts of justice and hope.
Wave your arms
to reveal intolerance
and not to prove empty piety
to a baffled public.

These are the few and sacred moments of your life.
Do not waste them on vanity.”

Then the burrito stopped talking
and was eaten
with much licking of fingers.`
  },
  {
    active: false,
    title: "Responsive exercise",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.04; needs proofreading",
    text: `Voice 1 Go.
Voice(s)2. Go?
Voice 1 GO!
Voice 1 Go beyond.
Voice(s)2 I Go beyond?
Voice 1 GO BEYOND !
Voice 1. Go beyond beyond.
Voice(s) 2 Go behond beyond ?
Voice 1 GO BEYOND BEYOND !
All voices...... HAIL THE GOER
ahr`
  },
  {
    active: false,
    title: "HAIL THE GO)",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.05; needs proofreading",
    text: `GATE, GATE,
PARAGATE,
PARASAMGATE,
BODHI SVAHA !!
GONE, GONE,
GONE BEYOND,
GONE BEYOND BEYOND,
HAIL THE GOER !!`
  },
  {
    active: false,
    title: "- Raymond Carver.",
    author: "Ic",
    context: "OCR'd from UUMF Binder 3, p.06; needs proofreading",
    text: `: “gravy”
- No other word will do. For that's what it was. Gravy
. ‘ Gravy, these past ten years.
Alive, sober, working, loving and
4 being loved by a good woman. Eleven years
4 : ago he was told he had six months to live
a _ atthe rate he was going. And he was going
nowhere but down. So he changed his ways
somehow: He quit drinking! And the rest?
After that it was all gravy, every minute
» ; of it, up to and including when he was told about,
: a well, some things that were breaking down and
i building up inside his head. "Don't weep for me,"
L he said to his friends. “I'm a lucky man.
f I've had ten years longer than I or anyone
p expected. Pure gravy. And don't forget it." N Lye”
: ot 4 \\ cs
a`
  },
  {
    active: false,
    title: "Grandmother/father Bea",
    author: "Joe Camp",
    context: "OCR'd from UUMF Binder 3, p.07; needs proofreading",
    text: `(Comunal Growl)
Hear Us!!
We call out your name, Grandmother/father Bear !
Hear Us!!
We call our your voice, Grandmother/father Bear !!
Hear Us!!
Come, sit with us for a spell,
And break some bread with this hungry company.
We ask humbly for our assembly today.,
That you breathe into us the fire of your healing,
So that our endeavors here may one day stoke
The fading embers of broken spirits into flames afresh !!!
We ask that you wrestle playfully with our hearts.
Nudge and cheer them on as they open wide
In peace and love to both, you and to each other. .
And we ask, mother/father bear
that you grant us your fierce, fearless love:
Pour it freely into our circle
Until our faces shine with it.
Please, Grandmother/father Bear,
Let us tug at your skirt/powerful arms this season:
The boys need your attention today.`
  },
  {
    active: false,
    title: "Grandfather,",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.08; needs proofreading",
    text: `Look at our brokenness.
I We know that in all creation
I Only the human family
Has strayed from the Sacred Way
We know that we are the one
Who are divided
And we are the ones

Who must come back togethe

To walk in the Sacred Way.
> I Grandfather,
Sacred One,

Teach us love, compassion, and honor
That we may heal the earth a
And heal each other... av9 ve"
(ide EAL OVeSELVES-
From The Ojibway Indians of North America
(#518 church hymnal)`
  },
  {
    active: false,
    title: "The Grief Has Gone",
    author: "Steve McCord",
    context: "OCR'd from UUMF Binder 3, p.09; needs proofreading",
    text: `Steve McCord
The grief has gone
Underground
And because we can’t
See its enormity
And just how many of us
Are in its Trance
What we grieve
Grows bigger and more bad-ass
It demands more ground zero
Deeper sand to bury our heads
More influence to be under
A stronger anesthetic,a greater spectacle
to distract us
The game must go on entertaining us on Monday night
Fuck the brain-injured, thick-necked men in shiny painted
helmets
The corporate logo must be paraded, advertising dollars must be
raked in.
The grief has gone
Underground
And because we can’t
See its enormity
We keep growing in deformity`
  },
  {
    active: false,
    title: "Ever notice that when a family member dies",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.10; needs proofreading",
    text: `Some strange shit can start to go down?
Shock giving birth to shocking behavior
Some survivors stealing and fighting over money,
/ Some, uncharacteristically erupting in violent outburst
Fingers pointing at the other
Turn to arms, then armies
Some of us shout at the ref
Some of us shoot up a movie theater
Or shoot up heroin because our heroine has no hero
We have supposed world leaders, tyrant children swinging wild
punches
1 _ Their ego’s edging too close for comfort, near launch codes
The grief has gone
Underground
And because we can’t
See its enormity and our growing deformity
And just how many of us _
Are in its trance
Do we have a fucking chance ?
Steveiam1988@gmail.com
y`
  },
  {
    active: false,
    title: "2 Healing Come",
    author: "Malidoma Some",
    context: "OCR'd from UUMF Binder 3, p.11; needs proofreading",
    text: `Healing comes when the
individual remembe’s....(say again,
slowly) RE-MEMBERS his own
identity.... his own unique
purpose, chosen in th world of
2 ancestral wisdom... and
reconnects ..re-connects with
that world of spirit.`
  },
  {
    active: false,
    title: ". HEART TO HEART COMMITN",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.12; needs proofreading",
    text: `I commit myself to speak from my heart all duri
of sharing. I agree to be honest with myself and
also will make every effort to listen intently, ooking
directly at the person with the heart who is speaking. I will
help to create an atmosphere of trust, safety and peace
where we can feel secure in reaching our ow hearts and
communication Heart to Heart. I will honor and keep
confident all that is shared and never use it against the
person or as gossip later.
I make this commitment in the belief that love is the
greatest thing in the world and can heal, uplift harmonize,
prosper and bring peace. I claim all of these good qualities
and results for myself and others having a Heart to Heart
with me.`
  },
  {
    active: false,
    title: "Please Hear What I’m Not s",
    author: "Charles C. Finn",
    context: "OCR'd from UUMF Binder 3, p.13; needs proofreading",
    text: `(Written in prose/paragraph form to save paper)
Don't be fooled by me. Don't be fooled by the face I wear. For I
thousands masks. Masks that I’m afraid to take off, and None of
Pretending is an art that’s second nature with me, but don’t be fooled, for
God’s sake don’t’ be fooled. I give you the impression that I’m secure, that all
is sunny and unruffled with me,-within as well as without, that confidence is
my name and coolness my game, that the water’s calm and I'm in command
and that I need no one, but don’t believe me.
My surface may be smooth but my surface is my mask, ever-varying and ever-
concealing. Beneath lies no complacence. Beneath lies confusion, and fear,
and aloneness. But I hide this. I don’t want anybody to know it. I panic at the
thought of my weakness exposed. That’s why I frantically create mask to
hide behind, a nonchalant sophisticated fagade, to help me pretend, to shield
me from the glance that knows.
But such a glance is precisely my salvation, my only hope, and I know it. That
is, if it is followed by acceptance, if it is followed by love. It’s the only thing
‘ that can liberate me from myself from my own self-built prison walls from the
barriers that I so painstakingly erect. It’s the only thing that will assure .
myself, that I’m really worth something. But I don’t tell you this. I don’t dare
to. I’m afraid to.
I’m afraid you'll think less of me, that you'll laugh, and your laugh would kill
me. I’m afraid that deep-down I'm nothing and that you wi I see this and
reject me.
So I play my game, my desperate, pretending game with a f cade and
assurance without and a trembling child within. So begins he glittering but
empty parade of Masks, and my life becomes a front. I tell you everything
that’s really nothing, and nothing of what's everything, of what's crying
within. So when I’m going through my routine do not be fooled by what I’m
saying. Please listen careful and try to hear what I’m not saying, what I’d like
to be able to say, what for survival I need to say, but what I can’t say.
I don’t like hiding. I don’t like playing superficial phony games. I want to stop
playing them. I want to be genuine and spontaneous and me but you've got to
-help me. You've got to hold out your hand even when that’s the last thing I`
  },
  {
    active: false,
    title: "seem to want. Only you can wipe away from my eyes the blank",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.14; needs proofreading",
    text: `breathing dead. Only you can call me into aliveness. Each time}
and gentle, and encouraging, each time you try to understand be
really care, my heart begins to grow wings--- very small wings, t
With your power to touch me into feelings you can breathe life i
you to know that. I want you to know how important you are tc
can be a creator—and honest-to-God creator-- of the person that is me ifyou
choose to. You alone can break down the wall behind which|I tremble, you
alone can remove my mask, you alone can release me from the shadow- world
of panic, from my lonely prison, if you choose to. Please chobse to.
Do not pass me by. It will not be easy for you. Along conviction of
worthlessness builds strong walls. The nearer you approach me, the blinder I
may strike back. It’s irrational, but despite what the books may say about
man often I am irrational. I fight against the very thing I cryjout for. But] am
told that love is stronger than strong walls and in this lies my hope.
Please try to beat down those walls with firm hands but with gentle hands for
a child is very sensitive.
Who am I, you may wonder? I am someone you know very well. For I am
: every man you meet and I am every woman you meet.
Footnote: When I first saw this poem several years ago it was called “Mask”. I
fell in love with it immediately and placed it here so that I may share it with
anyone who happened by. Recently I stumbled across the web site of Charles
C. Finn and was fascinated to read about the history of this poem and how it
has been distributed in many different forms and with many different texts.
Having read the correct text, as Charles had originally written it, I liked it
even more, and I have wasted no time in replacing the erroneous version I
had with this accurate one. To read the full account for yourself, or simply to
enjoy more of Charlie’s poems, visit www.poetrybycharles¢finn.com
‘
* g (v
<a — gov”`
  },
  {
    active: false,
    title: "Has Anyone Seen the Boy",
    author: "Rumi",
    context: "Portrait of the Boy Eutyches, Egyptian, A.D. 100-150 — OCR'd from UUMF Binder 3, p.15; needs proofreading",
    text: `I ts 1
» Red Shirt
Rumi
Portrait of the Boy Eutyches
I Egyptian, A.D. 100-150
Has anyone seen the boy who used ta come here?
Round-faced troublemaker, quick to find a joke, slow
to be serious. Red shirt,
perfect coordination, sly
strong muscles, with things always in his pocket.
Reed flute, ivory pick, polished
and ready for his talent.
ms You know that one.
D
Have you heard stories about |him?
Pharoah and the whole Egyptian world
collapsed for such a Joseph.
I would gladly spend years getting word
of him, even third- or fourth-hand.`
  },
  {
    active: false,
    title: "ACADEMIC JOURNAL arnciel AYIMOS",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.16; needs proofreading",
    text: `Has Anyone Seen the Boy?": The Fate of the Bo
Becoming a Man
By Groth, Miles Article excerpt
The topic of this article is the psychological meaning and consequences of the répres
experience of being a boy in the course of his socialization to manhood. Although th. __________. _. __
sense of being a boy is a requirement for attaining manhood in nearly all cultures, the boy remains
psychologically alive, although hidden, in the older male. The features of boyhopd, why boys often frighten
us, and why boys nonetheless enchant both males and females are discussed. An explanation of our
ambivalence about boys is found in their anatomy, kinetic physicality, distinctive early experiences with
their father, and residual characteristics of the boy's early relationship with his mother and the feminine.
The article concludes with some observations about what a genuine harmonization in a male of the boy
with the man might mean for a man's relations with his father, his sons, other males, and females.
Keywords: boyhood, childhood, developmental psychology, andrology, men's studies
Has anyone seen the boy who used to come here?
Round-faced trouble-maker, quick to find a joke,
slow to be serious, red shirt.
perfect coordination, sly, strong muscled,
with things always in his pocket: reed flute,
worn pick, polished and ready for his Talent,
you know that one.
Have you heard stories about him?
-Rumi
The boy represents what may be developed, the self -renewing thing in the man
2 - Carl Gustav Jung2
So it was when my life began:
So is it now I am a man;
— So be it when I shall grow old, :
) Or let me die!

The child is father of the man... .
- William Wordsworth3

He was free, infinitely free, so free that he was no longer conscious of pressing on the ground. He was free
of that weight of human relationships which impedes movement, those tears, thase farewells, those
reproaches, those joys, all that a man caresses or tears every time he sketches out a gesture, those countless
bonds which tie him to others and make him heavy.
-Antoine de Saint-Exupéry4
My answer to Rumi's question is: Yes, and he is alive but not well, in every mal¢. The question, "Where is
the boy I was once?," is one that every male in the Western world eventually asks himself. What happens to
the boy he has been when a male is compelled to become a man?
While the experience of being a girl becomes part of a female's identity as a woman, the boy is_~
systematically, often painfully "put down" and buried inside the fully grown male. There is continuity from
girlhood to womanhood, but there is radical discontinuity between boyhood and|manhood.
In cultures exotic to the contemporary Western world, the means of eliminating the boy are often gruesome
initiation ordeals to which he must submit. Today, in Western cultures, rites de passage to manhood are not
formal, ceremonial events involving groups of boys. Instead, for the most part, each boy faces his ordeal
alone.5
In this essay, I want to show that even in the wake of powerful and emotionally painful experiences of
disavowal, the boy remains a potent, albeit hidden force in a man's life, exerting |his influence indirectly
also on the lives of other men and women, and society as a whole.6 Systematically alienated, denied,
submerged or sent into intrapsychic exile, he lurks everywhere in each man.
But why is the boy sent into hiding? And where has he gone? What has happened to him? What form does
he take encapsulated in every man's psyche and what are the disguised incarnations of the imprisoned boy
when he indicates his presence? Finally, what are the consequences for all of us pf his absence? These are
some of the questions underlying the present study.
Increased interest in boys' lives during the past 15 years or so suggests his reappearance in. the collective
Western imagination. Memoirs, novels, films and, of course, numerous sociological and psychological
studies of boyhood and the lives of boys have begun to appear regularly, yet the interest these productions
has aroused has been only 7 cautiously admitted and gingerly handled i critics and the public. ...`
  },
  {
    active: false,
    title: "Offer Honey to the Mus",
    author: "Rumi (adapted)",
    context: "OCR'd from UUMF Binder 3, p.17; needs proofreading",
    text: `Let us offer honey to the musicians
Who bring us such joy !!
Give them strong and untiring hands and voices
To keep playing their music.
Give them visions,
Like birds in love, so tha
They can bring a message to our ears.
Let them drink plentifully from the river
And grace them with strength
So their music becomes pillars of light and gives
Purpose to our lives.`
  },
  {
    active: false,
    title: "How rare it is, how lovely,",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.18; needs proofreading",
    text: `this fellowship of those
who meet together. a
Psalm #133
ait`
  },
  {
    active: false,
    title: "HOPE HURTS",
    author: "Joe Camp",
    context: "OCR'd from UUMF Binder 3, p.20; needs proofreading",
    text: `10/4/15
Hope is a Brazilian wax.
The wax (It) goes on warm and
soothing,
The strip is applied with a firm but
. gentle hand—
Then they rip the fucker off
And you are left in pain...
Bare and full of shame at your
nakedness.
That’s what hope is like.
Hope hurts like that`
  },
  {
    active: false,
    title: "THE HOUSE OF BELONGIN",
    author: "David Whyte",
    context: "OCR'd from UUMF Binder 3, p.21; needs proofreading",
    text: `(written in ‘reading’ form)
J awoke this morning in the gold light,
Turning this way and that, ... thinking, for a moment
It was one day like any other.
But the veil had gone from my darkened heart an
] thought it must have been the quiet candlelight that
Filled my room,....
It must have been the first easy rhythm with which I
Breathed myself to sleep,.. .
It must have been the prayer I said speaking'to th
; “Otherness” of the night. .
And I thought...
This is the good day you could meet your love,
This is the day you realize how easily the thread
Is broken between this world ant the next, ..
- and I found myself sitting up in the quiet pathway of light, ;
the tawny close grained cedar burning round me like fire -
e and all the angels of this housely heaven ascending
Through the first roof of light that the sun had made.
This is the bright home in which 1 live....
This is where I ask my friends to come,
This is where I want to love all the things it has taken - ‘
: me so long to learn to love
This is the temple of my adult alogeness
And I belong to the aloneness as I belong to my life
There is no house like the house of belonging.
v`
  },
  {
    active: false,
    title: "If We Do Not Honor Our Past",
    author: "Hundertwasser",
    context: "OCR'd from UUMF Binder 3, p.22; needs proofreading",
    text: `If we do not honor our past,
we lose our future.
If we destroy our roots,
we cannot grow.`
  },
  {
    active: false,
    title: "If You Can Not Smell",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 3, p.23; needs proofreading",
    text: `Rumi
If you can not smell the fragrance
Do not come into the garden of Love.
If you are unwilling to undress
Do not enter into the stream of Truth.
> Stay where you are
i do not come our way.`
  },
  {
    active: false,
    title: "If You’re Strugglin",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.24; needs proofreading",
    text: `If you’re struggling an I
your people are just
sitting there watching you
struggle...

They are not your people`
  },
  {
    active: false,
    title: "Love Myself the Way | Ar",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.25; needs proofreading",
    text: `Jai Josefs- 1984
I love myself, the way I am,
there’s nothing I need to change
’ll always be the perfect me,
there’s nothing to rearrange!
I’m beautiful and capable
of being the best me I can,
And I love myself--- just the way I am !
I love you just the way you are,
there’s nothing you need to do !
When I feel the love inside myself,
it’s easy to love you !
Behind your fears, your rage and tears,
- I see your shining star !
And I love you--- just the way you are !
I love the world the way it is
‘cause I can clearly see
That all the things I judge are done
by people just like me !
So ‘till the birth of peace on earth
that only love can bring
I will help it grow by loving everything.
I love myself the way I am
and still I want to grow
But change outside can only come
when deep inside I know
I’m beautiful and capable
of being the best me I ca
And I love myself--- just the way I am !
I love myself--- just the way I am !`
  },
  {
    active: false,
    title: "It Is a Blessing",
    author: "",
    context: "call and response — OCR'd from UUMF Binder 3, p.26; needs proofreading",
    text: `I it Is a Blessin
(call and response)
It is a blessing to be .
It is a blessing to b
It is a blessing to be here
It is a blessing to be here
»
It is a blessing to be here now e
It is a blessing to be here now
It is a blessing to be here now,,..together
It is a blessing to be here now.,... together`
  },
  {
    active: false,
    title: "It ls Better to Speak w",
    author: ": Andre Lorde",
    context: "OCR'd from UUMF Binder 3, p.27; needs proofreading",
    text: `I have come to believe over and over agail
what is most important to me must be spoken, made
verbal and shared, even at the risk of having jit bruised or
misunderstood...
And I remind myself all the time, now, that if I were to
have been born mute, or had maintained an oath of
silence my whole life long for safety, I would still have
suffered and I would still die....
We can sit in our corners mute forever while our sisters
and our brothers and our selves are wasted,... while our

, children are distorted and destroyed, while our earth is
poisoned; we can sit in our safe corners mute as
” bottles, and we will still be no more less afraid...

: __ I was going to die, if not sooner then later, whether or
not I had ever spoken myself. My silence has not
protected me. Your silence will not protect you.

_...Let us recall the times we remain silent.
.... May we find our voice.

When we speak we are afraid that our ords will
not be heard or welcomed. But we when we are silent
we are still afraid.

So it is better to speak.`
  },
  {
    active: false,
    title: "Intentionalit",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.29; needs proofreading",
    text: `Buzyness is moral laziness
because it involves refusing to
live with courage and

intentionalit`
  },
  {
    active: false,
    title: "In Our Time of Grief.",
    author: "",
    context: "OCR'd from UUMF Binder 3, p.30; needs proofreading",
    text: `In our time of grief,

we light a flame of sharing,
I the flame of ongoing life.
In this time when we search
I for understanding and
_ serenity in the face of loss,
i we light this sign of our
I quest for truth, meaning ,
I and community.`
  },
  {
    active: false,
    title: "498 · In the Quietness of This Place",
    author: "Singing the Living Tradition, Reading 498",
    context: "OCR'd from UUMF Binder 3, p.31; needs proofreading",
    text: `IN THE QUIETNESS OF THIS P.
SURROUNDED BY THE
ALL-PERVADING PRESENCE OF
THE HOLY, MY HEART WHISPERS:
KEEP FRESH BEFORE ME THE
MOMENTS OF MY HIGH RESOLVE,
THAT IN GOOD TIMES OR I
TEMPESTS, I MAY NOT FORGET
THAT TO WHICH My LIFE I
COMMITTED. KEEP FRESH
BEFORE ME THE MOMENTS OF MY
HIGH RESOLVE. I`
  },
  {
    active: false,
    title: "“In the universe,.. in all",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.02; needs proofreading",
    text: `our searching... the only
thing I find to make this
empty feeling bearable is
each other”
_ Carl Sagen
a wt 94 e`
  },
  {
    active: false,
    title: "In Times of Sudden Danger",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 4, p.03; needs proofreading",
    text: `is ; Cu
bs In the words of Rumi...
_..[n times of sudden danger most people c
_ my God!"
Why would they keep doing this if it didn't newps
Only a fool keeps going back where nothing happens.
The whole world lives within a safeguarding, fish
inside waves, birds held in the sky, the lephant,
the wolf, the lion as he hunts, the dragon, the ant,
the waiting snake, even the ground, the air,
the water, every spark floating up from the fire,
all subsist, exist, are held in the divine. Nothing
is ever alone for a single moment.
sel 4 All giving comes from There, no matter who
‘you think you put your open hand out
toward, it's That which gives.
-Rumi
<=> :
gqv`
  },
  {
    active: false,
    title: "I Was Not... I Am",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.04; needs proofreading",
    text: `AM...
As a human,
I will cease to be.
I With this in mind..
Let me find..
The authentic Me.`
  },
  {
    active: false,
    title: "I Will Shout!",
    author: "Joe Camp",
    context: "OCR'd from UUMF Binder 4, p.05; needs proofreading",
    text: `I Will Shout!
I Joe Camp
For dark generations I have born
The smear of your sanctimonious curses,
Your sidelong glances,
Your pursed-lipped distain.
The borders of my world have far too|long
Been clipped by the blade of your contempt.
But now I cast flames on my despair!
Your puny cup of intolerance will no longer contain me—
I will break it to shards with the sound of my outrage.
I will not remain your silent victim:
I swear to you now, I will shout!
> I will shout out the suffering of my queer siblings, 8
The wrath of our forebears dishonored in death.
I will shout the rising fury of a wounded army
And for all the honorable soldier: :
Poised at the edges of their endurance:
I will shout for the bullied adolescent,
Hobbled by shame and obsessio
In the face of the only desire that makes sense.
I will shout for the lesbian of color,
Her gender, ethnicity, sexuality desecrated
In an unholy trinity of oppression.
I will shout for the nameless inmate,
> Jailed for obeying the call of his passion, #`
  },
  {
    active: false,
    title: ">) Beaten, and traded like a joint",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.06; needs proofreading",
    text: `While blind eyes gather to enjoy the show
I will shout for the young woman shockec
To find herself in the body of a man
Frustration and isolation attached to her existence
Like unwanted appendages.
And I will shout for the closeted man of privilege, ,
Pressed to conform by this tiny society,
Torn between love for family, fear of extinction,
And relentless emotional destitution
i will shout for them all today!
You will not deny me the sanctity of marriage
») While shaming me for some imagined promiscuity. ae
You will not assault my body with impunity.
You will not blame me for a disease.
No, I will shout for my dignity!
I will shout for the right to exist!
I will shout till no one is ashamed to love!
I will shout till the halls of justice shake,
Till the eardrums of my oppressor
Beat in time to the rhythm of my indignation.
I will shout till you hear
God ringing in my voice, I swear,
I will shout!`
  },
  {
    active: false,
    title: "The Journey of Love",
    author: "Mohammed loral",
    context: "OCR'd from UUMF Binder 4, p.07; needs proofreading",
    text: `Where in our hearts is
That burning of desire?
It is true that we are made of dust
And the world is also made of dust,
But the dust has motes rising.
Whence comes that drive in us?
We look to the starry sky
And love storms in our hearts.
Whence comes that strom?
The journey of love is a very, long journey,
But somethimes with a sigh
you can crose that vast desert.
Search and search again
without losing hope;
You may find sometime a treasure
on you way.
My heart and my eyes are all
devoted to the vision.`
  },
  {
    active: false,
    title: "Lule",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.08; needs proofreading",
    text: `The Journey
Mary Oliver
One day you finally knew what you had tu uv,
and began,
though the voices around you kept s outing
their bad advice...
7 though the whole house began to tr mble
and you felt the old tug at your ankles.....
Mend my life!” each voice cried.
But you didn’t stop.
You knew what you had to do,
though the wind pried with its stiff fingers
at the very foundations,
though their melancholy was terrible.
It was already late enough,
and a wild night,
and the road full of fallen branches an stones.
ok ut little by little, as you left their voices behind,
Qs ‘ the stars began to burn through the sheets of clouds
and there was a new voice
{ which youslowly recognized as your own, Pp
that kept you company as you S rode
deeper and deeper into the world,
determined to do the only thing you c uld do...
determined to save the only life you ¢ uld save.`
  },
  {
    active: false,
    title: "A Jumprope Song",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.09; needs proofreading",
    text: `Name the things that make a man:
a rugged face and cheeks of tan
a stoic attitude a valiant air
a fist like a hammer and short-cropped hair
throws a football swings a bat
covers his head with a cowboy ha
scratchy beard and cold gray eyes
ain't no quitter and he never cries
powerful shoulders hairy chest
wraps ‘em up in a leather vest
beefy arms and a big beer gut
two strong legs and a tight little butt
faded levis five-oh-one
- he smokes and he spits and he shoots his gun
dirty boots and cotton socks
a pecker like steel and balls like rocks
works all day till he sweats and stinks
doesn't give a damn what anyone thinks
shows no mercy has no fear
gets rowdy with the boys but he ain't no queer.
angry drunken crazy mean
. toughest mother fucker that you've ever seen
(c) 1990 Joe Camp`
  },
  {
    active: false,
    title: "OC Kaddish",
    author: "David Ignatow",
    context: "OCR'd from UUMF Binder 4, p.10; needs proofreading",
    text: `Mother of my birth, for how long were we t
in your love and my adoration of your self?
For the shadow of a moment, as I breathed your pain
and you breathed my suffering. As we knew
of shadows in lit rooms that would swallow the light.
Your face beneath the oxygen tent was alive
but your eyes closed, your breathing hoarse.
Your sleep was with death. I was alone
with you as when I was young
but now only alone, not with you,
oe to become alone forever, as I was learning
watching you become alone.
Earth now is your mother, as you were mine, my
earth, —
my sustenance and my strength, :
and now without you I turn to your mother
and seek from her that I may meet yqu again
in rock and stone. Whisper to the stone,
I love you. Whisper to the rock, I found you.
Whisper to the earth, Mother, I have fqund her,
and I am safe and always have been.
Na`
  },
  {
    active: false,
    title: "rT) Keeping friends",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.11; needs proofreading",
    text: `When she was eleven years old, An
to her mother to complain.
I can’t manage to have friends. They all
stay away from me because I'm s
jealous.”0
Her mother was taking care of newly-born
chickens, and Anita held up one of them,
which immediately tried to escape.
The more the girl squeezed it in her hands,
: the more the chicken struggled.
> Her mother said: “try holding it gently.”0
Anita obeyed her. She opened her hands
and the chicken stopped struggling.
She began to stroke it and the chicken
cuddled up between her fingers.
Human beings are like that too,” said her I
mother. “If you want to hold onto them by
any means, they escape. But if you are kind
to them, they will remain for ever by your
side.”`
  },
  {
    active: false,
    title: "Knowing That We Do",
    author: "Marybell Cleary",
    context: "OCR'd from UUMF Binder 4, p.12; needs proofreading",
    text: `Knowing that we do not always live|u, ~- ve.
best expectations of ourselves, let us in
quietness seek the good within, which some
call the inner light, and some call "a spark of
the divine."
Knowing that we live in a society which falls far .
short of the ideal, let us in quietness resolve to
do one thing this week to aid those suffering
from want and injustice.
Knowing that the earth is our home and that
we have too often abused and poisoned it, let
us in quietness consider how we might be part
of making it more healthful for all living things.
Knowing that each of us has some'sorrow or
anxiety hidden within, let us consider in 0" ees
quietness how we may reach out to one~~ empr *
another with our smiles, our handclasps, and
our encouraging words.
pe ad pa * . _ - _— ” ee seria gis aia ah ge ais ca ae pia an`
  },
  {
    active: false,
    title: "yeas The Larger Circle",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.13; needs proofreading",
    text: `We clasp the hands of those that
go before us,
And the hands of those who
come after us.
We enter the little circle of each
other’s arms,
And the larger circle of lovers,
whose hands are joined in a dance.
And the larger circle of all creatures,
Passing in and out of life,
who move also in a dance,
To a music so subtle and
so vast that no ear hears it,
Except in fragments. I
Wendell Berry
git`
  },
  {
    active: false,
    title: "Let Us Walk Quietl",
    author: "Curran Jeffery",
    context: "OCR'd from UUMF Binder 4, p.14; needs proofreading",
    text: `Let us walk quietly
With those who have gone before
Let us. talk silently
With those who breathe no more
Let us touch with memor
Faded days of years now past
Spring river swelled with forest rain
Fed us well and made us laugh
Tender trout- that mornings’s catch-
Roasted on the river ban
That spring, those trout,
My youth are gone
But that river flows each spring
And I hear my father laugh`
  },
  {
    active: false,
    title: "Life should not be a journey tot...",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.15; needs proofreading",
    text: `grave with the intention of arriving safely
in a pretty and well preserved body, but
rather, to skid in broadside, thoroughly
used up, totally worn out, and
prociaiming.... WOW, WHAT A RIDE !!!!`
  },
  {
    active: false,
    title: "Life shrinks or expands according w",
    author: "As tr",
    context: "OCR'd from UUMF Binder 4, p.16; needs proofreading",
    text: `one's courage
Anais nin`
  },
  {
    active: false,
    title: "LITANY OF RESTORATI",
    author: "Marjorie Bowens-Wheatley",
    context: "OCR'd from UUMF Binder 4, p.17; needs proofreading",
    text: `If, recognizing the interdependence of I
we strive to build community, the strer
gather will be our salvation.
If you are black and I am white,
IT WILL NOT MATTER.
If you are female and Iam male,
IT WILL NOT MATTER.
If you are older and I am younger,
IT WILL NOT MATTER.
If you are liberal and I am conseryative,
IT WILL NOT MATTER.
If you are straight and I am gay,
IT WILL NOT MATTER.
If you are Christian and I am Jewish,
IT WILL NOT MATTER.
If we join spirits as brothers and sisters, the
pain of our aloneness will be lessened...
and THAT DOES matter!
IN THIS SPIRIT, WE BUILD COMMUNITY AND
MOVE TOWARD RESTORATION`
  },
  {
    active: false,
    title: ".. Longing",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.18; needs proofreading",
    text: `Longing and desire
my craving for intimacy— )
scream to be heard.
But the whispering
of self-doubt and eg
5 and memories of pai
trap my words
behind
a thin smile.`
  },
  {
    active: false,
    title: "To Listen Deeply",
    author: "",
    context: "Listen - Sincere — OCR'd from UUMF Binder 4, p.19; needs proofreading",
    text: `& To listen deeply is the willingr
to genuinely come to know
another person.
eres
This is an exciting possibility.
It brings a heightened sense of
awareness and focus that|we
seldom experience.
It provides the opportunity to be
truly in the present moment.
May it be so.
fo a ae .
brotuc storespheerts 4
wel as tof OWI: .`
  },
  {
    active: false,
    title: "» Ritual",
    author: "Ken Burns",
    context: "OCR'd from UUMF Binder 4, p.20; needs proofreading",
    text: `We strain to listen to the
ghosts and echoes of our
inexpressibly wise past,
and we have an obligation
to maintain these places,
y to provide thes
sanctuaries,
so that people may be in the
presence of forces larger
than those of the moment.`
  },
  {
    active: false,
    title: "Listen to Me",
    author: "Jocelyn Soriano",
    context: "OCR'd from UUMF Binder 4, p.21; needs proofreading",
    text: `You may say you’ve already heard
What I’m going to say
But you have not heard it from me,
And you don’t know my story.
Even if you say you already know,
You have not lived my life as me.
Yd The most you can do, then, is to listen.
For in listening, you may become part of my story.
And becoming part of it,
You may finally start to understand.
May we all be intentionally inclusive in
all of our communications with each other
Si`
  },
  {
    active: false,
    title: "LONG WAY TO GO",
    author: "David P. Sturtevant",
    context: "OCR'd from UUMF Binder 4, p.22; needs proofreading",
    text: `(adapted by Jaco B. ten Hove)
Made a journey to the desert
When I was needy for a friend
Met a group of other travelers
Helped me find my feet again
From a tiny little acorn
: . Does a mighty oak tree gro
Took a long time to get here
Got a long way to go
Well they showed me a mirror
Asked me what did I see
Said he looked so lost and lonel
And they told me that was me
From a scruffy patch of seedlings
Does a mighty forest gro
Took a long time to get here
Got a long way to go
In every stranger I encounter
I always find a bit of me
lf we could find some things in common a
Think what good friends we could be
From a few sincere exchanges
Does a brighter planet gro
Took a long time to get here
Got a long way to go`
  },
  {
    active: false,
    title: "Got a hundred thousand questions",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.23; needs proofreading",
    text: `And they all being with why
Makes a paralyzing work song
And a restless lullaby
From a quiet mountain spring
Does a roaring river flow
Took a long time to get here
Got a long way to go
The Holy is above uS
And deep in the ground
There’s holiness beside me
If I only look around
_ From a tiny little acorn
Does a mighty oak tree grow
Took a long time to get here
Got a long way to go
_ (Original last verse:
The lord is in his heaven
And he’s deep in the ground r
And he’s right here beside men
If I only look around)`
  },
  {
    active: false,
    title: "Lords Prayer",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.24; needs proofreading",
    text: `O cosmic Birther of all radiance and vibr_..-...
Soften the ground of our being and carve out a space
within us where your Presence can abide.

Fill us with your creativity so that we may be
empowered to bear the fruit of your ission.

Let each of our actions bear fruit in accordance with Your
desire. Endow us with the wisdom to produce and
share what each being needs to grow and flourish.

- Untie the tangled threads of destiny that bind us, as we
release others from the entanglement of past mistakes.
Do not let us be seduced by that which would divert us
from our true purpose, but illuminate the o portunities of
the present moment.
For you are the ground and the fruitful vision, the birth-
power and fulfillment, as all is gathered, as all is
gathered and made whole again.`
  },
  {
    active: false,
    title: "(essy David Wagoner.",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.25; needs proofreading",
    text: `Stand still. The trees ahead and bushes beside yo
Are not lost. Wherever you are is called Here,
And you must treat it as a powerful stranger,
Must ask permission to know it and be known
The forest breathes. Listen. It answers,
I have made this place around you,
If you leave it you may come back again, saying Here.
No two trees are the same to Raven.
No two branches are the same to Wren.
If what a tree or a bush does is lost on you,
You are surely lost. Stand still. The forest knows
Where you are. You must let it find you.
mo WHYTE ® I
anes Ser ig UNS 94D
Bo Whe Pom CO ON aa`
  },
  {
    active: false,
    title: "Love After Love",
    author: "Derek Wolcott",
    context: "OCR'd from UUMF Binder 4, p.26; needs proofreading",
    text: `The time will come
when, with elation,
you will greet yourself arriving
; at your own door, in your own mirror
and each will smile at the other’s welcome.
and say, sit here. Eat.
You will love again the stranger who was
: your self.
_ Give wine. Give bread. Give ba k your
heart

to itself, to the stranger who has loved you

_ all your life, whom you ignored

for another, who knows you by heart.

Take down the love letters-from-the-....
bookshelf,
the photographs, the desperate notes,
peel your own image from the mirror.
Sit. Feast on your life.`
  },
  {
    active: false,
    title: "Love is what we are b",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.27; needs proofreading",
    text: `with. Fear is what we learn.
The spiritual journey is the
unlearning of fear and
prejudices and the
acceptance of love back in
: our hearts.
coe
pai`
  },
  {
    active: false,
    title: "The Lowest Trees",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.28; needs proofreading",
    text: `The lowest trees have tops, the ant her gall

The fly her spleen, the little spark his heat,

And slender hairs cast shadows though but small,

And bees have stings although they be not great.

Seas have their source, and so have shallow springs,

And love is love in beggars and in kings.

Where waters smoothest run, deep are the fords,

The dial stirs, yet none perceives it move:

The firmest faith is in the fewest words,

The turtles cannot sing, and yet they love,

True hearts have eyes and ears no tongues to speak:
They hear, and see, and sigh, and then the break.`
  },
  {
    active: false,
    title: "496 TO Live in This World",
    author: "Mary Oliver",
    context: "OCR'd from UUMF Binder 4, p.29; needs proofreading",
    text: `To live in this world

you must be able

to do three things:

To love what is mortal,

To hold it against your bones knowing

your own life depends on it;

And, when the time comes to let it go,
~ to let it go.`
  },
  {
    active: false,
    title: "(READ SLOWLY)",
    author: "LOVERS AND FRIENDS",
    context: "OCR'd from UUMF Binder 4, p.30; needs proofreading",
    text: `LOVERS AND FRIENDS,

I COME TO YOU STARVED

FOR ALL YOU HAVE TO GIVE,

NOURISHED BY THE FOOD OF SOLITUDE,

A GOOD INSTRUMENT FOR ALL YOU AVE TO
TELL ME,

FOR ALL I HAVE TO TELL YOU.

WE TALK OF FIRST AND LAST THINGS,

WE SING AND LISTEN TO MUSIC TO ETHER,
WE CLIMB THE LONG HILL TO THE C METERY

- IN AUTUMN,

TAKE ANOTHER ROAD IN SPRING

TOWARD NEWBORN LAMBS.

(PAUSE)

NO ONE COMES TO THIS HOUSE
WHO IS NOT CHANGED.

I MEET NO ONE HERE WHO DOES NOT
CHANGE ME.

a\\ fr`
  },
  {
    active: false,
    title: "A Man Lost By A River",
    author: "",
    context: "OCR'd from UUMF Binder 4, p.31; needs proofreading",
    text: `Michael Bloomenthal - es aoese
foe’ There is a voice inside the body.
There is a voice and a music
a throbbing, four-chambered pear
that wants to be heard, that sits
alone by the river with its mand lin
and its torn coat, and sirigs
“for whoever will listen’ >
a song that no one wants to hear.
- But sometimes, lost, ~
. on his way to somewhere significant,
a man ina long coat, carryin
a briefcase, wanders into that sam forest.
He hears the voice and the man olin...
he sees the thrush and the dandelions,
. and he feels the mist rise over the river.
And his life is never the same.
For this having been lost.
for having strayed: from the path of h s routine,
fornogoodreason.`
  },
  {
    active: false,
    title: ">’ Man to Man",
    author: "William Ayot",
    context: "OCR'd from UUMF Binder 5, p.02; needs proofreading",
    text: `(Man Speak — minute 35:30)
I shall spare you my pain because I’M criguon,
because I’m understated, because I am my father’s son
and because the tipsy ghost of our forefathers are floating
in the air about us like a regiment of butlers swaying
slightly to and fro eyeing me suspiciously.
I can spare you my pain because I’m strong, because I’m
practiced, because I’m a right ard bastard, because the
dogs I’ve kicked like the women I’ve had, know that I’m
well tasty and that I like a drink on Fridays and
D } if they want the goodies that’s a part of the deal.
I will spare you my pain because I’m numb, because I’m
vulnerable, because I up against the wall, and because the
wall holds back the boundless waters of my grief.
If it gave, we'd all be swept away. But I don’t tell you that
because you’re a man and nobody trusts a man,.. ever!
‘ard’ = a person who does something, especially to excess
(drunkard, dulllard, braggard), German= hard, hardy,bold`
  },
  {
    active: false,
    title: "The Man Who Needed No One",
    author: "Michael Blumenthal",
    context: "OCR'd from UUMF Binder 5, p.03; needs proofreading",
    text: `THE MAN WHO NEEDED NO ONE
He wanted to need no one, not
love or thirst, not even sunrise
and the sweet amulets of water
that fall from the heavens. _
No, he wanted to be anisland — ,
of self-sufficiency, to sleep
. with his arms around the pillow,
, a jack-in-the-pulpit alone,on his throne
; in the damp woods, singing to himself
; beneath his curled umbrella.
And this is how he lived for many years—
a solitary song, a soliloquy
7 . spoken into the small mirror
; thet hung above the wash basin, , : :
with its blue towel and basket of dead flowers.
_ But something remained wrong—
a dull ache whispered from below his voice
where his heart should have been, a seed
; " rumbled in the pit of his stomach as if to suggest,
- a tree that had never grown, a stone skimming
the surface of water once and then sinking.
He grew old this way, never knowing
it had been need he had needed all along—
the sound of his own small voice
asking for a light to see by, a match
. to retrieve his heart with from the widening dark.
Michael Blumenthal
eee 328`
  },
  {
    active: false,
    title: "May | be no one’s enemy and may",
    author: "Euserius",
    context: "OCR'd from UUMF Binder 5, p.04; needs proofreading",
    text: `be the friend of that which is eternal and abides.
May I wish for every person’s
happiness and envy none.
May I never rejoice in the ill fortune
of one who has wronged me.
May I, to the extent of my power,
give needful help to all who are in want.
May I never fail a friend.
May I respect myself.
May I always kep tame that which
rages within me.
May I accustom myself to be gentle
and never be angry with others because
of circumstances.
May I know good people and follow
in their footsteps.`
  },
  {
    active: false,
    title: "May the Light Around Us...",
    author: "Kathleen McTigue",
    context: "OCR'd from UUMF Binder 5, p.05; needs proofreading",
    text: `May the light around us guide our
footsteps, on
and hold us fast to the best and
most righteous that we seek.
May the darkness around us
nurture our dreams,
and give us rest so that we may
give ourselves to the work of
. our world.
Let us seek to remember the
wholeness of our lives,
the weaving of light and shadow
"in this great and astonishing
dance in which we move.`
  },
  {
    active: false,
    title: "May We Remember Those Who Have Walked Before Us",
    author: "Paul Schwalm",
    context: "OCR'd from UUMF Binder 5, p.06; needs proofreading",
    text: `May we remember those
who have walked before us
that we may find our own
path and not get lost.`
  },
  {
    active: false,
    title: "The Message",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.07; needs proofreading",
    text: `LET US REJOICE THAT WE ARE ALIVE TODAY, PRIVILEGE
HERE IN QUEST OF LIFE'S MEANING.
THE MESSAGE IN THIS SEASON OF RENEWAL IS THAT
PRECIOUS GIFT OF NATURE, TO BE LIVED AT ITS BEST TO pr crys
AND WISELY USED.
THERE IS A STRUCTURE TO LIFE RELATED TO THE NA URAL UNIVERSE,
WHOSE LAWS CANNOT BE VIOLATED WITH IMPUNITY-- A STRUCTURE
RELATED TO OTHER LIFE AROUND US.
THOSE WHO GRAPPLE COURAGEOUSLY WITH THE EVENTS OF LIFE WILL
GET MORE JOY out OF LIVING.
THOSE WHO SO APPRECIATE LIFE AND ARE LIVING ON THE HIGH PLANE
ARE READY TO DIE AT ANY TIME.
- THE DEATH OF THE INDIVIDUAL IS THE PRICE WE P. FOR BEING, BUT ,
THE ETERNAL LIFE STREAM FLOWS ON FROM GENERATION TO
a GENERATION.`
  },
  {
    active: false,
    title: "The Morning Afte!",
    author: "Joe Camp",
    context: "OCR'd from UUMF Binder 5, p.08; needs proofreading",
    text: `10/4/15
Just a few hours ago
This altar sang with light.
Candles festooned with bright jewels at heir tips
Banished the fright of the darkness sur ounding.
But now it is morning.
The flesh of the candles has been r leased,
Into stalactites of sorrow—
Having been sacrificed,
- Bearing upon themselves the grief of us all.
There is beauty in the quiet aftermath of celebration.
The mute remnants warn us
Do NOT forget” :`
  },
  {
    active: false,
    title: "The Most Difficult",
    author: "Danish Proverb I",
    context: "OCR'd from UUMF Binder 5, p.09; needs proofreading",
    text: `mountain to cross is
the threshold. I`
  },
  {
    active: false,
    title: "A Mist of Histories",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.10; needs proofreading",
    text: `Joe Camp (1994-967)
We dare ourselves to speak
letting secrets part our lips
and before us arises
a mist of histories
borne on the stream
of our own hot breath
expanding ,
entwining
enveloping
- molecules of our stories
inhaled
you absorb a part of me
and I a bit of you
and we are no longer two
we are one--
Nol...
we are one and two--
we are three !
and we cannot stop ourselve
from the joy of it`
  },
  {
    active: false,
    title: "To My Brothers of the South",
    author: "Mel Cole",
    context: "From a letter dated March 12, 1998, accompanying the gift of a ceremonial chalice — OCR'd from UUMF Binder 5, p.11; needs proofreading",
    text: `L would like to give you my thanks for the times past and future that
allowed me to see farther than Lever imagined possible. And, I Ou
have this Chalice, for your use, as you See fit.
twas mad by me, of Mother Earth, with the brilliance of Father
with my love for you.
[have attached two writings of mine that I hope say ita bit better than this note.
TO MY BROTHERS OF THE SOUTH ,
[present to you, the courageous,
Continuing on a journey of exploration
A token of my wishes for you
This ceremonial bow! was taken from the kiln
Acherry red mass of clay
: ‘And set upon Mother Earth and then raised to Father Sky
>) From there into the container of combustibles
Where the Gods of Raku kissed, caressed and colored
As only they know how
And now when one sees their work in the bright light
One sees the textures and rich colors of Mother Earth
One sees the golden and red colors of Father Sky
One sees the imperfections of man P
And one knows the bowl
Is made from Mother Earth
And blessed by Father Sky
To be used by man
Use it as you will; itis yours
I wish for your group the continued awareness
Of the blessings you will reap
As you travel your journey of the soul
Not alone, but as Brothers,
Together, and with strength
J af`
  },
  {
    active: false,
    title: "My Pipes",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.12; needs proofreading",
    text: `Dan Walker (2010)
About deBenneville,
my heart
. and my bladder.
My pipes are constricted.
My pipes are cold, clogged,
rusty, leaky and old.
My pipes are worth more th t $75.
My pipes are holy.`
  },
  {
    active: false,
    title: "From A. Powell Davies",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.13; needs proofreading",
    text: `None of our private worlds is big eno

us to live a wholesome life in. We ne

wider world of joy and wonder, of pui puoc

and venture, of toil and tears. What are we,

any of us, but strangers and sojourners

forlornly wandering through the nighttime

until we draw together and find the meaning

of our lives in one another, dissolving our

fears in each other’s courage, making music

together and lighting torches through the
dark? We belong together. Love is what we

need. To love and to be loved. Let our

hearts be open; and what we would receive

from others, let us give. For what is given

still remains to bless the giver — when the

gift is love.

ase`
  },
  {
    active: false,
    title: "Offer Honey to the Musicians",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 5, p.14; needs proofreading",
    text: `Please God, offer honey to the Musicians
Who bring us such jo I
Give them strong and untiring hands
To keep playing their music.
») Give them visions,
= like birds in love, so that oa
They can bring Your message oO our ears.
Let them drink plenty of Your river and
Grace them with Your strength
So their music becomes the pillar of Your glory.`
  },
  {
    active: false,
    title: "tote",
    author: "Zo fr",
    context: "OCR'd from UUMF Binder 5, p.15; needs proofreading",
    text: `Offering a Space” (my title !)
We cannot change the world by a new
plan, project, or ‘dea. We cannot even
change other people by our Conv ctions, —
stories, advice and proposals.
But we can offer a space where P eople
are encouraged to disarm themselves, lay
aside their occupations and I
preoccupations and listen, with attention
and care, to the voices speaking in their
own center.
Henri Nouwen
Work of seeing is done.
Now practice heart-work...
Rilke`
  },
  {
    active: false,
    title: "The Old Interior Ange!",
    author: "David Whyte",
    context: "OCR'd from UUMF Binder 5, p.16; needs proofreading",
    text: `One day the hero sits down
Afraid to take another step
And the old interior angel limps slowly in,
With her no-nonsense compassion
>) And her old secret, ®
and goes ahead.
Namaste” you Say,
And follow`
  },
  {
    active: false,
    title: "as",
    author: "One Candle Lights Hundre",
    context: "OCR'd from UUMF Binder 5, p.17; needs proofreading",
    text: `Rumi
In our gathering one candle lights h ndreds,
We will light your path and give you courage
So you will open like a flowe
And join in our joyous laughter.
Plant the seed of truth and watch it grow.
When it spreads its branche
Come with us and sit under the blossoms.
Your eyes will open to the secret f Truth
wZ &
wf ey`
  },
  {
    active: false,
    title: "a One Too Many Morning",
    author: "Bob Dylan",
    context: "OCR'd from UUMF Binder 5, p.18; needs proofreading",
    text: `Down the street the dogs are barkin
And the day is a-gettin' dark.
As the night comes in a-fallin’
The dogs'll lose their bark.
An’ the silent night will shatte
From the sounds inside my minds,
For I'm one too many mornings,
And a thousand miles behind.
From the crossroads of my doorstep,
My eyes start to fade
J As I turn my head back to the room
Where my love and I have lai
An' I gaze back to the street
The sidewalk and the sign,
And I'm one too many mornings
An' a thousand miles behind
It's a restless hungry feeling,
That don't mean no one no good
When ev'rything I'm a-sayin
You can say it just as good
You're right from your side
I'm right from mine
We're both just too many mornings
- An' a thousand miles behind.`
  },
  {
    active: false,
    title: "by Steve McCord",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.19; needs proofreading",
    text: `Our telephone tag can go on
For weeks, tapping out
Our brotherly remorse code.
We no longer reminisce..
Lingering at the Long Island farm sta
Holding a beefsteak tomato, listening to the dry cornstalks
Rattle in the late afternoon breeze, as we both hear
The trepidation in Mom’s voice, and feel father’s eyes
Begin to shuck us from his world.

Together we learn to drain pint bottles of blackberry brandy
As small town raindrops cling to Friday night goal posts;
Best Laid Plans, three for a dollar.

Decades later we both divorced the same woman
That we married, but cannot find
The man that married them,
And everywhere we look
Answers take on the shape of an empty nest.
Now we sit on opposite shores of the continent
Not even smelling the smoke
Of the bridge we burned..
Rearranging dots we cannot connec
After father’s funeral,
The game of catch we play
With the truth
Leaves welts.`
  },
  {
    active: false,
    title: "Otherwise",
    author: "Jane Kenyo",
    context: "OCR'd from UUMF Binder 5, p.20; needs proofreading",
    text: `I got out of bed on two strong legs.....
It might have been otherwise.
I ate cereal, sweet milk,
. ripe, flawless peach.....
It might have been otherwise.
I took the dog uphill to the birch wood.
All morning I did the work I pre.
At noon I lay down with my mate...
It might have been otherwise.
We ate dinner together
at a table with silver candlesticks...
It might have been otherwise.
,
I slept in a bed in a roo
with paintings on the walls,
and planned another da
just like this day.
But one day, I know....
it will be otherwise`
  },
  {
    active: false,
    title: "Our assignment is to offer a space",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.21; needs proofreading",
    text: `where men are encouraged.to disarm
themselves, lay aside their occupations
and preoccupations and listen, with
attention and care, to the voices speaking
in their own center. I`
  },
  {
    active: false,
    title: "concnnbgh QUOTE",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.22; needs proofreading",
    text: `A PEBBLE CAST INTO A POND CAUSES
RIPPLES THAT SPREAD IN ALL DIRECT!

EACH ONE OF OUR THOUGHTS, WORD:
DEEDS IS LIKE THAT. NO ONEHAS A RIGHT
TO SIT DOWN AND FEEL HOPELESS. THERE'S
TOO MUCH WORK TO DO."`
  },
  {
    active: false,
    title: "People Crave Two Things",
    author: "Malidoma Some",
    context: "OCR'd from UUMF Binder 5, p.23; needs proofreading",
    text: `Whether they are raised in indigenous
Or modern culture,
There are two things that people crave:
-the full realization of their innat gifts, and...,
xy - to have these gifts approved, ac nowledged,
= and confirmed. .
There are countless people in the West
whose efforts are sadly wasted
because they have no means of expressing
: their unique genius.
In the psyches of such people
there is an inner power and authority
that fails to shine because the
world around them is blind to it.
oy`
  },
  {
    active: false,
    title: "J Prayer for All Beings",
    author: "Joanna Macy",
    context: "OCR'd from UUMF Binder 5, p.24; needs proofreading",
    text: `We call first on the Beings of the Past.
Be with us now, all you who have gone before, you ot
ancestors and teachers. You who walked and loved é
faithfully tended this Earth, be present to us now that we may
carry on the legacy you bequeathed to us. Silently in our
hearts we say your names and see your faces...
We call also on the Beings of the present.
All you with whom we live and work on this endangered
planet, 2!i you with whom we share this blink (brink) of time, I
be with us now. Fellow humans and and brothers and sisters
of other species, help us open to our collective will and wisdom.
Silently we say your names and picture your faces....
Lastly, we call on the Beings of the Future.
All you who will come after us on this Earth, be with us now.
All you who are waiting to be born in the ages to come, it is for
your sakes, too, that we work to heal our world. We cannot
picture your faces or say your names-you have none yet- but
we would feel the reality of your claim on life. It helps us to be
faithful in the task that must be done, so that there will be for
you, as there was for our ancestors, blue sky, fruitful land,
clear waters.`
  },
  {
    active: false,
    title: "Pushing Throug",
    author: "Rilke",
    context: "OCR'd from UUMF Binder 5, p.25; needs proofreading",
    text: `May 1, 2007
_ It’s possible Iam pushing through solid
rock
in flintlike layers, as the ore lies, alone;
I am such a.long way in I see no way
through,
and no space: everything is close to my
face,
and everything close to my face is stone.
I dont have much knowledge yet in grief
so this massive darkness makes me small.
You be the master: make yourself fierce,
break in:
then your great transforming will happen
to me,
and my great grief cry will happen to you.`
  },
  {
    active: false,
    title: "Religion oe",
    author: "Vincent B. Silliman",
    context: "OCR'd from UUMF Binder 5, p.26; needs proofreading",
    text: `Let religion be to us life and jOy.
Let it be 2 voice of renewing challenge to the b
have and may be; let it be a call to generou a
Let religiion be tous 4 dissatisfaction with things that
are, which bids us serve more eagerly the true and the
right.
Let it be the sorrow that opens for us the way of
sympathy, understanding, and service to s ffering
humanity.
Let religion pe to us the wonder and jure of that which
is only partly known and understood:
An eye that glories in nature’s majesty an beauty, and
a heart that rejoices in deeds of kindness and of
courage.
I Let religion be to uS security and serenty because of
its truth and beauty, and because of the enduring worth
and power of the loyalties which it enge ders;
I Let it be to US hope and purpose, and a discovering of
opportunities to express Our best throu h daily tasks:
Religion, uniting US with all that is admi able in human
beings everywhere,
Holding before our eyes a prospect of the better life for
humankind, which each may help to ake actual.`
  },
  {
    active: false,
    title: "Fall Renewal 2016 (Opening/Closing)",
    author: "Oak Dog",
    context: "OCR'd from UUMF Binder 5, p.28; needs proofreading",
    text: `POEM by Oak Dog
OPENING
Put your hand in mine, Brother,
Hold on good and tight.
We're not shaking hands, Brother,
Just before a fight.
We reach out here in safety,
Peaceful as a dove.
We hold this place a refuge,
We fill it with our love.
I open my heart to you, Brother.
Will you open yours to me?
In many ways I’m blind, Brother.

Will you help me to see?

ww Like a sailor needs a lighthouse
To gain the safety of the shore.
Let us cast a ray of hope out
To all who cross this door.
CLOSING
Now you do not leave me, Brother.
I do not leave you.
You always will be with me, Brother,
No matter what I do.
You took my hand
And gave me yours,
My heart too, my friend.
Our spirits clasp in binding love
Until we meet again. .

ve`
  },
  {
    active: false,
    title: "Terms and Symbolism",
    author: "",
    context: "OCR'd from UUMF Binder 5, p.29; needs proofreading",
    text: `_ Beloved, Friend, God in His loving aspect
King
The lover The Sufi in search of the Beloved .
Burning The process of purification of the soul .
Darvish, Dervish Sufi mystic !
Drunk, drunkenness _Intoxication with the love of God
Reed Longing for return to the source
Killing Breaking one's attachment to the ego
Nightingale Symbol of the soul's longing ,
Ocean The limitless universe of God
Rose Symbol of the beauty of the Beloved

- Rose-garden Paradise and eternal beauty
Sema, Sama Spiritual whirling dance of the darvishes
Sufi Mystic in search of the Beloved
Wine Symbol of the ecstasy of the love of God _
Veil Symbolizes the layers of the ego that
separate the Self from the Beloved
Joseph The son of Jacob, symbol of Divine Beauty`
  },
  {
    active: false,
    title: ". The Core of Masculinity",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 5, p.30; needs proofreading",
    text: `The core of masculinity does not derive
from being male,
nor friendliness from those who console.

Your old grandmother says, “Maybe you shouldn’t
go to school. You look a little pale.”

Run when you hear that.
A father’s stern slaps are better.

Your bodily soul wants comforting.

The severe father wants spiritual clarity.

He scolds but eventually

leads you into the open.

Pray for a tough instructor

to hear and act and stay with you.

We have been busy accumulating solace.

Make us afraid of how we were.

I honor those who try

to rid themselves of any lying,

who empty the self

and have only clear being there.`
  },
  {
    active: false,
    title: "F ~~ When from that tree, feathers and wings sprout",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.02; needs proofreading",
    text: `: on you. be quieter than a dove.
yo When a frog slips into the water, the snake
Cannot get it. Then the frog climbs back out
and croaks. and the snake moves toward him again.
Even if the frog learned to hiss, still the snake
would hear through the hiss the information
he needed, the frog voice underneath.
But if the frog could be completely silent.
: * then the snake would go back to sleeping.
and the frog could reach the barley.
The soul lives there in the silent breath.
And that grain of barley is such that,
when you put it in the ground, I
it grows. : I
I
Are these enough words, I
Or shall I squeeze more juice from this? I
Who am I, my friend? I
I
Rumi I`
  },
  {
    active: false,
    title: "The Guest House",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.03; needs proofreading",
    text: `This being human is a guest house.
Every morning a new arrival.
A joy, a depression, a meanness,
some momentary awareness comes
as an unexpected visitor.
Welcome and entertain them all!
Even if they’re a crowd of sorrows,
who violently sweep your house
; empty of its furniture,
still, treat each guest honorably.
He may be clearing you out
for some new delight.
The dark thought, the shame, the malice,
meet them at the door laughing,
and invite them in.
Be grateful for whoever comes,
because each has been sent
as a guide from beyond. Rumi`
  },
  {
    active: false,
    title: "Quietness",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 6, p.04; needs proofreading",
    text: `Inside this new love, die.

Y our way begins on the other side.

Become the sky.

Take an axe to the prison wall.

Escape.

Walk out like someone suddenly born into color.
- Do it now.

You’re covered with thick cloud.

Slide out the side. Die,

and be quiet. Quietness is the surest sign

that you’ve died.

Your old life was a frantic running

from silence.

The speechless full moon

comes out now.`
  },
  {
    active: false,
    title: "Say Yes QUICKLY po. 2s",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.05; needs proofreading",
    text: `Forget your life. Say God is Great. Get up.
You think you know what time it is. It’s time to pray.
You’ve carved so many little figurines, too many.
Don’t knock on any random door like a beggar.
Reach your long hand out to another door, beyond where
you go on the street, the street
where everyone says, “How are you?”
and no one says How aren’t you?
Tomorrow you’ll see what you’ve broken and torn tonight,
thrashing in the dark. Inside you
there’s an artist you don’t know about.
- He’s not interested in how things look different in
moonlight.
If you are here unfaithfully with us,
you’re causing terrible damage.
If you’ve opened your loving to God’ love,
you're helping people you don’t know
and have never seen.
Is what I say true? Say yes quickly,
if you know, if you’ve known it
from before the beginning of the universe.
Rumi- translated by Coleman Barks and John Moyn`
  },
  {
    active: false,
    title: "Checkmate by Rumi",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.06; needs proofreading",
    text: `Borrow the beloved’s eyes.
Look through them and you’ll see the beloved’s face
everywhere. No tiredness, no jaded boredom.
“] shall be your eye and your hand and your loving.”
Let that happen, and things
you have hated will become helpers.
A certain preacher always prays long and with enthusiasm
for thieves and muggers that attack people
on the street. “Let your mercy, O Lord,
cover their insolence.”
He doesn’t pray for the good, ;
but only for the blatantly cruel. I
Why is this? His congregation asks. .
Because they have done me such generous favors.
Every time I tum back towards the things I want.
I run into them, they beat me, and leave me nearly dead
in the road, and I understand, again, what they want
is not what I want. They keep me on the spiritual path.

- That’s why I honor them and pray for them.”
Those that make you return, for whatever reason, I
to God’s solitude, be grateful to them.
Worry about the others, who give you
delicious comforts that keep you from prayer.

Friends are enemies some times, and enemies friends. I
There is an animal called an ushghur, a porcupine. I
If you hit it with a stick, it extends its quills I
and gets bigger. The soul is a porcupine, I
made strong by stick-beating. I
So a prophet’s soul is especially afflicted,
because it has to become so powerful.
I
A hise is soaked in tanning liquor and becomes leather. I
If the tanner did not rub in the acid, I
the hide would get foul-smelling and rotten. I
The soul is a newly skinned hide, bloody and gross. I
Work on it with manual discipline, I
and the bitter acid of grief, - I
and you'll become lovely, and very strong. I`
  },
  {
    active: false,
    title: "fo If you can’t do this work yourself, don’t worry,",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.07; needs proofreading",
    text: `You don’t even have to make a decision,
one way or another. The Friend, who knows
a lot more than you do, will bring difficulties, yu
and grief, and sickness,
as medicine, as happiness,
as the essence of the moment when you’re beaten,
when you hear Checkmate, and you can finally say,
with Hallaj’s voice,
J trust you to kill me.`
  },
  {
    active: false,
    title: "When a frog slips into the water, the snake",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 6, p.08; needs proofreading",
    text: `Cannot get it. Then the frog climbs back out
and croaks, and the snake moves toward him again.
Even if the frog learned to hiss, still the snake
would hear through the hiss the information
he needed, the frog voice underneath. herd
Duk

But if the frog could be completely silent, 7
then the snake would go back to sleeping,
and the frog could reach the barley.
The soul lives there in the silent breath.
And that grain of barley is such that,
when you put it in the ground,
it grows.

Are these enough words,
Or shall I squeeze more juice from this?
Who am I, my friend?`
  },
  {
    active: false,
    title: "Who Makes These Changes?",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 6, p.09; needs proofreading",
    text: `Who makes these changes?
I shoot an arrow right.
It lands left.
I ride after a deer and find myself
chased by a hog.
I plot to get what I want
and end up in prison.
I dig pits to trap others
and fall in.
I should be suspicious
of what I want.`
  },
  {
    active: false,
    title: "To Risk",
    author: "Anonymous",
    context: "OCR'd from UUMF Binder 6, p.10; needs proofreading",
    text: `To laugh is to risk appearing the
fool.
To weep is to risk appearing
sentimental.
To reach out for another is to risk
exposing our true self.
To place our ideas- our I
dreams- before the crowd is .
: to risk loss. .
To love is to risk not being loved I
in return. I
To hone is to risk despair.
To try is to risk failure. I
To live is to risk dying. I
Anonymous I °
U2 Ar`
  },
  {
    active: false,
    title: "Risk",
    author: "Michelle Mckee",
    context: "OCR'd from UUMF Binder 6, p.11; needs proofreading",
    text: `- by Michelle Mckee
There are no guarantees .
Life throws things at you _
You can catch or miss them
But they will come, ready or not I
I always looked for the real thing I
Never trusting in the possibility,
Risk-taking not my forte I
Staying safe at all costs
Even playing it safe is not certain
Safe has hurt me I
Zero risk gets zero gain ® _
-— Sometimes playing it safe costs you more a
I v 2 I
It has me, g&
In not fighting the battle oH ES
you may lose the war Se
In ‘not believing in a dream I ag s I
You may never sleep peacefully again 5 2 Be
a Bo
So let go of the fear _ E 5 §
Reach out for the flame & = ese
So what if you get burned : x = 0.8 &
Better that then numb for life g S56 o's
© com &
; ; B £88y .
Better to remember passion and joy 2 38 & &
Along with the pain and tears an
Then to have no memories worth
tL ‘ fv AY`
  },
  {
    active: false,
    title: "-~ RITUALS WILL INDEED HAVE",
    author: "CONSEQUENCES- ALL OF THEM HEL",
    context: "OCR'd from UUMF Binder 6, p.12; needs proofreading",
    text: `Civilization advances because we have the
ability to pass on culture to the next
generation. We don’t have to start from
scratch like other animals. But, unlike the
Chumash,(a native Indian tribe in entral
California), most Americans have stopped
passing on the cultural gains of ritual and
-~ consciousness, while we continue to pass
~ on the gains in technology. I
I
Rituals will indeed have consequences- all
of them healthy. I >
Karl Marlantes
From: “What it is Like to Go to War”`
  },
  {
    active: false,
    title: "RITUALS",
    author: "Robert Fulghum",
    context: "OCR'd from UUMF Binder 6, p.14; needs proofreading",
    text: `From beginning to end, the rituals of our lives
shape each hour, day, and year.
Everyone leads a ritualized life:
Rituals are repeated patterns of meaningful acts.
if you are mindful of your actions,
you will see the ritual patterns.
{you see the patterns,
you may understand them. (
If you understand them
you may enrich them.
In this way, the habits of a lifetime
become sacred.
Is this so?`
  },
  {
    active: false,
    title: "7 A Ritual to Reading to Each O",
    author: "William Stafford I",
    context: "OCR'd from UUMF Binder 6, p.15; needs proofreading",
    text: `If you don't know the kind of person I ama
don't know the kind of person you are a pa
that others made may prevail in the world and
following the wrong god home we may ‘tise our
star. For there is many a small betrayal in the
mind, a shrug that lets the fragile sequence
break sending with shouts the horrible errors of
childhood storming out to play through the broken
dyke. And as elephants parade holding each
elephant's tail, but if one wanders the circus won't
find the park, I call it cruel and maybe the root of all
cruelty to know what occurs but not recognize the
_ fact. And so I appeal to a voice, to som sthing
~ shadowy, a remote important region in "I who
talk: though we could fool each other, we should
consider-- lest the parade of our mutual le get lost
in the dark. For it is important that awake people
be awake, or a breaking line may discourage them
back to sleep; the signals we give--yes or no, or
maybe-- should be clear: the darkness around us is
deep. I`
  },
  {
    active: false,
    title: "a Rituals",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.16; needs proofreading",
    text: `To be human is to be religious.
To be religious is to be mindful.
To be mindful is to pay attention.
To pay attention is to sanctify existence.
Rituals are one way in which attention is paid.
Rituals arise from the stages and ages of life.
Rituals transform the ordinary into the holy
Rituals may be public, private, or secret.
Rituals may be spontaneous or arranged.
Rituals are in constant evolution and reformation.
Rituals create sacred time.
Sacred time is the dwélling place of the Eternal.

> Haste and ambition are the adversaries of sacred time.

Is this so?
Robert Fulgrums.book..
From Time to Time - Rituals of our Lives”`
  },
  {
    active: false,
    title: "See Clearly |",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.18; needs proofreading",
    text: `Know what is !!
Act without hesitation !!!`
  },
  {
    active: false,
    title: "Se. Today tor What i+",
    author: "J",
    context: "OCR'd from UUMF Binder 6, p.19; needs proofreading",
    text: `The point is to see [today] for
what it is because it will be
gone before you know it. If
you waste it, it is your life tha
you are wasting. If you look
the other way, it may be the
moment you’ve been waiting
for always that you’re
missing. All other days have

> _ either disappeared into
darkness and oblivion or not
yet emerged from them. Tod 3
is the only day there is.

(Frederick Buechner, b. 1926)`
  },
  {
    active: false,
    title: "LS cs",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.20; needs proofreading",
    text: `Seek the Wisdom (He
Seek the wisdom
That will untie your knot.
Seek the path
That demands your whole being.
>) Leave that which is not,
ws
but appears to be
Seek that which is
But is not apparent.`
  },
  {
    active: false,
    title: "#eoo TO Serve the People",
    author: "Saadi",
    context: "OCR'd from UUMF Binder 6, p.21; needs proofreading",
    text: `To worship God is nothing other than
to serve people. I
It does not need rosaries, prayer
carpets, or robes.
All peoples are members of the I
same body, created from one essence.
If fate brings suffering to one ©
member, I
The others cannot stay atrest. _`
  },
  {
    active: false,
    title: ") Sincere Listenin",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.22; needs proofreading",
    text: `To listen deeply is the willingness I
to genuinely come to know
another person.
This is an exciting possibility.
> . .
It brings a heightened sense of
awareness and focus that we
seldom experience.
It provides the opportunity to be
truly in the present moment.
May it be so. a`
  },
  {
    active: false,
    title: "Anthony Mtuaswa Johnson",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.23; needs proofreading",
    text: `Iam a sinner in winter
A ‘wanna be angel in fall,
Falling free form
Shaped like a snow flake
Floating like a dream.
Dreaming of a place with no race
Heart open, eyes with no face.
Facing a wall of red stone,
Climbing on top of Ancestor Bone.
Boning up on babble,
Masquerading as Truth,
Full of Contempt.
Iam a sinner in winter,
You too,
Nobody’s exempt !
Falling free form,
Shaped like a snow flake
Floating like a dream.

») Dreaming of a place with no race
Heart open, eyes with no face.
Facing a wall of red stone,
Climbing on top of Ancestor bone.
Boning up on babble,
Masquerading as truth,

Full of Contempt,
Iam a sinner in winter,
you too,
Nobody’s exempt !

Ahh’, but spring will arrive
When winter crumbles,
Leaving traces of what will come,
Beliefs we thought were so real
Turn out to be bubble gum.

In a wrapper,

Dressed oh so dapper,
Mimicking the original call.
Me, I’m just a sinner in Winter,
A ‘wanna be angel in Fall.`
  },
  {
    active: false,
    title: "Quote from movie",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.24; needs proofreading",
    text: `— “Smoke”
At the end when Auggie Wren(the s
shop owner played by Harvey Keitel) had
just shared a story with the writer, Paul
Benjamin (played by William Hurt) this
’ exchange took place. ‘ :
Harvey Keitel a
. “Shit, if you can’t share your secrets”.
. (stories) with your friends then what kind of
a friend are you?”
William Hirt
Exactly,.... Life just wouldn’t be worth
living, would it?”`
  },
  {
    active: false,
    title: "Sometimes",
    author: "David Whyte",
    context: "(Everything Is Waiting for You) — OCR'd from UUMF Binder 6, p.25; needs proofreading",
    text: `Sometimes
if you move carefully
through the forest

breathing
like the ones
in the old stories

who could cross
a shimmering bed of dry leaves
without a sound,

you come
to a place
whose only task

is to trouble you
with tiny
but frightening requests

conceived out of nowhere
but in this place
beginning to lead everywhere.

Requests to stop what
you are doing right now,
and

to stop what you
are becoming
while you do it,

questions
that can make
or unmake
a life,

questions
that have patiently
waited for you,

questions
that have no right
to go away.`
  },
  {
    active: false,
    title: "A SONG OF LIFE",
    author: "Albert J. Atkins (1905-San Francisco) I",
    context: "OCR'd from UUMF Binder 6, p.26; needs proofreading",
    text: `Awake, arise, listen to the song of life. It has
gladness, and strains of sorrow, disappoint
despair, yet even these are softened by the sweet
pathos and of love. I
At first, all may seem confusion and you may declare that
all is discord; but wait, strive to catch the deeper melody,
for the song is there. It may not be judged by any one note,
nor even by any one strain; you must catch the whole
theme, then all discord will be lost in the complete
harmony of the mighty song. Perhaps you have only heard
the voices of the storm and the whirlwind which make the
- earth tremble as if in fear; listen again, you will hear other
voices, for there are many in the song of life. After the
mighty peals of thunder have ceased, after the clouds and
storm have vanished, then, in the stillness of the hour, will
be heard the minor notes, the expressions of melody which
awake the slumbering emotions of the soul. Listen to the
note of one chirping insect, then another, and another’
follow upward from these infinitesimal singers, you will
hear the song of birds, then the lowing of a distant herd, all
full of music for him who hath ears to hear. These songs
are borne upon the bosom of the breezes, to the flowers and
trees of the woodland, until all the voices of Nature blend
in one grand symphony- this is the song of life.`
  },
  {
    active: false,
    title: "7 Sorrow Has",
    author: "Steve McCord",
    context: "OCR'd from UUMF Binder 6, p.27; needs proofreading",
    text: `Sorrow has two eyes, with jackrabbit weather,
Which doesn’t make our tears invisible,
Only invincible, to see us through, to see right through us.
Crossing tracks laid before flesh met flame,
Sorry has two holes: an entry and exit wound.
Where one is hidden, decades can be spent searching
Or kneeling at the alter of stuttering vows.
Sorrow has a place
For a forefinger and thumb, to lift and carry
And then set down.
Who of us knows how to make a friend
Of emptiness, an acquaintance of grasping?
Floor boards creak, once the porch light goes cold.
Sorrow has two rings, never to we thee;
No volume, just waves and trembles-
Two dials that twist
Us until we tune in
To hear our own broadcast.
Sorrow has horns enough to shred any bull-fighter’s cape and
Cavorts with crocodiles at empty cribs and packed funerals;
Meaning doubled over, as if an artist drawing blood.
Sorrow has big plans and sore nipples;
She waits in her evening dress
In a cab at the curb of joy’s last know address.
Like a noose or black ice, sorrow gives us the slip,
Or the finger, or the next dance.`
  },
  {
    active: false,
    title: "_ #80 SOrrow will one day turn to joy.",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.28; needs proofreading",
    text: `Sorrow will one day turn to joy. All
that breaks the heart and oppresses
the soul will one day give place to
peace and understanding and everyone
will be free. I
Paul Robbson I
dott`
  },
  {
    active: false,
    title: "Spirit of the Moment",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.29; needs proofreading",
    text: `wrarkr-

Here in this hgly place, on this day of fadin
and coming Spring, let us give ourselves to the
the moment and find the Sacred Oneness whic
all life together.

Knowing that much is beyond our ability to
change, life calls us still to act in compassion and
fairness wherever the opportunity presents itself.

Let us seize the strength of ritual.

We are hungry for the lessons of the past and for
guidance ‘oward the promise of the future. May we be
open to ail that expands our awareness, and welcome
all to emtcr our embrace.`
  },
  {
    active: false,
    title: "Start Close In",
    author: "David Whyte",
    context: "OCR'd from UUMF Binder 6, p.30; needs proofreading",
    text: `Start close in, don’t take the second step
or the third, start with the first thing,
close in, the step you don’t want to take.
I Start with the ground you know,
the pale ground beneath your feet,
your own way of starting the conversation.
Start with your own question,
give up on other people’s questions,
i don't let them smother something simple.
To find another’s voice, follow your own voice,
wait until that voice becomes a private ear
listening to another.
Start right now, take a small step ,
. you can call your own
don't follow someone else’s heroics,
be humble and focused, start close in,
don’t mistake the other for your own.
Start close in, don’t take the second step
or the third, start with the first thing close in,
the step you don’t want to take.`
  },
  {
    active: false,
    title: "Two Friends were walking through the desert.",
    author: "",
    context: "OCR'd from UUMF Binder 6, p.31; needs proofreading",
    text: `During some point of the journey, they had an argument;
and one friend slapped the other one in the face.

The one who got slapped was hurt, but without
saying anything, wrote in the sand:

Today my best friend slapped me in the face”

They kept on walking until they found an oasis
where they decided to take a bath. The one who had
been slapped got stuck in the mire and started drowning,
but the friend saved him.

After he recovered from the near drowning, he

; wrote on a stone:
; “Today my best friend saved my life”

The friend who had slapped and saved his best
friend asked him, “After I hurt you, you wrote in the sand
and now, you wrote on a stone... why?

The friend replied, “When someone hurts us we
should write it down in sand, where winds of forgiveness
can erase it away.

But, when someone does something good for us,
we must engrave it in stone where no wind can ever
erase”

Learn to write your hurts in the sand and to carve
your benefits in stone. pight now

What are you so thankful for/that
you like to carve it in stone?
wovl a
L/ TC`
  },
  {
    active: false,
    title: "STORIES",
    author: "Reid Belton -agéa",
    context: "OCR'd from UUMF Binder 7, p.02; needs proofreading",
    text: `(Side 1 - 10:30)
A stor#y is not just words. It is the
domain of creation- the structure of
hesitations,.. the place of aggrevation. It is
the top of all the mountainsides.
When you tell a story, you’re telling the
words of life, singing through history and
_. painting the colors of the wind. You are
speaking the eternal sadness and the
blissful spells of happiness.`
  },
  {
    active: false,
    title: "SUFFERING IN",
    author: "SACRED SPACE",
    context: "OCR'd from UUMF Binder 7, p.03; needs proofreading",
    text: `~ - In Sacred space a person
suffers —
what they’ve always needed
I to suffer
but couuldn’t suffer alone.
OO co`
  },
  {
    active: false,
    title: "The Summer Da",
    author: "Mary Oliver",
    context: "OCR'd from UUMF Binder 7, p.04; needs proofreading",
    text: `Who made the world?
Who made the swan, and the black bear?
Who made the grasshopper?
This grasshopper,, I mean....
the one who has flung herself out of the grass,
the one who is eating sugar out of my hand,
who is moving her jaws back and forth
instead of up and down..
who is gazing around with her enormous
and complicated eyes.
Now she lifts her pale forearms and
thoroughly washes her face.
Now she snaps her wings open, and floats away.
I don't know exactly what a prayer is.
I do know how to pay attention,
_ how to fall down into the grass,
how to kneel down in the grass,
how to be idle and blessed,
how to stroll through the fields,
which is what I have been doing all day.
Tell me what else should I have done?
Doesn’t everything die at last, and too soon?
Tell me, what is it you plan to do with
your one wild and precious life?`
  },
  {
    active: false,
    title: "Stay in the Place You ArePlanted",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.05; needs proofreading",
    text: `Lift your flowers to the sun,
Reach out your branches to gather the rain,
Sow your seeds in the wind -- I
But settle your roots in the soil.
Embrace the dark earth where you find yourself,
Let your toes flirt - o
with the toes of those around you:
Grow ina patch: like blackberries --
Share your thorns.against onslaught,
But your sweet fruit with the passerby: ah
Grow in-a forest like trees ae ae I [ .
Dance with the spruce and the maple,
Cast your shadow-on ferns underfoot,
Break up the rocks for the earthworms,
Adorn your boughs with the sparkle of birds.
Stay ingheplace you are planted: =
By the beauty of those whom you touch,
oe ee I`
  },
  {
    active: false,
    title: "422 · Surely the Lord Is in This Place",
    author: "Singing the Living Tradition, Reading 422",
    context: "OCR'd from UUMF Binder 7, p.06; needs proofreading",
    text: `Surely the Lord is in this place -- and I did not know it.
How awesome is this place! This is none other than the
house (a place) of God, and this is the gate of heaven.`
  },
  {
    active: false,
    title: "Sweat Lodge Prayer (ancien",
    author: "Author Unknown",
    context: "OCR'd from UUMF Binder 7, p.07; needs proofreading",
    text: `Grandfather, mysterious one,
We search for you along this
Great red road you have set us on.
Sky Father, Tunkashila, .
We thank you for this world.
We thank you for our existence.
We ask only for your blessing
and for your instruction.
Grandfather, Sacred One,

Pe Put our feet on the holy path

That leads to you.
And give us the strength and the
will to lead ourselves and our children
past the darkness we have entered.
Teach us to heal our selves,
to heal others and to heal the world.
Let us begin this very day,
this very hour,
the great healing to come.
Let us walk the Red Road in Peace.

ZA`
  },
  {
    active: false,
    title: "Take This Sorrow",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.08; needs proofreading",
    text: `Take this sorrow to thy leu
and make it a part of thee,
and it shall nourish thee I
‘till thou art strong again.`
  },
  {
    active: false,
    title: "Taking a Risk",
    author: "Jane Lomas",
    context: "OCR'd from UUMF Binder 7, p.09; needs proofreading",
    text: `Jane Lomas
I took a risk it stopped me dead:
All I did was lay down my head
All the time, thinking I will fight
But I lay there, night after night
I took a risk it stopped me dead
This time I thought -god strike me dead
I won’t lie down, I won’t play dead
I will stand up and fight instead
I took a chance, I found new strength
I grabbed the opportunity to test myself
in this action I found myself
And found I had a hidden strength
lt turns out fate was on my side
And it was there all this time
But it needed my help too
I had to prove what I could do
So even fate needs a helping hand
It’s up to you, if you take a stand
Or lay down like a possum playing dead
Then you will never know, what treasures lay ahead`
  },
  {
    active: false,
    title: "The Holy Longing",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.10; needs proofreading",
    text: `(Tell a wise person or else keep silen
_Johann Wolfgan von Goethe
Tell a wise person or else keep silent.
For the massman will mock it right away.
I praise what is truly alive
And what longs to be burned to death.
In the calm waters of the love nights
Where you were begotten,
Where you have begotten,
A strange feeling comes over you
When you see the silent candle burning.
- Now you are no longer caught in this obsession with
darkness
And a desire for higher lovemaking sweeps you upward.
Distance does not make you falter.
And now, arriving in magic, flying
and finally, insane for the light
You are the butterfly.
And you are gone.
And so long as you haven't experienced this,
To die and so to grow,
You are only a troubled guest on a dark earth.`
  },
  {
    active: false,
    title: "There Is A Time",
    author: "The Dillards",
    context: "OCR'd from UUMF Binder 7, p.11; needs proofreading",
    text: `There is a time for love and laughter
The days will pass like summer storms
The winter wind will follow after
But there is love and love is warm
There is a time for us to wander
When time is young and so are we
The woods are greener over yonder
I The path is new the world is free
There is a time when leaves are fallin’
The woods are gray the paths are old
The snow will come when geese are callin’
You need a fire against the cold
So do your roaming in the springtime
And you'll find your love in the summer sun
The frost will come and bring the harvest
And you can sleep when day is done`
  },
  {
    active: false,
    title: "The Toolbox",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.13; needs proofreading",
    text: `I pick up the hammer, I turn it in my hands:
No, this is not a situation that will
benefit from being beaten.

I test the weight of the pliers:
a better choice,
but not the best one for today.

The rasp is best to rough things up,
the plane to smooth them down;
the awl to poke tiny holes,
the drill to open them up
to what's beneath.

But today would be pleased
by the turning of a screwdriver:
this is a moment to fasten,
to bring things together
to secure them,
to hold them in place.

Each day my Toolbox
is a Companion, a Guide,
a Lesson, a Metaphor,
a host of Ideas;
each moment is a chance
to take hold of its handle
and be reassured by its heft.

I could not bear to part with it,
to have it removed,
to allow doubt or disuse
to crowd it from its place at my side.

I worship its openness,
its bounty,
and its usefulness;
I adore and bless
its sacred Presence,
always right at my side
when I need it most.

There could at any moment
arise a circumstance
that could put me to the test.
And with no one else to assist me,
there might be nothing
between calamity and me
but my Toolbox
and its contents,
and my persistent habit
of holding it in my hands.

This is Faith:
Gathering tools as life unfolds;
Holding my Toolbox close by my side;
Opening it up to see what suits;
And trying each tool till the deed is done.`
  },
  {
    active: false,
    title: "Touching the Wild Man",
    author: "Robert Bly",
    context: "from Iron John: A Book About Men — OCR'd from UUMF Binder 7, p.16; needs proofreading",
    text: `Touching the Wild Man ~““"
Iron John- Robert Bly .
{A Book About Men)
Going down through water
to touch the Wild Man
: at the bottom of the pond...
J requires a willingness to descend ®
into the male psyche
and accept what’s dark down there,
including the nourishing dark.`
  },
  {
    active: false,
    title: "Transformative Ritual",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.17; needs proofreading",
    text: `'- TRANSFORMATIVE RITU.
I am power
I am soul unfolding.
I am the lotus with petals of wisdom opening.
I am the sage and fire that cleanses.
I am the drum that beats in rhythm with the heart drum.
I am the resurrection.
I die to the old and celebrate the emergence of the new.
I honor the ancient wisdom of the ages.
I am the communion of all people.
I am the pain of love and the joy of sorrow.
I am honest, reflection, risking and sharing.
I am the trust that opens and heals.
I am wholeness.
I am being, belonging and becoming in expression.
_ I am the journey to new places within.
I am the rite of passage to the voice of the heart’s soul
I am the sacred space of ritual and of transformation.`
  },
  {
    active: false,
    title: "The Traveler",
    author: "James ;dfg Freeman",
    context: "OCR'd from UUMF Binder 7, p.18; needs proofreading",
    text: `He has put on invisibility.
Dear Lord, I cannot see--
But this I know, although the road ascends
And passés from my sight
That there will be no night;
That you will take him gently by the hand
And lead him on
Along the road of Life that never ends,
And he will find it is not death but dawn.
I do not doubt that You are there as here,
And You will hold him dear.
Our life did not begin with birth,
It is not of the earth,
And this that we call death, it is no more
Than the opening and closing of a door--
And in Your house how many rooms must be
Beyond this one where we rest momentarily.
Dear Lord, I thank You for the faith that frees,
The Love that knows it cannot lose its own,
The Love that, looking through the shadows, sees
That You and He and I are ever one.`
  },
  {
    active: false,
    title: "Tread Gently into my Lif",
    author: "Anonymous",
    context: "OCR'd from UUMF Binder 7, p.19; needs proofreading",
    text: `Tread gently when you walk into my mo
For around the body of my soul I have gathered
Fragile gossamer, to the floor of little lies
Not to deceive you
But to protect me
Do not pull at them to render my soul naked
For they hide truths I have not yet the strength to face.
And when they are gone I may perish —
In the cold realities of your judgment, I may die.
But let me stand protected for awhile.

Talk to me in love, and when I am secure in that
—. Those lies will fall away as unneeded peel J
a Revealing the fruit, the feast`
  },
  {
    active: false,
    title: "Undone",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.20; needs proofreading",
    text: `Slowly he unraveled bandages of facades
And bravely peeled apart the cracked layers
Of his contrived persona,
Exposing his darkness in all its authenticity
Feeling vulnerable...then...
Free by becoming undone.`
  },
  {
    active: false,
    title: "Waking the Wild Man",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.21; needs proofreading",
    text: `Konstantine 1111
The Wild Man is calling and I've seen the Wild Man signs,
I thought time had been stalling
But now I see the truth forced through
I had been free falling in time
Watching days and weeks go by/
Now I see that I’m going to have to do this bailing
With my own two hands one bucket at a time/
But what on this Earth is worth easy
Let me tell you that nothing comes free
So let’s get to this bailing
And in time we will see this pond empty
Leaving me standing ankle deep in muck and happy
Side by side with my Iron John
Because I know that he has been calling
And all of the signs are signals have been clear
But I believe the problem has been I haven't been looking
Or maybe I just haven’t been ready
I flipped that first page and believe me something changed
My time is now for my Wild Man journey
Because he has been calling
He has been shouting out my name
And in the time it’s taken me to grab my bucket
I have been stalling... but now time has come
And these waters remain empty
As Iron John has been seized and caged
Over years of time I gradually realize the loss of my golden ball
The one so long ago stolen
But now I stand alone in front of his cage
Feet squared firm as I hold the key
I can see the hungry look in his eyes
For all the years he has desired to be freed
Let us take these steps together he says
And join the world alive
Not lacking in energy and passion as some
But well and truly alive as can be
To be thriving and swelling and breathing so deep
To free Iron John of his iron bar skies
And for us to begin our journeys
To leave all of his world behind
Perhaps to return one day
As all will have see the boy that left
Aman returning, his head held high
a`
  },
  {
    active: false,
    title: "The Way",
    author: "Edwin Muir",
    context: "OCR'd from UUMF Binder 7, p.23; needs proofreading",
    text: `I Friend, I have lost the way.
The way leads on. x
Is there another way?
The way is one. I
I must retrace the track.
It is lost and gone.
Back, I must travel back!
None goes there, none.
I _ Then P’ll make here my place-
The road runs on.
Stay here, forever stay. ,
None stays here, none.
I cannot find the way.
The way leads on.
Oh, places I have passed! .
That journey is done.
And what will come at last?
The way leads on. I S/ A`
  },
  {
    active: false,
    title: "F Weathering",
    author: "-Fleur Adcock",
    context: "OCR'd from UUMF Binder 7, p.24; needs proofreading",
    text: `My face catches the wind
from the snow line
and flushes with a flush
that will never wholly settle.
Well, that was a metropolitan vanity,
wanting to look young forever, to pass.
I was never a pre-Raphaelite beauty
and only pretty enough to be seen
with a man who wanted to be seen
with a passable woman.
But now that I am in love
with a place that doesn’t care 7
~ how I look and if Iam happy,
y happy is how I look and that’s all.
My hair will grow grey in any Case,
my nails chip and flake,
my waist thicken, and the years
work all their usual changes.
If my face is to be weather beaten as well,
it’s little enough lost
for a year among the lakes and vales
where simply to look out my window
at the high pass
makes me indifferent to mirrors
and to what my soul may wear I
over its new complexion. I`
  },
  {
    active: false,
    title: "Quotes from the cover of Martin Shaws c",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.25; needs proofreading",
    text: `The Red King and the Witch
We are each a strange container
unique experiences; a castle full of
erotic chambers, dust filled cupboards
of old bones, a great hall with .
unending feasting, small towers of
arcane literature, balconies that
heartbroken lovers hurlthemselves
I from into the moat, only to turn into
Ms wild salmon. Myth is the divining tool
~ that dips into these waters and sings it
7 to “conciouseness” — ;
The old peoples tell us that this longing
is the heavy voice of God, and is the
. bed from which great art is seeded into
‘life. A society that fails to cultivate
longing*Short circuits the collective
imagination, and another door to the
myth-world closes. I .
~ ' I as aa
mo oo`
  },
  {
    active: false,
    title: "We are not in this circle to convince, <",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.26; needs proofreading",
    text: `change anyones views or feelings.
We ARE here to explore where we (I) stana,
and to get a sense of what our (my) feelings are
on issues which have come to separate us (me) .
from those who do not feel and think as we (I)
do.`
  },
  {
    active: false,
    title: "We come together this morning (afternoon/nig)",
    author: "* Kathleen Mc Tigue",
    context: "OCR'd from UUMF Binder 7, p.27; needs proofreading",
    text: `remind one another
Torestforamomentonthe I
forming edge of our lives,’
To resist the headlong tumble
into the next moment,
Until we claim for ourselves
Awareness and gratitude,
Taking the time to look into one
another’s faces
And see there communion: the .
reflection of our own eyes.
This house of laughter and
silence, memory and hope,
is hallowed by our presence
“- together.`
  },
  {
    active: false,
    title: "iy We Let Go of Who we OUGH)",
    author: "and Embrace Who We A",
    context: "OCR'd from UUMF Binder 7, p.28; needs proofreading",
    text: `_ REFRAIN:
WE LET GO OF WHO WE OUGHT". - ~~
AND EMBRACE WHO WE ARE.
----Because there have been times when shame
has crushed our ability to be wholehearted...
REFRAIN: ...WE LET GO ...
----Because we have not always had the
courage to be imperfect...
REFRAIN:... WE LET GO ...
) ----Because we have struggled to have compassion
ae for ourselves or others..
REFRAIN: ...WE LET GO ... -
----Because we have been afraid of our
own vulnerability...
REFRAIN:...WE LET GO...
----Because we are sometimes too scared
to live authentically...
REFRAIN:...WE LET GO ...
----Because we want to be whole-hearted Men,
confident in our worthiness and our belonging...
y REFRAIN:... WE LET GO ... g ©`
  },
  {
    active: false,
    title: "We Lift Up Our Hearts in Thanks",
    author: "Sst",
    context: "OCR'd from UUMF Binder 7, p.29; needs proofreading",
    text: `For the sun and the dawn
Which we did not create;
For the moon and the evening
Which we did not make;
For food which we plant
But cannot grow;
For friends and loved ones
We have not earned and cannot buy;
For this gathered company
Which welcomes us as we are,
from wherever we have come;
For all our free churches
That keep us human and
~ encourage us in our quest for

beauty, truth, and love;
For all things which come to us
As gifts of being from sources

beyond ourselves;
Gifts of life and love and

friendship
We lift up our hearts in thanks

this day`
  },
  {
    active: false,
    title: "720 · We Remember Them",
    author: "Roland B. Gittelsohn (adapted)",
    context: "Singing the Living Tradition, Reading 720 — OCR'd from UUMF Binder 7, p.30; needs proofreading",
    text: `#720 We Remember Them
In the rising of the sun and in its going down,
we remember them,
In the blowing of the wind and in the chill of wir
we remember them,
In the opening of buds and in the rebirth of spring,
we remember them,
In the blueness of the sky and in the warmth of
summer,
we remember them,
In the rustling of leaves and in the beauty of autumn,
we remember them,
- In the beginning of the year and when it ends,
we remember them,
When we are weary and in need of strength,
we remember them,
When we are lost and sick at heart,
we remember them,
When we have joys we yearn to share,
we remember them.
So long as we live, they too shall live,
For they are now a part of us, s
as we remember them.
from Roland B. Gittelsohn (adapted) sd fr`
  },
  {
    active: false,
    title: "Welcome to Our World",
    author: "",
    context: "OCR'd from UUMF Binder 7, p.31; needs proofreading",
    text: `We are here because there is no refuge, finally, from ourselves.
Until we confront ourselves in the eyes and hearts of others, we are
running.
Until we suffer to share our secrets, we will have no safety from them.
Afraid to be known, we know neither ourselves nor any others.
We will be alone.
Where else but our common grounds could we find such mirrors ?
Here we can appear clearly to ourselves,
Not as Giants of our dreams, nor as the Dwarfs of our fears’
But as Human Beings, a part of the Whole,
With a share in its purpose
Where we each can take root and grow.
Not alone anymore, as in death,
But alive to ourselves and to others.
(Author unknown) Welcome to Our World`
  },
  {
    active: false,
    title: "What is Required?",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.03; needs proofreading",
    text: `How shall I enter the Eternal’s presence
Shall I come with sacrifices, with yearling
calves to offer?
Would the Eternal care for rams in
thousands, or for oil flowing in myriad
streams?

What does the Eternal ask from you
But to be just and kind and
to live in quiet fellowship
with your God?
Micah
I sot`
  },
  {
    active: false,
    title: "What the Living Do",
    author: "Marie Howe",
    context: "OCR'd from UUMF Binder 8, p.04; needs proofreading",
    text: `APRIL 1994
WHAT THE LIVING DO
by Marie Howe
(read through to get the flow and pauses)
Johnny, the kitchen sink has been clogged
for days, some utensil probably fell down

. there.

And the Drano won't work but smells
dangerous, and the crusty dishes have
piled up
waiting for the plumber I still haven't
called. This is the everyday we spoke of.

It's winter again: the sky's a deep,
headstrong blue, and the sunlight pours
through
the open living-room windows because the
heat's on too high in here and I can't
turn it off.
For weeks now, driving, or dropping a bag
of groceries in the street, the bag
breaking, -
I've been thinking: This is what the
living do. And yesterday, hurrying along
those
wobbly bricks in the Cambridge sidewalk,
spilling my coffee down my wrist and
sleeve,

/ I thought it again, and again later, when

buying a hairbrush: This is it.
Parking. Slamming the car door shut in the cold. What you called that yearning.
What you finally gave up. We want the spring to come and the winter to pass. We want
whoever to call or not call, a letter, a kiss — we want more and more and then more of it.

But there are moments, walking, when I catch a glimpse of myself in the window glass,
say, the window of the corner video store, and I'm gripped by a cherishing so deep
for my own blowing hair, chapped face, and unbuttoned coat that I'm speechless:
I am living. I remember you.`
  },
  {
    active: false,
    title: "sees What we call a beginning..",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.06; needs proofreading",
    text: `I
What we call a beginning is often
the end
and to make an end is to make a
beginning.
The end is where we start from.
iI
We shall not cease from
; exploration
Se and the end of all our exploring
will be to arrive where we started
E and know the place for thefirst
a time. 7
TIS. Elliot
sv`
  },
  {
    active: false,
    title: "What Will Matter",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.07; needs proofreading",
    text: `Ready or not, someday it will all come to an end.
There will be no more sunrises, no minutes, hour!
days. .
All the things you collected , whether treasured or
forgotten, will pass to someone else. I
Your wealth, fame and temporal power will shrivel to I
irrelevance.
it will not matter what you owned or what you were
owed.
Your grudges, resentments, frustrations, and
jealousies will finally disappear.
So, too, your hopes, ambitions, plans, and “to-do” lists
will expire.
The wins and losses that once seemed so important
will fade away.
it won’t matter where you came from, or on what side
of the tracks you lived.
It won't matter whether you were beautiful or brilliant.
Even you gender and skin color will be irrelevant.`
  },
  {
    active: false,
    title: "ail So what will matter?",
    author: "Author Michael Josephson",
    context: "OCR'd from UUMF Binder 8, p.08; needs proofreading",
    text: `How will the value of your days be measured?
What will matter is not what you bought but whé
built; not what you got, but what your gave.
What will matter is not your success, but your
significance.
What will matter is not what you learned, but what you
taught.
What will matter is every act of integrity, compassion,
courage or sacrifice that enriched, empowered or
encouraged others to emulate your example.
What will matter is not your competence, but your
character.
What will matter is not how many people you knew,
but how many will feel a lasting loss when you're
gone.
What will matter is not your memories, but the
memories that live in those who love you.
What will matter is how long you will be remembered,
by whom and for what.
Living a life that matters doesn’t happen by accident.
It’s not a matter of circumstance but of choice:
Choose to live a life that matters.`
  },
  {
    active: false,
    title: "Mary Oliver -",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.09; needs proofreading",
    text: `When death comes like the hungry bear in autur
when death comes and takes all the bright coins
from his purseto buy me, and snaps his purse shut;
when death comes like the measle pox;
when death comes like an iceberg between the shoulder blades,
I want to step through the door full of curiosity, wondering:
. what is it going to be like, that cottage of darkness?
And therefore I look upon everything as a brotherhood
and sisterhood, and I look upon time as no more that an idea,
and I consider eternity as another possibility,
and I think of each life as a flower,
as common as a field daisy, and as singular,
and each name a comfortable music in the mouth
tending as all music does, toward silence.
And each body a lion of courage,
. and something precious to the earth.
When it’s over I want to say:
“all my life I was a bride married to amazement.
I was a bridegroom, taking the world into my arms.”
When it’s over
I don’t want to wonder if I have made of my life
something particular, and real.
I don't want to find myself sighing
and frightened or full of argument.
I don’t want to end up simply having visited this world.
K&S`
  },
  {
    active: false,
    title: "re Com 3",
    author: "Joe",
    context: "OCR'd from UUMF Binder 8, p.10; needs proofreading",
    text: `- When We Are Here (
When we are here, and we stand side by side, :
nee _ My spirit soars to shivering heights, a ad
~~ and my eyes dissolve with wonder 2 a d s
at the beauty of that which you confess to me. - Ne
When we are here, and we stand face to face,
“, My soul may descend with courage into the foulest abyss.
YY I may cast my gaze into the bleakest of sorrows,
if you will but turn my eyes to yours again.
_. When we are here, and we stand back to back,
a Ze none may assail us, none may approach us unawares; ;
I may stand at rest, exhale my terror,
and delight for a moment in the fragrance of the unknown.
When we are here, and we stand together,
I may cast away the tatters of my despair
and clothe myself in a robe of gratitude --
. when we
are simply
here.`
  },
  {
    active: false,
    title: "Ming D. Liu",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.11; needs proofreading",
    text: `Who am I, you ask ?
lam made from all the people I’ve ever encountered
and all the things that I have ever experienced. .
Inside, I hold the laughter of my friends,
The arguments with my parents,
The chattering of young children,..and
The warmth form kind strangers.
Inside, there are stitchings from cracked hearts,
Bitter words from heated arguments,
Music that gets me through tough times and
Emotions that I can not convey.
lam made from all these people and moments...
This is who I am.`
  },
  {
    active: false,
    title: "Why Are You So Afraid",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.12; needs proofreading",
    text: `Why are you so afraid of silence?
Silence is the root of everything.
If you spiral into its void
A hundred voices will thunder messages
That you long to hear.`
  },
  {
    active: false,
    title: "You¢ Are Searching 7",
    author: "Rumi",
    context: "OCR'd from UUMF Binder 8, p.13; needs proofreading",
    text: `You are searching the world for treasure
But the real treasure is yourself.
lf you are tempted by bread
) You will find only bread. ad
I What you seekfor
You become.`
  },
  {
    active: false,
    title: "a “Womb ofthe World",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.14; needs proofreading",
    text: `Womb of the world,
_. Tf you can run the tides
_ And manufacture a billion tril .
Grains of sand, I ie
- Tfyoucansustain I
AEB ships. at seas),
More fish than there are people
And even icebergs as large as states,
Then youcanholdmeup.
- I give my body to your care ; I
And feel my soul
- Like an umbilical cord re ee
. . Draw-substance from your depths.
é Feed me, float me,relaxme
ee In your eternal bower . eee pe
Until it’s time to greet the world —
Knowing I am whole again. — ;
- < alee Kent Larrabee, Being Who Que Is ee
i`
  },
  {
    active: false,
    title: "When You Thought | Wasn’t Lool",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.15; needs proofreading",
    text: `When you thought I wasn’t looking, I saw you hang my
first painting on the refrigerator, and I immediately
wanted to paint another one.
When you house I wasn’t looking, I saw you feed a
stray cat, and I learned that it was good to be kind
to animals.
When you thought I wasn't looking, I saw you make my
favorite cake for me, and I learned that the little
things can be the special things in life.
When you thought I wasn’t sate I heard you say a prayer,
and I knew that there is a Spirit I could always
talk to, and I learned to trust it.
When you thought I wasn’t looking, I saw you make a
meal and take it to a friend who was sick, and I
learned that we all have to help take care of each
other
When you thought I wasn’t looking, I saw yo give of
: your time and money to help people who had nothing,
and I learned that those who have something should
give to those who don't.

When you thought I wasn’t looking, I saw you take care
of our house and everyone in it, and I learned we have
to take care of what we are given.

When you thought I wasn’t looking, I saw how you
handled your responsibilities, even when you didn’t
feel good, and I learned that I would have to be
responsible when I grow up.

When you thought I wasn’t looking, I saw tears come
from your eyes, and I learned that sometimes things
hurt, but it’s all right to cry.

When you thought I wasn’t looking, I saw that you
cared, and I wanted to be everything that I could be.
When you thought I wasn’t looking, I learned most of
life’s lessons that I need to know to be a good and

productive person when I grow up. ¢ ( A
When you thought I wasn’t looking, I looked at you and
and wanted to say, “Thanks for all the things I saw when
you thought I wasn’t looking. GEE`
  },
  {
    active: false,
    title: "Water From the Well of Tears",
    author: "UU Men's Fellowship",
    context: "Looking Within and Exploring Our Souls — OCR'd from UUMF Binder 8, p.17; needs proofreading",
    text: `4 .
oA
Sa
x Water From the Well of Tears
5a Looking Within and Exploring Our Souls
ee _
oa The first step to any healing comes from a willingness to go Re
S within, to look at ourselves honestly, and to confront the demons in ox
os ‘ O)
¥5 our lives. <3
Sa eee
ps2 Men have struggled for ages to be fierce and independent, often Be
82 burying their deepest hurts and fears under layers of anger and pride. &&«
ya . : . x
8s Behind the outward expressions of violence that are all too common &
Sa . . . ’ Bo)
ox among men in our society often lies a deep pool of grief and &
= disappointment that must be explored for healing to take place. 5
a Fe Ze
S The UU Men’s Fellowship takes such work seriously. We ee
Sa 7 P : . eo)
Sy design our discussions and workshops to provide ample opportunity ¥&
2% for self-exploration. At our Renewal Weekends we frequently invite 9
men to spend extended periods of time in reflection and solitude. &%
S Whether off on a hike in a forest, sitting by oneself neara lake ora 8%
34 stream, or sitting alone in the midst of a group of supportive brothers, &&
a5 . . . x
I we are encouraged to jump into that well of tears and dive deeply. a
xs tal
ya The water is dark and the journey is a lonely one. No one can &@
S2 take us there — we must go by ourselves. And we often do not like ee
<i : s XO}
$= what we see when we get there: our bad habits or compulsions, the &&
a 7 : . keer
23 wounds caused by our upbringing, the bitterness and resentment we
«&& may feel toward those whom we love. But by facing these shadows 8
ya courageously, understanding them deeply, and yes, even embracing &%@
Se them, we lay the groundwork for profound healing. os
Se . . OO)
Sx We are reminded at every turn that water, which falls from our
= eyes as tears, is also the source and substance of all life. al`
  },
  {
    active: false,
    title: "The Sweet Air Outside",
    author: "UU Men's Fellowship",
    context: "Risking Vulnerability by Sharing Our Stories — OCR'd from UUMF Binder 8, p.18; needs proofreading",
    text: `oe
oR The Sweet Air Outside
Risking Vulnerability by Sharing Our Stories
xe.
ae)
Sa 227)
5s In order to heal, a wound must be opened and cleansed. We Se
54 have found that this is so with psychic wounds as well. Men must 6&&
Gx ea
Yj open up, share from their hearts, and let the secrets free. Only by ¥&
%@ taking this risk can wholeness and reconciliation be achieved. ge
oy . . . gs
54 Being a man in our society, although empowered by the trap-  &&
> . . . a . . . . ea Va
$~ pings of patriarchy, is often a lonely business. Stewing in isolation, 8
a , . @<
& our fears and shame seethe and boil for years, harming our health and  ¥&&
@s% the health of our relationships. Releasing these toxic emotions by &
&& confessing them to another person opens the door to deep relief and &%
53 peace me
Cs . ye
a Qa oo : . Ce
cx In all of our activities, the UU Men’s Fellowship provides 8
GX opportunities for such self-expression. Men are welcomed to share at &Q
(24g) . “we
ga a level that is comfortable for them, never pressured to say more than 8
32 they desire — the “right to reticence” is a sacred promise to all who 6X
Sa e ae)
& participate. ~s
SO
ee We form small “kinship circles” at Renewal Weekends that Sa]
Cy . ye
33 allow men to share deeply in an atmosphere of safety and confiden- &&
Sa = 4c ». ai)
so tiality. Our support groups offer a space space that fosters openness g&
@ and vulnerability. And all such sharing is permeated with an air of
€x acceptance and mutual respect. io
Ce We have seen gay men and straight men separated by decades os
% of fear and repulsion join together arm-in-arm in gestures of honest gS
%2 love and support. We have seen healing take place between white ro
@s men and men of color. We have seen old men and young men heal
(a) : a wee
S43 wounds of shame and mistrust — all through the honest sharing of &&@
32 stories. ox
Sa ao)
GR 55
5 ep a RO RCIRG PSIPSIESIDIRERARARIRSIRES
bY AS,`
  },
  {
    active: false,
    title: "The Fire of the Fellowship",
    author: "UU Men's Fellowship",
    context: "Creating Rituals and Sacred Space — OCR'd from UUMF Binder 8, p.19; needs proofreading",
    text: `ge

ne The Fire of the Fellowship

GR Creating Rituals and Sacred Space

ex In our culture, men are often more valued for their brains than &%&
SX their hearts. Intellect is encouraged over emotion, and men can spend a
Bx their entire lives trapped in a narrow, rational world that precludes Re
Le true joy and spontaneity. gs
ex But lurking behind the focused, analytical fagade, there isoften &&
gS a wild man seeking expression. Freed from the constrictions of logic ea
se and linear thought, we are able to explore exciting and life-changing &&
82 worlds of fantasy, magic, and spiritual connection. By creating rituals gS
be that define sacred space for our activities, we free the imagination to ws
22 bring us to new levels of understanding and wisdom. oe
Sy ~%

- S We smudge the room with sage and rattles, cleansing the space ox
$2 of negativity and tension. We build great fires that burn and cleanse. ga
@% We beat away anxiety and frustration by filling our ears with the
§% rhythm of drums. We hold our sweat lodge, we paint our faces, we 8S
§% make masks, we laugh and dance and cry and shout in ways that SQ
$= bring deep kinship with the spirits of our ancestors, and a sense of the 4
Pa holy to everything that we do. ms
58 For many of us, these rituals prove crucial to transcending our na
84 stuffy, starchy everyday lives. But as with any activity in the UU tae
$5 Men’s Fellowship, the “right 9 reticence” pervades all ritual activi- ox
8% ties. Men are invited to part -ipate or not participate in any ritual gs
@s activity, to whatever degree th y are comfortable. ras
ss Touching the wild man within can be daunting, intimidating ox
82 work. But it yields a freedom and sense of connection that breathes
&x fire into our very lives. res
<3. paps paps papspeps papapapspspdpeps parapapcpspspspspapapapepapys
SA OSORIO ON AI AIM AIC AIAIAIAIAAIAIAALAIAI AIA AIAN BS)`
  },
  {
    active: false,
    title: "Your Choice",
    author: "Anonymous",
    context: "OCR'd from UUMF Binder 8, p.20; needs proofreading",
    text: `You can shed tears that I am gone:.... or
you can smile because I lived.
You can close your eyes, and wish that I would come
back;.... Or
you can open your eyes, and see all that I have
: left. vd : a ee
Your heart can be empty because you cannot see
me;... OF
Your heart can be full of the love which we shared.
You can turn your back on tomorrow, and try to relive
: yesterday;... Or
You can be happy for tomorrow, because we lived
yesterday. et oe eee ee a
You can remember me, and think only that I am gone....
or Sehy. SERRE Is es peel
-You can cherish my memory, and let it liveon.
You ean cry and close your mind, feel empty and turn.
your back; or -
You can do what I would want you to do... which is:
to open your eyes,
to smile, .
to love one another,
and to go on happily...
7 . Knowing that. Iloved you.`
  },
  {
    active: false,
    title: "a Wild Geese",
    author: "Mary Oliver",
    context: "OCR'd from UUMF Binder 8, p.21; needs proofreading",
    text: `Sas You do not have to be good.
e You do not have to walk on your knees
: for a hundred miles through the desert, repenting.
You only have to let the soft animal of your body
love what it loves.
Tell me about despair, yours, and I will tell you mine.
Meanwhile the world goes on.
Meanwhile the sun and the clear pebbles of the rain
- are moving across the landscapes,
over the prairies and the deep trees,
the mountains and the rivers.
Meanwhile the wild geese, high in the clean blue air,
are heading home again.
Whoever you are, no matter how lonely,
_ the world offers itself to your imagination,
calls to you like the wild geese, harsh and exciting--
over and over announcing your place
in the family of things.`
  },
  {
    active: false,
    title: "We learn in our guts, not just",
    author: "Zon teacher Jko Beck",
    context: "OCR'd from UUMF Binder 8, p.22; needs proofreading",
    text: `in our brain, that a life of joy
is not in seeking happiness,
but in experiencing and

- simply being the
circumstances of our life as
they are, not in fulfilling
personal wants, but in
fulfilling the needs of life.`
  },
  {
    active: false,
    title: "F a",
    author: "",
    context: "OCR'd from UUMF Binder 8, p.26; needs proofreading",
    text: `7~-_—oo . t
Se: ...and he asked of me
Who are these men you speak of?” “Of what benefit is
- . ...and I replied
They are men of all colors i “AsI
Men of all textures I see the n
That gusten arounu wisivec
They are the many .
Who have joined to be as one As I grow nearer to the gathering 7
My spirit begins torise.
The many petals ‘My long buried passion for life
Of the sweet rose of the earth Hearing, smelling, seeing, touching, tasting
With the hot flame of Life The beauty of therose —
Burning brightly in their midst” ; =
As my spirit hovers above the center ofthe rose -
They are of The glow of the gathered spirit
The Earth, the Sky Glistens as a thousand suns
And I realize that I
> ; Am “that” spirit
. _ and he asked of me “that” power
a “What does this group do?” And “that” spirit
- _ “That? power is all of them
..and I replied We are all one
We search into the dark places And love and compassion
In each others eyes as we talk Fill my heart”
We discover
: and he said to me
That which we have never been taught “You are indeed blessed”
That which we cannot yet teach
; ..and I said to him
We see our truths
It is you who are blessed
We hurt in each others sorrows For now you know of the
We cry together Sweet rose of the earth
We revel in each others joys And realize the power within you
- We laugh as one” "gt
: . , - Mel Cole`
  },
  {
    active: false,
    title: "How We Are Friends",
    author: "Oak Dog",
    context: "(Oak Dog to Tom Winnett) — two-column / call-and-response layout in source; needs a human read-through to confirm voicing order — OCR'd from UUMF Binder 3, p.19; needs proofreading",
    text: `[LEFT COLUMN]
Put your hand under your pillow
and if you don't find Bly's key
reach further to the wall
and tap it softly

two and one
two and one

for fellow prisoner
my hand is always there
close as the other side
of the wall above all of our heads

and i feel you tapping

two and one
two and one

Two for the two of us
one for the one
two for the two of us
one for the one, my son

one for the one

red is the flower
onyx is my soul
green is not money
I am not gold

the dark of night
the empty that is me
the well that has no echo
you make safe for me

two and one
two and one
two for the two of us
one for the one, my son

one for the one

if this bed was burning
and i slumbered on
a record skip of agony
just before the dawn

[RIGHT COLUMN]
whatever i was dreaming
as i billowed past the roof
i had you in my pocket
identification proof

two and one
two and one
two for the two of us
one for the one, my son

one for the one

Sky make cloud
cloud make sky
way past death
you and i
my son
you and i
you and i
father dear
you and i

with all my heart,
Oak Dog`
  },
  {
    active: false,
    title: "Remembering",
    author: "",
    context: "(companion piece to \"Risk\", written sideways on the same page) — OCR'd from UUMF Binder 6, p.11b; needs proofreading",
    text: `So to hell with safe
I am going to gamble and bet
Until I win back everything I lost
And my life is what it was meant to be`
  },
];
