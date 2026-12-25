/* Every word a child or adult reads about a topic lives in this file.
   To change an explanation, edit it here. The Dutch text is in content.nl.js; keep the two in step.

   topic: id      used in the web address and to find its drawings in scenes.js
          spot    where it sits on the body picture (null = only in the list)
          steps   four pictures: [title, short text for little ones, extra text for bigger kids]
          why     [question, answer]
          quiz    [question, [right answer, wrong, wrong], explanation]
          adult   { tip, help, src: [name, link] }                                     */
window.LANGS = window.LANGS || {};
window.LANGS.en = {
  groups: [
    { id: 'clean', name: 'Keeping clean' },
    { id: 'ill', name: 'Feeling ill' },
    { id: 'ouch', name: 'Ouch!' },
    { id: 'body', name: 'Funny things my body does' },
    { id: 'strong', name: 'Growing strong' }
  ],
  topics: [
  {
    id: 'dirty-nails', group: 'clean', spot: 'nails', short: 'Dirty nails',
    q: 'Why do my nails get dirty?',
    steps: [
      ['You dig, you touch, you play', 'Your hands touch everything. Sand, mud, paint and crumbs all stick to them.', 'Fingers are your best tools, so they reach the messy places first. That is a good thing: playing outside is how you explore.'],
      ['There is a little gap under your nail', 'Dirt slides under the nail and gets stuck. Tiny germs hide in there too.', 'The nail is like a little roof over your fingertip. Under the edge is a gap where water does not easily reach. The longer the nail, the more dirt and germs fit underneath.'],
      ['Germs can take a ride to your mouth', 'When you bite your nails or eat with dirty fingers, the germs go into your tummy.', 'Germs are living things far too small to see. Most do nothing, but some can give you a tummy ache. Tiny worm eggs can hide under nails as well, and those make your bottom itch.'],
      ['Scrub them out!', 'Use soap, water and a little brush. Tap the dirt to scrub it away.', 'Short nails leave dirt nowhere to hide. Scrub under them when you wash your hands, and ask a grown-up to trim them often.']
    ],
    why: [
      ['Does it hurt when you cut nails?', 'No. The white part at the end has no feeling, just like hair. Only the pink part underneath can feel, so we never cut that far.'],
      ['Why do nails keep growing?', 'New nail is made at the bottom, under your skin. It pushes the old nail forward, a tiny bit each day.'],
      ['Why do I even have nails?', 'They protect your soft fingertips. They also help you scratch an itch, peel a sticker and pick up tiny things.'],
      ['Is mud bad for me?', 'No, playing in mud is fine. Just wash your hands before you eat or touch your face.']
    ],
    quiz: [
      ['Where does dirt like to hide?', ['Under the edge of the nail', 'Inside your bones', 'In your elbow'], 'There is a small gap under the nail where dirt gets stuck.'],
      ['Which nails are easiest to keep clean?', ['Short nails', 'Very long nails', 'Painted nails'], 'Short nails leave less room for dirt and germs.'],
      ['Why is nail biting not a great idea?', ['Germs go into your mouth', 'Your teeth turn blue', 'Your nails stop growing'], 'What was under the nail ends up in your mouth.']
    ],
    adult: { tip: 'Make it a game: “Let’s see what your nails did today.” Trim after a bath, when nails are soft. If your child bites their nails, praise the nails that were left alone rather than scolding.', help: 'Ask a doctor about swelling, pain or pus around a nail, or about an itchy bottom at night, which can be a sign of threadworms (pinworms).', src: ['CDC: Nail hygiene', 'https://www.cdc.gov/hygiene/about/nail-hygiene.html'] }
  },
  {
    id: 'wash-hands', group: 'clean', spot: 'hand', short: 'Washing hands',
    q: 'Why do I have to wash my hands?',
    steps: [
      ['Your hands look clean, but look closer', 'Germs are so small that you cannot see them. A magnifying glass is not even strong enough.', 'You pick germs up from door handles, toys, pets, the toilet and other hands. Your eyes cannot spot them, so “they look clean” does not tell you much.'],
      ['Soap makes germs slippery', 'Germs hold on tight. Soap bubbles lift them off your skin.', 'Germs stick to the thin layer of oil on your skin. Water alone slides past oil. Soap grabs the oil and the water at the same time, so the oil, the dirt and the germs all let go.'],
      ['Count to twenty', 'Rub for 20 seconds. That is as long as singing “Happy Birthday” twice.', 'Rub your palms, the backs, between your fingers, your thumbs and under your nails. Cold water works just as well as warm water. It is the rubbing and the soap that do the job.'],
      ['Wash the germs away', 'Tap every germ to rinse it down the drain. Then dry your hands.', 'Drying matters too, because germs move more easily on wet hands. Wash before you eat, after the toilet, after blowing your nose and after stroking animals.']
    ],
    why: [
      ['Are all germs bad?', 'No! Lots of germs are helpers. Some live in your tummy and help with your food. Washing gets rid of the ones you just picked up.'],
      ['Why can’t I just use water?', 'Water washes off some of it, but germs cling to the oil on your skin. Soap makes them let go.'],
      ['Why do my fingers wrinkle in the bath?', 'Your body does that on purpose, by making the little blood tubes in your fingertips smaller. Wrinkly fingers may help you grip wet things.'],
      ['Can I use hand gel instead?', 'Gel is handy when there is no tap, and a grown-up should help you with it. It does not work well on muddy or greasy hands.']
    ],
    quiz: [
      ['How long should you rub with soap?', ['20 seconds', '2 seconds', 'One hour'], 'Twenty seconds is about two “Happy Birthday” songs.'],
      ['What does soap do?', ['It makes germs let go', 'It paints your hands', 'It feeds the germs'], 'Soap lifts oil, dirt and germs off your skin so water can carry them away.'],
      ['When should you wash your hands?', ['Before eating', 'Only on Sundays', 'Only if they look dirty'], 'Germs are invisible, so wash before eating even if your hands look clean.']
    ],
    adult: { tip: 'Try the glitter trick: put a little glitter on your child’s hands and let them shake yours. The glitter spreads just like germs, and only comes off with soap and rubbing.', help: 'Very dry or cracked hands from washing need a plain moisturiser. Ask a pharmacist or doctor if the skin bleeds or does not heal. Keep hand sanitiser out of reach of small children, because it contains alcohol.', src: ['CDC: Hand hygiene questions', 'https://www.cdc.gov/clean-hands/faq/index.html'] }
  },
  {
    id: 'brush-teeth', group: 'clean', spot: 'mouth', short: 'Brushing teeth',
    q: 'Why do I have to brush my teeth?',
    steps: [
      ['Tiny guests live on your teeth', 'Little germs live in your mouth. They love sugar even more than you do.', 'They build a sticky layer called plaque. You can feel it with your tongue in the morning: your teeth feel a bit furry.'],
      ['They make holes', 'When the germs eat sugar, they make a sour juice. The juice makes a hole in your tooth.', 'The sour juice is an acid. It slowly takes the strong bits out of the hard white outside, called enamel. If that keeps happening, you get a hole, and a hole can hurt.'],
      ['Brush, brush, brush', 'Brush for two minutes. Do it before bed and one more time in the day.', 'Toothpaste has fluoride in it, which makes your enamel harder. That is why you spit out the foam but do not rinse with water: a little bit should stay on to protect you.'],
      ['Chase the germs away', 'Tap the germs to brush them off!', 'Go everywhere: the outside, the inside and the chewing side. The back teeth are the favourite hiding place, because the brush often forgets them.']
    ],
    why: [
      ['Why brush if my baby teeth fall out anyway?', 'You need them for years to chew and to talk. They also keep a space free for the big teeth that are growing underneath.'],
      ['Why do teeth fall out?', 'Your mouth grows, but teeth cannot grow bigger. So you swap small teeth for bigger ones. The new tooth pushes from below until the old one wobbles.'],
      ['Can I never eat sweets?', 'You can, sometimes. It is better to eat them with a meal than to nibble all day, so your teeth get a rest.'],
      ['What does the dentist do?', 'The dentist counts your teeth and looks for tiny holes with a little mirror. Small problems are much easier to fix than big ones.']
    ],
    quiz: [
      ['What do mouth germs love most?', ['Sugar', 'Toothpaste', 'Water'], 'They turn sugar into sour juice that hurts your teeth.'],
      ['How long should you brush?', ['Two minutes', 'Until you count to three', 'All night'], 'Two minutes gives you time to reach every tooth.'],
      ['After brushing, what do you do?', ['Spit, but don’t rinse', 'Swallow the foam', 'Eat a biscuit'], 'A little toothpaste left behind keeps protecting your teeth.']
    ],
    adult: { tip: 'Under 3: you brush, with a smear of toothpaste. From 3 to 6: a pea-sized amount, and you supervise. From 7 most children can brush alone, but keep checking.', help: 'Book the first dentist visit when the first teeth appear, or before 12 months. See a dentist sooner for toothache, brown or white spots, or a swollen gum.', src: ['NHS: Children’s teeth', 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/'] }
  },
  {
    id: 'smelly-sweat', group: 'clean', spot: 'armpit', short: 'Sweat and baths',
    q: 'Why do I get sweaty and need a bath?',
    steps: [
      ['Running makes you hot', 'When you run and jump, your body gets warm. Then you get wet: that is sweat.', 'Your muscles make heat when they work. Your body likes to stay at about 37 °C, so it needs a way to cool down.'],
      ['Sweat is your own cooling system', 'Little drops come out of tiny holes in your skin. They cool you down.', 'The holes are called pores. When the drops dry up in the air, they take heat away with them. It is the same chilly feeling you get when you climb out of a pool.'],
      ['Skin germs make the smell', 'Fresh sweat hardly smells. Germs on your skin eat it, and that makes a stink!', 'Bacteria like warm, damp places such as armpits and feet. That is why shoes can smell so strong. Teenagers smell more, because their bodies start making a different kind of sweat.'],
      ['Splash! All fresh again', 'Soap and water wash away the sweat, the dirt and the smell.', 'Don’t forget your neck, armpits, feet and bottom. Put on clean socks and underwear, or yesterday’s smell comes along with you.']
    ],
    why: [
      ['Why is sweat salty?', 'Your body has a little salt in it, and some comes out with the water. That is also why sweat stings in your eyes.'],
      ['Do animals sweat?', 'Horses do. Dogs mostly cool down by panting with their tongue out.'],
      ['Do I need a bath every single day?', 'Not always. After mud, sport or a very hot day, yes. Your face, hands and bottom do need a wash every day.'],
      ['Why do I have to drink when I sweat?', 'Sweat is water that leaves your body, so you have to fill up again.']
    ],
    quiz: [
      ['Why do you sweat?', ['To cool down', 'To get cleaner', 'Because you are sad'], 'Drying sweat takes heat away from your skin.'],
      ['What makes sweat smell?', ['Germs on your skin', 'The sun', 'Your bones'], 'Fresh sweat hardly smells until skin germs get to it.'],
      ['Which is a smelly hiding place?', ['Your feet', 'Your eyebrows', 'Your knees'], 'Feet are warm and damp inside shoes, which bacteria love.']
    ],
    adult: { tip: 'Say “your body did its cooling job, now we rinse it off” instead of “you stink”. It keeps washing from feeling like a punishment.', help: 'Ask a doctor about a strong adult-like body smell in a young child, or drenching sweats at night.', src: ['KidsHealth: What’s sweat?', 'https://kidshealth.org/RadyChildrens/en/kids/sweat.html'] }
  },
  {
    id: 'earwax', group: 'clean', spot: 'ear', short: 'Earwax',
    q: 'Why is there yellow stuff in my ears?',
    steps: [
      ['That is earwax', 'Your ear makes sticky yellow wax. It is not dirt. It is a helper!', 'Your ear is a small tunnel with a drum at the end. Sounds make the drum shake, and that is how you hear. The drum is thin, so the tunnel needs a guard.'],
      ['Wax catches dust', 'Dust and tiny bugs get stuck in the wax, so they cannot go deeper.', 'It works like sticky tape. Wax also keeps the skin inside your ear soft and helps to stop germs and water.'],
      ['It comes out by itself', 'When you talk and chew, the old wax slowly moves out.', 'The skin in the tunnel grows outwards, like a very slow moving walkway. It carries old wax to the outside, where it falls out or gets washed away.'],
      ['Nothing small goes in your ear', 'No cotton buds, no pencils, no beads. Just wipe the outside with a cloth.', 'A cotton bud pushes the wax deeper, like stuffing a sock into a pipe. It can also hurt the drum.']
    ],
    why: [
      ['Why is it yellow or brown?', 'New wax is light and soft. Old wax has caught more dust, so it is darker.'],
      ['Why does my ear pop on a plane?', 'The air pushes harder on one side of your eardrum. Swallowing or yawning opens a tiny tube that makes both sides equal. Pop!'],
      ['Why do my ears feel full after swimming?', 'A little water is sitting in the tunnel. Tilt your head and let it run out.'],
      ['Can loud noise hurt my ears?', 'Yes. Inside are very tiny hairs that help you hear, and they do not grow back. So keep the headphones soft.']
    ],
    quiz: [
      ['What is earwax for?', ['It protects your ear', 'It is food', 'It is dirt from outside'], 'Wax catches dust and germs before they go deeper.'],
      ['How does old wax get out?', ['It moves out by itself', 'You pull it out', 'It never comes out'], 'Talking and chewing help it travel to the outside.'],
      ['What may go inside your ear tunnel?', ['Nothing small', 'A pencil', 'A cotton bud'], 'Anything you push in can hurt your eardrum.']
    ],
    adult: { tip: 'Wipe only what you can see on the outside. If wax builds up, a pharmacist can advise on softening drops.', help: 'See a doctor for earache, trouble hearing, fluid from the ear, dizziness, or if your child has put something in their ear. Don’t try to pull it out yourself.', src: ['NHS Cheshire and Merseyside: Ear wax', 'https://cheshireandmerseyside.nhs.uk/your-health/helping-you-stay-well/self-care/ear-wax/'] }
  },
  {
    id: 'cold', group: 'ill', spot: 'nose', short: 'Having a cold',
    q: 'Why do I get a cold?',
    steps: [
      ['Atchoo! Your nose is running', 'You sneeze, your nose drips and your throat feels scratchy. You have a cold.', 'Children often get eight colds a year, or even more. Your body is still meeting all these germs for the first time.'],
      ['A tiny visitor got in', 'A very small germ called a virus went into your nose. It wants to make more of itself.', 'It came from someone else’s sneeze, or from your own fingers touching your nose or eyes. A virus cannot grow alone. It sneaks into the cells of your nose and uses them to make copies.'],
      ['Your body fights back', 'Your nose makes lots of snot to wash the virus out. Tap the viruses to help!', 'White blood cells are your body’s guards. They swallow viruses and remember what they look like. The snot, the sneezing and the tired feeling mostly come from your own body working hard.'],
      ['Rest helps your guards win', 'Sleep, drink and cuddle. After some days you will feel better.', 'There is no medicine that makes a cold go away. Antibiotics only work on bacteria, not on viruses. Your body does the job by itself, and rest gives it the energy.']
    ],
    why: [
      ['Do I get a cold from being cold?', 'You need a virus to get a cold. Being chilly alone does not do it. In winter we sit indoors close together, and that makes it easier for viruses to jump from one person to the next.'],
      ['Why is my snot green?', 'Your guards have a greenish colour inside them. Green snot means lots of them have been at work. It does not always mean you need medicine.'],
      ['Why can only one side of my nose breathe?', 'The inside of your nose is swollen. The two sides take turns being more open, so sometimes one is closed.'],
      ['Why do I get another cold when I just had one?', 'There are more than a hundred different cold viruses. Your guards know the last one, but this is a new one.'],
      ['Can I give my cold to someone?', 'Yes. Sneeze into your elbow, throw away your tissue and wash your hands. Then your cold stays with you.']
    ],
    quiz: [
      ['What gives you a cold?', ['A tiny virus', 'Cold feet', 'Ice cream'], 'A virus has to get into your nose, mouth or eyes.'],
      ['What is snot good for?', ['It washes germs out', 'Nothing at all', 'It makes you grow'], 'Snot traps germs and carries them out of your nose.'],
      ['What helps you get better?', ['Rest and drinks', 'Running a race', 'Skipping sleep'], 'Your guards work best when you rest.']
    ],
    adult: { tip: 'Offer plenty to drink and saline drops for a blocked nose. Honey can calm a cough, but never give it to a baby under 1 year. Don’t give cough or cold medicine to a child under 6, and never aspirin to anyone under 16.', help: 'Call a doctor if your child has trouble breathing, a barking cough, a stiff neck, is getting worse, is still ill after a week, has had a fever for 5 days, or is 3 months or younger with any fever. For severe trouble breathing, call your emergency number.', src: ['KidsHealth: Common cold', 'https://www.nemours.org/kidshealth/parents/articles/common-cold-sheet.html'] }
  },
  {
    id: 'sneeze', group: 'ill', spot: null, short: 'Sneezing and coughing',
    q: 'Why do I sneeze and cough?',
    steps: [
      ['Something tickles', 'Dust, pepper or a germ tickles the inside of your nose.', 'Your nose has little hairs and sticky snot that catch things from the air. When something bothers them, they send a message to your brain.'],
      ['Aaa… tchoo!', 'Your body blows it all out, like a super strong wind.', 'You take a big breath, your chest squeezes and the air shoots out. Your eyes usually close by themselves. A cough does the same job for your throat and lungs.'],
      ['The drops fly far', 'Lots of tiny wet drops fly out. There can be germs inside them.', 'The big drops land close by, on the table or on toys. The smallest ones float in the air for a while. That is how a cold travels to someone else.'],
      ['Catch it in your elbow', 'Sneeze into your elbow or a tissue. Not into your hands!', 'Hands touch everything, and elbows hardly touch anything. After using a tissue, throw it in the bin and wash your hands.']
    ],
    why: [
      ['Can I sneeze with my eyes open?', 'Some people can. Your eyes just close by themselves most of the time. They will never pop out, that is only a story.'],
      ['Why do I sneeze when I look at the sun?', 'Some people have that, and it often runs in the family. The message “bright light!” and the message “tickle!” seem to get mixed up.'],
      ['Should I hold in a sneeze?', 'Better not. The air wants to get out, and holding it can hurt your ears or throat. Let it go, into your elbow.'],
      ['Why do I cough more at night?', 'When you lie down, snot runs to the back of your throat and tickles there.']
    ],
    quiz: [
      ['Why does your body sneeze?', ['To blow something out', 'To make music', 'To wake you up'], 'A sneeze clears out what is tickling your nose.'],
      ['What is the best place to sneeze into?', ['Your elbow', 'Your hands', 'Your friend’s soup'], 'Your elbow hardly touches anything, so the germs stay put.'],
      ['What flies out with a sneeze?', ['Tiny wet drops', 'Feathers', 'Your teeth'], 'The drops can carry germs to other people.']
    ],
    adult: { tip: 'Practise elbow sneezes when nobody is ill, with a big theatrical “atchoo”. Lots of sneezing with itchy eyes and no fever can be an allergy.', help: 'Sudden coughing or choking while eating or playing with small objects is an emergency. Call a doctor about a cough with fast or difficult breathing, a barking cough, or a cough that does not go away.', src: ['CDC: Coughing and sneezing', 'https://www.cdc.gov/hygiene/about/coughing-and-sneezing.html'] }
  },
  {
    id: 'fever', group: 'ill', spot: 'forehead', short: 'Having a fever',
    q: 'Why am I so hot when I am ill?',
    steps: [
      ['Your head feels hot', 'You feel hot, but you can shiver too. You are tired and don’t want to play. You have a fever.', 'Normally your body is around 37 °C. We call it a fever when it is 38 °C or more. A thermometer tells us how warm you are inside.'],
      ['Your brain turns up the heat', 'Your brain has a heating button. When germs come in, it turns the button up.', 'Your guards send a message to your brain: germs here! Your brain sets a higher temperature. You shiver because your muscles shake to make extra heat, until you reach the new setting.'],
      ['Germs don’t like it hot', 'When it is warm, germs get slow and your guards get fast. Tap the germs!', 'A fever is not the illness itself. It is one of the ways your body fights. When the job is done, your brain turns the button down again, and you sweat to lose the heat.'],
      ['Drink, rest, cuddle', 'Drink lots of small sips. Wear light clothes and stay close to someone who cares for you.', 'Being hot makes you lose water, so drinking is the most important thing. If you feel really bad, a grown-up can give you medicine that makes you more comfortable.']
    ],
    why: [
      ['Why am I cold when I am hot?', 'Your brain wants you to be even warmer than you are. Until you get there, you feel cold and shiver.'],
      ['Will I stay hot forever?', 'No. Most fevers go away in a few days, when your guards are winning.'],
      ['Why do I not want to eat?', 'Your body is busy fighting and puts eating on hold. That is fine for a short time, as long as you drink.'],
      ['Why do I have weird dreams?', 'A fever makes your sleep restless, so your dreams can be strange. They are not real, and they stop when the fever goes.']
    ],
    quiz: [
      ['Who turns up the heat?', ['Your brain', 'Your socks', 'The germs'], 'Your brain sets a higher temperature to help fight germs.'],
      ['Why is being warm useful?', ['It slows germs down', 'It makes you taller', 'It dries your hair'], 'Many germs work less well when it is hot, and your guards work faster.'],
      ['What is most important with a fever?', ['Drinking enough', 'Playing football', 'Wearing three jumpers'], 'You lose water when you are hot, so keep sipping.']
    ],
    adult: { tip: 'Look at how your child is doing, not only at the number. Paracetamol or ibuprofen is for discomfort; follow the leaflet. Don’t sponge them with cold water or wrap them up. No aspirin under 16.', help: 'Get medical advice the same day for a baby under 3 months at 38 °C or more, a baby of 3 to 6 months at 39 °C or more, a fever lasting 5 days, signs of dehydration, or a rash. Call your emergency number for a stiff neck, a rash that does not fade under a glass, a first seizure, difficulty breathing, blue, grey or blotchy skin, or a child who is confused or hard to wake.', src: ['NHS: High temperature in children', 'https://www.nhs.uk/symptoms/fever-in-children/'] }
  },
  {
    id: 'throw-up', group: 'ill', spot: null, short: 'Throwing up',
    q: 'Why do I throw up?',
    steps: [
      ['Your tummy feels funny', 'Your tummy hurts and your mouth gets watery. Something is not right in there.', 'Your mouth makes extra spit to protect your teeth, because what is coming up is sour. It is a handy warning: time to find a bucket.'],
      ['There is a troublemaker inside', 'A germ got into your tummy, or you ate something bad.', 'Often it is a virus that jumps easily from child to child. Sometimes it is food that has gone off. You can also throw up from a bumpy car ride or from eating far too much.'],
      ['Out it goes!', 'Your tummy squeezes and pushes everything back up. It is yucky, but clever.', 'Your brain presses the emergency button. The muscles of your belly squeeze hard and the food goes the wrong way. It tastes sour because of the juice your stomach uses to break up food.'],
      ['Small sips, then rest', 'Rinse your mouth and wait a little. Then take tiny sips of water.', 'You lost a lot of water. A big glass can make your stomach squeeze again, so take small sips, often. Eat again when you feel like it.']
    ],
    why: [
      ['Is it my fault?', 'No, never. Nobody throws up on purpose when they are ill. If it lands on the floor or the bed, we just clean it up.'],
      ['Why does it burn?', 'Your stomach has strong juice to break up food. Your stomach can handle it, but your throat is not used to it.'],
      ['Why do I also get runny poo?', 'It is the same trick in the other direction. Your body wants to flush the germs out quickly.'],
      ['When can I go back to school?', 'When you have not been sick and have had no runny poo for two whole days. Then you won’t give it to your friends.']
    ],
    quiz: [
      ['Why does your body throw up?', ['To get troublemakers out', 'To make you laugh', 'Because it is bored'], 'It is an emergency exit for things that should not be inside.'],
      ['What should you drink afterwards?', ['Small sips of water', 'A big glass at once', 'Nothing for a week'], 'Small sips are easier for a sore tummy.'],
      ['Whose fault is it?', ['Nobody’s', 'Yours', 'The dog’s'], 'It just happens when you are ill.']
    ],
    adult: { tip: 'Stay calm and hold a hand or some hair; being sick is frightening for a child. Avoid fruit juice and fizzy drinks, which can make diarrhoea worse. Wash hands with soap and wash soiled bedding separately on hot.', help: 'Get medical advice if your child cannot keep fluids down, has fewer wet nappies or other signs of dehydration, has blood in their poo, vomits for more than 2 days or has diarrhoea for more than 7. Call your emergency number for vomit that is green or bloody, a stiff neck, sudden severe pain, confusion, or if they may have swallowed something poisonous.', src: ['NHS: Diarrhoea and vomiting', 'https://www.nhs.uk/conditions/gastroenteritis/'] }
  },
  {
    id: 'head-lice', group: 'ill', spot: 'hair', short: 'Head lice',
    q: 'Why does my head itch?',
    steps: [
      ['Itch, itch, scratch', 'Your head itches a lot. Maybe there are tiny bugs called head lice.', 'They are as small as a sesame seed. An itch can also come from dry skin or shampoo, so a grown-up has to look closely first.'],
      ['They hold on to your hair', 'Lice live between your hairs. They glue their eggs on. The eggs are called nits.', 'A louse has six legs with little claws, just right for gripping a hair. It drinks a tiny bit of blood from your skin, and that causes the itch.'],
      ['They walk from head to head', 'They can’t jump or fly. When your heads touch, they walk across.', 'You get them when you play or cuddle with heads close together. Lice don’t care whether hair is clean or dirty, long or short. Anyone can get them.'],
      ['Comb them all out', 'Put conditioner in your hair and comb with a special comb. Tap the lice to catch them!', 'The conditioner makes it hard for lice to hold on. You have to comb again a few times over about two weeks, because new lice can still hatch from the eggs.']
    ],
    why: [
      ['Am I dirty if I have lice?', 'Not at all. Lice like clean hair just as much. It has nothing to do with washing.'],
      ['Do they hurt me?', 'No. They only itch. They are annoying, but not dangerous.'],
      ['Can my cat get them?', 'No. Head lice only live on people.'],
      ['Should I tell my friends?', 'Yes, that is kind. Then their families can check too, and the lice don’t keep walking back and forth.']
    ],
    quiz: [
      ['How do lice get to a new head?', ['They walk', 'They fly', 'They jump'], 'They walk across when two heads touch.'],
      ['Who can get lice?', ['Anyone', 'Only dirty children', 'Only girls'], 'Clean hair, short hair, long hair: lice don’t mind.'],
      ['How do you get rid of them?', ['Combing carefully', 'Wearing a hat', 'Shouting at them'], 'A fine comb with conditioner takes them out.']
    ],
    adult: { tip: 'Wet comb with lots of conditioner on days 1, 5, 9 and 13, and check everyone again on day 17. Check the whole household the same day. There is no need to keep your child home or to wash everything on hot.', help: 'Ask a pharmacist about lotions if combing does not work. See a doctor if the scalp is sore, weeping or infected.', src: ['NHS: Head lice and nits', 'https://www.nhs.uk/conditions/head-lice-and-nits/'] }
  },
  {
    id: 'scraped-knee', group: 'ouch', spot: 'knee', short: 'A scraped knee',
    q: 'Why do I bleed when I fall?',
    steps: [
      ['Ouch, you fell', 'You fell and scraped your knee. It stings and there is a bit of blood.', 'Your skin is your body’s wrapping paper. Under it are very thin tubes full of blood. When the skin rips, some of those tubes open up.'],
      ['Little helpers rush in', 'Your blood has tiny helpers that plug the hole, like a cork.', 'They are called platelets. They get sticky and clump together, and thin threads make a net around them. That stops the bleeding. Meanwhile your guards catch germs that came in.'],
      ['A scab is a natural plaster', 'The plug dries and gets hard. That is a scab. New skin grows underneath.', 'Skin cells copy themselves from the edges until they meet in the middle. When the new skin is ready, the scab falls off by itself.'],
      ['Rinse it and cover it', 'Clean it with water, dry it gently and put on a plaster. Then a kiss.', 'Rinsing takes out sand and germs. It can sting for a moment, because the little pain-feelers in your skin are open. That goes away quickly.']
    ],
    why: [
      ['Will all my blood run out?', 'No. You only lose a few drops, and your body makes new blood every day.'],
      ['Why can’t I pick my scab?', 'The skin underneath is not ready. If you pull the scab off, it bleeds again and it can leave a scar.'],
      ['Why does a scab itch?', 'The skin is busy repairing itself, and that tickles the feelers in your skin.'],
      ['Why does it hurt at all?', 'Pain is an alarm. It tells you: stop, be careful with this spot. Without pain you would not notice that you are hurt.'],
      ['Why is blood red?', 'There is iron in it that carries air around your body. That makes it red.']
    ],
    quiz: [
      ['What is a scab?', ['A plaster your body makes', 'A bit of mud', 'A sticker'], 'Your blood dries into a hard cover while new skin grows.'],
      ['What do you do first with a graze?', ['Rinse it with water', 'Put sand on it', 'Hide it'], 'Water washes out dirt and germs.'],
      ['Should you pick a scab?', ['No, let it fall off', 'Yes, right away', 'Only at night'], 'The new skin underneath needs time.']
    ],
    adult: { tip: 'Name what happened (“that hurt, you got a fright”) before you clean. Letting your child choose the plaster gives back some control.', help: 'Get medical advice if dirt stays in the wound, it came from a bite, it is longer than about 5 cm, or it becomes red, swollen or leaks pus. Go to emergency care if bleeding won’t stop, the cut is deep, something is stuck in it, or there is numbness. Check that tetanus vaccinations are up to date.', src: ['NHS: Cuts and grazes', 'https://www.nhs.uk/conditions/cuts-and-grazes/'] }
  },
  {
    id: 'bruise', group: 'ouch', spot: 'shin', short: 'A bruise',
    q: 'Why do I get a blue spot?',
    steps: [
      ['Bump!', 'You bumped your leg. First it hurts, later you see a blue spot.', 'Shins, knees and elbows get the most bruises, because the bone is close under the skin and there is not much padding.'],
      ['A little leak under your skin', 'Your skin is not broken, but a tiny blood tube inside is. A bit of blood leaks out.', 'The blood cannot get out, because your skin is still closed. So it stays under the skin, and you see it shining through.'],
      ['It changes colour', 'Red, blue, green, yellow, gone! Your body is cleaning up.', 'Your clean-up cells break the old blood into pieces. Each piece has its own colour. On darker skin a bruise can look purple, dark brown or black. Most bruises are gone in about two weeks.'],
      ['Something cold helps', 'Put a cold pack in a cloth on it. Then rest a little.', 'Cold makes the little tubes smaller, so less blood leaks out. Never put ice straight on your skin, because that hurts it.']
    ],
    why: [
      ['Is a bruise the same as a wound?', 'It is a wound on the inside. You don’t need a plaster, because your skin is still closed.'],
      ['Why do I get a big bump on my head?', 'There is hard bone right under the skin, so the blood and water have nowhere to go but out. That makes an egg.'],
      ['Does it hurt when you press it?', 'Yes, a bit. The spot is still being fixed. So don’t press it.'],
      ['Do bananas get bruises too?', 'In a way! When a banana gets bumped, it turns brown under the peel. But a banana can’t repair itself. You can.']
    ],
    quiz: [
      ['What is a bruise?', ['A little blood under your skin', 'Blue paint', 'Dirt'], 'A tiny blood tube leaked, but the skin stayed closed.'],
      ['Why does it change colour?', ['Your body cleans it up', 'It is magic', 'You ate blueberries'], 'Your clean-up cells break down the old blood.'],
      ['What helps right after a bump?', ['Something cold in a cloth', 'A hot bath', 'Pressing hard'], 'Cold makes less blood leak out.']
    ],
    adult: { tip: 'Take a photo each day or colour in a bruise calendar. Children love watching their body tidy up. Cool for 15 to 20 minutes at a time.', help: 'See a doctor for bruises without a clear cause, very frequent bruises, a joint that can’t move, or a bruise that isn’t better after 2 weeks. After a knock to the head, get urgent help for vomiting, drowsiness, confusion, or a child who passed out.', src: ['KidsHealth: Bruises', 'https://www.kidshealth.org/RadyChildrens/en/parents/bruises.html'] }
  },
  {
    id: 'nosebleed', group: 'ouch', spot: null, short: 'A nosebleed',
    q: 'Why does my nose bleed?',
    steps: [
      ['Oh! There is blood', 'Red drops come out of your nose. It looks scary, but it almost always stops soon.', 'It looks like a lot, because blood spreads out on a tissue. Nosebleeds are very common in children.'],
      ['The skin in there is very thin', 'Inside your nose are lots of tiny blood tubes, just under the surface.', 'They warm up the air you breathe in. Dry air, a cold, a bump or a poking finger can open one of them.'],
      ['Lean forward and pinch', 'Sit down. Lean forward. Pinch the soft part of your nose and breathe through your mouth.', 'Keep pinching for 10 to 15 minutes without peeking. The helpers in your blood need that time to make a plug. If you lean back, blood runs down your throat and can make you feel sick.'],
      ['Leave your nose in peace', 'Don’t pick and don’t blow hard. The plug has to stay in place.', 'Inside your nose there is now a tiny scab. If you pick it off, the bleeding starts again. Keep your nails short, just in case.']
    ],
    why: [
      ['Is my brain bleeding?', 'No. The blood comes from the front of your nose, from a tiny tube close to the outside.'],
      ['Why shouldn’t I pick my nose?', 'Your fingernail can scratch the thin skin inside. You also put new germs in. Use a tissue.'],
      ['What are bogeys?', 'Dried snot with dust in it. It means your nose filter is working.'],
      ['Why does it happen in winter?', 'Heated rooms have dry air. The inside of your nose dries out and cracks more easily.']
    ],
    quiz: [
      ['Which way do you lean?', ['Forward', 'Backward', 'Upside down'], 'Then the blood does not run down your throat.'],
      ['How long do you pinch?', ['10 to 15 minutes', '3 seconds', 'All day'], 'The plug needs time. Don’t peek too early.'],
      ['What can start a nosebleed?', ['Picking your nose', 'Laughing', 'Eating carrots'], 'A fingernail can open one of the tiny tubes.']
    ],
    adult: { tip: 'Set a timer and read a story during the pinch; it is hard to keep still for ten minutes. A dark towel makes the blood look less scary.', help: 'Go to emergency care if it bleeds longer than 10 to 15 minutes, seems very heavy, started after a blow to the head, or your child is weak, dizzy or struggling to breathe. See a doctor for a nosebleed in a child under 2, or nosebleeds that keep coming back.', src: ['NHS: Nosebleed', 'https://www.nhs.uk/conditions/nosebleed/'] }
  },
  {
    id: 'poo', group: 'body', spot: 'tummy', short: 'Poo',
    q: 'Why do I have to poo?',
    steps: [
      ['Food goes on a trip', 'You chew your food and swallow it. Then it slides down a tube into your tummy.', 'Your stomach mashes it into a soup with strong juice. That takes a few hours.'],
      ['Your body takes the good bits', 'The soup goes through a long, curly tube. Your body picks out what it needs.', 'That tube is your small intestine. It is much longer than you are tall, all folded up. Vitamins, sugars and proteins go through its wall into your blood.'],
      ['The rest becomes poo', 'What you can’t use goes to the end. That is poo!', 'The last, wide tube takes the water back out. Too little water left makes hard poo, and too much makes runny poo. A big part of poo is made of germs that helped you digest.'],
      ['Listen to your tummy', 'When you feel it, go! Eat vegetables, drink water and sit with your feet on a stool.', 'If you hold it in, more water is taken out and your poo gets hard. Then it hurts, so you hold it in again. Going right away breaks that circle.']
    ],
    why: [
      ['Why is poo brown?', 'Your liver makes a yellow-green juice that helps with fat. On the way out, germs turn it brown.'],
      ['Why does it stink?', 'The helper germs in your gut make smelly gas while they work.'],
      ['Why do I fart?', 'You swallow air when you eat, and the germs in your gut make gas. It has to get out somewhere. Everybody does it, even teachers.'],
      ['Why do I see corn in my poo?', 'The skin of corn is too tough for your body. The inside was used, and the little yellow jacket came out again.'],
      ['And what is wee?', 'Your kidneys clean your blood. Water and waste you don’t need become wee. Dark yellow means: drink more.']
    ],
    quiz: [
      ['What is poo?', ['What your body can’t use', 'Old blood', 'Mud'], 'Your body keeps the good bits and sends out the rest.'],
      ['What makes poo softer?', ['Vegetables and water', 'Holding it in', 'Only crisps'], 'Fibre and water keep everything moving.'],
      ['What do you do when you feel it?', ['Go to the toilet', 'Wait until tomorrow', 'Stand on one leg'], 'Holding it in makes it harder and it can hurt.']
    ],
    adult: { tip: 'Let your child sit for five relaxed minutes after a meal, with feet flat on a stool. Never punish accidents. Leaking can be a sign of constipation, not laziness.', help: 'See a doctor if your child poos fewer than three times a week, has hard or painful poos, bleeds, or soils their pants after being toilet trained. Early treatment works best.', src: ['NHS: Constipation in children', 'https://www.nhs.uk/baby/health/constipation-in-children/'] }
  },
  {
    id: 'hiccups', group: 'body', spot: null, short: 'Hiccups',
    q: 'Why do I get hiccups?',
    steps: [
      ['Hic! Hic!', 'Your chest jumps and you make a funny sound. You can’t stop it.', 'Your body is doing it without asking you. Even babies in the tummy can have hiccups.'],
      ['Your breathing muscle jumps', 'Under your lungs is a big muscle. When it jumps, you hiccup.', 'It is called the diaphragm (say: DY-a-fram). It moves down to pull air in and up to push air out. In a hiccup it suddenly jerks down.'],
      ['Snap goes the little door', 'Air rushes in and a little door in your throat claps shut. HIC!', 'That door is made by your vocal cords, the same ones you talk with. The clap is the sound you hear.'],
      ['It goes away by itself', 'Take small sips of cold water, or hold your breath for a moment.', 'These tricks change your breathing for a moment, so the muscle can calm down. Eating slowly and drinking less fizz helps to prevent them.']
    ],
    why: [
      ['What starts it?', 'Often a full tummy, eating fast, fizzy drinks, or being very excited. Sometimes nobody knows.'],
      ['Does a fright help?', 'People say so. It might make you gasp, and that changes your breathing. But it doesn’t always work.'],
      ['Are hiccups dangerous?', 'No. They are only annoying, and nearly always over in a few minutes.'],
      ['Do animals get them?', 'Yes! Puppies, kittens and horses can have hiccups too.']
    ],
    quiz: [
      ['What jumps when you hiccup?', ['Your breathing muscle', 'Your heart', 'Your knee'], 'The diaphragm is a big muscle under your lungs.'],
      ['Where does the “hic” come from?', ['A little door in your throat', 'Your tummy button', 'Your nose'], 'Your vocal cords snap shut and make the sound.'],
      ['What can help?', ['Small sips of cold water', 'Eating very fast', 'More fizzy drinks'], 'Sipping changes your breathing so the muscle can relax.']
    ],
    adult: { tip: 'A little science game: count the hiccups together, then see how many sips it takes. The attention often does the trick.', help: 'See a doctor if hiccups last longer than 48 hours or keep coming back and get in the way of eating or sleeping.', src: ['NHS: Hiccups', 'https://www.nhs.uk/symptoms/hiccups/'] }
  },
  {
    id: 'goosebumps', group: 'body', spot: 'arm', short: 'Goosebumps',
    q: 'Why do I get bumps when I am cold?',
    steps: [
      ['Brrr!', 'You are cold and little bumps pop up on your arms.', 'Sometimes you also get them when you are scared, or when you hear beautiful music.'],
      ['Every hair has a tiny muscle', 'A tiny muscle pulls the hair up. That makes a bump in your skin.', 'You have these little hairs almost everywhere, even where you can hardly see them. When the muscle pulls, the hair stands straight and the skin around it lifts.'],
      ['Fur works like a blanket', 'A cat puffs up its fur to stay warm. We do that too, but we have hardly any fur!', 'Hairs that stand up hold a layer of warm air. It works well for a cat. Long, long ago our family was much hairier, and our bodies still remember the trick.'],
      ['So put on a jumper', 'Your coat does the job that fur does for animals.', 'Your clothes hold warm air close to your skin. If you are still cold, you start to shiver: your muscles shake to make heat. Move around and go inside.']
    ],
    why: [
      ['Why when I am scared?', 'A scared cat makes itself big to look dangerous. Your body does the same thing with your tiny hairs.'],
      ['Why are they called goosebumps?', 'Your skin looks like the skin of a goose without feathers.'],
      ['Why do my teeth chatter?', 'Your jaw muscles are shivering to make heat, so your teeth click together.'],
      ['Why can I see my breath?', 'Your breath is warm and wet. In cold air it turns into tiny drops: your own little cloud.']
    ],
    quiz: [
      ['What pulls your hairs up?', ['Tiny muscles', 'The wind', 'Magnets'], 'Every little hair has its own tiny muscle.'],
      ['Why does a cat puff up its fur?', ['To stay warm', 'To fly', 'To get clean'], 'Fluffy fur holds warm air. It also makes the cat look bigger.'],
      ['What do people use instead of fur?', ['Clothes', 'Feathers', 'Paint'], 'A coat holds the warm air close to you.']
    ],
    adult: { tip: 'Look at an arm together with a magnifying glass or your phone camera, then hold an ice cube nearby and watch the bumps appear.', help: 'Goosebumps are harmless. A child who is very cold, stops shivering, or becomes sleepy or confused needs emergency help.', src: ['Ask Dr. Universe: Goosebumps', 'https://askdruniverse.wsu.edu/2021/03/09/why-do-we-get-goosebumps/'] }
  },
  {
    id: 'sleep', group: 'strong', spot: 'eyes', short: 'Going to sleep',
    q: 'Why do I have to go to sleep?',
    steps: [
      ['Yaaawn', 'Your eyes get heavy and you yawn. Your body is asking for a rest.', 'When it gets dark, your brain makes a sleepy signal called melatonin. Bright screens can hold that signal back.'],
      ['Your brain tidies up', 'While you sleep, your brain puts away everything you learned today.', 'It keeps the important things and lets the rest go. That is why something that was hard yesterday can be easier today. Dreams happen while your brain is busy like this.'],
      ['You grow in the night', 'Your body grows and repairs itself while you are asleep.', 'In deep sleep your body makes a lot of growth hormone. It builds bone and muscle and mends scratches. Your guards against germs recharge too.'],
      ['A bedtime you can count on', 'Wash, brush, story, light off. Good night!', 'Doing the same things in the same order tells your brain that sleep is coming. Children of 3 to 5 need 10 to 13 hours, including naps. From 6 to 12, it is 9 to 12 hours.']
    ],
    why: [
      ['Why do grown-ups stay up later?', 'They have finished growing, so they need less sleep. You still have a lot of building to do.'],
      ['What if I can’t fall asleep?', 'That is okay. Lie still, breathe slowly and think of something nice. Resting is good too.'],
      ['Why do I have bad dreams?', 'Your brain plays with feelings at night, and sometimes that gets scary. It isn’t real. Tell someone, then it gets smaller.'],
      ['Why do I have sand in my eyes in the morning?', 'It is dried tears and slime. In the daytime you blink it away, but at night it collects in the corner.'],
      ['Is it really dark for my toys too?', 'Yes. The room is exactly the same as in the daytime, only without light.']
    ],
    quiz: [
      ['What does your brain do at night?', ['It tidies up what you learned', 'It switches off', 'It goes outside'], 'Your brain stays busy, sorting and storing.'],
      ['When do you grow a lot?', ['While you sleep', 'While you watch TV', 'While you brush'], 'Your body makes lots of growth hormone in deep sleep.'],
      ['What helps you fall asleep?', ['The same steps every night', 'A bright screen', 'Fizzy drinks'], 'A routine tells your brain that sleep is coming.']
    ],
    adult: { tip: 'Turn screens off about an hour before bed and offer small choices (“which book?”) rather than “do you want to go to bed?”.', help: 'Talk to a doctor about loud snoring with pauses in breathing, constant tiredness in the daytime, or sleep problems that last for weeks.', src: ['American Academy of Sleep Medicine', 'https://aasm.org/advocacy/position-statements/child-sleep-duration-health-advisory/'] }
  },
  {
    id: 'vegetables', group: 'strong', spot: null, short: 'Eating vegetables',
    q: 'Why do I have to eat vegetables?',
    steps: [
      ['Food is building material', 'Your body is made from what you eat. Vegetables bring small helpers.', 'Bread and rice give you energy. Beans, eggs, fish and meat help build muscle. Vegetables and fruit bring vitamins, minerals and fibre.'],
      ['Each colour has a job', 'Orange helps your eyes. Green helps your blood. Red helps your guards.', 'Carrots have something your body turns into vitamin A, for your eyes. Green leaves have vitamin K, which helps bleeding to stop. Peppers have lots of vitamin C, for your skin and your guards.'],
      ['Fibre is a little broom', 'Vegetables sweep through your tummy, so pooing is easy.', 'You can’t digest fibre, and that is exactly why it is useful. It holds water, keeps things moving and feeds the good germs in your gut.'],
      ['Try one little bite', 'New tastes are strange at first. Try a small bite. Next time it is less strange.', 'Children taste bitter things strongly, so it is normal if you don’t like something right away. It can take ten tries or more before your tongue gets used to it. Aim for five handfuls of fruit and vegetables a day.']
    ],
    why: [
      ['Why can’t I eat only sweets?', 'Sweets give you a quick burst of energy and nothing to build with. Soon you are tired and hungry again.'],
      ['Do carrots let me see in the dark?', 'Not like a cat. But your eyes need vitamin A to see well when there is little light, and carrots help with that.'],
      ['Do potatoes count?', 'Potatoes give you energy, like bread. They don’t count as one of your five vegetables.'],
      ['Will spinach make me strong straight away?', 'No, it is slower than in cartoons. Eating well many days in a row does it, together with playing.']
    ],
    quiz: [
      ['How big is one portion for you?', ['What fits in your hand', 'A whole bucket', 'One pea'], 'Your hand grows with you, so it is always the right measure.'],
      ['What does fibre do?', ['It helps you poo', 'It makes you sleepy', 'It turns you green'], 'Fibre works like a little broom in your tummy.'],
      ['You don’t like a new vegetable. What now?', ['Try a small bite another day', 'Never try again', 'Throw it at someone'], 'Your tongue needs time to get used to new tastes.']
    ],
    adult: { tip: 'You decide what is on the table, your child decides how much to eat. Let them wash, cut or choose the vegetable, and eat it yourself with visible pleasure. Pressure and pudding bribes tend to backfire.', help: 'Talk to a doctor if your child eats only a handful of foods, gags or chokes often, is losing weight or is always tired. Cut grapes and cherry tomatoes lengthways into quarters for young children.', src: ['NHS: 5 A Day portion sizes', 'https://www.nhs.uk/live-well/eat-well/5-a-day/portion-sizes/'] }
  },
  {
    id: 'sunscreen', group: 'strong', spot: 'shoulder', short: 'Sunscreen',
    q: 'Why do I need sunscreen?',
    steps: [
      ['The sun is lovely and strong', 'The sun gives light and warmth. But it also sends rays that you can’t see.', 'These are UV rays. You don’t feel them, even while they reach your skin. They also come through clouds, so you can burn on a cloudy day.'],
      ['The rays can hurt your skin', 'Too much sun makes your skin sore and hot. That is sunburn.', 'UV rays damage the cells of your skin. Your body sends extra blood to repair them, so it feels hot. On light skin you see red. On dark skin you may only feel it.'],
      ['Sunscreen is an invisible shield', 'The cream stops the rays before they get into your skin. Tap the rays to stop them!', 'Your skin also has its own shield, a colour called melanin. Darker skin has more of it, but everybody can burn. So everybody needs cream.'],
      ['Shade, hat, shirt, cream', 'Play in the shade when the sun is high. Wear a hat and put on more cream after swimming.', 'Use a sunscreen with SPF 30 or higher and put it on again about every two hours. Don’t forget your ears, your nose, your neck and the tops of your feet.']
    ],
    why: [
      ['Why can’t I look at the sun?', 'Its light is so strong that it can damage the back of your eye for good, and you may not feel it. Never look straight at it.'],
      ['Why do I get freckles?', 'In some spots your skin makes more colour. The sun makes them darker. They are little dots of melanin.'],
      ['Why does my skin peel after a burn?', 'The top layer was too damaged. Your body lets go of it and puts new skin in its place.'],
      ['Is the sun also good for me?', 'Yes! Your skin uses sunlight to make vitamin D for strong bones. Playing outside also makes you happy.']
    ],
    quiz: [
      ['Can you burn when it is cloudy?', ['Yes', 'No, never', 'Only at night'], 'The invisible rays go through clouds.'],
      ['When do you put on more cream?', ['After swimming', 'Next year', 'Only at bedtime'], 'Water and towels rub the cream off.'],
      ['Who needs sunscreen?', ['Everybody', 'Only grown-ups', 'Only cats'], 'All skin can be hurt by too much sun.']
    ],
    adult: { tip: 'Let your child “paint” your arm first, then paint theirs. Keep to the shade when the sun is strongest, about 11 am to 3 pm. Keep babies under 6 months out of strong direct sun altogether.', help: 'Cool sunburn with cool (not icy) water and give drinks. Get medical help if the skin blisters or swells badly, or your child feels unwell, feverish, dizzy or sick.', src: ['NHS: Sun safety', 'https://www.nhs.uk/live-well/healthy-body/sunscreen-and-sun-safety/'] }
  },
  {
    id: 'injection', group: 'strong', spot: 'upperarm', short: 'Getting a jab',
    q: 'Why do I need a jab at the doctor?',
    steps: [
      ['A quick little prick', 'The doctor or nurse gives you a jab in your arm or leg. It stings for a moment, then it is over.', 'The needle is very thin. A jab like this is called a vaccination. You get it when you are healthy, so that you don’t get ill later.'],
      ['Your guards get a lesson', 'The jab shows your guards what a bad germ looks like.', 'In a vaccine there is a piece of a germ, or a weakened or dead one, or instructions for making a tiny piece. It is a practice round for your guards, not the real illness.'],
      ['Now they know the germ', 'If the real germ comes, your guards know it at once. Tap the germs to stop them!', 'Your body makes antibodies, which stick to that one germ, and memory cells that remember it for a long time. That is why some jabs come more than once: practice makes perfect.'],
      ['Brave is also being scared', 'You may cry, hold a hand or look away. Your arm can be sore for a day or two.', 'Blowing slowly, as if you are cooling soup, really helps. When lots of children are protected, germs can’t travel around easily. So you also protect babies who are too small for the jab.']
    ],
    why: [
      ['Does it hurt?', 'A little, like a pinch. It is over by the time you have counted to three.'],
      ['Why does my arm hurt afterwards?', 'Your guards are practising right there. That can make the spot red, sore or a bit swollen for a day or two.'],
      ['Why do I get a jab when I am not ill?', 'Your guards need time to learn. They have to be ready before the germ comes.'],
      ['Can’t I just take a pill?', 'Some vaccines are drops or a nose spray. Most would be broken up by your tummy juice, so they go in with a jab.']
    ],
    quiz: [
      ['What does a jab teach?', ['It teaches your guards', 'It teaches you to count', 'It teaches your hair'], 'Your guards learn to recognise a germ.'],
      ['What helps when it feels scary?', ['Blowing out slowly', 'Holding very tense', 'Running away'], 'Slow breathing relaxes your arm, so it hurts less.'],
      ['May you cry?', ['Yes, of course', 'No, never', 'Only babies may'], 'Crying is fine. You can be brave and scared at once.']
    ],
    adult: { tip: 'Be honest: “it will pinch, then it is over.” Don’t promise that it won’t hurt, and don’t use jabs as a threat. Bring a favourite toy, hold your child on your lap and let them blow bubbles.', help: 'Soreness, a mild rash or a mild fever is common and passes. Call the doctor about anything that worries you. Call your emergency number for swelling of the face, trouble breathing or collapse soon after a jab, which is rare.', src: ['CDC: Before, during and after shots', 'https://www.cdc.gov/vaccines-children/before-during-after-shots/index.html'] }
  }
  ]
};

/* Small labels inside the drawings, and the names used for hotspots. */
window.LANGS.en.labels = {
  nail: 'nail', dirt: 'dirt', soap: 'soap', oil: 'oil on your skin', hole: 'hole', enamel: 'enamel', drum: 'eardrum', wax: 'wax',
  guard: 'guard', virus: 'virus', snot: 'snot', brain: 'brain', stomach: 'stomach', louse: 'louse', nit: 'egg (nit)', blood: 'blood',
  helpers: 'helpers', scab: 'scab', newskin: 'new skin', leak: 'leak', lungs: 'lungs', muscle: 'breathing muscle', door: 'little door',
  tinymuscle: 'tiny muscle', hair: 'hair', fibre: 'fibre', cream: 'sunscreen', practice: 'practice germ', pore: 'pore', gut: 'small intestine',
  day1: 'today', day3: 'day 2', day7: 'a week', day12: '2 weeks', eyes: 'eyes', skinl: 'guards', bloodl: 'blood'
};
window.LANGS.en.labels.hic = 'Hic!';

/* Buttons, headings and messages. */
window.LANGS.en.ui = {
  parts: { hair: 'hair', eyes: 'eyes', ear: 'ear', mouth: 'mouth', shoulder: 'shoulder', upperarm: 'upper arm', hand: 'hand', shin: 'shin', forehead: 'head', nails: 'nails', nose: 'nose', arm: 'arm', armpit: 'armpit', tummy: 'tummy', knee: 'knee' },
  name: 'But why?', lead: 'Tap a spot on the body and find out how it works.', me: 'Who are you?', boy: 'Boy', girl: 'Girl', skin: 'Skin', hair: 'Hair', shirt: 'Shirt',
  level: 'How much explaining?', young: 'Ages 4 to 6', old: 'Ages 7 to 10', search: 'What do you want to know?', hint: 'For example: snot, scab, farts', none: 'I don’t know that one yet. Ask a grown-up or the doctor together.', all: 'All the questions',
  back: 'All questions', next: 'Next', prev: 'Back', read: 'Read aloud', stop: 'Stop', step: 'Picture', of: 'of', whys: 'Yes, but why?', quiz: 'Do you remember?', good: 'Well done!', almost: 'Almost! Try again.', done: 'Clever! You earned a star.', doneAll: 'You earned every star!',
  adult: 'For grown-ups', tip: 'How to explain it', help: 'When to get help', src: 'Source', tapleft: 'Tap them away! Left:', tapdone: 'All gone. Great work!', tapname: 'Tap away', again: 'Again', more: 'Next question', stars: 'stars',
  note: 'This app explains things, but it is not a doctor. Worried? Call your doctor, or your emergency number if it is life-threatening.', lang: 'Language', move: 'Movement', pause: 'Hold still', play: 'Let it move', q: 'Question', colour: 'colour', remember: 'Your stars and your character are kept on this device only.'
};
