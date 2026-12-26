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
    { id: 'strong', name: 'Growing strong' },
    { id: 'habits', name: 'Smart habits' },
    { id: 'feel', name: 'What I feel' },
    { id: 'me', name: 'Everybody is different' }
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
  },
  {
    id: 'chickenpox', group: 'ill', spot: null, short: 'Chickenpox',
    q: 'Why do I have itchy spots all over?',
    steps: [
      ['Spots, spots, spots', 'First you feel a bit ill. Then red spots pop up, on your tummy, your face and even in your hair.', 'This is chickenpox. It comes from a virus, not from chickens. Most children get it once, often when they are small.'],
      ['The spots turn into little bubbles', 'The spots get a tiny bubble of water on top. They itch a lot!', 'The virus is in your skin, and your guards are fighting it right there. That fight makes the itch. The water in the bubbles is full of virus, so other children can catch it.'],
      ['Then they dry up', 'The bubbles become scabs. When the scabs fall off, you are done.', 'New spots can appear while old ones are already drying. After a week or so, every spot has a scab. Your guards remember this virus, so you will almost never get chickenpox again.'],
      ['Cool it, don’t scratch it', 'Tap the itchy spots to dab cool cream on them!', 'Scratching opens the bubbles. Then germs can get in and you can get a little scar. Short nails, a cool bath and loose clothes help against the itch.']
    ],
    why: [
      ['Why is it called chickenpox?', 'Nobody knows for sure. It has nothing to do with chickens, and chickens can’t give it to you.'],
      ['Why may I not scratch?', 'A scratched spot can get infected and leave a scar. Pat it gently or ask for something cool.'],
      ['Can I give it to someone else?', 'Yes, very easily, by coughing or through the water in the bubbles. It stops when every spot has a scab.'],
      ['Will the spots stay forever?', 'No. The scabs fall off and your skin heals. You may see light or dark marks for a while.']
    ],
    quiz: [
      ['What gives you chickenpox?', ['A virus', 'A chicken', 'Too many sweets'], 'It is a virus that jumps easily from child to child.'],
      ['What helps against the itch?', ['Something cool', 'Scratching hard', 'A woolly jumper'], 'Cool cream or a cool bath calms your skin.'],
      ['When are you nearly better?', ['When every spot has a scab', 'When the first spot appears', 'When you turn blue'], 'Dry scabs mean the virus has gone from your skin.']
    ],
    adult: { tip: 'Keep nails short and put socks on your child’s hands at night. Use cooling gel or cream, and paracetamol for discomfort. Don’t give ibuprofen unless a doctor says so, and never aspirin. The NHS advises staying off school until every spot has scabbed.', help: 'Get medical advice if the skin around a spot becomes red, hot or painful, if your child is drinking too little, breathes with difficulty or gets more and more ill. Call straight away if a newborn, someone who is pregnant or someone with weak immunity has been in contact.', src: ['NHS: Chickenpox', 'https://www.nhs.uk/conditions/chickenpox/'] }
  },
  {
    id: 'earache', group: 'ill', spot: null, short: 'Earache',
    q: 'Why does my ear hurt?',
    steps: [
      ['Ow, my ear!', 'Your ear hurts inside. It is often worse when you lie down. You may hear less well too.', 'Behind your eardrum is a small room full of air. That is where the trouble usually is, and you can’t see it from the outside.'],
      ['The drain is blocked', 'A tiny tube runs from your ear to your nose. When you have a cold, it gets blocked with snot.', 'The tube lets air in and lets fluid run out. In children it is short, narrow and nearly flat, so it blocks easily. That is why children have earache more often than grown-ups.'],
      ['It pushes on your drum', 'Snot fills the little room and pushes on your eardrum. That is what hurts!', 'The eardrum is as thin as paper and feels everything. Sometimes a small hole opens and the fluid runs out. That sounds scary, but the pain often drops at once, and the hole usually heals by itself.'],
      ['Wait, rest and feel better', 'A grown-up can give you something for the pain. After two or three days it is usually gone. Tap the germs away!', 'Your guards clear this up themselves most of the time. Medicine against bacteria is only needed sometimes, and a doctor decides that after looking into your ear with a little light.']
    ],
    why: [
      ['Why does it hurt more in bed?', 'When you lie flat, the fluid can’t run away as easily, so it pushes harder. An extra pillow can help if you are a big child.'],
      ['What does the doctor see in my ear?', 'With a small light, the doctor sees your eardrum. A healthy one is shiny and grey. A sick one is red and bulges.'],
      ['Can I go deaf from it?', 'Almost never. You may hear as if there is cotton wool in your ear, but that goes away when the fluid has gone.'],
      ['What are little ear tubes for?', 'Some children get earache very often. A doctor can put a tiny tube in the eardrum that lets air in.']
    ],
    quiz: [
      ['Where does the pain usually come from?', ['Fluid behind your eardrum', 'A loud song', 'Your hat'], 'Fluid fills the small room and pushes on the drum.'],
      ['Which other place is linked to your ear?', ['Your nose', 'Your knee', 'Your tummy'], 'A tiny tube runs from your ear to the back of your nose.'],
      ['What never goes into a sore ear?', ['A cotton bud', 'Sound', 'Air'], 'Things you push in can hurt your eardrum.']
    ],
    adult: { tip: 'Pain relief such as paracetamol is the main treatment; follow the leaflet. A warm flannel on the ear can feel nice. Keep water and cotton buds out.', help: 'Get medical advice if earache lasts more than 2 to 3 days, fluid comes out, there is swelling around the ear, hearing is worse, something is stuck inside, a child under 2 has pain in both ears, or your child is generally unwell.', src: ['NHS: Earache', 'https://www.nhs.uk/symptoms/earache/'] }
  },
  {
    id: 'hay-fever', group: 'ill', spot: null, short: 'Hay fever',
    q: 'Why do flowers and grass make me sneeze?',
    steps: [
      ['Outside it starts to tickle', 'The sun is shining, but your nose runs and your eyes itch. You sneeze and sneeze.', 'It looks like a cold, but you don’t have a fever and it can last for weeks. This is called hay fever, even though it has nothing to do with a fever.'],
      ['There is dust from plants in the air', 'Trees and grass let out very fine powder. It is called pollen. You breathe it in.', 'Plants need pollen to make seeds. The wind carries it to other plants, and a bit of it lands in your nose and eyes. For most people that is no problem at all.'],
      ['Your guards make a mistake', 'Your guards think the powder is a germ. So they sound the alarm for nothing!', 'That mistake is called an allergy. Your body lets out a substance called histamine, which makes your nose run and your eyes itch. Your guards mean well, they are just too eager.'],
      ['Rinse it off', 'Wash your face and hands after playing. Tap the pollen away!', 'Sunglasses and a hat keep pollen out of your eyes and hair. If you wash your hair before bed, no pollen gets on your pillow. There are also medicines that calm the alarm.']
    ],
    why: [
      ['Can I give hay fever to someone else?', 'No. It isn’t a germ, so nobody can catch it from you.'],
      ['Why do I have it and my friend doesn’t?', 'Allergies often run in families. If your parents have one, you have a bigger chance too.'],
      ['When does it stop?', 'When that plant has finished flowering. For one person that is spring, for another it is summer.'],
      ['Can you be allergic to other things?', 'Yes, for example to cats, dust mites, peanuts or bee stings. It is always the same mistake by your guards.']
    ],
    quiz: [
      ['What is pollen?', ['Fine powder from plants', 'A kind of germ', 'Sand'], 'Plants use it to make seeds.'],
      ['What do your guards do wrong?', ['They sound the alarm for nothing', 'They fall asleep', 'They eat grass'], 'They think harmless powder is a germ.'],
      ['What helps after playing outside?', ['Washing your face', 'Rolling in the grass', 'Rubbing your eyes'], 'Then you rinse the pollen away.']
    ],
    adult: { tip: 'Keep windows shut on dry, windy days and don’t dry clothes outside. A little petroleum jelly around the nostrils catches pollen. A pharmacist can advise which antihistamine suits your child’s age.', help: 'See a doctor if it gets in the way of sleep, school or play, if pharmacy medicine does not help, or if your child wheezes. Call your emergency number for swelling of the lips, tongue or throat, or sudden trouble breathing.', src: ['NHS: Hay fever', 'https://www.nhs.uk/conditions/hay-fever/'] }
  },
  {
    id: 'insect-bite', group: 'ouch', spot: null, short: 'Insect bites',
    q: 'Why does a mosquito bite itch?',
    steps: [
      ['Bzzz… ow!', 'A mosquito landed on you. You hardly felt it, but now you have an itchy bump.', 'Only female mosquitoes bite. They need a tiny bit of blood to make eggs. They find you by your warmth, your smell and the air you breathe out.'],
      ['She drinks with a tiny straw', 'The mosquito puts a very thin straw in your skin. She leaves a little spit behind.', 'Her spit keeps your blood runny, so that she can drink easily. She takes much less than one drop, so you won’t even miss it.'],
      ['Your guards see the spit', 'Your body doesn’t like that spit. It sends guards, and that makes a bump that itches.', 'Your body lets out histamine, the same stuff as with hay fever. More fluid comes to that spot, so it swells and turns pink. The itch is your own alarm, not the bite.'],
      ['Cold helps, scratching doesn’t', 'Put something cold on it. Tap the mosquitoes to shoo them away!', 'Scratching makes it itch even more, and a scratched bump can get infected. Long sleeves in the evening and a net over your bed keep mosquitoes away.']
    ],
    why: [
      ['Do bees bite too?', 'Bees and wasps sting, with a point at the back of their body. They do that when they are frightened. So stay calm and don’t wave your arms.'],
      ['Why do they always pick me?', 'Mosquitoes like some smells better than others. It has nothing to do with sweet blood.'],
      ['What is a tick?', 'A tiny animal that lives in long grass and holds on to your skin. Ask a grown-up to check you after playing in the woods. It has to come out quickly and carefully.'],
      ['Are insects bad?', 'No! Bees help to make apples and strawberries, and birds eat mosquitoes. We need them, even if they itch.']
    ],
    quiz: [
      ['What makes the bump itch?', ['The mosquito’s spit', 'Her wings', 'The buzzing'], 'Your guards react to the spit, and that itches.'],
      ['What helps?', ['Something cold', 'Scratching', 'Shouting'], 'Cold calms your skin.'],
      ['What do you do when a wasp comes near?', ['Stay calm', 'Hit it', 'Dance around it'], 'Wasps sting when they are frightened.']
    ],
    adult: { tip: 'Wash the bite and cool it for up to 20 minutes. Scrape a bee sting out sideways rather than squeezing it. Check for ticks after woods and long grass, and pull a tick straight out, close to the skin.', help: 'Get medical advice for a sting in the mouth or near the eyes, a bite that gets redder, hotter or more painful, or a growing ring or fever after a tick bite. Call your emergency number for swelling of the face or throat, trouble breathing, or a child who is limp, drowsy or faints.', src: ['NHS: Insect bites and stings', 'https://www.nhs.uk/conditions/insect-bites-and-stings/'] }
  },
  {
    id: 'burn', group: 'ouch', spot: null, short: 'A burn',
    q: 'Why may I not touch hot things?',
    steps: [
      ['Hot! Watch out!', 'Tea, a pan, an oven or an iron can be very hot. If you touch them, it really hurts.', 'You can’t always see that something is hot. A pan that has just been on the stove looks the same as a cold one. Always ask first.'],
      ['Your hand is faster than you', 'You pull your hand back before you even think. Your body does that by itself!', 'The pain-feelers in your skin send a message to your back, and the answer comes straight from there: pull away! Only after that does your brain hear about it. That is called a reflex.'],
      ['Heat hurts your skin', 'Your skin gets red and sore. Sometimes a blister appears.', 'Heat damages the cells of your skin. A blister is a cushion of water that your body makes to protect the new skin underneath. So never pop it.'],
      ['Cool it under the tap', 'Call a grown-up and hold it under the tap. Cool, gentle water, for a long time.', 'Heat stays in your skin even when the hot thing has gone. Running water takes that heat out. Keep going for a good while: at least as long as a few songs. No ice, no butter and no toothpaste.']
    ],
    why: [
      ['Why no ice?', 'Ice is too cold and can hurt your skin again. Gentle running water works best.'],
      ['Why does my skin peel afterwards?', 'The top layer was damaged. Your body has made new skin underneath and lets go of the old bit.'],
      ['Can hot tea really be dangerous?', 'Yes. Tea stays hot enough to burn you for a long time after it was poured. So never play near a cup of tea.'],
      ['What do I do if there is a fire?', 'Go outside and shout for a grown-up. Never hide. In many countries you call 112 or 911, or 999 in the UK.']
    ],
    quiz: [
      ['What do you do first with a burn?', ['Hold it under the tap', 'Put butter on it', 'Blow on it and carry on'], 'Running water takes the heat out of your skin.'],
      ['What do you do with a blister?', ['Leave it alone', 'Pop it', 'Draw on it'], 'It protects the new skin underneath.'],
      ['Can you see that a pan is hot?', ['Not always', 'Always', 'Only at night'], 'A hot pan can look just like a cold one. Ask first.']
    ],
    adult: { tip: 'Cool with cool or lukewarm gently running water for 20 minutes, and keep the rest of your child warm. Take off clothes, nappy and jewellery near the burn unless they are stuck. Then cover loosely with cling film. No creams, butter or ice.', help: 'Get medical advice for any burn in a child under 5, or if you are unsure. Go to emergency care for burns that are large, deep, white or charred, burns on the face, hands, feet, joints or genitals, and burns from chemicals or electricity.', src: ['NHS: Burns and scalds', 'https://www.nhs.uk/conditions/burns-and-scalds/'] }
  },
  {
    id: 'broken-bone', group: 'ouch', spot: null, short: 'A broken bone',
    q: 'Why does a broken arm need a cast?',
    steps: [
      ['Crack!', 'You fell hard on your arm. It hurts a lot, it gets thick, and you don’t want to move it.', 'Bones are strong, but they can break if you fall badly. Children’s bones are bendy. Sometimes they only crack on one side, like a fresh twig.'],
      ['A photo of your inside', 'In hospital they take a special photo. It shows your bones. You don’t feel it at all.', 'The photo is called an X-ray. The rays go through your skin and muscles but not so easily through bone, so bones look white. The doctor can see exactly where the crack is.'],
      ['The cast holds everything still', 'A hard cast goes around your arm. Now the bone can lie still and grow back together.', 'If the pieces keep moving, they can’t join up. The cast doesn’t heal your arm. Your body does that, and the cast only keeps it in the right place.'],
      ['Your bone glues itself', 'Your body makes new bone between the pieces. After some weeks the cast can come off.', 'First there is a clot, then a soft bridge, and that slowly becomes hard bone. Getting really strong takes months. Under the cast your arm gets a bit thinner, because the muscles had nothing to do.']
    ],
    why: [
      ['Does it hurt when they take the cast off?', 'No. The little saw makes a lot of noise, but it only shakes. It cuts the hard cast and not your skin.'],
      ['Why does it itch under there?', 'Your skin is dry and gets no air. Don’t poke anything inside, because that can make a wound.'],
      ['Can the bone break again?', 'It can, but once it has healed properly it is strong again. The doctor tells you when you can climb again.'],
      ['How many bones do I have?', 'Grown-ups have about 206. Babies have more, because some bones grow together later.']
    ],
    quiz: [
      ['Who mends the bone?', ['Your own body', 'The cast', 'The photo'], 'The cast only keeps the bone still.'],
      ['What do you see on an X-ray?', ['Your bones', 'Your thoughts', 'Your clothes'], 'Bones look white on the photo.'],
      ['What may go inside the cast?', ['Nothing', 'A pencil', 'Sand'], 'Poking can make a wound that nobody can see.']
    ],
    adult: { tip: 'Support the arm with a pillow or sling and don’t let your child eat or drink until a doctor has looked, in case an anaesthetic is needed. Let friends draw on the cast.', help: 'Go to emergency care for a crooked limb, severe pain, swelling, numbness, or a child who won’t use an arm or leg. Call your emergency number and don’t move your child if bone comes through the skin or the head, neck or back may be hurt. With a cast, call the hospital if fingers or toes turn blue, cold or numb, or the pain gets worse.', src: ['KidsHealth: Broken bones', 'https://www.kidshealth.org/RadyChildrens/en/parents/b-bone.html'] }
  },
  {
    id: 'crying', group: 'feel', spot: null, short: 'Crying',
    q: 'Why do tears come out when I am sad?',
    steps: [
      ['A big feeling', 'You are sad, angry, frightened or very happy. And then there are tears.', 'Feelings live in your brain. When a feeling gets very big, your brain sends a message to your eyes. Everybody cries, grown-ups too.'],
      ['There is a tear-maker above your eye', 'Above each eye is a tiny shower. It always makes a little bit of water.', 'Every time you blink, you wipe a thin layer of tears over your eye, like a windscreen wiper. That keeps your eye wet and clean. Tears from an onion or from dust rinse your eye.'],
      ['The drain is full', 'There is a tiny drain in the corner of your eye. If there are too many tears, they roll down your cheeks.', 'That little drain ends up in your nose. That is why your nose runs when you cry. Tears taste a bit salty, just like sweat.'],
      ['Crying makes room', 'Crying is fine. Tell someone, or have a cuddle. Then the feeling gets smaller.', 'Your tears show other people that you need help or comfort. After crying your breathing gets calmer. Many people feel lighter then, and sometimes very sleepy.']
    ],
    why: [
      ['Are boys allowed to cry?', 'Of course. Boys, girls, dads and grandmas: everybody has feelings and everybody has tears.'],
      ['Why do I cry when I am happy?', 'A happy feeling can be so big that it spills over too. Your brain does the same thing then.'],
      ['Why do babies cry so much?', 'They can’t talk yet. Crying is their way of saying: I am hungry, tired or lonely.'],
      ['Can my tears run out?', 'No. Your eyes keep making new ones. Drink some water after a long cry.']
    ],
    quiz: [
      ['Where do tears go when you don’t cry?', ['Through a tiny drain to your nose', 'To your ears', 'To your tummy'], 'That is why your nose runs when you cry.'],
      ['Who is allowed to cry?', ['Everybody', 'Only babies', 'Nobody'], 'Everybody has feelings.'],
      ['What helps when you are sad?', ['Telling someone', 'Hiding it', 'Being cross with yourself'], 'A feeling gets smaller when you share it.']
    ],
    adult: { tip: 'Name the feeling first (“you are sad because it broke”) and stay close. Comfort before solutions. “Stop crying” teaches a child to hide it.', help: 'Talk to your doctor or the school if your child is sad, anxious or angry on most days for more than two weeks, sleeps or eats badly, or no longer enjoys things.', src: ['Cleveland Clinic: Tears', 'https://health.clevelandclinic.org/tears-why-we-weep-and-more-infographic'] }
  },
  {
    id: 'heartbeat', group: 'body', spot: 'heart', short: 'My heartbeat',
    q: 'Why does my heart go boom-boom?',
    steps: [
      ['Boom-boom, boom-boom', 'Put your hand on your chest. Do you feel that? That is your heart!', 'Your heart is a muscle, about as big as your own fist. It sits in the middle of your chest, a little to the left. It works all day and all night, even when you sleep.'],
      ['Your heart is a pump', 'Your heart squeezes and pushes blood through your whole body. Then it fills up again.', 'Blood goes to your lungs to pick up oxygen, back to your heart, and then all the way to your toes. It brings food and oxygen and takes the waste away.'],
      ['You hear little doors', 'Boom-boom is the sound of little doors that close in your heart.', 'They are called valves. They make sure that blood can only go one way. First two doors close, then the other two. That is why you hear two beats.'],
      ['Faster when you run', 'When you run, your heart beats faster. When you rest, it slows down again.', 'Your muscles need more oxygen when they work hard. Your heart also speeds up when you are scared or excited. Playing and running make your heart stronger, just like any muscle.']
    ],
    why: [
      ['Does my heart ever get tired?', 'No. The heart is a special muscle that rests for a tiny moment between two beats.'],
      ['Is my heart shaped like a drawn heart?', 'Not really. It looks more like a fist or an upside-down pear.'],
      ['Why do I feel it in my neck?', 'A big blood tube runs there. With every beat a little wave of blood goes through. You can feel it in your wrist too.'],
      ['Why does it pound when I am scared?', 'Your body gets ready to run away. That is handy if there is a tiger, and less handy when it is only dark.']
    ],
    quiz: [
      ['How big is your heart?', ['As big as your fist', 'As big as a pea', 'As big as a football'], 'Make a fist and look: that is about it.'],
      ['When does your heart beat faster?', ['When you run', 'When you sleep', 'When you read'], 'Your muscles then need more oxygen.'],
      ['What makes the boom-boom sound?', ['Little doors that close', 'A drum', 'Your ribs'], 'They keep the blood going the right way.']
    ],
    adult: { tip: 'Listen to each other’s chest through a cardboard tube. Count the beats for 15 seconds, do 20 jumps, and count again.', help: 'See a doctor if your child faints during sport, has chest pain when active, tires much faster than other children, or often says their heart is racing at rest. Call your emergency number if a child collapses or turns blue.', src: ['KidsHealth: Your heart', 'https://kidshealth.org/RadyChildrens/en/kids/heart.html'] }
  },
  {
    id: 'tummy-rumble', group: 'body', spot: null, short: 'A rumbling tummy',
    q: 'Why does my tummy rumble?',
    steps: [
      ['Grrrrr, says your tummy', 'Suddenly your tummy makes a growling noise. Is there a bear in there?', 'No bear. Your stomach and gut are long, bendy tubes with muscles around them. They move all day long, even when you are not eating.'],
      ['Your tummy is kneading', 'Your stomach squeezes to push everything along. There is air and water in it too, and that bubbles.', 'It is like squeezing a bottle that is half full. Air and water move past each other and make noise. That noise even has a funny name: borborygmus.'],
      ['An empty tummy is louder', 'With food in it, you hardly hear a thing. An empty tummy sounds like an empty room.', 'Food muffles the sound, like a carpet does. When your tummy is empty, it also makes a messenger called ghrelin, which tells your brain: time to eat!'],
      ['Time for something to eat', 'Does it rumble and are you hungry? Then eat something nice and drink some water.', 'You can rumble after eating too, because then your gut is hard at work. Eat slowly and chew well, and you will swallow less air.']
    ],
    why: [
      ['Is it naughty when my tummy growls?', 'No, everybody’s tummy does that, even the teacher’s. You can just laugh about it.'],
      ['What is hunger?', 'A message from your tummy to your brain that your body needs new fuel.'],
      ['Why does food not come back out when I stand on my head?', 'There is a ring of muscle at the top of your stomach that closes like a drawstring bag. And your food pipe pushes food the right way.'],
      ['Why do I burp?', 'You swallow air when you eat, and there are bubbles in fizzy drinks. That air wants to go up and out.']
    ],
    quiz: [
      ['What makes the noise?', ['Air and water that move', 'A bear', 'Your bones'], 'Your tummy squeezes them along and that bubbles.'],
      ['When does your tummy sound loudest?', ['When it is empty', 'When it is full', 'When you sing'], 'Food muffles the sound.'],
      ['What is your tummy often telling you?', ['I am hungry', 'I am cold', 'I want to dance'], 'An empty tummy sends a message to your brain.']
    ],
    adult: { tip: 'Let your child put an ear on your tummy, before and after a meal. Regular meals and calm chewing help. Ask “hungry, thirsty or bored?” to teach them to read the signals.', help: 'Rumbling is normal. See a doctor if it comes with tummy pain that keeps returning, long-lasting diarrhoea, blood in the poo or weight loss. Get urgent help for severe pain, or pain low on the right side that gets worse.', src: ['Ask Dr. Universe: Tummy rumbles', 'https://askdruniverse.wsu.edu/2025/10/16/tummy-rumble-im-hungry/'] }
  },
  {
    id: 'wobbly-tooth', group: 'body', spot: null, short: 'A wobbly tooth',
    q: 'Why does my tooth wobble?',
    steps: [
      ['Wiggle, wiggle', 'One of your teeth is loose! You can push it with your tongue.', 'Most children lose their first tooth when they are about six. Sometimes it is earlier or later, and that is fine. The bottom front teeth usually go first.'],
      ['A big tooth is waiting below', 'Under your baby tooth sits a new, big tooth. It is pushing its way up.', 'The big teeth have been growing in your jaw for years. As the new tooth comes up, your body slowly dissolves the root of the baby tooth. Without a root it has nothing to hold on to.'],
      ['Plop, there it goes', 'The tooth falls out. There may be a little blood. Bite on a clean cloth and it stops.', 'You can wiggle it gently, but don’t pull hard. If the root has not quite gone, that hurts. The gap closes quickly.'],
      ['The new one is for keeps', 'A big tooth grows in the gap. Look after it, because you don’t get another one!', 'You have 20 baby teeth and later up to 32 big ones. New teeth look bigger and a bit yellower, and have a wavy edge. That is normal. Tap the germs to protect your new teeth!']
    ],
    why: [
      ['Why don’t my teeth just grow bigger?', 'A tooth is hard and finished once it is there. So you need a bigger set when your mouth grows.'],
      ['Does it hurt when it falls out?', 'Hardly. By then it is only holding on by a thread of gum.'],
      ['What if I swallow it?', 'That is all right. It comes out again when you poo.'],
      ['What if I knock out a big tooth?', 'Call a grown-up right away and go straight to the dentist. A big tooth can sometimes be put back, if you are quick.']
    ],
    quiz: [
      ['Why does a baby tooth get loose?', ['A big tooth pushes from below', 'You brushed too much', 'You laughed'], 'The root dissolves and the new tooth comes up.'],
      ['How many baby teeth do you have?', ['20', '5', '100'], 'Ten at the top and ten at the bottom.'],
      ['How often do you get new big teeth?', ['Only once', 'Every year', 'Every birthday'], 'So look after them well.']
    ],
    adult: { tip: 'Let your child wiggle the tooth themselves and offer a cool, soft snack. Keep brushing around the loose tooth. New back molars come up behind the last baby teeth without anything falling out, so check there.', help: 'See a dentist if a big tooth comes up behind a baby tooth that stays put, if no tooth is loose by about 8, or for pain or swelling. A knocked-out adult tooth is an emergency: hold it by the crown, keep it in milk or put it back, and see a dentist at once. Never put back a baby tooth.', src: ['The Conversation: Why do we lose our baby teeth?', 'https://theconversation.com/curious-kids-why-do-we-lose-our-baby-teeth-111911'] }
  },
  {
    id: 'wet-bed', group: 'body', spot: null, short: 'A wet bed',
    q: 'Why do I sometimes wet the bed?',
    steps: [
      ['Oh, the bed is wet', 'You wake up and everything is wet. That happens to lots of children. You can’t help it.', 'In almost every class there are children who sometimes wet the bed. They often don’t talk about it. It isn’t naughty and it isn’t babyish.'],
      ['Your bladder is a balloon', 'Your wee is kept in a sort of balloon. That is your bladder. At night it fills up slowly.', 'Your kidneys clean your blood and make wee from it. When your bladder is full, it sends a message to your brain: I need to go!'],
      ['Your brain is sound asleep', 'The message arrives, but your brain doesn’t hear it. And so the bladder lets go.', 'Your bladder and your brain still have to learn to work together at night. Some bodies also make a lot of wee at night. It often runs in the family, so ask your parents whether they had it too.'],
      ['It gets better', 'Drink well in the daytime and go for a wee before bed. Dry sheets, a cuddle, and back to sleep.', 'For nearly everybody it goes away as their body grows. If you are bigger and it bothers you, there are tricks, such as an alarm that wakes you at the first drop.']
    ],
    why: [
      ['Am I still a baby?', 'No. Your body is just practising something difficult. You can’t learn it by trying very hard, because you are asleep.'],
      ['May I still go for a sleepover?', 'Sure! Tell the grown-up there in secret and take spare pyjamas with you. They have often seen it before.'],
      ['Should I stop drinking in the evening?', 'No, just drink when you are thirsty. Drinking well in the daytime helps your bladder to get bigger. Leave out cola and tea.'],
      ['Why is it warm first and then cold?', 'Your wee is as warm as you are. When it lands in the sheets, it cools down.']
    ],
    quiz: [
      ['Whose fault is a wet bed?', ['Nobody’s', 'Yours', 'The mattress’s'], 'You are asleep, so you can’t help it.'],
      ['What is your bladder?', ['A sort of balloon for wee', 'A bone', 'A muscle in your arm'], 'Your wee is kept there until you go.'],
      ['What do you do before you go to sleep?', ['Go for a wee', 'Drink cola', 'Jump on the bed'], 'Then your bladder starts the night empty.']
    ],
    adult: { tip: 'Never punish or tease. Praise what your child can control, such as going to the toilet before bed or helping with the sheets. Use a mattress cover and a night light, and make sure they drink enough in the daytime.', help: 'See a doctor if it bothers your child and simple steps do not help, if a child who was dry for more than 6 months starts again, or if they are very thirsty, wee often, have pain when weeing, or are also constipated.', src: ['NHS: Bedwetting', 'https://www.nhs.uk/conditions/bedwetting/'] }
  },
  {
    id: 'glasses', group: 'me', spot: null, short: 'Wearing glasses',
    q: 'Why do some children wear glasses?',
    steps: [
      ['Everything is a bit blurry', 'The board at school is blurry. You screw up your eyes and sit very close.', 'You may not notice it yourself, because you think everybody sees like that. That is why your eyes are tested, even when nothing seems wrong.'],
      ['Your eye is a little camera', 'Light goes in through the black dot. At the back of your eye it makes a picture.', 'The black dot is called the pupil, and it is a hole that lets the light in. Behind it is a lens that makes the picture sharp. The picture lands upside down, and your brain turns it the right way up!'],
      ['The picture lands in the wrong place', 'In some eyes the picture lands just in front of the back or behind it. Then it is blurry.', 'Often the eyeball has grown a little too long. Then you see well close up, but not far away. That is called short-sighted. Long-sighted is the other way round.'],
      ['Glasses put it right', 'The glass bends the light a little. And everything is sharp! Pick a frame you like.', 'Glasses don’t make your eyes lazy. They help your eyes learn to see well. Looking into the distance and playing outside a lot are good for your eyes too.']
    ],
    why: [
      ['Do my eyes get worse from glasses?', 'No. Your eyes grow along with you, so sometimes you need new glasses. The glasses don’t cause that.'],
      ['Why does a child have a patch on one eye?', 'One eye is a bit lazy. If you cover the strong eye, the other one has to practise and gets better.'],
      ['Why do I have brown eyes?', 'The colour comes from the same stuff as in your skin: melanin. Lots of it makes brown, a little makes blue or green.'],
      ['Why do I blink?', 'That wipes your eye clean and wet. You do it many times a minute without noticing.']
    ],
    quiz: [
      ['What is the black dot in your eye?', ['A hole that lets light in', 'A freckle', 'A button'], 'Light goes in through your pupil.'],
      ['What do glasses do?', ['They make the picture sharp', 'They make you run faster', 'They change your eye colour'], 'The glass bends the light to the right place.'],
      ['What is good for your eyes?', ['Playing outside a lot', 'A screen right up close', 'Looking at the sun'], 'Your eyes like looking far away and lots of daylight.']
    ],
    adult: { tip: 'Let your child choose the frame, and mention grown-ups or heroes with glasses. Take a break after 20 minutes of reading or screen time, and aim for about 2 hours outdoors a day.', help: 'Have eyes tested if your child sits very close to the screen, squints, has headaches, rubs their eyes a lot, loses their place while reading, or if one eye turns. Get urgent help for a sudden change in sight, a painful red eye, or a white glow in the pupil in photos.', src: ['NHS: Eye tests in children', 'https://www.nhs.uk/tests-and-treatments/eye-tests-in-children'] }
  },
  {
    id: 'smelly-feet', group: 'clean', spot: null, short: 'Smelly feet',
    q: 'Why do my feet stink?',
    steps: [
      ['Pooh, what is that?', 'You take off your shoes and… pooh! Your feet smell like old cheese.', 'Feet have a huge number of tiny sweat holes, more packed together than almost anywhere else on your body. So feet sweat a lot, even when you sit still.'],
      ['Your shoes are a warm cave', 'Inside a shoe it is dark, warm and damp. The sweat can’t get out.', 'Fresh sweat hardly smells at all. But in a closed shoe it can’t dry, so your socks and shoes soak it up.'],
      ['Tiny germs have a party', 'Little germs love that cave. They eat the sweat and make smelly gas.', 'The germs live on everybody’s skin. They also nibble on old skin. What is left over smells sour. Some of the same kind of germs are used to make cheese!'],
      ['Fresh feet!', 'Tap the smelly germs away! Wash, dry between your toes and put on clean socks.', 'Drying between your toes matters, because damp skin gets sore and itchy. Let your shoes dry for a day before you wear them again.']
    ],
    why: [
      ['Why do I need clean socks every day?', 'Yesterday’s sweat and germs are still in the old ones.'],
      ['Do babies have smelly feet?', 'Not much. They don’t walk around in closed shoes all day.'],
      ['Why do rubber boots smell so bad?', 'No air can get in and no sweat can get out. Germs love that.'],
      ['Is it bad to walk barefoot?', 'No, it is great for your feet. Just watch out for sharp things.']
    ],
    quiz: [
      ['What makes the smell?', ['Germs that eat sweat', 'Your toes', 'Cheese in your shoe'], 'Germs eat the sweat and make smelly gas.'],
      ['What helps best?', ['Washing and drying your feet', 'Thicker boots', 'Keeping your shoes on'], 'Germs don’t like clean, dry feet.'],
      ['Where should you dry extra well?', ['Between your toes', 'On your knee', 'Behind your ear'], 'Damp skin between your toes gets sore.']
    ],
    adult: { tip: 'Let your child smell a clean sock and a worn one and guess why they differ. Cotton socks, daily changes and shoes that can dry out usually solve it.', help: 'Ask the pharmacist or doctor if the skin between the toes is cracked, white, itchy or painful. That can be athlete’s foot, which is easy to treat.', src: ['KidsHealth: What’s sweat?', 'https://kidshealth.org/RadyChildrens/en/kids/sweat.html'] }
  },
  {
    id: 'bad-breath', group: 'clean', spot: null, short: 'Morning breath',
    q: 'Why does my breath smell in the morning?',
    steps: [
      ['Good morning… yuck!', 'You wake up, yawn, and your breath smells funny.', 'Almost everybody has morning breath. It doesn’t mean you did something wrong.'],
      ['Your spit goes to sleep', 'In the daytime spit washes your mouth. At night there is much less of it.', 'Spit is your own little car wash. While you sleep your mouth gets dry, most of all if you sleep with it open.'],
      ['Mouth germs get busy', 'Germs in your mouth eat tiny bits of food. They make smelly gas.', 'They hide between your teeth and at the back of your tongue. All night long nobody rinses them away, so the smell builds up.'],
      ['Brush the smell away', 'Tap the smelly germs! Brushing and a sip of water make your mouth fresh.', 'Brush your teeth twice a day, and brush your tongue gently too. Breakfast gets your spit going again.']
    ],
    why: [
      ['Do animals have morning breath too?', 'Yes, just smell a dog when it yawns!'],
      ['Why does garlic make my breath smell?', 'Bits of garlic get into your blood and then into your lungs. You breathe the smell out.'],
      ['Can I smell my own breath?', 'That is hard, because your nose gets used to it. Ask someone you trust.'],
      ['Do sweets help?', 'Only for a minute. The sugar feeds the germs, so later it gets worse.']
    ],
    quiz: [
      ['What washes your mouth all day?', ['Spit', 'Tears', 'Snot'], 'Spit rinses away food and germs.'],
      ['When does your mouth get dry?', ['While you sleep', 'While you swim', 'While you eat soup'], 'You make less spit at night.'],
      ['What can you brush besides your teeth?', ['Your tongue', 'Your nose', 'Your ears'], 'Many germs live on your tongue.']
    ],
    adult: { tip: 'Try it together: smell the back of your wrist after licking it and letting it dry. Two minutes of brushing twice a day, with a parent helping, is the best cure.', help: 'See the dentist if the smell stays all day in spite of brushing, or if gums bleed or a tooth hurts. See a doctor if a smell comes with a blocked, one-sided runny nose: there may be something stuck in it.', src: ['Ask Dr. Universe: Morning breath', 'https://askdruniverse.wsu.edu/2019/02/27/get-morning-breath/'] }
  },
  {
    id: 'wipe-bottom', group: 'clean', spot: null, short: 'Wiping and flushing',
    q: 'Why do I have to wipe my bottom so well?',
    steps: [
      ['All done… or not yet?', 'You have done a poo. Now the last job: wiping!', 'A tiny bit of poo always stays on your skin. That is normal, it happens to everyone.'],
      ['Poo is full of germs', 'Poo has lots and lots of germs in it. In your tummy they help you. On your skin they don’t.', 'If poo stays on your skin, it gets itchy and red. And germs on your hands can travel to your mouth and give you tummy ache.'],
      ['From front to back', 'Wipe from front to back. Look at the paper. Is it clean? Then you are ready.', 'This way the poo germs stay away from the place where your pee comes out. That matters most for girls, because there the two are close together.'],
      ['Flush and wash', 'Tap the germs away! Close the lid, flush and wash your hands with soap.', 'When you flush, tiny drops fly up. The lid keeps many of them in. Soap does the rest.']
    ],
    why: [
      ['How much paper do I need?', 'A few sheets at a time, folded. Too much paper can block the toilet.'],
      ['Why is my bottom itchy?', 'Often because it isn’t clean or dry yet. If it itches a lot at night, tell a grown-up. It can be tiny worms.'],
      ['Why do I need to wash my hands if they look clean?', 'Germs are far too small to see.'],
      ['Is it OK to ask for help?', 'Of course! Wiping well is hard. Everybody had to learn it.']
    ],
    quiz: [
      ['Which way do you wipe?', ['From front to back', 'From left to right', 'Round and round'], 'So the poo germs stay away from where you pee.'],
      ['How do you know you are done?', ['The paper stays clean', 'The roll is empty', 'You counted to three'], 'Look at the paper to check.'],
      ['What do you do last?', ['Wash your hands', 'Eat a biscuit', 'Rub your eyes'], 'Soap takes the germs off your hands.']
    ],
    adult: { tip: 'Practise with peanut butter on a plate or balloon: “wipe until the paper is clean”. Many children need help until they are about 6. Dab gently or use water if the skin is sore.', help: 'Ask a doctor for the same day’s advice if peeing hurts or burns, if your child suddenly has to go very often, or has a fever without a cold: it may be a bladder infection.', src: ['NHS: Urinary tract infections in children', 'https://www.nhs.uk/conditions/urinary-tract-infections-utis-in-children'] }
  },
  {
    id: 'toilet-hands', group: 'clean', spot: null, short: 'Washing hands after the toilet',
    q: 'Why do I have to wash my hands after the toilet?',
    steps: [
      ['Quick, back to playing?', 'You are done on the toilet and you want to play again. Stop! There are stowaways on your hands.', 'Paper is thin and your fingers get very close to your bottom. That is how germs from poo get onto your hands. You can’t feel or see them.'],
      ['Tiny, and so many of them', 'In a tiny bit of poo there are more germs than you could ever count.', 'Poo as heavy as a paper clip can hold a trillion germs. That is a 1 with twelve zeros! Most of them are not dangerous, but some make you ill. The viruses that give you a tummy bug are in poo too.'],
      ['From the toilet to your sandwich', 'If you don’t wash, they travel with you: to the door handle, your toys and your sandwich. And then to your tummy!', 'Another child then touches the same handle or the same toy. So someone else can get tummy ache or diarrhoea too. Washing your hands stops that trip, for you and for your friends.'],
      ['Wash first, then play', 'Tap all the germs to rinse them away! Soap, rub for 20 seconds, rinse and dry well.', 'Don’t forget your fingertips, your thumbs and the spots between your fingers. Dry between your fingers too. Do it every time, also after a wee and also at school.']
    ],
    why: [
      ['Do I have to if I only had a wee?', 'Yes. You touched the seat, the flush and the door. They have germs on them from everyone who was there before you.'],
      ['My hands aren’t dirty. Do I still have to?', 'Yes, because you can’t see germs. Clean hands and dirty hands can look exactly the same.'],
      ['Is just water enough?', 'No. Germs stick to the oil on your skin. Soap makes them let go and then the water rinses them away.'],
      ['What if there is no soap at school?', 'Tell your teacher. Rinse and rub well with water anyway, and wash again with soap later.']
    ],
    quiz: [
      ['What do you do after the toilet?', ['Wash your hands with soap', 'Grab a biscuit straight away', 'Wipe your hands on your trousers'], 'Soap and water take the germs off your hands.'],
      ['How long do you rub with soap?', ['20 seconds', '1 second', 'Until dinner time'], 'That is about two “Happy Birthday” songs.'],
      ['When do you wash your hands after the toilet?', ['Every time', 'Only after a poo', 'Only if someone is watching'], 'After a wee too, because you touched the flush and the door.']
    ],
    adult: { tip: 'Make it one fixed row: wipe, flush, wash, dry. Sing a 20-second song together. Put out a step and a soap pump, so that your child can do it alone. Plain soap is enough; you don’t need disinfectant gel at home.', help: 'Does your child have diarrhoea or a tummy bug? Let everyone at home wash their hands extra well, give your child their own towel, and clean the toilet, flush and door handle every day. Call the doctor if your child is drowsy, hardly drinks or hardly wees, or if there is blood in the poo.', src: ['CDC: Handwashing facts', 'https://www.cdc.gov/clean-hands/data-research/facts-stats/index.html'] }
  },
  {
    id: 'nose-picking', group: 'habits', spot: null, short: 'Nose picking',
    q: 'Why may I not pick my nose?',
    steps: [
      ['There is something in there!', 'You feel something hard in your nose. Your finger wants to get it.', 'That hard thing is a bogey. Almost everybody picks their nose sometimes, grown-ups too.'],
      ['What is a bogey?', 'A bogey is dried snot. It has caught dust, sand and germs for you.', 'Snot is sticky on purpose. It grabs dirt before it reaches your lungs. Little hairs push it out, and when it dries it becomes a bogey.'],
      ['Your finger is a taxi for germs', 'Germs from your finger go into your nose. And germs from your nose go onto everything you touch.', 'The skin in your nose is very thin, with tiny blood pipes just under it. A sharp nail can scratch it, and then your nose bleeds.'],
      ['Use a tissue', 'Tap the bogeys away! Blow gently, one side at a time, and wash your hands.', 'Is it stuck? A warm bath or shower makes a bogey soft. Then it comes out easily.']
    ],
    why: [
      ['What happens if I eat it?', 'Usually nothing. But it is full of dirt and germs, so the bin is a better place.'],
      ['Why is some snot green?', 'Your guards use a green stuff when they fight germs. Lots of guards make snot green.'],
      ['Why do I have hairs in my nose?', 'They are a little broom that stops dust and insects.'],
      ['Is my nose ever empty?', 'No. Your nose makes new snot all day. You swallow most of it without noticing.']
    ],
    quiz: [
      ['What is a bogey?', ['Dried snot with dust', 'A tiny stone', 'A piece of brain'], 'Sticky snot catches dust and then it dries.'],
      ['What can happen if you pick?', ['Your nose can bleed', 'Your nose falls off', 'Your ears get bigger'], 'The skin in your nose is thin.'],
      ['What is a good way?', ['Blow in a tissue', 'Use a pencil', 'Sniff it all day'], 'A tissue catches the snot and the germs.']
    ],
    adult: { tip: 'Don’t punish it: it is a habit. Keep tissues at hand, trim nails short and keep hands busy. Drops of salt water help if the nose is dry.', help: 'Get help if your child has put something in their nose, if one nostril is smelly or runny, or if a nosebleed doesn’t stop after 10 to 15 minutes of pinching.', src: ['Cleveland Clinic: Eating boogers', 'https://health.clevelandclinic.org/eating-boogers'] }
  },
  {
    id: 'wash-hair', group: 'clean', spot: null, short: 'Washing my hair',
    q: 'Why do I have to wash my hair?',
    steps: [
      ['Not in my eyes!', 'Washing your hair is no fun if water runs into your eyes.', 'Many children don’t like it. But your hair collects a lot in a few days: sand, dust, sweat and maybe even some yoghurt.'],
      ['Every hair has an oil maker', 'Next to each hair sits a tiny oil maker. The oil keeps your hair soft and shiny.', 'You have about a hundred thousand hairs on your head. Hair itself isn’t alive. Only the root in your skin is, and that is where it grows.'],
      ['Oil is sticky', 'Dust and sand stick to the oil. After some days your hair feels greasy and flat.', 'Water alone can’t take oil away. Shampoo grabs the oil with one hand and the water with the other. Then everything rinses off together.'],
      ['Shampoo time', 'Tap the dirt out of the hair! Tip your head back, and your eyes stay dry.', 'Once or twice a week is often enough for children. Curly or very dry hair needs it less often. Rinse well, because left-over shampoo itches.']
    ],
    why: [
      ['Why does cutting my hair not hurt?', 'Hair isn’t alive and has no feeling. Pulling hurts, because the root is in your skin.'],
      ['How fast does hair grow?', 'About one centimetre a month. That is as wide as your finger.'],
      ['Why does shampoo sting?', 'Your eyes only like their own tears. Rinse with water and it stops.'],
      ['What are white flakes?', 'Tiny bits of old skin. Everybody loses them. If there are lots, ask for a special shampoo.']
    ],
    quiz: [
      ['What makes hair greasy?', ['Oil from your skin', 'Butter', 'Rain'], 'Each hair has its own oil maker.'],
      ['What does shampoo do?', ['It takes the oil away', 'It paints your hair', 'It makes hair longer'], 'Water alone can’t take oil away.'],
      ['Why doesn’t a haircut hurt?', ['Hair isn’t alive', 'The scissors are soft', 'You are asleep'], 'Only the root in your skin can feel.']
    ],
    adult: { tip: 'Give your child control: a dry flannel over the eyes, a visor, or washing a doll’s hair first. Show how greasy fingers stay greasy under water until you add soap.', help: 'Ask the pharmacist or doctor if there are itchy patches, bald spots, thick crusts or lots of flakes, or if you find lice.', src: ['KidsHealth: Your hair', 'https://kidshealth.org/en/kids/hair.html'] }
  },
  {
    id: 'cut-nails', group: 'clean', spot: null, short: 'Cutting my nails',
    q: 'Why do my nails have to be cut?',
    steps: [
      ['Snip, snap', 'Mum or dad comes with the nail clippers. Again?', 'Your nails grow all the time, day and night. Fingernails grow about three millimetres a month. Toenails are slower.'],
      ['Where a nail comes from', 'A nail starts in a pocket under your skin. New nail pushes the old nail forward.', 'Nails are made of the same stuff as hair, and as horses’ hooves. The part you see isn’t alive. That is why cutting doesn’t hurt.'],
      ['Long nails cause trouble', 'Long nails scratch, break and hide dirt.', 'Long toenails bump against your shoe with every step. A nail cut too short at the corners can grow into the skin, and that hurts.'],
      ['Short and smooth', 'Tap the long nails to clip them!', 'Cut fingernails in a gentle curve. Cut toenails straight across. After a bath nails are soft, so then it is easier.']
    ],
    why: [
      ['What are nails for?', 'They protect your fingertips and help you to pick up tiny things, scratch and peel stickers.'],
      ['What are the white spots on my nails?', 'Usually a small bump from weeks ago. They grow out by themselves.'],
      ['Why may I not bite my nails?', 'Germs from your nails go into your mouth, and your fingertips can get sore.'],
      ['Will a lost nail grow back?', 'Almost always. A fingernail takes about half a year.']
    ],
    quiz: [
      ['Why doesn’t cutting hurt?', ['The end of a nail isn’t alive', 'Your nail is asleep', 'The clippers are magic'], 'There is no feeling in that part.'],
      ['How do you cut toenails?', ['Straight across', 'In a point', 'Very short at the corners'], 'Then they don’t grow into the skin.'],
      ['When are nails soft?', ['After a bath', 'After running', 'After breakfast'], 'Water makes nails softer.']
    ],
    adult: { tip: 'Let your child choose the first finger, or clip while you read aloud. Biting stops better with praise and busy hands than with punishment.', help: 'See a doctor if the skin beside a nail is red, swollen, warm or has pus, or if a nail has become thick, crumbly or yellow.', src: ['CDC: Nail hygiene', 'https://www.cdc.gov/hygiene/about/nail-hygiene.html'] }
  },
  {
    id: 'dentist', group: 'clean', spot: null, short: 'Going to the dentist',
    q: 'Why do I have to go to the dentist?',
    steps: [
      ['Open wide!', 'The dentist looks into your mouth with a little mirror and a lamp.', 'The chair goes up and down. The mirror helps to see behind your teeth, where you can’t look yourself.'],
      ['Looking for tiny holes', 'A hole starts so small that you can’t feel it. The dentist can see it.', 'Sugar feeds the germs on your teeth. They make acid, and acid makes a weak spot. Find it early and it can often be stopped by brushing well.'],
      ['If there is a hole', 'The dentist cleans the hole and fills it. Then your tooth is strong again.', 'Your tooth can be put to sleep first, so you feel much less. Agree on a sign, like putting your hand up. Then the dentist stops for a moment.'],
      ['Strong teeth', 'Tap the sugar bugs away! Then the dentist says: well done.', 'Brush twice a day with fluoride toothpaste. Fluoride makes the outside of your teeth harder. Children up to about ten need a grown-up to brush once more.']
    ],
    why: [
      ['Why does the dentist wear a mask and gloves?', 'So no germs go from the dentist to you, or from you to the next child.'],
      ['What is that noisy thing?', 'A little brush that polishes, or a small drill. It tickles and buzzes.'],
      ['Why bother, if baby teeth fall out anyway?', 'They keep the place free for your big teeth, and a hole hurts in a baby tooth too.'],
      ['May I bring my teddy?', 'Yes! Maybe teddy can go first.']
    ],
    quiz: [
      ['Why does the dentist use a mirror?', ['To see behind your teeth', 'To comb their hair', 'To catch the sun'], 'Some places are hard to see.'],
      ['What feeds the germs on your teeth?', ['Sugar', 'Water', 'Air'], 'Germs turn sugar into acid.'],
      ['What can you do if you want a break?', ['Put your hand up', 'Bite', 'Run away'], 'Agree on a sign before you start.']
    ],
    adult: { tip: 'Play dentist at home with a spoon and a torch. Say what will happen without words like “needle” or “pain”. Go for check-ups as often as your dentist advises, usually once or twice a year.', help: 'Call the dentist for toothache, a swollen gum or a broken or knocked tooth. A knocked-out grown-up tooth is urgent: keep it in milk and go straight away. Never put a baby tooth back.', src: ['NHS: Children’s teeth', 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/'] }
  },
  {
    id: 'sore-throat', group: 'ill', spot: null, short: 'Sore throat',
    q: 'Why does my throat hurt?',
    steps: [
      ['Ouch, swallowing hurts', 'Your throat feels like it has little prickles in it.', 'It often starts with a cold. First your throat hurts, and a day later your nose starts to run.'],
      ['Uninvited guests', 'A virus has landed in your throat. It wants to live there.', 'You breathed it in, or it was on your fingers. Most sore throats come from a virus. Sometimes it is a bacterium.'],
      ['Your guards make it red', 'Your guards come running. That makes your throat red, warm and thick.', 'At the back of your throat sit two little balls: your tonsils. They are a guardhouse. When there is a lot of work, they swell up.'],
      ['Something cold or soft', 'Tap the germs away! Drink something, or suck an ice lolly.', 'Drinking keeps your throat wet, and that hurts less. Most sore throats are gone in about a week, without medicine from the doctor.']
    ],
    why: [
      ['What are tonsils?', 'Two little balls in your throat, full of guards. They catch germs that come in through your mouth.'],
      ['Why does my neck feel bumpy?', 'Those are glands: more guardhouses. They swell when the guards work hard.'],
      ['Why is my voice so strange?', 'Your voice strings are swollen too. Give them a rest by talking softly.'],
      ['May I go to school?', 'Yes, if you feel well enough and have no fever.']
    ],
    quiz: [
      ['What usually causes a sore throat?', ['A virus', 'Shouting at the moon', 'Cold water'], 'Viruses land in your throat.'],
      ['What do tonsils do?', ['They catch germs', 'They chew food', 'They make songs'], 'They are a guardhouse in your throat.'],
      ['What feels good on a sore throat?', ['An ice lolly', 'Dry crackers', 'Sand'], 'Cold and wet feels soothing.']
    ],
    adult: { tip: 'Look together in the mirror at the tonsils. Offer small sips, soft food, ice and, if needed, paracetamol by weight. Antibiotics rarely help, because it is usually a virus.', help: 'Get emergency help if your child has trouble breathing, drools or can’t swallow. Call the doctor if they hardly drink, can’t open their mouth, are very ill, or if it lasts more than a week.', src: ['NHS: Sore throat', 'https://www.nhs.uk/symptoms/sore-throat/'] }
  },
  {
    id: 'tummy-ache', group: 'ill', spot: null, short: 'Tummy ache',
    q: 'Why does my tummy hurt?',
    steps: [
      ['Ow, my tummy', 'Your tummy hurts. You feel like curling up.', 'Tummies ache quite often, and most of the time it passes by itself in a few hours.'],
      ['A long, busy tube', 'In your tummy lies a very long tube. It squeezes your food along, day and night.', 'Uncoiled, your bowels are longer than a car. If there is too much air or hard poo in them, they stretch. Stretching hurts.'],
      ['Your head talks to your tummy', 'Are you worried or excited? Your tummy can feel it too.', 'Your brain and your bowels are linked by nerves, like telephone wires. If you are tense, your tummy becomes extra sensitive. The pain is real, not made up.'],
      ['What helps?', 'Tap the air bubbles away! Something warm, a poo or a cuddle can help.', 'Try going to the toilet, lie down with a warm cushion, or walk a little. And say it if something is worrying you.']
    ],
    why: [
      ['Why does it hurt after lots of sweets?', 'Sugar pulls water into your bowels and germs make gas from it. That gives cramps.'],
      ['Where is my stomach?', 'Higher than you think: just under your ribs, on the left. Around your belly button are your bowels.'],
      ['Can I have tummy ache from being scared?', 'Yes. Tell somebody. Talking makes the knot in your tummy looser.'],
      ['What is appendicitis?', 'A tiny tail on your bowel that is inflamed. It hurts more and more, low on the right. Then you need a doctor quickly.']
    ],
    quiz: [
      ['What can stretch your bowels?', ['Air or hard poo', 'A song', 'Your shoes'], 'Stretching gives cramps.'],
      ['Who talks to your tummy by nerves?', ['Your brain', 'Your hair', 'Your teeth'], 'That is why worries can hurt in your tummy.'],
      ['What can help?', ['Going to the toilet', 'Eating more sweets', 'Hiding it'], 'A poo often takes the pain away.']
    ],
    adult: { tip: 'Take the pain seriously, but don’t keep asking about it. Check: has your child had a poo, eaten, slept, are there worries at school? Regular meals, water and an hour of play each day help.', help: 'Call a doctor right away for severe pain or pain that gets worse, a hard belly, pain low on the right, green or bloody vomit, blood in the poo, or a drowsy child. Make an appointment if it keeps coming back.', src: ['Healthier Together: Tummy ache', 'https://sybhealthiertogether.nhs.uk/parentscarers/worried-your-child-unwell/tummy-ache'] }
  },
  {
    id: 'diarrhoea', group: 'ill', spot: null, short: 'Runny poo',
    q: 'Why is my poo like water?',
    steps: [
      ['Quick, to the toilet!', 'Your tummy bubbles and you have to run. Your poo is thin, like soup.', 'Runny poo is called diarrhoea. Often it is a tummy bug: a virus that upsets your bowels.'],
      ['Usually your bowel drinks the water', 'Food porridge is very wet. Your bowels suck the water out, and firm poo is left.', 'Each day litres of water flow through your bowels. Nearly all of it goes back into your body, so nothing is wasted.'],
      ['Now everything rushes by', 'There are bad germs. Your bowels want them out, fast! The water has no time to be soaked up.', 'It is like flushing: annoying, but clever. The virus leaves with the poo. That is why the poo is full of virus, and washing hands is so important.'],
      ['Little sips', 'Tap the germs away! And drink little sips, very often.', 'You lose a lot of water, so you must drink it back. Eat when you feel like it. After a few days your poo gets firm again.']
    ],
    why: [
      ['Why does my bottom sting?', 'From going so often, and from the watery poo. Dab with water and ask for some cream.'],
      ['Why must I drink if everything runs out?', 'Your body still keeps a part of each sip. Without drinks you get weak.'],
      ['What if I can’t hold it?', 'That can happen to anyone with a tummy bug. It isn’t your fault.'],
      ['When can I go back to school?', 'When you feel well again. In some countries, like Britain, you wait two days after the last runny poo.']
    ],
    quiz: [
      ['Why is the poo so wet?', ['It rushes by too fast', 'You ate soup', 'You swam too much'], 'There is no time to soak up the water.'],
      ['What is most important?', ['Drinking often', 'Running', 'Eating sweets'], 'You need to drink back the water you lose.'],
      ['How do you protect others?', ['Wash your hands', 'Share your cup', 'Whisper'], 'The poo is full of germs.']
    ],
    adult: { tip: 'Offer sips of water or weak tea every few minutes; oral rehydration solution if it is severe. Juice and fizzy drinks can make it worse. Clean the toilet and handles daily.', help: 'Call the doctor the same day if your child drinks less than half of normal, hasn’t peed for 12 hours, has blood in the poo, severe tummy pain or keeps vomiting. Call right away if they are drowsy, confused or faint.', src: ['NHS: Diarrhoea and vomiting', 'https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/'] }
  },
  {
    id: 'constipation', group: 'ill', spot: null, short: 'Hard poo',
    q: 'Why can’t my poo come out?',
    steps: [
      ['It won’t come', 'You push and push, but nothing happens. And it hurts.', 'This is called constipation. It is one of the most common tummy problems in children.'],
      ['A traffic jam', 'The poo waits too long in your bowel. Your bowel keeps drinking its water. It gets dry and hard.', 'New poo queues up behind it. The jam grows, and your tummy feels full and sore.'],
      ['Holding it in makes it harder', 'Did it hurt last time? Then you want to hold it in. But then it gets even harder.', 'That is a circle: pain, holding, harder poo, more pain. You can break it, with some help.'],
      ['Get it moving', 'Tap the poo jam away! Drink, eat fruit and brown bread, and run around.', 'Sit on the toilet for five minutes after every meal, feet on a little stool. After a meal your bowels wake up, so that is the best moment.']
    ],
    why: [
      ['Why should my feet be on a stool?', 'Then your knees are up and the way out is straighter. Poo slides out more easily.'],
      ['How often should I poo?', 'That differs. Every day is fine, three times a week too, as long as it is soft.'],
      ['Why is there runny poo in my pants when I am blocked?', 'Thin poo can leak past the hard lump. You can’t help that.'],
      ['What does the special powder do?', 'It keeps water in your poo, so the poo becomes soft.']
    ],
    quiz: [
      ['What makes poo hard?', ['Waiting too long', 'Drinking water', 'Jumping'], 'Your bowel keeps drinking the water.'],
      ['When is a good moment to try?', ['After a meal', 'In the middle of the night', 'During a race'], 'Eating wakes up your bowels.'],
      ['What helps your poo?', ['Water, fruit and running', 'Only white bread', 'Holding it in'], 'Fibre, water and moving keep it soft.']
    ],
    adult: { tip: 'Make toilet time calm: five minutes after breakfast, lunch and dinner, with a footstool and a book. Praise sitting, not the result. Never punish accidents.', help: 'See the doctor if two weeks of these tips don’t help, if there is blood, much pain, or accidents in the pants. Go sooner if your child also vomits, has a fever, has a swollen belly or loses weight.', src: ['NHS: Constipation in children', 'https://www.nhs.uk/baby/health/constipation-in-children/'] }
  },
  {
    id: 'headache', group: 'ill', spot: null, short: 'Headache',
    q: 'Why does my head hurt?',
    steps: [
      ['Boom, boom in my head', 'It feels like a drum in your head, or like a hat that is too tight.', 'Many children have a headache now and then. It usually passes within a few hours.'],
      ['Your brain itself feels nothing', 'Funny, isn’t it? Your brain can’t feel pain. The skin, muscles and blood pipes around it can.', 'When those are tense or irritated, they send a pain message. Then it seems as if your brain hurts.'],
      ['Your head is asking for something', 'Maybe you are thirsty, hungry or tired. Or you looked at a screen for a long time.', 'Noise, worry and a cold can give a headache too. Some children have migraine: a strong headache with feeling sick, when light and noise are horrible.'],
      ['Give it what it needs', 'Tap the pain clouds away! Drink some water, go outside or rest in a quiet, dark room.', 'It helps to find out what your headache asks for. Write it down: when did it start, what had you done, what helped?']
    ],
    why: [
      ['Can my head burst?', 'No. It feels like that, but your skull is as strong as a helmet.'],
      ['Why does ice cream give me a headache?', 'The roof of your mouth gets cold very quickly. Your brain thinks the pain is in your forehead. It is over in a minute.'],
      ['Do I need glasses?', 'Sometimes tired eyes give a headache. An eye test will show it.'],
      ['Why do I need to sleep?', 'Your body tidies up while you sleep. Too little sleep makes a headache more likely.']
    ],
    quiz: [
      ['What can’t feel pain?', ['Your brain itself', 'Your skin', 'Your knee'], 'The parts around your brain do feel it.'],
      ['What may your headache ask for?', ['Water, food or rest', 'More noise', 'A tighter hat'], 'It is often a message from your body.'],
      ['What helps?', ['A quiet, dark room', 'A loud drum', 'Watching more TV'], 'Rest lets your head calm down.']
    ],
    adult: { tip: 'Go through the list together: drunk, eaten, slept, screens, worries? Regular days prevent many headaches. Give paracetamol only if it is bad and not on many days.', help: 'Call right away for sudden, terrible headache, or headache with fever, stiff neck, drowsiness, spots, vomiting, or after a blow to the head. Make an appointment for children under 6, or if it comes often or wakes your child.', src: ['NHS: Headaches', 'https://www.nhs.uk/symptoms/headaches/'] }
  },
  {
    id: 'car-sick', group: 'ill', spot: null, short: 'Car sick',
    q: 'Why do I feel sick in the car?',
    steps: [
      ['Stop the car!', 'You are in the back seat with a book. Suddenly you feel funny.', 'You turn pale, you sweat, and your mouth fills with spit. Many children have this, on boats and buses too.'],
      ['Your ear feels bends', 'Deep in your ear is a balance meter with water in it. In every bend the water moves.', 'So your ear reports: we are moving! Turning left! Braking!'],
      ['Your eyes say something else', 'You look at your book. Your eyes say: we are sitting still.', 'Your brain gets two stories that don’t match. It gets confused, and your tummy gets upset. Doctors think that is how it works.'],
      ['Look far away', 'Tap the dizzy stars away! Look through the front window, at something far away.', 'Then your eyes and ears tell the same story again. Fresh air, a break and a nap help as well. Leave your book and tablet in the bag.']
    ],
    why: [
      ['Why isn’t the driver sick?', 'The driver looks at the road and knows when a bend is coming.'],
      ['Will I grow out of it?', 'Often, yes. It is worst in children from about two to twelve.'],
      ['Should I travel with an empty tummy?', 'No, eat something small. Too full isn’t good either.'],
      ['What if I have to throw up?', 'Then use a bag or a tub. After that you often feel better.']
    ],
    quiz: [
      ['Where is your balance meter?', ['Deep in your ear', 'In your toes', 'In your nose'], 'It is a tiny set of tubes with water.'],
      ['Why does your brain get confused?', ['Eyes and ears tell different stories', 'The car is red', 'You are too big'], 'One says moving, the other says still.'],
      ['Where should you look?', ['Far away, ahead', 'At your tablet', 'At your shoes'], 'Then your eyes can see the movement.']
    ],
    adult: { tip: 'Eat something light beforehand, stop regularly, open a window, play listening games. Medicine isn’t well proven in children and makes them drowsy, so ask a pharmacist first.', help: 'Talk to the doctor if your child is also dizzy or sick without travelling, or if trips stay miserable whatever you try.', src: ['NHS: Motion sickness', 'https://www.nhs.uk/conditions/motion-sickness/'] }
  },
  {
    id: 'pink-eye', group: 'ill', spot: null, short: 'Sticky pink eye',
    q: 'Why are my eyes stuck together?',
    steps: [
      ['My eye won’t open!', 'You wake up and your eye is glued shut with yellow goo.', 'Your eye is pink or red too. It feels as if there is sand in it.'],
      ['Visitors in your eye', 'A germ has landed in the thin skin over your eye. Maybe you rubbed with your hand.', 'It is often the same virus as a cold, or a bacterium. With hay fever eyes get red too, but then they mostly itch and run.'],
      ['The goo is a cleaner', 'Your eye makes extra tears and slime to wash the germs out. At night it dries into crusts.', 'Your blood pipes open wide to bring guards. That is why the white of your eye looks pink.'],
      ['Wipe softly', 'Tap the crusts away! Use a wet cotton pad, a new one for each eye.', 'Usually it goes away by itself in a week or so. Wash your hands often and have your own towel, or your family will get it too.']
    ],
    why: [
      ['Can I go blind from this?', 'No. It looks scary but it is almost always harmless.'],
      ['Why may I not rub?', 'Rubbing takes the germs to your other eye and to everything you touch.'],
      ['What is the sleep in my eyes on normal days?', 'Dried tears and dust. In the daytime you blink them away.'],
      ['May I go to school?', 'Usually yes, if you feel well. Wash your hands a lot.']
    ],
    quiz: [
      ['Why is your eye pink?', ['Extra blood brings guards', 'Someone coloured it in', 'You ate beetroot'], 'The tiny blood pipes open wide.'],
      ['How do you clean your eye?', ['With a wet pad', 'With your sleeve', 'With soap'], 'Use a new one for each eye.'],
      ['How do you stop it spreading?', ['Wash hands, own towel', 'Share your pillow', 'Rub both eyes'], 'Germs travel on hands and towels.']
    ],
    adult: { tip: 'Wipe with cooled boiled water, one pad per eye. Drops from the doctor are often not needed. Schools in the Netherlands and Britain normally let children come.', help: 'Call the doctor for real eye pain, trouble with light, blurred sight, a very red or swollen eye, or a newborn with sticky red eyes. Make an appointment if it lasts more than a week.', src: ['NHS: Conjunctivitis', 'https://www.nhs.uk/conditions/conjunctivitis/'] }
  },
  {
    id: 'asthma', group: 'ill', spot: null, short: 'Asthma and puffers',
    q: 'Why does my breathing whistle?',
    steps: [
      ['Wheeee', 'You breathe out and it whistles. Your chest feels tight.', 'Some children have asthma. Quite a lot, in fact: there is often one or more in every class.'],
      ['Little pipes in your lungs', 'Your lungs are full of tiny pipes, like an upside-down tree. Air goes in and out through them.', 'At the ends of the branches are millions of little air bags. There the good stuff from the air goes into your blood.'],
      ['The pipes get narrow', 'With asthma the pipes are easily annoyed. By a cold, smoke, pollen, dust or cold air. Then they squeeze shut a little.', 'The inside gets thick and slimy as well. Air has to squeeze through a narrow gap, and that whistles, like a flute.'],
      ['The puffer opens the pipes', 'Tap the tight rings away! The puffer makes the pipes wide again.', 'The puff goes straight to your lungs. With a big tube on it, it works better. Some children also take a puff every day to keep the pipes calm.']
    ],
    why: [
      ['Can I catch asthma from someone?', 'No. You can’t give it to anyone.'],
      ['May I play sports?', 'Yes! Many top athletes have asthma. Sometimes you take a puff first.'],
      ['Will it go away?', 'In some children it gets less when they grow. In others it stays, but puffers keep it calm.'],
      ['Why is there a big tube on the puffer?', 'It catches the cloud, so you can breathe it in quietly.']
    ],
    quiz: [
      ['What whistles?', ['Air in narrow pipes', 'A bird in your tummy', 'Your teeth'], 'Narrow pipes sound like a flute.'],
      ['What does the puffer do?', ['It opens the pipes', 'It makes bubbles', 'It cools your nose'], 'Then the air can flow again.'],
      ['Can you catch asthma?', ['No, never', 'Yes, by shaking hands', 'Only on Mondays'], 'It isn’t caused by a germ.']
    ],
    adult: { tip: 'Let your child breathe through a straw for a moment: that is what tight pipes feel like. Know the action plan, keep the reliever puffer close, and keep the home smoke-free.', help: 'Tight chest: stay calm, give the reliever as agreed and phone the doctor. Call your emergency number if your child can hardly talk, turns blue around the lips or gets drowsy.', src: ['NHS: Asthma', 'https://www.nhs.uk/conditions/asthma/'] }
  },
  {
    id: 'eczema', group: 'ill', spot: null, short: 'Eczema',
    q: 'Why does my skin itch so much?',
    steps: [
      ['Itch, itch, itch', 'You have red, dry patches, often in your elbows and behind your knees.', 'This is eczema. Many children have it. You were born with skin that dries out easily.'],
      ['Your skin is a wall', 'Skin is a wall of little bricks. In between there is grease that keeps the water in.', 'With eczema there are gaps in the wall. Water leaks out, and things that prickle can get in.'],
      ['Scratching makes the gaps bigger', 'The guards get angry and it itches. You scratch. Then the wall breaks even more.', 'It goes round and round: itching, scratching, broken skin, more itching. Scratching feels good for a moment, but keeps the itch alive.'],
      ['Fix the wall', 'Tap to rub cream on the dry patches!', 'Cream fills the gaps, like plaster on a wall. Rub it in every day, also when the skin looks good. A short, lukewarm shower is better than a long hot bath.']
    ],
    why: [
      ['Is eczema catching?', 'No. You may hold hands, play and swim together.'],
      ['Do I get it from food?', 'Usually not. It is the way your skin is made.'],
      ['Why does it itch more at night?', 'You are warm in bed, and there is nothing else to think about.'],
      ['Will it go away?', 'In many children it gets much less when they grow up.']
    ],
    quiz: [
      ['What is your skin like?', ['A wall that keeps water in', 'A net', 'A window'], 'With eczema there are gaps in the wall.'],
      ['What does cream do?', ['It fills the gaps', 'It colours your skin', 'It makes hair grow'], 'It keeps the water in your skin.'],
      ['Is it catching?', ['No', 'Yes', 'Only by waving'], 'It is just how your skin is made.']
    ],
    adult: { tip: 'Rub in greasy ointment at least once a day. Showers 5 to 10 minutes, lukewarm, little soap, then pat dry. Short nails and cotton clothes help. Use hormone cream just as the doctor explained; that is safe.', help: 'See the doctor if the itch keeps your child awake, if ointment doesn’t help enough, or if there are yellow crusts or wet patches. Call the same day for painful blisters or fever with bad eczema.', src: ['NHS: Atopic eczema', 'https://www.nhs.uk/conditions/atopic-eczema/'] }
  },
  {
    id: 'warts', group: 'ill', spot: null, short: 'Warts',
    q: 'Why is there a bump on my hand?',
    steps: [
      ['A funny little bump', 'There is a hard bump on your finger. It looks like a tiny cauliflower.', 'That is a wart. Lots of schoolchildren have one, on their hands or under their feet.'],
      ['A virus in the top of your skin', 'A tiny virus got in through a little crack. It tells your skin: grow, grow, grow!', 'So your skin makes far too much of itself in one spot. That makes a hard lump. It can take months before you see anything.'],
      ['Your guards are looking for it', 'The virus hides well. Sometimes it takes your guards a year or longer to find it.', 'When they find it, the wart gets smaller and disappears. In half of the children that happens within a year.'],
      ['Bye-bye, wart', 'Tap the warts away! In real life you need a lot more patience.', 'You can leave a wart alone. If it hurts, the doctor can freeze it or give an ointment. That doesn’t always work straight away.']
    ],
    why: [
      ['Do I get warts from toads?', 'No, that is a fairy tale. Toads just have bumpy skin.'],
      ['Why are there black dots in it?', 'Those are tiny blood pipes in the wart.'],
      ['May I pick at it?', 'Better not. It can bleed, and the virus can spread.'],
      ['May I go swimming?', 'Yes. A plaster over it is a good idea.']
    ],
    quiz: [
      ['What gives you a wart?', ['A virus', 'A toad', 'A dirty look'], 'It lives in the top of your skin.'],
      ['What usually happens to warts?', ['They go away by themselves', 'They turn into frogs', 'They fall in the soup'], 'Your guards find the virus in the end.'],
      ['What should you not do?', ['Pick at it', 'Leave it alone', 'Swim'], 'Picking can spread the virus.']
    ],
    adult: { tip: 'Waiting is a perfectly good treatment. Pharmacy products take weeks and can irritate the skin; never use them on the face. Small bumps with a dimple are something else: molluscum, also harmless.', help: 'See the doctor if you aren’t sure it is a wart, if it bleeds, changes or hurts a lot, if it is on the face or genitals, or if there are more and more of them.', src: ['NHS: Warts and verrucas', 'https://www.nhs.uk/conditions/warts-and-verrucas/'] }
  },
  {
    id: 'worms', group: 'ill', spot: null, short: 'Tiny worms',
    q: 'Why does my bottom itch at night?',
    steps: [
      ['Itchy bottom!', 'You are in bed and your bottom itches. Really itches.', 'Sometimes you see little white threads in your poo, about a centimetre long. They move! These are threadworms.'],
      ['How do they get in?', 'You swallowed worm eggs. They are so small that you can’t see them.', 'The eggs stick to hands, toys, door handles and sand. Finger in your mouth, and in they go. It happens in very clean families too.'],
      ['The night shift', 'At night the mummy worm crawls out and lays eggs next to your bottom. That itches.', 'You scratch in your sleep. The eggs get under your nails, and in the morning they go into your mouth. Then it starts all over again.'],
      ['Out with the worms', 'Tap the worms away! A tablet, short nails and clean hands do the trick.', 'Everyone at home joins in: washing hands, clean pants each day, clean sheets. After two weeks there is often a second tablet for the last eggs.']
    ],
    why: [
      ['Are the worms dangerous?', 'No. They are only a nuisance.'],
      ['Did I get them from a dog or cat?', 'No, these worms only live in people.'],
      ['Are they earthworms?', 'No, those live in the garden. These are as thin as a thread.'],
      ['Is it because I am dirty?', 'No! Very many children have them now and then.']
    ],
    quiz: [
      ['How do the worms get into your tummy?', ['You swallow tiny eggs', 'They jump in', 'Through your ear'], 'The eggs stick to your fingers.'],
      ['When does it itch most?', ['At night', 'At lunch', 'In the snow'], 'Then the worm lays her eggs.'],
      ['What helps?', ['Washing hands and short nails', 'Scratching', 'Sweets'], 'Then no eggs go into your mouth.']
    ],
    adult: { tip: 'Keep it light: no shame, no blame. Mebendazole is sold at the pharmacy for ages 2 and up, with a repeat after two weeks. Wash hands before eating, shower in the morning, wash bedding hot. School is fine.', help: 'Ask the doctor or pharmacist before treating a child under 2, or if you are pregnant or breastfeeding. See the doctor if the worms stay after two treatments, or if the worm looks different.', src: ['NHS: Threadworms', 'https://www.nhs.uk/conditions/threadworms/'] }
  },
  {
    id: 'hand-foot-mouth', group: 'ill', spot: null, short: 'Hand, foot and mouth',
    q: 'Why do I have blisters on my hands and feet?',
    steps: [
      ['Spots in three places', 'First you have a bit of a fever. Then come little blisters: in your mouth, on your hands and on your feet.', 'The name says it all: hand, foot and mouth disease. Mostly small children get it.'],
      ['A virus that travels', 'The virus jumps from child to child, by coughs, drool, toys and hands.', 'It is also in the blisters and in poo. So it goes round quickly in a playgroup or at school.'],
      ['Eating stings', 'The blisters in your mouth sting when you eat, above all with orange juice.', 'Your guards are already busy. In about a week, two at most, it is all over. There is no medicine for it and you don’t need one.'],
      ['Cold and soft', 'Tap the virus away! Cold water, custard or an ice lolly are nice for your mouth.', 'Drinking is the most important thing. Eating can wait. Wash your hands a lot, so the baby next door doesn’t get it.']
    ],
    why: [
      ['Do I get this from cows?', 'No. Cows have another disease with a similar name. You can’t catch that from each other.'],
      ['Do the blisters itch?', 'Usually not much. They can feel sore. Leave them closed.'],
      ['Can my nails fall off?', 'Sometimes a nail comes loose weeks later. It doesn’t hurt, and a new one grows.'],
      ['Can I get it again?', 'Yes, because there are several viruses that cause it.']
    ],
    quiz: [
      ['Where do the blisters come?', ['Mouth, hands and feet', 'Only on your hair', 'In your shoes'], 'That is where the name comes from.'],
      ['What feels nice in your mouth?', ['An ice lolly', 'Orange juice', 'Crisps'], 'Cold and soft doesn’t sting.'],
      ['What matters most?', ['Drinking', 'Running', 'Colouring'], 'Drinking prevents drying out.']
    ],
    adult: { tip: 'Offer cold drinks through a straw, yoghurt and ice. Paracetamol helps against the pain. A child who feels well may go to school or playgroup; do tell the staff.', help: 'Call the doctor if your child drinks less than half of normal, pees very little, is drowsy or keeps crying. If you are pregnant and close to your due date, ask your midwife or doctor for advice.', src: ['NHS: Hand, foot and mouth disease', 'https://www.nhs.uk/conditions/hand-foot-mouth-disease/'] }
  },
  {
    id: 'impetigo', group: 'ill', spot: null, short: 'Yellow crusts',
    q: 'Why do I have yellow crusts by my mouth?',
    steps: [
      ['Honey on my face?', 'There are crusts by your nose or mouth. They look like dried honey.', 'This is called impetigo. In Dutch it is called “currant beard”, because the crusts look like currants!'],
      ['Bacteria under a scratch', 'Bacteria live on your skin. Through a scratch or a sore nose they get in.', 'There they make little blisters. The blisters break, the wet dries, and that makes a yellow crust.'],
      ['Your fingers carry it along', 'The wet stuff is full of bacteria. If you touch it and then your arm, a new spot can start there.', 'It can jump to other children too, by hands, towels and toys. So: don’t touch.'],
      ['Clean and off you go', 'Tap the bacteria away! Wash your hands, keep nails short and use the ointment.', 'The ointment kills the bacteria. Without it, it takes one to three weeks. It hardly ever leaves a scar.']
    ],
    why: [
      ['Does it hurt?', 'Usually not. It can itch a bit.'],
      ['May I pick the crusts off?', 'No, that gives the bacteria a new door.'],
      ['May I go to school?', 'That depends on where you live. In the Netherlands you can. In Britain you wait until the spots are dry, or two days after starting antibiotics.'],
      ['Is it real honey?', 'No! Please don’t lick it.']
    ],
    quiz: [
      ['What causes the crusts?', ['Bacteria in your skin', 'Honey', 'Currants'], 'They get in through a scratch.'],
      ['How does it move to a new spot?', ['On your fingers', 'By plane', 'By singing'], 'The wet is full of bacteria.'],
      ['What helps?', ['Ointment and clean hands', 'Picking', 'Sharing towels'], 'The ointment kills the bacteria.']
    ],
    adult: { tip: 'Give your child their own towel, wash hands often and keep nails short. Don’t use alcohol or iodine. Dab on the ointment and wash your own hands afterwards.', help: 'Make an appointment if you think it is impetigo, or if it isn’t getting better after a few days of treatment. Call the same day if your child is ill or has a fever, or if the skin around it is red, hot and swollen.', src: ['NHS: Impetigo', 'https://www.nhs.uk/conditions/impetigo/'] }
  },
  {
    id: 'food-allergy', group: 'ill', spot: null, short: 'Food allergy',
    q: 'Why can’t my friend eat peanuts?',
    steps: [
      ['No nuts, please', 'At the party your friend always asks: are there peanuts in this?', 'Some children have an allergy. That can be to peanuts, nuts, milk, egg, fish or something else.'],
      ['The guards make a mistake', 'Peanuts aren’t dangerous. But your friend’s guards think: help, an enemy!', 'They remember the food. The next time they see it, they sound a big alarm straight away.'],
      ['A big alarm', 'Then you get itching, lumps, a thick lip, tummy ache or trouble breathing.', 'Sometimes the alarm is so big that the whole body joins in. That is dangerous, so then everybody must act fast.'],
      ['How do you help?', 'Tap the food with nuts away! Always ask first before you share something.', 'Some children carry a special pen with medicine. If your friend can’t breathe well: call a grown-up at once.']
    ],
    why: [
      ['Is a tiny bit all right?', 'No. For some children even a crumb is too much.'],
      ['Can you grow out of it?', 'Often with milk and egg. Less often with peanuts and nuts.'],
      ['Is it the same as not liking something?', 'No. Not liking isn’t dangerous. An allergy can be.'],
      ['Can I catch an allergy?', 'No, you can’t get it from someone else.']
    ],
    quiz: [
      ['Who makes the mistake?', ['The guards in the body', 'The cook', 'The peanut'], 'They think that food is an enemy.'],
      ['What do you do before sharing food?', ['Ask first', 'Close your eyes', 'Eat it quickly'], 'Then your friend stays safe.'],
      ['Your friend can’t breathe well. What now?', ['Get a grown-up at once', 'Wait a while', 'Tell a joke'], 'Every minute counts.']
    ],
    adult: { tip: 'Practise the sentence “Stop, I need help” and where the pen is. Read labels every time, because recipes change. Tell school, clubs and party hosts.', help: 'Trouble breathing, a hoarse voice, swollen tongue or throat, drowsy or fainting? Use the adrenaline pen right away in the outer thigh and call your emergency number, even if it seems to get better.', src: ['NHS: Food allergy', 'https://www.nhs.uk/conditions/food-allergy/'] }
  },
  {
    id: 'flu', group: 'ill', spot: null, short: 'Flu',
    q: 'Why does everything hurt when I have flu?',
    steps: [
      ['Suddenly really ill', 'In the morning you were playing. In the afternoon you only want to lie down.', 'Flu is different from a cold. It comes quickly and you feel ill from head to toe.'],
      ['The flu virus', 'The flu virus lands in your nose and throat. There it makes thousands of copies.', 'It wears a coat that changes every year. So your guards don’t recognise it, and you can get flu again.'],
      ['Your guards make you achy', 'Your guards shout messages through your whole body. Those messages make your arms and legs ache and make you tired.', 'So it isn’t the virus in your legs, it is your own army at work. The messages also turn up the heat: fever.'],
      ['Rest is your job', 'Tap the virus away! Sleep, drink and snuggle under a blanket.', 'Your body needs all its energy for the fight. Most children feel better after a few days to a week. You can stay tired a bit longer.']
    ],
    why: [
      ['What is the difference with a cold?', 'With a cold you mostly have a runny nose. With flu you are really ill.'],
      ['Why do people get a flu jab?', 'It shows this year’s coat to the guards, so they are ready.'],
      ['Why don’t I want to eat?', 'Your body saves its strength. Drinking is more important now.'],
      ['When may I go back to school?', 'When the fever has gone and you feel like playing again.']
    ],
    quiz: [
      ['Why do your legs ache?', ['From the messages of your guards', 'From new shoes', 'From lying in bed'], 'Your army shouts through your whole body.'],
      ['What does the flu virus change each year?', ['Its coat', 'Its shoes', 'Its name tag'], 'So the guards don’t recognise it.'],
      ['What is your job now?', ['Resting and drinking', 'Sports', 'Tidying up'], 'Your body needs its energy.']
    ],
    adult: { tip: 'Let your child choose: bed, sofa, story. Offer small sips often. Paracetamol by weight is fine for pain or misery, but fever itself needn’t be treated. Never give children aspirin.', help: 'Call right away if your child breathes fast or with difficulty, is hard to wake, has a stiff neck or spots that don’t fade, drinks less than half, or gets worse again after getting better.', src: ['NHS: Flu', 'https://www.nhs.uk/conditions/flu/'] }
  },
  {
    id: 'croup', group: 'ill', spot: null, short: 'A barking cough',
    q: 'Why do I bark like a dog at night?',
    steps: [
      ['Woof, woof!', 'In the middle of the night you wake up. You cough and it sounds like a dog. Or a seal!', 'This is called croup. It is mostly small children who get it. It sounds scarier than it usually is.'],
      ['Your voice box is swollen', 'In your throat sits your voice box. A cold virus made it thick.', 'Children have a narrow throat. If the skin inside swells just a little, there is much less room for the air.'],
      ['Air through a small gap', 'The air has to squeeze past. That makes a rough, noisy sound when you breathe in.', 'If you cry, you breathe harder and it squeezes even more. So staying calm really helps.'],
      ['Quiet and cosy', 'Tap the scary clouds away! Sit up on a lap, with a story and a sip of water.', 'Usually it is over after a few hours. It can come back the next night. After two or three days it is really gone.']
    ],
    why: [
      ['Why does it come at night?', 'At night you lie flat and your throat swells more easily. Your body also makes less of its own swelling medicine then.'],
      ['Am I turning into a dog?', 'No! Your voice comes back when the swelling goes down.'],
      ['What does the doctor do?', 'If needed, the doctor gives a drink that makes the swelling go down.'],
      ['Will I always get it?', 'No. When you grow, your throat gets wider. After about six years old it is rare.']
    ],
    quiz: [
      ['What is swollen?', ['Your voice box', 'Your tail', 'Your tongue'], 'That is why your cough sounds like barking.'],
      ['What helps you breathe?', ['Staying calm', 'Crying loudly', 'Running'], 'Then the air squeezes less.'],
      ['How should you sit?', ['Up straight on a lap', 'Upside down', 'Under the bed'], 'Sitting up gives more room.']
    ],
    adult: { tip: 'Your calm is the best medicine: lift your child up, talk softly, watch a film together. Steam has never been proven to work and can burn, so leave the kettle alone.', help: 'Call the doctor or emergency line at once if your child struggles for breath, pulls in the skin between the ribs, makes noise even when calm, drools, can’t swallow, turns blue or pale, or gets drowsy.', src: ['NHS: Croup', 'https://www.nhs.uk/conditions/croup/'] }
  },
  {
    id: 'medicine', group: 'ill', spot: null, short: 'Taking medicine',
    q: 'Why do I have to take medicine?',
    steps: [
      ['Yuck, a spoonful', 'The syrup tastes odd. Do you really have to?', 'Medicine often tastes bitter. That is why there is sometimes strawberry flavour in it.'],
      ['A helper for your guards', 'Mostly your guards win by themselves. Sometimes they can use a helper.', 'There are all kinds of helpers: against pain, against itching, against bacteria. Each has its own job.'],
      ['How does it know where to go?', 'You swallow it. From your tummy it goes into your blood. And your blood goes everywhere!', 'The medicine floats past every part of you. Only in the right place does it fit, like a key in a lock.'],
      ['Swallow, and finished', 'Tap the bacteria away! Medicine helps your guards.', 'Always take medicine from a grown-up, never by yourself. Too much is dangerous. If the doctor says a week, then finish the week.']
    ],
    why: [
      ['Why don’t I get medicine for a cold?', 'A cold comes from a virus. Antibiotics only work on bacteria. Your guards can do it by themselves.'],
      ['Why may I not take it myself?', 'Your dose fits your weight. Too much can make you very ill.'],
      ['Is medicine sweets?', 'No, never. Even if it looks or tastes like it.'],
      ['What if I hate the taste?', 'Drink something cold first, or take a bite of something you like straight after.']
    ],
    quiz: [
      ['How does medicine travel?', ['Through your blood', 'By bike', 'Through your hair'], 'Your blood goes everywhere.'],
      ['What do antibiotics work against?', ['Bacteria', 'Viruses', 'Bad moods'], 'They do nothing against a virus.'],
      ['Who gives you medicine?', ['A grown-up', 'You, by yourself', 'Your teddy'], 'Too much is dangerous.']
    ],
    adult: { tip: 'Be honest: “it tastes bad, it takes three seconds”. Give a choice: spoon or syringe, now or after the story. Measure by weight with the supplied syringe, and keep everything locked away.', help: 'Has your child taken too much, or something that wasn’t for them? Call the doctor or poison line right away, even if nothing seems wrong. Call your emergency number for drowsiness or breathing trouble.', src: ['HealthyChildren: How do antibiotics work?', 'https://healthychildren.org/English/health-issues/conditions/treatments/Pages/How-Do-Antibiotics-Work.aspx'] }
  },
  {
    id: 'splinter', group: 'ouch', spot: null, short: 'A splinter',
    q: 'Why does a tiny splinter hurt so much?',
    steps: [
      ['Ouch, my finger!', 'You ran your hand over the wood. Now there is something in your finger.', 'A splinter is a tiny sharp piece of wood. It can also be a thorn or a bit of glass.'],
      ['Fingers feel everything', 'Your fingertips are packed with feelers. That is handy for feeling, but a splinter really stings there.', 'There are thousands of little feelers in each fingertip. On your back there are far fewer. A splinter there would hurt less.'],
      ['The guards want it out', 'Your guards see something strange. They gather round it and push.', 'That makes it red and thick. If the splinter stays, a little white pus may come. Often your skin pushes the splinter out in the end.'],
      ['Tweezers to the rescue', 'Tap the splinters out! A grown-up pulls it out with clean tweezers.', 'Pull in the same direction as it went in, nice and slowly. Then wash your finger with water and stick a plaster on.']
    ],
    why: [
      ['Can a splinter travel to my heart?', 'No, that is just a story. It stays where it is until it comes out.'],
      ['Why not leave it in?', 'There are germs on it. Your skin can get infected.'],
      ['Does it hurt when it is pulled out?', 'A little sting. After that it feels better straight away.'],
      ['What if it is too deep?', 'Then the doctor gets it out. They have good tools for that.']
    ],
    quiz: [
      ['Why does a splinter hurt so much in your finger?', ['There are many feelers there', 'Your finger is small', 'Wood is hot'], 'Your fingertips feel very well.'],
      ['What do your guards do?', ['They push it out', 'They eat wood', 'They sleep'], 'They don’t want strange things in your body.'],
      ['What do you use to get it out?', ['Clean tweezers', 'Your teeth', 'A fork'], 'Clean tweezers bring no germs in.']
    ],
    adult: { tip: 'Clean the tweezers with alcohol, use good light, and let your child count aloud. Wash afterwards. Don’t squeeze: the splinter can break or go deeper.', help: 'See the doctor for a deep or big splinter, glass, one under a nail or near the eye, or if the skin gets red, hot or full of pus. Ask about a tetanus jab if your child hasn’t had all vaccinations.', src: ['Etos: Splinters (in Dutch)', 'https://www.etos.nl/advies/ehbo/splinter-in-vinger-of-voet/'] }
  },
  {
    id: 'blister', group: 'ouch', spot: null, short: 'A blister',
    q: 'Why is there a bubble on my heel?',
    steps: [
      ['New shoes, long walk', 'Your new shoes are lovely. But now your heel burns.', 'You get a blister where something rubs in the same place again and again: a shoe, a rake, the monkey bars.'],
      ['Two layers come apart', 'Your skin has layers, like a sandwich. By rubbing, the top layer comes loose.', 'The top layer moves with your shoe, and the one below stays with your foot. Until they let go of each other.'],
      ['A little water cushion', 'Your body fills the gap with water. That is a cushion that protects the new skin.', 'Under the cushion your body builds new skin, nicely clean and wet. After about a week the old skin dries and falls off.'],
      ['Leave it closed', 'Tap to put plasters on the blisters!', 'The top is the best plaster there is. Don’t pop it. Put a soft plaster on it and wear other shoes for a while.']
    ],
    why: [
      ['What is in the bubble?', 'Clear water from your blood. In a blood blister there is a bit of blood too.'],
      ['Why may I not pop it?', 'Then there is a hole that germs can get through. And it hurts more.'],
      ['What if it pops by itself?', 'Wash it with water, leave the loose skin on, and stick a plaster on.'],
      ['Why do guitar players have hard fingertips?', 'If you rub often, your skin makes itself thicker. That is called a callus.']
    ],
    quiz: [
      ['How do you get a blister?', ['By rubbing', 'By sleeping', 'By laughing'], 'Rubbing makes the layers let go.'],
      ['What does the water do?', ['It protects the new skin', 'It waters plants', 'It makes you thirsty'], 'It is a little cushion.'],
      ['What is best?', ['Leaving it closed', 'Popping it', 'Pulling the skin off'], 'The top is a natural plaster.']
    ],
    adult: { tip: 'Rub two pieces of cloth over each other to show how layers slide. Prevent it with well-fitting shoes, dry socks and a plaster before a long walk.', help: 'See the doctor if a blister is full of pus, if the skin around it is red and hot, if blisters come without a reason, or after a burn, sunburn or allergic reaction.', src: ['NHS: Blisters', 'https://www.nhs.uk/conditions/blisters/'] }
  },
  {
    id: 'bumped-head', group: 'ouch', spot: null, short: 'A bump on my head',
    q: 'Why do I get a bump when I hit my head?',
    steps: [
      ['Bonk!', 'You run into the table. Bonk! And there is a lump, as big as an egg.', 'It looks like something is growing. But it is only a bag of fluid under your skin.'],
      ['Nowhere else to go', 'Under the skin of your head is hard bone. Tiny blood pipes break and the blood can only go up.', 'On your thigh there is a soft muscle, so blood spreads out and you get a bruise. On your head it makes a lump.'],
      ['Your brain wears a helmet', 'Your skull is a hard helmet. Your brain floats inside it in a layer of water.', 'So your brain can take a small knock. With a hard blow it can get shaken. That is called a concussion, and then you need rest.'],
      ['Cool it', 'Tap the pain stars away! Hold something cold on it, wrapped in a cloth.', 'Cold makes the pipes narrow, so less leaks out. After a few days the bump is gone. Always tell a grown-up that you bumped your head.']
    ],
    why: [
      ['Does a bump mean my brain is hurt?', 'Usually not. The bump is on the outside of your skull.'],
      ['Why do grown-ups keep asking me questions?', 'They want to see if your brain is working well. Just answer them.'],
      ['May I go to sleep?', 'Yes. If you are tired you may sleep. A grown-up keeps an eye on you.'],
      ['Why do I need a bike helmet?', 'The helmet breaks, so your head doesn’t have to.']
    ],
    quiz: [
      ['Why does the bump go outwards?', ['Under it is hard bone', 'It wants to see the sun', 'Your head is empty'], 'The blood can’t go inwards.'],
      ['What protects your brain?', ['Your skull', 'Your ears', 'Your hat'], 'It is a hard helmet of bone.'],
      ['What do you hold on it?', ['Something cold in a cloth', 'A hot pan', 'A magnet'], 'Cold stops the leaking.']
    ],
    adult: { tip: 'Cool for no more than 10 minutes, with a cloth in between. Watch your child closely for the first hours and don’t leave them alone for 24 hours. Waking them all night isn’t normally needed.', help: 'Call your emergency number if your child is unconscious or has a fit. Call a doctor at once for vomiting, a worsening headache, drowsiness, odd behaviour, double vision, fluid from ear or nose, or a fall from over a metre.', src: ['NHS: Head injury and concussion', 'https://www.nhs.uk/conditions/head-injury-and-concussion/'] }
  },
  {
    id: 'wasp-sting', group: 'ouch', spot: null, short: 'Wasp or bee sting',
    q: 'Why does a wasp sting hurt so much?',
    steps: [
      ['Bzzz… OW!', 'A wasp lands on your lemonade. You wave your arms and… ow!', 'A wasp isn’t angry with you. It stings when it gets a fright or feels trapped.'],
      ['A needle with poison', 'At the back of a wasp is a hollow needle. Through it goes a drop of poison into your skin.', 'The poison makes your feelers shout “pain!”. A bee has hooks on its sting, so the sting stays in your skin. A wasp can sting again.'],
      ['Red and swollen', 'Your guards rush to the poison. Your skin gets red, thick and itchy.', 'After a few hours it hurts less. The itch can stay for a few days. Then your guards have cleared up all the poison.'],
      ['Sting out, then cool', 'Tap the wasps away! Get the sting out fast and put something cold on it.', 'Next time: stay still and walk away slowly. Look in your cup before you drink, and use a straw.']
    ],
    why: [
      ['Do bees die after stinging?', 'Honey bees do. Their sting stays behind. Wasps don’t.'],
      ['Why do wasps like lemonade?', 'They love sugar, most of all at the end of the summer.'],
      ['What are wasps good for?', 'They catch lots of flies and mosquitoes, and they help flowers.'],
      ['Why does my friend carry a pen for it?', 'Some people are allergic. The pen has medicine that helps very fast.']
    ],
    quiz: [
      ['Why does a wasp sting?', ['It is frightened', 'It is hungry', 'It wants to play'], 'It thinks it is in danger.'],
      ['What goes into your skin?', ['A drop of poison', 'Honey', 'Lemonade'], 'The poison makes the pain.'],
      ['What do you do if a wasp comes?', ['Stay still and walk away', 'Hit at it', 'Scream'], 'Then it doesn’t get a fright.']
    ],
    adult: { tip: 'Remove a sting quickly; how you do it matters less than doing it fast. Cool for about 10 minutes. An anti-itch gel can help. Check cups and cans outdoors.', help: 'Call your emergency number for trouble breathing, a swollen tongue or throat, dizziness or fainting, or a rash all over. Call as well for a sting in the mouth or throat, or if there are many stings.', src: ['NHS: Insect bites and stings', 'https://www.nhs.uk/conditions/insect-bites-and-stings/'] }
  },
  {
    id: 'tick-bite', group: 'ouch', spot: null, short: 'A tick',
    q: 'Why do we check for ticks after playing outside?',
    steps: [
      ['A stowaway', 'You played in the tall grass. Back home, somebody looks behind your knees.', 'We are looking for ticks. They are as small as a poppy seed or a pinhead.'],
      ['A tick waits in the grass', 'A tick can’t jump or fly. It sits on a blade of grass and holds on when you walk by.', 'It crawls to a warm, soft place: behind your knee, in your armpit or groin, behind your ear or on your head.'],
      ['It drinks and doesn’t let go', 'The tick bites and drinks blood. You feel nothing, because it numbs your skin.', 'There can be a bacterium in some ticks that makes you ill: Lyme disease. The sooner the tick is out, the smaller the chance.'],
      ['Out with it!', 'Tap the ticks away! A grown-up pulls it out slowly with tweezers.', 'Grab it close to your skin and pull straight out. Write the date on the calendar. Then you check the spot for the next three months.']
    ],
    why: [
      ['Is a tick an insect?', 'No, it has eight legs. It is related to spiders.'],
      ['Why does it get so fat?', 'It fills itself with blood, like a balloon. It can get as big as a pea.'],
      ['May I still play in the woods?', 'Yes, please do! Just check yourself afterwards.'],
      ['What if the head stays behind?', 'That isn’t bad. It comes out by itself, like a splinter.']
    ],
    quiz: [
      ['Where do ticks wait?', ['In grass and bushes', 'In your bed', 'In the fridge'], 'They hold on when you walk by.'],
      ['When do you check yourself?', ['After playing outside', 'At Christmas', 'Never'], 'The sooner it is out, the better.'],
      ['How do you get a tick out?', ['Slowly with tweezers', 'With nail polish', 'With butter'], 'No oil, alcohol or soap on the tick.']
    ],
    adult: { tip: 'Make it a game: “tick check” from top to toe in the bath. Use no oil, alcohol or soap. Clean the skin afterwards, note the date and take a photo.', help: 'Call the doctor if the tick was in for over 24 hours or you can’t get it out. Also call for a red ring or patch that grows, fever, joint pain, or a face that droops, up to three months later.', src: ['NHS: Insect bites and stings', 'https://www.nhs.uk/conditions/insect-bites-and-stings/'] }
  },
  {
    id: 'sprained-ankle', group: 'ouch', spot: null, short: 'A twisted ankle',
    q: 'Why is my ankle so thick?',
    steps: [
      ['Oops, twisted!', 'You land badly and your foot folds over. Ow!', 'Twisting your ankle is one of the most common sports injuries.'],
      ['Elastic bands around your bones', 'Your bones are tied together with strong bands. When you twist, a band stretches too far.', 'Those bands are called ligaments. They keep your ankle firm, but let it move. Sometimes there is a little tear.'],
      ['A thick ankle is a building site', 'Extra blood and water come to repair it. That makes your ankle thick and warm, and later blue.', 'The swelling hurts, so you walk carefully. That is just what the band needs in order to heal.'],
      ['Rest first, then move', 'Tap to cool the sore spots!', 'Put your foot up and cool it in a cloth. When it hurts less, start walking gently. Moving makes the band strong again.']
    ],
    why: [
      ['Is it broken?', 'Usually not. If you can’t stand on it at all, a doctor needs to look.'],
      ['Why does my foot turn blue?', 'Blood from tiny pipes sinks down to your foot. It goes away by itself.'],
      ['How long does it take?', 'Walking is often fine after one or two weeks. Real sports take longer.'],
      ['Why do I need exercises?', 'Then your ankle learns to balance again, and you twist it less often.']
    ],
    quiz: [
      ['What gets stretched?', ['A band between your bones', 'Your sock', 'Your shoelace'], 'Ligaments tie bones together.'],
      ['Why does it get thick?', ['Repair fluid comes in', 'You ate too much', 'Your foot is growing'], 'Your body sends blood and water.'],
      ['What do you do first?', ['Rest and cool', 'Jump on it', 'Dance'], 'Then the band can calm down.']
    ],
    adult: { tip: 'Put the foot up, cool with a cloth in between, and give paracetamol if it hurts. After a few days let your child walk normally again, and practise standing on one leg.', help: 'Call the doctor straight away if your child can’t take four steps, if the foot looks crooked, is numb or cold, or if there is a lot of pain when you press the bone. Call as well if it isn’t better after four days.', src: ['NHS: Sprains and strains', 'https://www.nhs.uk/conditions/sprains-and-strains/'] }
  },
  {
    id: 'nettles', group: 'ouch', spot: null, short: 'Stinging nettles',
    q: 'Why do nettles sting?',
    steps: [
      ['Ow, that plant!', 'You brushed past a green plant. Now your leg prickles and burns.', 'That was a stinging nettle. It often grows next to paths and ditches.'],
      ['A plant with needles', 'On the leaves are tiny hairs of glass. They break off when you touch them.', 'Each hair is a little needle with juice inside. The nettle does it so that animals don’t eat it.'],
      ['The juice makes bumps', 'The juice goes into your skin. You get white bumps with red around them, and they itch.', 'There is something in the juice that your guards also use to sound the alarm. So your skin thinks: danger!'],
      ['Water and wait', 'Tap the nettle hairs away! Rinse with cold water, don’t rub.', 'Rubbing pushes the needles deeper. After a few hours, a day at most, it has gone. Dock leaves feel cool, but nobody has proved that they really work.']
    ],
    why: [
      ['Can you eat nettles?', 'Yes! When they are cooked the needles are soft. Grown-ups make soup from them.'],
      ['Why do butterflies like nettles?', 'Their caterpillars eat the leaves. They crawl carefully between the hairs.'],
      ['Why does it still tingle next day?', 'The juice works for a while. It will go by itself.'],
      ['Do nettles sting through trousers?', 'Hardly through thick ones. Long trousers are smart in the tall grass.']
    ],
    quiz: [
      ['What is on a nettle leaf?', ['Tiny needles', 'Little teeth', 'Hot water'], 'Each hair has juice in it.'],
      ['Why does a nettle sting?', ['So animals don’t eat it', 'For fun', 'It is cold'], 'It is its protection.'],
      ['What do you do first?', ['Rinse with cold water', 'Rub hard', 'Pick more nettles'], 'Then the hairs wash off.']
    ],
    adult: { tip: 'Rinse, dab dry and cool. Sticky tape can lift the last hairs out. An anti-itch gel is fine. Point out the plant together, so your child will know it next time.', help: 'Call the doctor if the rash spreads all over the body or stays longer than a day or two. Call your emergency number for trouble breathing or a swollen face. That is very rare.', src: ['Woodland Trust: Why do nettles sting?', 'https://www.woodlandtrust.org.uk/blog/2019/05/why-do-nettles-sting/'] }
  },
  {
    id: 'mouth-ulcer', group: 'ouch', spot: null, short: 'A sore in my mouth',
    q: 'Why is there a sore spot in my mouth?',
    steps: [
      ['Ouch, that stings!', 'You bite into an orange and… ow! There is a sore spot in your cheek.', 'It is a small white spot with a red edge. It is called a mouth ulcer. One in five children gets them now and then.'],
      ['A small hole in the lining', 'Your mouth has very thin, soft skin. In one spot a tiny piece is gone.', 'Maybe you bit your cheek or your toothbrush slipped. But often nobody knows why it came.'],
      ['Why it stings so much', 'The hole is open. Sour and salty food touches the feelers directly.', 'Skin on your knee gets a scab. In your wet mouth that can’t happen, so the spot stays open for a while.'],
      ['Soft and patient', 'Tap the prickly food away! Eat something soft and drink with a straw.', 'The skin in your mouth grows fast. It is healed within two weeks, without a scar.']
    ],
    why: [
      ['Can I give it to someone?', 'No, you can’t. It isn’t a cold sore.'],
      ['Do I still have to brush?', 'Yes, but gently, with a soft brush.'],
      ['Why do I always bite the same spot?', 'It is swollen, so it sticks out. Chew slowly for a while.'],
      ['What is a cold sore then?', 'That is a blister on your lip, from a virus. That one is catching.']
    ],
    quiz: [
      ['What is a mouth ulcer?', ['A tiny open spot', 'A tooth', 'A sweet'], 'A bit of thin skin is gone.'],
      ['What stings a lot?', ['Orange', 'Yoghurt', 'Water'], 'Sour food touches the feelers.'],
      ['How long does it take?', ['About one to two weeks', 'One hour', 'A year'], 'Mouth skin grows quickly.']
    ],
    adult: { tip: 'Avoid sour, spicy and crunchy food. A numbing mouth gel from the pharmacy can help before meals; read the age on the label. Ask about a loose brace or a sharp tooth.', help: 'See the doctor or dentist if it hasn’t healed after two to three weeks, if there are many at once or they keep coming back, or if your child has a fever or hardly drinks.', src: ['NHS: Mouth ulcers', 'https://www.nhs.uk/conditions/mouth-ulcers/'] }
  },
  {
    id: 'growing-pains', group: 'ouch', spot: null, short: 'Growing pains',
    q: 'Why do my legs hurt at night?',
    steps: [
      ['Awake with sore legs', 'You ran around all day. Now you are in bed and your legs ache.', 'It is in both legs, often in your calves, shins or thighs. We call that growing pains.'],
      ['Is it really from growing?', 'That is a funny thing: probably not! Children who are growing fast don’t have it more often.', 'Nobody knows exactly where it comes from. Doctors think that legs get tired from all that running and jumping.'],
      ['Gone in the morning', 'In the morning you hop out of bed and it is gone.', 'That is how you can tell it is growing pains: in the evening it hurts, in the daytime you can do everything.'],
      ['Rub it away', 'Tap the sore spots to rub them!', 'A massage, a warm cushion and a cuddle help the most. It can come and go for a few years, and then it stops by itself.']
    ],
    why: [
      ['Can I hear my bones grow?', 'No, they grow much too slowly and softly for that.'],
      ['Does it mean I will be very tall?', 'No. How tall you get depends mostly on your parents.'],
      ['May I still play sports?', 'Yes! Sport doesn’t harm your legs.'],
      ['Why does rubbing help?', 'Your skin sends a nice message that pushes the pain message aside.']
    ],
    quiz: [
      ['When do growing pains come?', ['In the evening and at night', 'During breakfast', 'Only in the rain'], 'In the morning they are gone.'],
      ['What helps?', ['Rubbing and warmth', 'Jumping', 'Nothing at all'], 'Warm and gentle calms the pain.'],
      ['Where do you feel it?', ['In both legs', 'In your hair', 'In one ear'], 'It is always in both legs.']
    ],
    adult: { tip: 'Take it seriously, but stay calm: rub, warm cushion, story. Paracetamol now and then is fine. A set routine before bed helps your child to fall asleep again.', help: 'See the doctor if the pain is in one leg only, is there in the daytime or in the morning, if your child limps, or if there is swelling, redness, a rash, fever, tiredness or weight loss.', src: ['NHS: Growing pains', 'https://www.nhs.uk/conditions/growing-pains/'] }
  },
  {
    id: 'side-stitch', group: 'ouch', spot: null, short: 'A stitch in my side',
    q: 'Why do I get a stitch when I run?',
    steps: [
      ['Ow, my side!', 'You are running hard and suddenly there is a stab in your side.', 'Children get a stitch more often than grown-ups. It is annoying, but it isn’t dangerous.'],
      ['Shaking in your belly', 'When you run, everything in your belly bounces along. Above all if you have just eaten.', 'Your tummy, your liver and your bowels hang inside your belly. A full stomach is heavy and swings harder.'],
      ['A thin sheet that rubs', 'Around your belly is a thin, slippery sheet. Doctors think that it gets rubbed and then it stings.', 'Nobody knows for certain. It is one of those everyday things that science hasn’t quite solved yet.'],
      ['Breathe and slow down', 'Tap the stabbing darts away! Walk a little, breathe deeply and press your hand on the spot.', 'After a few minutes it is gone. Next time, wait an hour or two after a big meal, and drink small sips instead of a full glass.']
    ],
    why: [
      ['Is something broken?', 'No, nothing is broken. It goes away without a trace.'],
      ['Why don’t I get it when I cycle?', 'On a bike your belly doesn’t bounce so much.'],
      ['Do top runners get it too?', 'Yes! Most runners have it now and then.'],
      ['Does it help to train?', 'Yes. If you run more often, you usually get it less.']
    ],
    quiz: [
      ['What bounces when you run?', ['Everything in your belly', 'Your ears', 'Your shadow'], 'Most of all when your tummy is full.'],
      ['What helps?', ['Walking and breathing deeply', 'Running faster', 'Drinking a big glass'], 'Then your belly calms down.'],
      ['When do you get it sooner?', ['Just after a meal', 'After sleeping', 'In the bath'], 'A full tummy is heavy.']
    ],
    adult: { tip: 'Practise together: breathe out slowly while you bend to the sore side. Warm up slowly and plan meals two hours before sport, with only something small in between.', help: 'See the doctor if the pain stays after resting, comes without running, is very strong, or comes with fever, vomiting, chest pain, trouble breathing or fainting.', src: ['The Conversation: Where do side stitches come from?', 'https://theconversation.com/where-do-side-stitches-come-from-234111'] }
  },
  {
    id: 'muscle-ache', group: 'ouch', spot: null, short: 'Sore muscles',
    q: 'Why are my legs stiff after sports day?',
    steps: [
      ['Walking like a robot', 'Yesterday was sports day. Today you go down the stairs like a robot.', 'Sore muscles often start only the next day. The second day is usually the worst.'],
      ['Muscles are bundles of threads', 'A muscle is a bundle of thousands of threads. They pull your bones, like the strings of a puppet.', 'You have more than six hundred muscles. Even smiling needs a few.'],
      ['Tiny tears', 'If you do much more than usual, tiny tears come in the threads.', 'That sounds bad, but it is normal. Your body repairs them and makes the threads a bit thicker right away.'],
      ['Stronger than before', 'Tap to repair the threads!', 'Gentle moving, a warm bath and sleep help. After a few days it is over, and your muscle can do more than before.']
    ],
    why: [
      ['Is it bad to have sore muscles?', 'No. Your body is building. Do go easy for a few days.'],
      ['Why doesn’t it hurt straight away?', 'The repair crew has to arrive first. They make it stiff and sore.'],
      ['Does stretching help?', 'It feels nice, but it doesn’t make it go away faster.'],
      ['What is a cramp?', 'Then a muscle squeezes and won’t let go. Pull your toes up and it relaxes.']
    ],
    quiz: [
      ['When does it hurt most?', ['A day or two later', 'During the race', 'A month later'], 'The repair crew needs time.'],
      ['What is a muscle made of?', ['Bundles of threads', 'Rubber balls', 'Sand'], 'The threads pull at your bones.'],
      ['What happens after the repair?', ['The muscle is stronger', 'It is gone', 'It turns blue'], 'That is how training works.']
    ],
    adult: { tip: 'Look at a piece of cooked chicken together: you can see the threads. Keep moving gently, warm shower, build up slowly. Medicine is rarely needed.', help: 'Call the doctor for severe pain, a swollen or hard muscle, dark brown pee, a child who won’t walk, or pain with fever. See the doctor if it hasn’t gone after a week.', src: ['The Conversation: Why do our muscles ache?', 'https://theconversation.com/why-do-our-muscles-ache-after-a-workout-236280'] }
  },
  {
    id: 'dry-lips', group: 'ouch', spot: null, short: 'Chapped lips',
    q: 'Why are my lips cracked?',
    steps: [
      ['Smiling hurts', 'It is winter. You smile and… ouch, your lip cracks.', 'There may be a red ring around your mouth too. Lots of children have that when it is cold.'],
      ['Lips have no oil makers', 'The skin of your lips is very thin. There are no oil makers in it, so it dries out quickly.', 'Elsewhere your skin rubs itself with oil. Your lips can’t do that. Wind, cold and heating suck out the water.'],
      ['Licking makes it worse', 'Your lips feel dry, so you lick them. That is nice for a moment. Then the spit dries and takes even more water along.', 'Spit is made to digest food. It also irritates the thin skin of your lips.'],
      ['A little coat for your lips', 'Tap to rub balm on the cracks!', 'A greasy balm without a scent or taste is best. If it tastes of strawberries, you will lick again! Drink enough, and wear a scarf outside.']
    ],
    why: [
      ['Why are lips red?', 'The skin is so thin that you see the blood shine through.'],
      ['May I pull off the loose skin?', 'No, that makes a bigger crack. Balm makes it soft and then it comes off by itself.'],
      ['Why does my lip sting with salty crisps?', 'The salt gets into the crack and touches your feelers.'],
      ['Can the sun burn my lips?', 'Yes. In the sun and the snow, choose a balm with sunscreen.']
    ],
    quiz: [
      ['What don’t your lips have?', ['Oil makers', 'Colour', 'Feeling'], 'So they can’t grease themselves.'],
      ['What happens if you lick them?', ['They get even drier', 'They turn blue', 'They grow'], 'The spit dries up and takes water along.'],
      ['What helps?', ['Greasy balm', 'Lemon', 'Wind'], 'A layer of grease keeps the water in.']
    ],
    adult: { tip: 'Put a pot of plain petroleum jelly by the bed and in the coat pocket. Rubbing in often works better than saying “don’t lick”. Distract with a sip of water.', help: 'See the doctor or pharmacist if it doesn’t get better in two weeks, if there are yellow crusts or blisters, or if the corners of the mouth stay cracked.', src: ['Cleveland Clinic: Chapped lips', 'https://my.clevelandclinic.org/health/diseases/22005-chapped-lips'] }
  },
  {
    id: 'farts', group: 'body', spot: null, short: 'Farts',
    q: 'Why do I fart?',
    steps: [
      ['Prrrt!', 'There it is: a fart. Everybody laughs. But everybody does it!', 'Kings, teachers and even your granny fart. Most people do it about ten to twenty times a day.'],
      ['Where the air comes from', 'You swallow air when you eat. And in your bowels tiny helpers make gas.', 'Billions of good bacteria live in your bowels. They eat what you can’t digest, like the skins of beans. Gas is what is left over.'],
      ['Why it stinks and makes noise', 'Most of the gas has no smell. A tiny bit smells like rotten eggs.', 'The noise comes because the gas has to squeeze past a little ring muscle. It flutters, like the neck of a balloon.'],
      ['Let it go', 'Tap the gas bubbles! Letting a fart go is healthy.', 'If you hold it in, your tummy can hurt. Do it in the toilet or away from others, that is polite. And if one slips out: just say sorry.']
    ],
    why: [
      ['Do animals fart?', 'Very many do. Cows and dogs do it a lot.'],
      ['Why do beans make me fart?', 'There is a kind of sugar in beans that only your bacteria can eat. They make lots of gas from it.'],
      ['Can you see a fart?', 'Only in the bath. Then it turns into bubbles.'],
      ['Is it naughty?', 'No, it is part of having a body. But it is kind to do it where no one has to smell it.']
    ],
    quiz: [
      ['Who makes the gas in your bowels?', ['Good bacteria', 'Little balloons', 'Frogs'], 'They eat what is left of your food.'],
      ['Why does a fart make noise?', ['A ring muscle flutters', 'There is a trumpet inside', 'The air is angry'], 'Just like the neck of a balloon.'],
      ['How many people fart?', ['Everybody', 'Only boys', 'Nobody'], 'Even the teacher and your granny.']
    ],
    adult: { tip: 'Laugh about it together and agree on a rule: “in the toilet, or say sorry”. Eating calmly and fewer fizzy drinks mean less gas. Healthy fibre may cause a bit more at first.', help: 'See the doctor if there is a lot of gas with tummy ache that keeps coming back, a swollen belly, blood in the poo, long diarrhoea or poor growth.', src: ['KidsHealth: What’s a fart?', 'https://kidshealth.org/NortonChildrens/en/kids/fart.html'] }
  },
  {
    id: 'burps', group: 'body', spot: null, short: 'Burps',
    q: 'Why do I have to burp?',
    steps: [
      ['Buuurp!', 'You drink some fizzy lemonade and… burp! That was loud.', 'A burp is air that comes back out of your tummy.'],
      ['You swallow air', 'With every bite and sip you swallow a bit of air. There are bubbles in fizzy drinks too.', 'If you gobble, talk or laugh while eating, you swallow even more. The air collects at the top of your tummy, because air is light.'],
      ['The trapdoor opens', 'At the top of your tummy is a little door. If there is too much air, it opens for a moment.', 'The air shoots up past your throat. That makes your throat shake, and you hear it: burp!'],
      ['Fewer burps', 'Tap the air bubbles away! Eat slowly and drink without bubbles.', 'A burp is a relief, because it makes room. In some countries a burp after dinner is a compliment. Here we say: excuse me!']
    ],
    why: [
      ['Why do babies have to burp?', 'They swallow a lot of air when they drink. They can’t sit up by themselves yet, so a grown-up helps.'],
      ['Why does a burp sometimes taste sour?', 'A little stomach juice came up with it. That juice is sour.'],
      ['Do astronauts burp?', 'Yes, but in space the air doesn’t float to the top. So it comes up with food, a wet burp. Yuck!'],
      ['What is the difference with a fart?', 'A burp goes up, a fart goes down. A burp is mostly swallowed air.']
    ],
    quiz: [
      ['What is a burp?', ['Air from your tummy', 'A frog', 'A cough'], 'You swallowed that air before.'],
      ['What makes you burp more?', ['Fizzy drinks', 'Water from the tap', 'Sleeping'], 'There are lots of bubbles in it.'],
      ['What do you say after a burp?', ['Excuse me', 'Happy birthday', 'Good night'], 'That is polite.']
    ],
    adult: { tip: 'Shake a bottle of sparkling water and open it: that is what happens in your tummy. Eating calmly at the table and skipping straws and chewing gum means less air.', help: 'See the doctor if burping comes with pain, frequent throwing up, trouble swallowing or weight loss.', src: ['KidsHealth: Why do I burp?', 'https://kidshealth.org/en/kids/burp.html'] }
  },
  {
    id: 'pee', group: 'body', spot: null, short: 'Pee',
    q: 'Why do I have to pee, and why is it yellow?',
    steps: [
      ['I need a wee!', 'You hop from one leg to the other. You need the toilet, now!', 'You pee about four to seven times a day. It is water that your body no longer needs.'],
      ['Two washing machines', 'In your back are two kidneys. They wash your blood, all day long.', 'All your blood goes through them many times a day. What is good goes back. What is waste goes out with water: pee.'],
      ['A balloon that fills up', 'The pee drips into your bladder. When it is full, it sends a message: go!', 'Your bladder is a stretchy balloon. The message goes to your brain. Your brain decides when the little tap opens.'],
      ['Why yellow?', 'Old blood makes a yellow dye. Tap the drops and drink up!', 'If you drink a lot, your pee is light yellow, like lemonade. If you drink too little, it is dark, like apple juice. Then it is time for some water.']
    ],
    why: [
      ['Why does pee smell different after asparagus?', 'There is a stuff in asparagus that your body turns into a funny smell.'],
      ['Why was my pee pink?', 'From beetroot, maybe? If you haven’t had any, tell a grown-up.'],
      ['Why do I need to go when I hear water?', 'Your brain thinks of peeing when it hears that. Funny, isn’t it?'],
      ['Is it bad to hold it in?', 'Now and then is fine. Not all day, because then germs can grow.']
    ],
    quiz: [
      ['What washes your blood?', ['Your kidneys', 'Your tummy', 'Your heart'], 'They are in your back.'],
      ['What does dark yellow pee mean?', ['Drink more', 'Sleep more', 'Run more'], 'There isn’t enough water in it.'],
      ['Where does your pee wait?', ['In your bladder', 'In your knee', 'In your tummy'], 'It is a stretchy balloon.']
    ],
    adult: { tip: 'Let your child check the colour: light yellow is good. Go to the toilet at set times, feet flat, no hurry. Don’t let a child who plays hard hold on for hours.', help: 'Call the doctor if peeing hurts, if the pee is red or brown without beetroot, if there is fever with it, if your child hasn’t peed for 12 hours, or suddenly drinks and pees a great deal.', src: ['Ask Dr. Universe: Why we pee', 'https://askdruniverse.wsu.edu/2024/10/24/makes-pee-bad-get-rid/'] }
  },
  {
    id: 'yawning', group: 'body', spot: null, short: 'Yawning',
    q: 'Why do I yawn when you yawn?',
    steps: [
      ['Aaaah…', 'Your mouth opens wide, you breathe in deeply and your eyes water.', 'A yawn takes about six seconds. You can hardly stop it once it has begun.'],
      ['Tired or bored', 'You often yawn when you are sleepy, just awake or bored.', 'Scientists aren’t sure why. Maybe a yawn cools your brain, or helps it to wake up and pay attention.'],
      ['A yawn jumps over', 'If you see someone yawn, you do it too! Even if you read about it.', 'Little children don’t have that yet. It starts when you are about four or five, when you learn to feel what others feel. You catch it soonest from people you love.'],
      ['Catch the yawns', 'Tap the yawns! Did you have to yawn too?', 'If you yawn a lot in the evening, your body is telling you something: time for bed.']
    ],
    why: [
      ['Do animals yawn?', 'Yes: dogs, cats, fish and even snakes. Dogs can catch a yawn from people!'],
      ['Do babies yawn in the tummy?', 'Yes, you can see that on an ultrasound picture.'],
      ['Why do my eyes water?', 'Your cheeks press on the tear-makers.'],
      ['Why should I put a hand over my mouth?', 'It is polite. And nobody has to look at your tonsils.']
    ],
    quiz: [
      ['When do you often yawn?', ['When you are sleepy', 'When you sneeze', 'When you swim'], 'A yawn often comes with tiredness.'],
      ['What is special about yawning?', ['It jumps to others', 'It is blue', 'It has a taste'], 'You yawn when you see someone yawn.'],
      ['Who else yawns?', ['Dogs and cats', 'Chairs', 'Trees'], 'Very many animals yawn.']
    ],
    adult: { tip: 'Do an experiment at the table: fake a yawn and count who joins in. Yawning all morning often means too little sleep. Children aged 6 to 12 need 9 to 12 hours, younger ones more.', help: 'Yawning is harmless. See the doctor if your child stays very sleepy in the daytime in spite of enough sleep, or snores loudly with pauses in breathing.', src: ['The Conversation: Why do I yawn when someone else yawns?', 'https://theconversation.com/curious-kids-why-do-i-need-to-yawn-when-someone-else-yawns-235040'] }
  },
  {
    id: 'dizzy', group: 'body', spot: null, short: 'Being dizzy',
    q: 'Why do I get dizzy when I spin?',
    steps: [
      ['Round and round', 'You spin until you fall in the grass. And the world keeps on turning!', 'That is funny, because you are lying perfectly still.'],
      ['Three little hoops in your ear', 'Deep in your ear are three tiny hoops filled with water. They feel how your head moves.', 'In the water are little hairs. If you turn, the water bends the hairs, and your brain knows: we are turning.'],
      ['The water doesn’t stop', 'You stop, but the water spins on for a while. Just like in a cup you have stirred.', 'Your brain gets the message “still turning!”. Your eyes say “no, we are lying still”. That muddle is what makes you dizzy.'],
      ['Wait and look', 'Tap the dizzy stars away! Look at one spot that stays still.', 'After about twenty seconds the water is calm again. Dancers turn their head quickly to one fixed spot each time. That is their trick.']
    ],
    why: [
      ['Why do I sometimes get dizzy when I stand up?', 'Your blood needs a moment to climb up to your head. Get up a bit more slowly and drink enough.'],
      ['Do ice skaters get dizzy?', 'They do, but they have practised so much that their brain hardly minds.'],
      ['Can cats get dizzy?', 'Yes. They have the same little hoops.'],
      ['Why do I feel sick from spinning?', 'The muddle in your brain upsets your tummy too.']
    ],
    quiz: [
      ['Where are the little hoops?', ['In your ear', 'In your tummy', 'In your feet'], 'They are deep inside, filled with water.'],
      ['What keeps on spinning?', ['The water in the hoops', 'The grass', 'Your nose'], 'Like tea in a cup.'],
      ['What helps?', ['Looking at one spot', 'Spinning again', 'Jumping'], 'Then your brain calms down.']
    ],
    adult: { tip: 'Stir a cup of tea with a few leaves and stop: the water goes on. Spin only on grass, away from tables. Has your child eaten and drunk enough?', help: 'See the doctor for dizziness that keeps coming back without spinning, or that comes with hearing loss or fainting. Call right away with severe headache, trouble walking or speaking, or after a blow to the head.', src: ['The Conversation: Dizzy after spinning', 'https://theconversation.com/curious-kids-when-i-stop-spinning-why-do-i-feel-dizzy-and-the-world-looks-like-its-tilting-154559'] }
  },
  {
    id: 'belly-button', group: 'body', spot: null, short: 'My belly button',
    q: 'Why do I have a belly button?',
    steps: [
      ['A little dent', 'In the middle of your tummy is a funny little dent. What is it for?', 'You don’t use it for anything any more. It is a souvenir from the time you were in mummy’s tummy.'],
      ['A straw to your mummy', 'In the tummy you couldn’t eat. Food and air came through a cord.', 'That is the umbilical cord. One end was at your belly. The other was at the placenta, a kind of cake full of blood that feeds the baby.'],
      ['Snip!', 'When you were born you could breathe and drink. The cord wasn’t needed any more, so it was cut.', 'You didn’t feel it, and neither did your mummy. There is no feeling in the cord. The little stump dried up and fell off after a week or two.'],
      ['Everyone has one', 'Tap the fluff out of the belly button! Mine, yours, the dog’s.', 'Some stick in, others stick out. That is just how your skin healed. Clean it gently in the bath and dry it well.']
    ],
    why: [
      ['Where does the fluff come from?', 'From your clothes. Little hairs push the threads into the dent.'],
      ['Can my belly button come undone?', 'No, it is firmly closed. Nothing can fall out.'],
      ['Do animals have one?', 'Yes, if they grew in a tummy: dogs, cats and whales. With fur you can hardly see it.'],
      ['Do birds have one?', 'Hardly. A chick grows in an egg with its food beside it. It has a small mark for a short time.']
    ],
    quiz: [
      ['What is your belly button?', ['A scar from the cord', 'A button', 'A mosquito bite'], 'There your cord was attached.'],
      ['What came through the cord?', ['Food and oxygen', 'Toys', 'Music'], 'That is how the baby can grow.'],
      ['Did cutting it hurt?', ['No', 'Yes, a lot', 'Only at night'], 'There is no feeling in the cord.']
    ],
    adult: { tip: 'Look at a baby photo or an ultrasound together. A question about the belly button often leads to “where do babies come from?”. Answer briefly and honestly, and wait for the next question.', help: 'See the doctor if the belly button is red, wet, smelly or painful, or if there is a lump that is hard and hurts.', src: ['KidsHealth: Belly buttons', 'https://kidshealth.org/en/kids/navel.html'] }
  },
  {
    id: 'wrinkly-fingers', group: 'body', spot: null, short: 'Wrinkly fingers',
    q: 'Why do my fingers wrinkle in the bath?',
    steps: [
      ['Granny fingers!', 'You have been in the bath for ages. Look, your fingertips are wrinkled like raisins.', 'It takes about five minutes or a bit longer to start. It only happens on your fingers and toes.'],
      ['Not from soaking up water', 'People used to think that the skin sucks up water. But your body does it on purpose!', 'How do we know? If the nerve to a finger is broken, that finger doesn’t wrinkle in the water.'],
      ['The pipes get smaller', 'Your nerves say: squeeze! The blood pipes in your fingertips get narrow and the skin sinks in.', 'That makes folds, like in a balloon that is losing air. So it is something your brain and nerves arrange by themselves.'],
      ['Grip like a car tyre', 'Tap the wet marbles! With wrinkles you grab wet things better.', 'The folds let the water run away, like the grooves in a tyre or the sole of your shoe. That was probably useful for picking food out of the water.']
    ],
    why: [
      ['Does it go away?', 'Yes, about twenty minutes after your bath they are smooth again.'],
      ['Why doesn’t my tummy wrinkle?', 'Only the skin on fingers and toes can do this trick.'],
      ['Does it hurt?', 'No. Your skin is only a bit softer. Rub in some cream if it feels dry.'],
      ['Do monkeys have it?', 'Yes, some monkeys’ fingers wrinkle in water too.']
    ],
    quiz: [
      ['Who arranges the wrinkles?', ['Your nerves', 'The soap', 'The duck'], 'They make the blood pipes narrow.'],
      ['What are the wrinkles good for?', ['More grip on wet things', 'Looking old', 'Swimming faster'], 'They work like the grooves in a tyre.'],
      ['Where do you get them?', ['On fingers and toes', 'On your nose', 'On your tummy'], 'Only that skin can do it.']
    ],
    adult: { tip: 'Do the test: pick up marbles from a bowl of water, first with smooth and then with wrinkled fingers. Which goes faster? After a long bath, a bit of cream is nice for the skin.', help: 'It is quite normal. Mention it to the doctor if fingers often turn white, blue or painful in the cold, or if the skin breaks and stays raw.', src: ['Scientific American: Why do our fingers and toes wrinkle?', 'https://www.scientificamerican.com/article/why-do-our-fingers-and-toes-wrinkle-during-a-bath/'] }
  },
  {
    id: 'snoring', group: 'body', spot: null, short: 'Snoring',
    q: 'Why does daddy snore?',
    steps: [
      ['Grrr… zzz…', 'A saw? A bear? No, it is daddy, fast asleep.', 'Very many people snore. Children do it too, above all when they have a cold.'],
      ['Your throat gets floppy', 'When you sleep, all your muscles rest. The soft bits in your throat hang down too.', 'At the back of the roof of your mouth is a soft flap with a little tail, the uvula. Look for it in the mirror!'],
      ['They flap in the wind', 'Air goes in and out. The soft bits flutter, like a flag in the wind. That is snoring.', 'The narrower the way, the louder the noise. A blocked nose, thick tonsils or lying on your back make it narrower.'],
      ['What helps?', 'Tap the snores away! Turn onto your side.', 'On your side your tongue doesn’t fall back so easily. If you have a cold, first blow your nose. Grown-ups snore less without beer or wine.']
    ],
    why: [
      ['Why doesn’t daddy hear himself?', 'His brain switches off sounds that it knows. And he really is asleep.'],
      ['Do animals snore?', 'Yes, dogs with flat noses are champions.'],
      ['Can you snore while awake?', 'You can do it as a joke. But by itself it only happens in your sleep.'],
      ['Is snoring dangerous?', 'Usually not. If somebody stops breathing for a moment each time, a doctor needs to look.']
    ],
    quiz: [
      ['What flutters when you snore?', ['Soft bits in your throat', 'Your ears', 'The curtains'], 'They flap like a flag.'],
      ['When do children often snore?', ['When they have a cold', 'When they are happy', 'At school'], 'Then the way is narrower.'],
      ['What can help?', ['Lying on your side', 'Lying on your back', 'Sleeping with a hat'], 'Then your tongue doesn’t fall back.']
    ],
    adult: { tip: 'Snoring now and then with a cold is normal. Rinse a blocked nose with salt water, and let your child sleep on their side. Smoke in the house makes it worse.', help: 'See the doctor if your child snores loudly on most nights, stops breathing or gasps, sleeps restlessly, or is tired, grumpy or distracted in the daytime. A film of the sleep is a great help.', src: ['Healthier Together: Snoring and sleep apnoea', 'https://www.what0-18.nhs.uk/parentscarers/common-health-conditions/snoringobstructive-sleep-apnoea'] }
  },
  {
    id: 'shivering', group: 'body', spot: null, short: 'Shivering',
    q: 'Why do I shiver when I am cold?',
    steps: [
      ['Brrrr!', 'You come out of the pool. Your teeth chatter and your whole body shakes.', 'You don’t do that on purpose. You can’t just stop it either.'],
      ['A thermometer in your head', 'In your brain is a tiny thermostat. It wants your body to stay at 37 degrees.', 'Just like the heating at home. If it gets too cold inside, something has to happen.'],
      ['Shaking makes heat', 'Your muscles squeeze very fast: on, off, on, off. That makes you warm.', 'Working muscles make heat. That is why you get warm from running too. With shivering you run standing still, so to speak!'],
      ['Warm up again', 'Tap the ice crystals away! Dry off, get dressed, hat on, move.', 'Wet skin gets cold much faster than dry skin. So dry off first, then clothes and something warm to drink.']
    ],
    why: [
      ['Why do I shiver when I have a fever?', 'Your thermostat has been turned up. Your body thinks it is too cold and starts to shake.'],
      ['Why do my lips turn blue?', 'Your blood goes to the inside, to keep your heart and tummy warm.'],
      ['Why do penguins not get cold?', 'They have a thick layer of fat, close feathers, and they cuddle up together.'],
      ['Why do I shiver when something is scary?', 'Then your muscles tense up, ready to run.']
    ],
    quiz: [
      ['Why do you shiver?', ['To get warm', 'For fun', 'To fall asleep'], 'Working muscles make heat.'],
      ['How warm does your body want to be?', ['About 37 degrees', 'About 5 degrees', 'About 100 degrees'], 'Your thermostat takes care of that.'],
      ['What do you do first after swimming?', ['Dry off', 'Eat ice cream', 'Lie in the wind'], 'Wet skin gets cold fast.']
    ],
    adult: { tip: 'Hop up and down together for a minute and feel how warm you get. In cold weather several thin layers are better than one thick one, plus a hat and dry socks.', help: 'Call your emergency number if a very cold child stops shivering, gets drowsy, speaks unclearly or stumbles. Take off wet clothes and wrap them up warmly. Call the doctor for shivering fits with fever if your child is very ill.', src: ['The Conversation: Why do we shiver?', 'https://theconversation.com/curious-kids-why-do-we-shiver-when-we-feel-cold-222863'] }
  },
  {
    id: 'blushing', group: 'body', spot: null, short: 'Blushing',
    q: 'Why do I turn red when everyone looks?',
    steps: [
      ['Everybody is looking!', 'The teacher says your name and suddenly your cheeks glow.', 'You turn red when you are shy, proud or caught out. Only people blush. No animal does it.'],
      ['Your body gets excited', 'Your brain thinks: oh dear, everyone sees me! It sends out a stuff that makes you wide awake.', 'That is adrenaline. Your heart beats faster and you may feel your tummy too.'],
      ['The blood pipes open', 'The little blood pipes in your cheeks open wide. More warm blood flows in and it shows.', 'In your face there are lots of pipes just under the skin. In dark skin you see it less, but you feel the warmth just the same.'],
      ['It goes away again', 'Tap the red spots away! Breathe out slowly and carry on.', 'After a few minutes your cheeks are normal again. The less you worry about it, the faster it goes.']
    ],
    why: [
      ['Can I stop it?', 'Not on purpose. Your body does it by itself. A deep breath helps you to calm down.'],
      ['Do other people mind?', 'No. People often find someone who blushes extra nice and honest.'],
      ['Why do I turn red from running?', 'That is something else. Your body is letting heat out through your skin.'],
      ['Do babies blush?', 'No, not from shyness. That starts when you know what others may think, about four or five.']
    ],
    quiz: [
      ['Why do your cheeks turn red?', ['More blood flows through', 'Someone painted them', 'You ate tomatoes'], 'The little pipes open wide.'],
      ['Who can blush?', ['Only people', 'Only dogs', 'Fish'], 'No animal does it.'],
      ['What helps?', ['Breathing out slowly', 'Holding your breath', 'Running away'], 'Then your body calms down.']
    ],
    adult: { tip: 'Don’t say “look, you’re blushing!”: that makes it worse. Tell about a time you turned red yourself. Practise small brave things, like ordering an ice cream.', help: 'Talk to the doctor or school if your child avoids school, friends or parties out of shyness or fear. Red patches with itching, swelling or trouble breathing are something else: that may be an allergy.', src: ['The Conversation: Why do we blush?', 'https://theconversation.com/explainer-why-do-we-blush-25827'] }
  },
  {
    id: 'pins-needles', group: 'body', spot: null, short: 'A sleeping foot',
    q: 'Why does my foot fall asleep?',
    steps: [
      ['My foot is gone!', 'You sat on your foot for a long time. You get up and it feels like a wooden block.', 'And then it comes: thousands of tiny pricks! People say that your foot “is asleep”. It isn’t really sleeping.'],
      ['Wires in your leg', 'Through your leg run wires to your brain. Those are nerves. They tell you what your foot feels.', 'There are nerves all over your body. The longest one runs from your back to your toe.'],
      ['The wire gets pinched', 'You sit on the wire. The messages can’t get through properly.', 'It is like standing on a garden hose. When you get up, the wire starts working again, a bit messily. That gives the pricks.'],
      ['Wake it up', 'Tap the prickles away! Wiggle your toes and stamp gently.', 'After a minute or two everything works again. The prickles are a useful warning: change how you sit!']
    ],
    why: [
      ['Is it dangerous?', 'No, not if it goes away in a few minutes.'],
      ['Why do I get it in my arm at night?', 'You were lying on your arm. Shake it and it passes.'],
      ['Why must I stand up carefully?', 'You can’t feel your foot well, so you could trip.'],
      ['What is the funny bone?', 'A nerve in your elbow, just under the skin. If you bump it, it tingles all the way to your little finger.']
    ],
    quiz: [
      ['What gets pinched?', ['A nerve', 'A sock', 'A toe'], 'A nerve is a wire for messages.'],
      ['What helps?', ['Moving', 'Sitting still longer', 'Shouting'], 'Then the messages can get through.'],
      ['What do the prickles tell you?', ['Sit differently', 'Go to sleep', 'Eat something'], 'It is a handy warning.']
    ],
    adult: { tip: 'Fold a garden hose to show what happens. Let your child change position often, and not sit on their feet for long. Wait until the feeling is back before walking or cycling.', help: 'See the doctor if it happens often without a cause, or doesn’t go away. Call your emergency number for sudden numbness or weakness on one side, a drooping face or trouble speaking.', src: ['Ask Dr. Universe: Pins and needles', 'https://askdruniverse.wsu.edu/2020/10/02/why-do-we-get-pins-and-needles-when-we-dont-move-for-a-long-time/'] }
  },
  {
    id: 'tickle', group: 'body', spot: null, short: 'Being tickled',
    q: 'Why can’t I tickle myself?',
    steps: [
      ['Hahaha, stop!', 'Somebody tickles your tummy and you roll about laughing.', 'You laugh, but you also pull away. Tickling is funny and annoying at the same time.'],
      ['Your skin is on guard', 'There are feelers all over your skin. A light touch could be an insect!', 'You are most ticklish in soft places: under your feet, in your armpits, on your tummy and your neck. Those are places you need to protect.'],
      ['Your brain knows it already', 'Try it on yourself. Nothing happens! Your brain already knows what your hand is going to do.', 'At the back of your head is a small brain that predicts everything you do. It says: that is only me. So the tickle is switched off.'],
      ['The tickle game', 'Tap the tickle feathers away! And stop at once if somebody says stop.', 'A tickle needs a surprise. So you always need two people. Your body is yours: you say when it is enough.']
    ],
    why: [
      ['Why do I laugh if I don’t like it?', 'Laughing goes by itself when you are tickled. That is why “stop” always counts, even when you laugh.'],
      ['Can animals be tickled?', 'Yes, monkeys laugh, and rats squeak so high that we can’t hear it.'],
      ['Why are some people not ticklish?', 'Everyone’s skin and brain are different. And if you are grumpy, you are less ticklish.'],
      ['Can I tickle the roof of my mouth?', 'A little, with your tongue! That often works better than your tummy.']
    ],
    quiz: [
      ['Why can’t you tickle yourself?', ['Your brain knows what is coming', 'Your hands are too small', 'You are asleep'], 'There is no surprise.'],
      ['Where are you often ticklish?', ['Under your feet', 'On your nails', 'In your hair ends'], 'That is soft, sensitive skin.'],
      ['What do you do if somebody says stop?', ['Stop at once', 'Go on for a bit', 'Laugh harder'], 'Everybody decides about their own body.']
    ],
    adult: { tip: 'Agree on a stop word and stick to it, even if your child is laughing. This is an easy way to teach that they are in charge of their own body.', help: 'Being ticklish is healthy. See the doctor if part of the skin feels numb, keeps tingling, or if even a light touch really hurts.', src: ['Ask Dr. Universe: Tickling yourself', 'https://askdruniverse.wsu.edu/2024/10/31/why-cant-we-tickle-ourselves/'] }
  },
  {
    id: 'blinking', group: 'body', spot: null, short: 'Blinking',
    q: 'Why do my eyes blink?',
    steps: [
      ['Blink, blink', 'Look at someone. Every few seconds their eyes close for a tiny moment.', 'You blink about fifteen to twenty times a minute. That is thousands of times a day, and you don’t even notice.'],
      ['Windscreen wipers', 'Your eyelids are the wipers of your eyes. They spread tears and sweep dust away.', 'Tears aren’t only for crying. A thin layer is always on your eye. It keeps the eye wet, clean and smooth.'],
      ['If you don’t blink', 'Your eye dries out. It stings and everything gets blurry.', 'Try a staring contest! After half a minute your eyes sting and your body wins: blink.'],
      ['Give your eyes a break', 'Tap the dust away! Look far away now and then.', 'When you look at a screen you blink much less. So your eyes get tired. Look outside for a moment and blink on purpose.']
    ],
    why: [
      ['Why don’t I see black when I blink?', 'Your brain fills in the gap. It pretends that nothing happened.'],
      ['What are eyelashes for?', 'They catch dust and sand, and warn you if something comes near.'],
      ['Do fish blink?', 'Most don’t. Their eyes are wet already. Many sharks have a special eyelid, though.'],
      ['Why do I blink when a ball comes?', 'That is a reflex. Your body protects your eye faster than you can think.']
    ],
    quiz: [
      ['What do your eyelids do?', ['They spread tears', 'They make light', 'They listen'], 'They are the wipers of your eyes.'],
      ['When do you blink less?', ['When looking at a screen', 'When swimming', 'When laughing'], 'That is why your eyes get tired.'],
      ['What happens without blinking?', ['Your eye dries out', 'You grow taller', 'You hear better'], 'Then it stings.']
    ],
    adult: { tip: 'Have a staring contest and count blinks. Take screen breaks and spend time outdoors each day: daylight and looking far away are also good against becoming short-sighted.', help: 'See the doctor or optician if your child squeezes their eyes or blinks a lot for weeks, sits very close to things, or has red, painful eyes. Blinking tics are common and usually pass by themselves.', src: ['Ask Dr. Universe: Why do we have to blink?', 'https://askdruniverse.wsu.edu/2021/06/25/why-do-we-have-to-blink/'] }
  },
  {
    id: 'spit', group: 'body', spot: null, short: 'Spit',
    q: 'Why is there spit in my mouth?',
    steps: [
      ['A mouth full of water', 'Think of a lemon. A big, sour lemon. Is your mouth filling up?', 'You make about a litre of spit a day. That is a whole carton of milk!'],
      ['Little taps in your mouth', 'In your cheeks and under your tongue are spit-makers. If you smell food, the taps open.', 'Your brain already knows that food is on its way. So your mouth gets ready.'],
      ['Spit makes food slide', 'Without spit a cracker would be like sand. Spit makes it soft and slippery.', 'It also starts to digest. Chew on a piece of bread for a long time and it gets sweet. That is your spit turning starch into sugar.'],
      ['A bodyguard for your teeth', 'Tap the germs away! Spit rinses your mouth and protects your teeth.', 'There are things in it that kill germs. That is also why a bite in your tongue heals so quickly.']
    ],
    why: [
      ['Why do babies dribble?', 'They make lots of spit, but can’t swallow it well yet.'],
      ['Why is my mouth dry when I am nervous?', 'Your body turns the taps off for a moment. It has other things on its mind.'],
      ['Why may I not spit at anyone?', 'It is rude, and there are germs in it that make others ill.'],
      ['Can I taste without spit?', 'Hardly! Dry your tongue and put some sugar on it. You taste nothing until it gets wet.']
    ],
    quiz: [
      ['When do the taps open?', ['When you smell food', 'When you sleep', 'When you jump'], 'Your mouth gets ready to eat.'],
      ['What does spit do with food?', ['It makes it soft', 'It makes it cold', 'It colours it'], 'Then it slides down easily.'],
      ['How much spit do you make in a day?', ['About a litre', 'One drop', 'A bathtub full'], 'That is a whole carton of milk.']
    ],
    adult: { tip: 'Do the bread test: chew a piece of plain bread for a minute without swallowing. Drinking water and chewing well keep the mouth healthy.', help: 'Get emergency help if a child suddenly drools and can’t swallow or breathe well. See the doctor or dentist if the mouth is dry all the time, or an older child keeps drooling.', src: ['KidsHealth: What’s spit?', 'https://kidshealth.org/NAPNAP/en/kids/spit.html'] }
  },
  {
    id: 'skin-colour', group: 'me', spot: null, short: 'Skin colours',
    q: 'Why do people have different skin colours?',
    steps: [
      ['So many colours', 'Look around you. Light brown, dark brown, pinkish, golden. Nobody has exactly the same colour.', 'And yet underneath we are all the same: the same blood, the same bones, the same heart.'],
      ['Little paint makers', 'In your skin are tiny paint makers. They make a brown colour: melanin.', 'Everybody has about as many paint makers. In dark skin they work harder and make more colour. In light skin they make less.'],
      ['A parasol in your skin', 'The brown colour protects against the sun. It holds a little parasol above your skin.', 'Long ago, people in very sunny places got dark skin. Where the sun shone less, people got lighter skin. That way everyone fitted in well with the place they lived.'],
      ['From your parents', 'Tap the children to say hello! You get your colour from your father and mother.', 'It is often a mix of the two. Brothers and sisters can be quite different too. No colour is better or worse. Being unkind about it is never all right.']
    ],
    why: [
      ['Does dark skin burn in the sun?', 'Yes, only less quickly. So everybody needs sunscreen.'],
      ['Why are my palms lighter?', 'There the paint makers do less work. Everybody has that.'],
      ['Can the colour wash off?', 'No. Your colour is in your skin and is a part of you.'],
      ['What do I do if someone says something mean about it?', 'Say “stop, that isn’t nice” and tell a grown-up. It isn’t your fault.']
    ],
    quiz: [
      ['What gives your skin its colour?', ['Melanin', 'Chocolate', 'Paint'], 'Your skin makes it by itself.'],
      ['What does the brown colour do?', ['It protects against the sun', 'It makes you faster', 'It smells nice'], 'It is a parasol in your skin.'],
      ['Who do you get your colour from?', ['Your parents', 'The hairdresser', 'The moon'], 'It is often a mix of the two.']
    ],
    adult: { tip: 'Children notice differences early and may talk about them freely. Name colours in an ordinary way, choose books with all sorts of children, and say clearly that being mean about it is not all right.', help: 'See the doctor about a patch of skin that suddenly becomes lighter or darker, or a mole that changes. If your child is teased or treated unfairly over skin colour, talk to school at once.', src: ['Cleveland Clinic: Melanin', 'https://my.clevelandclinic.org/health/body/22615-melanin'] }
  },
  {
    id: 'freckles', group: 'me', spot: null, short: 'Freckles',
    q: 'Why do I have freckles?',
    steps: [
      ['Dots on your nose', 'One, two, three… a hundred little dots! Who has been drawing on you?', 'Nobody. Those are freckles. Lots of people have them, most often people with red or fair hair.'],
      ['The paint isn’t spread evenly', 'Your skin makes brown colour. In freckles it sits in little heaps.', 'In other people the colour is spread out nicely. With you it is in dots. It is like sprinkles instead of chocolate spread.'],
      ['The sun wakes them up', 'In summer you get more, and they get darker. In winter they fade.', 'Sunlight tells the paint makers: work! The dots react more strongly than the skin in between.'],
      ['Protect them well', 'Tap the freckles to count them! And rub in sunscreen.', 'Skin with freckles often burns quickly. So shade, a hat and sunscreen are extra important for you.']
    ],
    why: [
      ['Can freckles go away?', 'They often get lighter in the winter. They are part of you and quite harmless.'],
      ['Were babies born with them?', 'No. They only come when you have been in the sun, from about two or three years.'],
      ['What is a mole?', 'A darker spot that stays the same in winter. Nearly everyone has some.'],
      ['What do I say if someone teases me?', 'For instance: “I like them!” Lots of people think freckles are beautiful.']
    ],
    quiz: [
      ['What are freckles?', ['Little heaps of brown colour', 'Mud', 'Chocolate'], 'Your own skin makes the colour.'],
      ['When do you get more freckles?', ['In summer', 'In winter', 'At night'], 'The sun wakes them up.'],
      ['What do you need in the sun?', ['Sunscreen', 'Glue', 'Paint'], 'Skin with freckles burns quickly.']
    ],
    adult: { tip: 'Say something nice about the freckles, because children hear teasing quickly. From UV index 3 on: shade, clothing, hat and factor 30 or higher, and rub it in again every two hours.', help: 'See the doctor about a spot that grows, changes shape or colour, bleeds or itches, or that looks quite different from the rest.', src: ['Cleveland Clinic: Freckles', 'https://my.clevelandclinic.org/health/articles/23091-freckles'] }
  },
  {
    id: 'curly-hair', group: 'me', spot: null, short: 'Curly and straight hair',
    q: 'Why is my hair curly and yours isn’t?',
    steps: [
      ['Curls and sticks', 'One child has hair like springs, another has hair like spaghetti.', 'All hair is made of the same stuff. Only the shape differs.'],
      ['It is in the pipe', 'Every hair grows out of a tiny pipe in your skin. The shape of the pipe makes the shape of the hair.', 'From a round, straight pipe comes straight hair. From a bent, flat pipe comes curly hair. Just like icing from a piping bag!'],
      ['You got it from your family', 'The building plan for your hair comes from your father and mother.', 'You get half from each. So you can have curls while your sister doesn’t. Sometimes your hair changes when you grow up.'],
      ['Taking care of your hair', 'Tap the tangles out! Every kind of hair wants its own care.', 'Curls dry out faster, because the oil doesn’t slide down so easily. Comb them when wet, with lots of conditioner. Straight hair gets greasy sooner.']
    ],
    why: [
      ['Why does my hair have a colour?', 'The same colour as in your skin, melanin. A lot gives black, a little gives blond.'],
      ['Why does my hair frizz in the rain?', 'Hair sucks up water from the air. Then it swells and curls more.'],
      ['May others touch my hair?', 'Only if you like it. They have to ask first.'],
      ['Does cutting make hair grow faster?', 'No. It grows from the root, not from the tip.']
    ],
    quiz: [
      ['What makes hair curly?', ['The shape of the little pipe', 'The wind', 'Eating crusts'], 'Out of a bent pipe comes a curl.'],
      ['Who do you get your hair from?', ['Your parents', 'The hairdresser', 'Your teacher'], 'They passed on the building plan.'],
      ['What do curls like?', ['Conditioner', 'Sand', 'Glue'], 'Curls dry out more quickly.']
    ],
    adult: { tip: 'Look for the same hair on family photos. Detangle from the ends upwards with a wide comb. Let your child decide who may touch their hair. That gives self-confidence.', help: 'See the doctor for bald patches, lots of hair falling out, or a scalp with crusts and itching.', src: ['The Conversation: Skin colour, eyes and curly hair', 'https://theconversation.com/how-light-helped-shape-our-skin-colour-eyes-and-curly-hair-237240'] }
  },
  {
    id: 'look-like', group: 'me', spot: null, short: 'Looking like mum or dad',
    q: 'Why do I look like my family?',
    steps: [
      ['You have your granny’s nose!', 'Everybody says it. The same nose, the same laugh, the same ears.', 'And yet you are the only one who is exactly you.'],
      ['A recipe book in your body', 'In every tiny piece of your body is a recipe book. In it is written how to make you.', 'The recipes are called genes. They say: brown eyes, big feet, curly hair. The book is so long that it is rolled up very tightly.'],
      ['Half from each', 'You got half of the book from your mother and half from your father.', 'Those two are the people you were made from. Which half you get is like shuffling cards. That is why your brother is different from you.'],
      ['And you make the rest yourself', 'Tap the pairs that look alike! You learn a lot from the people who look after you.', 'How you laugh, talk or cook, you copy from the people you live with. That is true for adopted children, too, and for foster children and stepchildren.']
    ],
    why: [
      ['Why do twins look so alike?', 'Identical twins have the same recipe book. Other twins are just brother or sister of the same age.'],
      ['What if I don’t look like my parents?', 'That often happens. Maybe you look like a great-grandfather. Or you aren’t related by blood. Family is much more than looks.'],
      ['Do I have the same fingerprint as mum?', 'No, nobody has yours. Not even your twin.'],
      ['Can I choose what I look like?', 'Your hair and your clothes, yes. Your nose comes from the recipe book.']
    ],
    quiz: [
      ['Where does it say how to make you?', ['In your genes', 'In a school book', 'On your sock'], 'It is a recipe book in your body.'],
      ['How much do you get from your mother?', ['Half', 'Everything', 'Nothing'], 'The other half comes from your father.'],
      ['Who has the same recipe book?', ['Identical twins', 'All neighbours', 'You and your cat'], 'That is why they look so alike.']
    ],
    adult: { tip: 'Make a family photo game: who has the same ears? Families come in many shapes, so talk openly about donors, adoption or two mums or dads. Answer what your child asks, briefly and honestly.', help: 'Is there an illness in the family that you worry about? Your doctor can tell you whether a talk with a genetics specialist is useful.', src: ['KidsHealth: What is a gene?', 'https://kidshealth.org/en/kids/what-is-gene.html'] }
  },
  {
    id: 'babies', group: 'me', spot: null, short: 'A baby in the tummy',
    q: 'How does a baby get into the tummy?',
    steps: [
      ['There is a baby in there', 'A big round tummy! Inside, a baby is swimming in warm water.', 'It isn’t in the tummy where the food goes. It is in a room of its own: the womb. Only women’s bodies have that.'],
      ['It starts tiny', 'A little egg from a woman and a tiny seed from a man come together. Together they are smaller than a dot.', 'The dot splits in two, then in four, then eight. In a few weeks there is a beating heart in it.'],
      ['Nine months of growing', 'First as small as a pea, then a lemon, and in the end a watermelon.', 'Food and oxygen come through the cord. The baby sucks its thumb, kicks and hears voices. It already knows your voice when it is born!'],
      ['Hello, world!', 'Tap the hearts! After about nine months the baby wants to come out.', 'The womb squeezes, and usually the baby comes out through an opening between the mother’s legs. Sometimes a doctor helps through a cut in the tummy.']
    ],
    why: [
      ['How does the seed get to the egg?', 'That often happens when two grown-ups make love. Sometimes a doctor helps. It is only for grown-ups.'],
      ['Does the baby have to poo in there?', 'It does pee a little. It saves the poo until after it is born.'],
      ['Can the baby hear me?', 'Yes, from about halfway. Sing something for it!'],
      ['Can a man have a baby in his tummy?', 'A baby needs a womb to grow in, and most men don’t have one. Fathers can help and look after the baby, of course.']
    ],
    quiz: [
      ['Where does a baby grow?', ['In the womb', 'In the stomach', 'In a cabbage'], 'It is a room of its own.'],
      ['How long does it take?', ['About nine months', 'One week', 'Five years'], 'From a dot to a baby.'],
      ['How does the baby get food?', ['Through the cord', 'With a spoon', 'From the shop'], 'The cord goes to its belly.']
    ],
    adult: { tip: 'Ask first “what do you think?”. Give a short, true answer and use the real names for body parts. For small children “an egg and a seed” is often enough. There is no need for one big talk.', help: 'If you are pregnant, call your midwife straight away for blood loss, bad tummy pain, headache with blurred sight, or if you feel the baby move less.', src: ['KidsHealth: What’s an umbilical cord?', 'https://kidshealth.org/en/kids/word-umbilical-cord.html'] }
  },
  {
    id: 'getting-old', group: 'me', spot: null, short: 'Getting old',
    q: 'Why does grandma have wrinkles and grey hair?',
    steps: [
      ['Lines and silver hair', 'Grandma’s face has soft lines and her hair is like silver.', 'Everyone who lives for a long time gets them. It is a sign that somebody has laughed a lot and lived a lot.'],
      ['The paint runs out', 'Each hair has a little paint pot. If the pot is empty, the hair comes out white.', 'One hair at a time. Together the white and dark hairs look grey. It starts early in some people and late in others. That runs in the family.'],
      ['The elastic gets slack', 'In your skin are elastic bands. When you are old they are less springy.', 'Pinch the back of your hand: it springs back straight away. With grandma it goes slowly. Sun and smoking make wrinkles come faster.'],
      ['What stays young?', 'Tap the hearts! Grandma can still laugh, tell stories and give cuddles.', 'Some things get harder: running, hearing, seeing close by. So speak clearly and be patient. She knows a great many stories that you don’t.']
    ],
    why: [
      ['Can grandma become young again?', 'No, time only goes one way. But she can stay fit by moving and having friends.'],
      ['Does being old hurt?', 'Wrinkles and grey hair don’t. Some joints do get stiff.'],
      ['Will I get old too?', 'If all goes well, yes. But that takes a very, very long time.'],
      ['Does grandma have to die soon?', 'Nobody knows. Most people live for a long time. If you are worried, talk to someone about it.']
    ],
    quiz: [
      ['Why does hair turn grey?', ['The colour runs out', 'It is cold', 'From flour'], 'The little paint pot is empty.'],
      ['What makes wrinkles come faster?', ['A lot of sun', 'Laughing', 'Reading'], 'The sun wears out the elastic.'],
      ['What is nice to do with grandma?', ['Listen to her stories', 'Count her wrinkles aloud', 'Run very fast'], 'She knows a lot that you don’t.']
    ],
    adult: { tip: 'Look at old photos together, from baby to now. Questions about old age often hide a question about dying. Give a calm, honest answer without “fallen asleep”, because that can make bedtime scary.', help: 'Talk to the doctor if you notice someone older suddenly getting confused, falling often or losing weight. Call your emergency number for a drooping mouth, slurred speech or a weak arm.', src: ['KidsHealth: Why does hair turn grey?', 'https://kidshealth.org/en/kids/gray-hair.html'] }
  },
  {
    id: 'hearing-aid', group: 'me', spot: null, short: 'Hearing aids',
    q: 'Why does my friend wear something in their ear?',
    steps: [
      ['A clever little thing', 'There is a small thing behind your friend’s ear, with a bright colour. It is a hearing aid.', 'Some children hear badly from birth. Others get it later, for example after an illness.'],
      ['How hearing works', 'Sound is trembling air. It makes your eardrum tremble, and deep inside little hairs start to wave.', 'Those hairs send a message to your brain. And then you hear: a bird! If the hairs don’t work well, the message is too soft.'],
      ['A tiny loudspeaker', 'The hearing aid catches the sound, makes it louder and sends it into the ear.', 'Some children have a cochlear implant. That passes the sound straight on to the hearing nerve. And some children talk with their hands: sign language.'],
      ['How can you help?', 'Tap the noise away! Then your friend can hear you better.', 'Look at your friend when you talk. Speak clearly, but don’t shout. One at a time. And if something wasn’t clear: just say it again.']
    ],
    why: [
      ['Does it hurt?', 'No. It sits like a little shell in your ear.'],
      ['May it get wet?', 'Usually not. That is why it comes out for swimming and showering.'],
      ['Do you hear everything with it?', 'Not everything. In a noisy class it is still hard work, and tiring too.'],
      ['May I try it on?', 'No, it was made to fit your friend. But you can ask questions about it!']
    ],
    quiz: [
      ['What does a hearing aid do?', ['It makes sound louder', 'It plays games', 'It warms your ear'], 'Then the message is easier to hear.'],
      ['How do you talk to your friend?', ['Look at them, talk clearly', 'Shout from behind', 'Whisper'], 'Then they can also see your mouth.'],
      ['What is sound?', ['Trembling air', 'Light', 'Water'], 'Your eardrum trembles along.']
    ],
    adult: { tip: 'Put your hands over your ears and let your child talk: that is a little what it is like. Protect hearing yourself, too: turn the sound down, take breaks, and use ear defenders at noisy events.', help: 'See the doctor if your child often says “what?”, turns the sound up, doesn’t respond, or speaks unclearly. Sudden hearing loss needs a doctor on the same day.', src: ['KidsHealth: Hearing aids', 'https://kidshealth.org/RadyChildrens/en/parents/hearing-aids.html'] }
  },
  {
    id: 'wheelchair', group: 'me', spot: null, short: 'Wheelchairs',
    q: 'Why is that child in a wheelchair?',
    steps: [
      ['Wheels instead of legs', 'In the playground is a child in a cool chair with big wheels.', 'A wheelchair takes you where you want to go, just as shoes or a bike do.'],
      ['Why don’t the legs work?', 'To walk, your brain sends a message to your legs along a long wire in your back.', 'Sometimes that wire is damaged, or the muscles are weak, or the brain sends messy messages. That can be from birth or from an accident or illness.'],
      ['Not everything is different', 'They do sums, laugh, get cross and love chips. Just like you.', 'Some children can walk a little, but get tired. Others always use the chair. There is even wheelchair basketball, dancing and racing!'],
      ['Playing together', 'Tap the obstacles away! Then everyone can join in.', 'Ask first: “Do you want help?” Don’t push without asking, because the chair is like a part of the body. And think up a game in which everybody can take part.']
    ],
    why: [
      ['May I ask why they are in a wheelchair?', 'You may ask kindly. And they may say that they don’t feel like telling.'],
      ['Is it catching?', 'No, not at all.'],
      ['How do they go up the stairs?', 'With a lift or a ramp. That is why it is annoying if there isn’t one, or if a bike is blocking it.'],
      ['Can they get better?', 'Sometimes, sometimes not. But you can have a lovely life with a wheelchair.']
    ],
    quiz: [
      ['What is a wheelchair for?', ['To go where you want', 'To sleep in', 'For lazy people'], 'Like shoes or a bike.'],
      ['What do you do before you help?', ['Ask first', 'Just push', 'Take the brake off'], 'The chair is part of that person.'],
      ['What helps in front of a door?', ['A ramp', 'A step', 'A parked bike'], 'Then the wheels can roll in.']
    ],
    adult: { tip: 'If your child points and asks loudly, don’t hush it. Say: “That child uses a wheelchair to get around. Shall we say hello?” Talk to the child, not to the parent behind the chair.', help: 'See the doctor if your own child starts walking later or differently, falls a lot, loses strength or suddenly can’t do something any more. Sudden weakness needs a doctor right away.', src: ['Ouders van Nu: Children with a disability (in Dutch)', 'https://www.oudersvannu.nl/voor-ouders/zo-help-je-kinderen-met-een-handicap-zeg-liever-iets-geks-dan-niets~e87ce65'] }
  },
  {
    id: 'angry', group: 'feel', spot: null, short: 'Being angry',
    q: 'Why do I get so angry?',
    steps: [
      ['GRRRR!', 'Your tower has been knocked over. You want to shout, stamp and throw things!', 'Everybody gets angry. Being angry isn’t naughty. It tells you: something isn’t fair, or something matters to me.'],
      ['A fire alarm in your head', 'In your brain is a small alarm. It goes off before you can think.', 'Your heart thumps, your face gets hot, your fists clench. Your body wants to fight. This was handy long ago, when there were wild animals.'],
      ['The thinker is offline', 'At the front of your head is the thinker. When the alarm rings loudly, it can’t hear itself.', 'The thinker isn’t finished until you are about twenty-five! So it is quite normal that it is hard for you.'],
      ['Put out the fire', 'Tap the flames out! Breathe in through your nose, and out slowly as if you are blowing out a candle.', 'Stamp on the floor, squeeze a cushion or go outside. When you are calm, say what was wrong: “I am angry because…”. You may be angry, but you may not hurt anyone.']
    ],
    why: [
      ['Am I a bad child when I am angry?', 'No. A feeling is never bad. What you do with it, you can learn.'],
      ['Why do I cry when I am angry?', 'The alarm opens the tear taps too. Angry and sad often sit close together.'],
      ['Why am I angry sooner when I am hungry?', 'Without fuel and sleep your thinker is weaker.'],
      ['Do grown-ups get angry too?', 'Yes. And they also need to calm down and say sorry sometimes.']
    ],
    quiz: [
      ['What rings when you are angry?', ['An alarm in your brain', 'The doorbell', 'Your nose'], 'It rings before you can think.'],
      ['What helps to calm down?', ['Breathing out slowly', 'Hitting', 'Shouting louder'], 'Then the alarm goes quiet.'],
      ['What may you never do?', ['Hurt someone', 'Feel angry', 'Stamp on the floor'], 'Being angry is allowed, hurting isn’t.']
    ],
    adult: { tip: 'First calm, then talk: a child in a rage can’t listen. Name it: “You are angry because the tower fell.” Practise blowing out a candle when nobody is angry. Say sorry if you exploded yourself.', help: 'Ask your doctor, school or child health clinic for help if outbursts are daily, your child hurts themselves or others, or if you no longer know what to do. That isn’t failing.', src: ['NHS: Helping your child with anger issues', 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/help-your-child-with-anger-issues/'] }
  },
  {
    id: 'scared', group: 'feel', spot: null, short: 'Being scared',
    q: 'Why am I scared of the dark?',
    steps: [
      ['What was that?', 'The light is off. You hear a creak. Is there something under your bed?', 'Nearly all children are scared of something: the dark, dogs, thunder or being alone. Grown-ups are too.'],
      ['Your brain makes a film', 'In the dark you see little. So your brain fills it in. A coat turns into a monster!', 'Your imagination gets very strong when you are about four. That is wonderful for playing, but at night it can be a nuisance.'],
      ['Your bodyguard wakes up', 'Fear is your bodyguard. It makes your heart beat faster, so you can run away.', 'It would rather warn you a hundred times for nothing than miss one real danger. So the alarm isn’t always right.'],
      ['Shine a light on it', 'Tap the monsters! Look: it is only a coat, a cat and a chair.', 'Be brave in little steps: first the door open, then a night light, then a small one. Being brave means doing something even though you are scared.']
    ],
    why: [
      ['Do monsters really exist?', 'No. Only in books, films and your imagination.'],
      ['Is it childish to be scared?', 'No. Firefighters are scared sometimes too.'],
      ['Why does it help to hold my teddy?', 'Something soft tells your body: it is safe here.'],
      ['Why are films so scary?', 'Your brain reacts as if it is real. You can always say: switch it off.']
    ],
    quiz: [
      ['What is fear?', ['Your bodyguard', 'A monster', 'An illness'], 'It wants to protect you.'],
      ['What does your brain do in the dark?', ['It fills things in', 'It goes home', 'It turns the light on'], 'It makes a film in your head.'],
      ['What does brave mean?', ['Doing it though you are scared', 'Never being scared', 'Shouting loudly'], 'In small steps you get braver.']
    ],
    adult: { tip: 'Take the fear seriously but don’t check for monsters each night: that says they could be there. Look at the shapes together with the light on. Make a ladder of small steps and praise each one.', help: 'Ask your doctor, school or child health clinic for help if fear lasts for weeks and gets in the way of sleeping, school or playing, or if it began after something terrible.', src: ['NHS: Anxiety in children', 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/anxiety-in-children/'] }
  },
  {
    id: 'nightmare', group: 'feel', spot: null, short: 'Bad dreams',
    q: 'Why do I have bad dreams?',
    steps: [
      ['Help!', 'You wake up with a fright. Your heart is thumping. You were being chased!', 'It wasn’t real, but it felt real. Almost all children have a nightmare now and then.'],
      ['Your brain tidies up', 'At night your brain cleans up everything from the day. While it does that, you see a film.', 'It mixes things: your teacher, a dinosaur and the supermarket. That is a dream. You have several each night, but forget most of them.'],
      ['Sometimes the film gets scary', 'If you were scared, tired or ill, or saw an exciting film, the dream can turn bad.', 'Dreaming happens mostly towards the morning. Your muscles are switched off then, so that you don’t really run away.'],
      ['Make up a new ending', 'Tap the scary clouds away! In your head you can change the end of the film.', 'Tell your dream, or draw it. Then think up something funny: the monster gets the hiccups, or you can fly. Your brain learns the new ending.']
    ],
    why: [
      ['Do dreams come true?', 'No. A dream is a made-up film.'],
      ['Why do I forget my dreams?', 'Your brain doesn’t save them. If you tell it straight away, you remember better.'],
      ['Do animals dream?', 'Dogs and cats probably do. Sometimes you see their paws running.'],
      ['What if I scream but don’t wake up?', 'That is a night terror. You are sleeping deeply and won’t remember it in the morning.']
    ],
    quiz: [
      ['What does your brain do at night?', ['It tidies up the day', 'It goes shopping', 'Nothing'], 'Then you see dreams.'],
      ['What can you do about a bad dream?', ['Make up a funny ending', 'Never sleep again', 'Watch a scary film'], 'Your brain learns the new ending.'],
      ['When do you get nightmares sooner?', ['When you are tired or tense', 'When you eat an apple', 'On your birthday'], 'Rest and a calm evening help.']
    ],
    adult: { tip: 'Comfort briefly, stay close, and talk about the new ending in the daytime. A calm routine, no exciting screens before bed and enough sleep help most. Don’t wake a child in a night terror; just keep them safe.', help: 'See the doctor if nightmares come several times a week, if your child is afraid to sleep or tired in the daytime, or if they began after something terrible.', src: ['NHS: Night terrors and nightmares', 'https://www.nhs.uk/conditions/night-terrors/'] }
  },
  {
    id: 'butterflies', group: 'feel', spot: null, short: 'Butterflies in my tummy',
    q: 'Why do I have butterflies in my tummy?',
    steps: [
      ['Flutter, flutter', 'Tomorrow is your swimming test. It is fluttering in your tummy!', 'You get it with nice things too: your birthday, a sleepover, a play at school.'],
      ['Your body gets ready', 'Your brain thinks: something big is going to happen! It sends adrenaline through your body.', 'Your heart beats faster, your hands get clammy and you have to pee. All to be extra strong and awake.'],
      ['Less blood for your tummy', 'Your blood goes to your arms and legs. Your tummy gets less for a while and that feels like fluttering.', 'Digesting food can wait. That is why you often don’t feel like eating if you are nervous.'],
      ['Let them fly', 'Tap the butterflies to let them go! Breathe in for four counts and out for six.', 'Tell yourself: “My body is helping me.” Nervous and excited feel almost the same. As soon as you begin, it mostly drops by itself.']
    ],
    why: [
      ['Are there real butterflies in my tummy?', 'No, luckily not. It only feels that way.'],
      ['Why do I need to pee so often?', 'Your body wants to be light and ready to run.'],
      ['Do famous singers have it too?', 'Yes! Many have it before every show.'],
      ['What if I make a mistake?', 'That happens to everybody. A mistake is how you learn.']
    ],
    quiz: [
      ['What is the fluttering in your tummy?', ['Nerves', 'Real butterflies', 'Hunger'], 'Your body is getting ready.'],
      ['Where does your blood go?', ['To your arms and legs', 'To your hair', 'Out of the window'], 'Then you are strong and fast.'],
      ['What helps?', ['Breathing out slowly', 'Not telling anyone', 'Holding your breath'], 'Then your body calms down.']
    ],
    adult: { tip: 'Don’t say “no need to be nervous”, but “that is part of it, and you can do it”. Practise what is going to happen, make it small and predictable, and tell about your own butterflies.', help: 'Ask your doctor or school for help if your child often has tummy aches or headaches from nerves, no longer dares to go to school, or worries every day for weeks.', src: ['NHS: Anxiety in children', 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/anxiety-in-children/'] }
  },
  {
    id: 'sit-still', group: 'feel', spot: null, short: 'Sitting still',
    q: 'Why can’t I sit still?',
    steps: [
      ['Wiggle, wobble', 'You have to sit still. But your legs want to dance and your bottom slides about.', 'Children are made to move. Sitting still for a long time is really hard work.'],
      ['There is a brake in your head', 'In your brain is a brake. It says: wait a moment, stay put. That brake is still growing.', 'In a five-year-old the brake is small. The older you get, the better it works. In one child that goes faster than in another.'],
      ['Some brains are extra busy', 'Some children hear and see everything at once. Then it is a fairground in your head.', 'When it is really a lot and it is always there, it can be ADHD. That isn’t being naughty. Those brains are often full of ideas and energy too.'],
      ['First move, then sit', 'Tap the busy thoughts to put them in the box!', 'Run around before you have to sit still. Do one thing at a time. A fidget or a wobbly cushion can help. And ask for a little break.']
    ],
    why: [
      ['Am I naughty if I can’t sit still?', 'No. Your body is asking for movement. You can learn when it is possible.'],
      ['Why can I sit still with a game?', 'Games give a reward all the time. That keeps your brain hooked.'],
      ['Does everyone with ADHD take pills?', 'No. Some children do, others get help in another way.'],
      ['Do sweets make me hyper?', 'Scientists have tested that often: no. Parties are what make you hyper!']
    ],
    quiz: [
      ['What is still growing in your head?', ['The brake', 'A tree', 'The accelerator'], 'It helps you to wait.'],
      ['What helps before sitting still?', ['Moving first', 'Sweets', 'Sitting still longer'], 'Then your body has had its run.'],
      ['Is ADHD being naughty?', ['No', 'Yes', 'Only on Fridays'], 'Those brains just work differently.']
    ],
    adult: { tip: 'Plan movement before calm, give one short instruction at a time, and praise what goes well. Expect about 10 to 20 minutes of attention at primary-school age. Enough sleep makes a big difference.', help: 'Talk to school and your doctor if being busy or distracted has caused trouble at home and at school for more than six months. Also talk to them if your child feels unhappy or stupid because of it.', src: ['Ask Dr. Universe: Why do we get fidgety?', 'https://askdruniverse.wsu.edu/2024/11/27/get-fidgety-bored/'] }
  },
  {
    id: 'drink-water', group: 'strong', spot: null, short: 'Drinking water',
    q: 'Why do I have to drink enough?',
    steps: [
      ['Thirsty!', 'You have been running. Your mouth is dry and you want to drink.', 'Thirst is a message from your brain: refill, please!'],
      ['You are made of water', 'More than half of you is water. In your blood, your tears, even in your bones.', 'Water is your body’s delivery service. It brings food to every spot and takes the waste away.'],
      ['You lose water all day', 'By peeing, sweating, crying and even breathing. Breathe on a window: you see it!', 'If you don’t refill, you get tired, you can’t think so well and your head may ache. Your pee turns dark yellow.'],
      ['Fill up', 'Tap the drops! A glass at every meal, and more when it is hot or you play sport.', 'Water from the tap is best for you. Milk is good too. Lemonade and juice are full of sugar, so keep those for a party.']
    ],
    why: [
      ['How much should I drink?', 'About six glasses a day. More in the heat and after sport.'],
      ['Can I drink too much?', 'You would have to drink an awful lot very fast. A normal glass now and then is always fine.'],
      ['Why isn’t sea water good?', 'There is so much salt in it that it makes you even thirstier.'],
      ['Does soup count?', 'Yes! There is water in soup, fruit and yoghurt too.']
    ],
    quiz: [
      ['What are you mostly made of?', ['Water', 'Sand', 'Sugar'], 'More than half of you is water.'],
      ['What is the best thirst quencher?', ['Water', 'Cola', 'Sea water'], 'There is no sugar in it.'],
      ['When do you need more?', ['In hot weather', 'In your sleep', 'When reading'], 'Then you lose more by sweating.']
    ],
    adult: { tip: 'Put a nice bottle or jug in sight and drink something yourself. For ages 4 to 9 the Dutch guide is 1.2 to 1.4 litres a day, milk included. Sweet drinks at most once a week.', help: 'Call the doctor for signs of drying out: hardly peeing for 12 hours, dry mouth, no tears, very drowsy. Also see the doctor if your child is suddenly always thirsty and pees a lot: that can be diabetes.', src: ['Ask Dr. Universe: Why do we need to hydrate?', 'https://askdruniverse.wsu.edu/2024/06/06/why-do-we-need-to-hydrate/'] }
  },
  {
    id: 'exercise', group: 'strong', spot: null, short: 'Playing and moving',
    q: 'Why is running and playing good for me?',
    steps: [
      ['Come outside!', 'Climbing, running, playing tag. Your body is made for it.', 'Children who move a lot often feel happier, sleep better and get ill less.'],
      ['Muscles and bones get stronger', 'If you use a muscle, it grows. And bones get harder when you jump.', 'Your body thinks: aha, she needs these, I’ll make them stronger. If you don’t use something, your body doesn’t bother.'],
      ['Your heart trains along', 'Your heart is a muscle too. When you run it pumps faster and gets stronger.', 'A strong heart pumps more blood with each beat. Then you can play tag for longer before you are out of breath.'],
      ['An hour every day', 'Tap the balls! Everything counts: cycling, dancing, playing outside.', 'At least one hour a day is the advice. It doesn’t have to be all at once. Three times a week something that makes you jump or climb.']
    ],
    why: [
      ['Why do I pant?', 'Your muscles need more oxygen. So you breathe faster.'],
      ['Why does moving make me happy?', 'Your brain makes happy stuff when you move.'],
      ['What if I don’t like sport?', 'Then dance, climb trees, or walk a dog. Playing is moving too.'],
      ['Why do I sweat?', 'Your body is cooling itself. That is healthy.']
    ],
    quiz: [
      ['What gets stronger if you jump?', ['Your bones', 'Your hair', 'Your shoes'], 'Your body makes them harder.'],
      ['What sort of thing is your heart?', ['A muscle', 'A bone', 'A balloon'], 'You can train it.'],
      ['How long should you move each day?', ['At least an hour', 'One minute', 'Ten hours'], 'It may be in small bits.']
    ],
    adult: { tip: 'Join in: children move more if their parents do. Walk or cycle to school, go outside after school before screens come out. Choose fun over winning.', help: 'See the doctor if your child faints, has chest pain or gets unusually out of breath during sport, or if a pain won’t go away or makes them limp.', src: ['Ask Dr. Universe: How does exercise help us?', 'https://askdruniverse.wsu.edu/2020/10/23/exercise-help-us-best-exercise/'] }
  },
  {
    id: 'sweets', group: 'strong', spot: null, short: 'Sweets and sugar',
    q: 'Why may I not eat sweets all day?',
    steps: [
      ['Mmm, sweets!', 'Sweet things taste great. Even babies love them.', 'Long ago that was useful: sweet fruit is ripe and gives energy. But there was no sweet shop in the woods!'],
      ['Quick fuel', 'Sugar is quick fuel. You get a boost, but it is soon used up.', 'Your body gets fuel from bread, fruit and potatoes too, slowly and for a long time. There are vitamins in those as well. In sweets there aren’t.'],
      ['A party for the tooth bugs', 'Germs on your teeth eat the sugar and make acid. That makes holes.', 'After each sweet the acid stays for about half an hour. If you eat sweets all day long, your teeth never get a rest. All in one go is better.'],
      ['Sometimes is fine', 'Tap the hidden sugar cubes! They are in drinks, biscuits and sauces.', 'Sweets aren’t forbidden. A little after dinner or at a party is a treat. For thirst you drink water, and for hunger there is something with fibre in it.']
    ],
    why: [
      ['Is there sugar in fruit?', 'Yes, but with fibre and vitamins. So a piece of fruit is a good snack.'],
      ['Is honey healthier?', 'No, for your teeth honey is sugar too.'],
      ['Can sweets make me ill?', 'From too many you get tummy ache. If you eat a lot every day for a long time, it isn’t healthy for your body.'],
      ['Why do I always want more?', 'Your brain likes sugar and shouts: more! After a while without it, that gets less.']
    ],
    quiz: [
      ['What do tooth bugs make from sugar?', ['Acid', 'Gold', 'Water'], 'The acid makes holes in your teeth.'],
      ['When is the best time for a sweet?', ['Now and then, all at once', 'All day long', 'In bed'], 'Then your teeth can recover.'],
      ['Where is sugar hidden?', ['In lemonade', 'In water', 'In an egg'], 'There are quite a few cubes in it.']
    ],
    adult: { tip: 'Stack sugar cubes next to a pack of juice: that says more than a lecture. The British limit is about 5 cubes a day at ages 4 to 6, and 6 at ages 7 to 10. Don’t use sweets as a reward or comfort.', help: 'See the dentist if you see brown or white spots on the teeth or if chewing hurts. Talk to the doctor if you are worried about weight, or if your child is suddenly very thirsty, tired and losing weight.', src: ['NHS: Sugar, the facts', 'https://www.nhs.uk/live-well/eat-well/food-types/how-does-sugar-in-our-diet-affect-our-health/'] }
  },
  {
    id: 'screens', group: 'strong', spot: null, short: 'Screen time',
    q: 'Why do I have to stop the tablet?',
    steps: [
      ['Just one more!', 'You are playing a great game. “Stop now!” But it is just getting exciting.', 'It is hard to stop. That isn’t your fault: the makers built it so that you want to keep going.'],
      ['Your brain gets little presents', 'For every star or level your brain gets a tiny present. It wants more and more.', 'After a film there is the next one straight away. There is no end, so you have to make the end yourself.'],
      ['Your eyes and body get stiff', 'If you look close by for a long time, your eyes get tired. And your legs sit still.', 'Children who look close by a lot can become short-sighted. Then you see badly in the distance. Daylight and looking far away help against that.'],
      ['And now something else', 'Tap the screens off! Outside, building, playing, reading.', 'After twenty minutes of looking close by, look into the distance for a bit. Go outside for about two hours a day. No screens in the last hour before bed, then you fall asleep better.']
    ],
    why: [
      ['Are screens bad?', 'No. You can learn, laugh and call grandma with them. It is about how long and what.'],
      ['Why may dad look at his phone?', 'Good question! Grown-ups also need to practise putting it away. Agree on rules for everyone.'],
      ['Why do I get grumpy when I have to stop?', 'Your brain is missing the little presents. That is over after a few minutes.'],
      ['Do my eyes go square?', 'No, luckily! They only get tired and dry.']
    ],
    quiz: [
      ['Why is stopping so hard?', ['Your brain wants more presents', 'The tablet is glued', 'You are lazy'], 'The makers built it that way.'],
      ['What is good for your eyes?', ['Playing outside', 'Sitting closer', 'A dark room'], 'Daylight and looking far away help.'],
      ['When is it best to switch off?', ['An hour before bed', 'At midnight', 'Never'], 'Then you fall asleep better.']
    ],
    adult: { tip: 'Agree beforehand when it ends (“after this film”) and give a warning five minutes ahead. No screens at the table or in the bedroom. Watch together often, and set a good example.', help: 'Ask an optician or doctor if your child screws up their eyes, sits very close or often has headaches. Look for help if screens push out sleep, school or friends, or stopping always ends in a big fight.', src: ['Ask Dr. Universe: Sitting close to the TV', 'https://askdruniverse.wsu.edu/2026/08/20/can-sitting-close-tv-ruin-eyesight/'] }
  },
  {
    id: 'growing', group: 'strong', spot: null, short: 'Growing',
    q: 'How do I get taller?',
    steps: [
      ['The marks on the door', 'Stand up straight! You are taller than last year.', 'You grow about five to six centimetres a year. That is as long as your finger.'],
      ['Growing zones in your bones', 'At the ends of your bones is a soft strip. New bone is made there.', 'Millions of tiny builders put new pieces in the strip. When you are grown up the strip gets hard. Then you stop growing.'],
      ['The boss sits in your head', 'A tiny gland under your brain gives the orders. It is as small as a pea.', 'It sends a messenger through your blood: growth hormone. It makes the most when you are fast asleep. So sleep makes you grow!'],
      ['What do you need?', 'Tap the building blocks! Eat, drink, sleep and play.', 'Milk, cheese or yoghurt, beans, bread and vegetables are building blocks. How tall you become is mostly written in the recipe book from your parents.']
    ],
    why: [
      ['Why is my friend taller?', 'Everyone has their own clock. One grows early, the other late.'],
      ['Can I grow faster?', 'No, not even by hanging on a bar. Your body has its own plan.'],
      ['Why don’t grown-ups grow?', 'The strips in their bones have become hard.'],
      ['Do my ears keep on growing?', 'They do get slightly bigger when you are old. Just look at grandpa!']
    ],
    quiz: [
      ['Where do your bones grow?', ['At the ends', 'In the shop', 'At the hairdresser’s'], 'There is a soft strip there.'],
      ['When do you make most growth hormone?', ['While you sleep', 'On the swing', 'At the table'], 'So sleep makes you grow.'],
      ['What decides most how tall you get?', ['Your parents’ recipe book', 'Your shoes', 'Hanging on a bar'], 'It is mostly in your genes.']
    ],
    adult: { tip: 'Measure on a fixed day, for instance the birthday, and write it on the door frame. Praise what your child can do, not how big they are. Don’t give “growth pills”.', help: 'See the doctor or child health clinic if your child hardly grows for a year, needs much smaller or larger sizes than their friends, or if puberty starts very early (before 8 in girls, 9 in boys).', src: ['The Conversation: Why do people grow to certain sizes?', 'https://theconversation.com/curious-kids-why-do-people-grow-to-certain-sizes-105131'] }
  },
  {
    id: 'fruit', group: 'strong', spot: null, short: 'Eating fruit',
    q: 'Why do I have to eat fruit?',
    steps: [
      ['Sweets from a tree', 'Strawberries, apples, bananas. Fruit is sweet and juicy, and it grows by itself!', 'Plants make fruit tasty on purpose. Animals eat it and carry the seeds away. So a new tree can grow somewhere else.'],
      ['Little helpers inside', 'In fruit are vitamins. Those are tiny helpers for your body.', 'Vitamin C from an orange or strawberry helps your guards and helps to close wounds. Your body can’t make it, so you have to eat it.'],
      ['A broom for your bowels', 'Fruit has fibre in it. That is like a broom that sweeps your bowels clean.', 'The good bacteria in your bowels eat the fibre. It makes your poo soft, and you feel full for longer.'],
      ['Eat a rainbow', 'Tap the fruit to collect it! Each colour has other helpers inside.', 'Up to about nine years old, one and a half pieces a day is plenty. From ten it is two. Whole fruit is better than juice, because juice has lots of sugar and hardly any fibre.']
    ],
    why: [
      ['Is juice as good as fruit?', 'No. In one glass is the sugar of several oranges, but the broom is gone.'],
      ['Do I have to eat the peel?', 'Of an apple or pear you can, after washing it. Not of a banana or an orange!'],
      ['Why does a banana turn brown?', 'Its sugar gets sweeter and the peel gets old. You can still eat it.'],
      ['What if I swallow a pip?', 'It comes out with your poo. No tree will grow in your tummy!']
    ],
    quiz: [
      ['What is in fruit?', ['Vitamins', 'Bones', 'Batteries'], 'They help your body.'],
      ['What does the fibre do?', ['It sweeps your bowels', 'It makes you sleepy', 'It colours your hair'], 'It makes your poo soft.'],
      ['What is better?', ['A whole orange', 'A glass of orange juice', 'Orange sweets'], 'In a whole orange the fibre is still there.']
    ],
    adult: { tip: 'Put cut fruit on the table when your child is hungry, before dinner or after school. Let them choose between two kinds. A new taste sometimes needs ten tries. Cut grapes lengthways for small children.', help: 'Talk to the doctor if your child eats hardly any fruit and vegetables at all and is often tired, constipated or loses weight, or gets itching or swelling in the mouth from fruit.', src: ['NHS: 5 A Day portion sizes', 'https://www.nhs.uk/live-well/eat-well/5-a-day/portion-sizes/'] }
  },
  {
    id: 'eat-sand', group: 'habits', spot: null, short: 'Eating sand',
    q: 'Why may I not eat sand?',
    steps: [
      ['It looks like sugar', 'In the sandpit you make a cake. It looks delicious! May you take a bite?', 'Babies put everything in their mouth to find out what it is. You are big: you can look and feel.'],
      ['Sand is made of stones', 'Sand is tiny bits of stone. Your tummy can’t do anything with it.', 'It scrapes your teeth like sandpaper. If you eat a lot of it, it sticks together in your bowels and your poo gets stuck.'],
      ['Who used your sandpit?', 'Cats think a sandpit is a toilet! There can be germs and tiny worm eggs in the sand.', 'Birds, dogs and dirty shoes leave things behind as well. You can’t see it, but you can get tummy ache from it.'],
      ['Bake, but don’t bite', 'Tap the dirt out of the sand! Pretend to eat your cake, and wash your hands afterwards.', 'Put the lid on the sandpit when you are done. Then the cat has to go and find another toilet. And eat your real biscuit only with clean hands.']
    ],
    why: [
      ['I swallowed a bit. Is that bad?', 'No. A mouthful comes out with your poo. Rinse your mouth and drink some water.'],
      ['May I play in the sand?', 'Yes, lovely! Playing with sand is good for you. Just don’t eat it.'],
      ['What if there is sand in my eye?', 'Don’t rub. Blink a lot and rinse with water.'],
      ['Why do chickens eat little stones?', 'They have no teeth. The stones grind the food in their tummy.']
    ],
    quiz: [
      ['What is sand made of?', ['Tiny stones', 'Sugar', 'Flour'], 'Your tummy can’t digest stone.'],
      ['Who uses a sandpit as a toilet?', ['The cat', 'The teacher', 'A fish'], 'That is why a lid is handy.'],
      ['What do you do after playing?', ['Wash your hands', 'Lick your fingers', 'Rub your eyes'], 'Then no germs get into your mouth.']
    ],
    adult: { tip: 'Give a clear rule and an alternative: “sand is for baking, your biscuit is for eating”. Cover the sandpit, remove animal droppings with some sand around them, and change the sand now and then.', help: 'See the doctor if your child keeps on eating sand, soil or other things that aren’t food for a month or longer: it can go with a shortage of iron. Call for severe tummy ache, vomiting or no poo after a lot of sand.', src: ['RIVM: Preventing toxoplasmosis (in Dutch)', 'https://www.rivm.nl/toxoplasmose/preventie'] }
  },
  {
    id: 'learn-to-swim', group: 'strong', spot: null, short: 'Learning to swim',
    q: 'Why do I have to learn to swim?',
    steps: [
      ['Water everywhere!', 'In the Netherlands there is water everywhere: ditches, canals, lakes and the sea.', 'A large part of the country even lies lower than the sea. There is almost always a ditch or canal near your house, school or playground.'],
      ['Water is stronger than you think', 'If you fall into deep water, you can’t stand. And your clothes get heavy.', 'Someone who is drowning often doesn’t shout or splash. It is quiet and quick. So a grown-up always has to be close by, even if you can swim.'],
      ['You can learn to float', 'There is air in your lungs. That makes you float, like a ball. Lie on your back and stay calm.', 'In swimming lessons you learn to get in, float, turn, swim under water and climb out. With clothes on, too, because you don’t fall in a ditch in your swimsuit!'],
      ['A, B and C', 'Tap the swimming diplomas! After three diplomas you can look after yourself well in the water.', 'In the Netherlands you have the A, B and C diplomas. With all three you meet the national standard for swimming safely. Then keep on swimming, or you will forget.']
    ],
    why: [
      ['I am scared of the water. What now?', 'That is all right. Begin with your feet, then your tummy, then blowing bubbles. The teacher helps you.'],
      ['May I go in the water alone if I can swim?', 'No, always with a grown-up. The sea and lakes have currents and cold spots.'],
      ['Why am I cold at swimming lessons?', 'Water takes away your heat faster than air does. Moving a lot helps, and a warm towel.'],
      ['What do I do if someone falls in the water?', 'Shout for help and call 112. Throw something that floats. Don’t jump in after them.']
    ],
    quiz: [
      ['Why is swimming so important in the Netherlands?', ['There is water everywhere', 'It rains lemonade', 'Everybody is a fish'], 'There is almost always a ditch nearby.'],
      ['What do you do if you fall in?', ['Turn on your back and float', 'Shout under water', 'Take a nap'], 'Air in your lungs keeps you up.'],
      ['Someone falls in the water. What do you do?', ['Get help', 'Jump in after them', 'Walk on'], 'Throw something that floats, too.']
    ],
    adult: { tip: 'Many Dutch children start lessons at about 4 or 5. Go swimming regularly after the diplomas as well. Keep a child who can’t swim well within arm’s reach near water, without looking at your phone.', help: 'Has your child been under water? Get them out, call your emergency number and start resuscitation if they aren’t breathing. Also call a doctor if they keep coughing, breathe fast or get drowsy afterwards.', src: ['VeiligheidNL: Swimming safety (in Dutch)', 'https://www.veiligheid.nl/sites/default/files/2025-06/handreiking_zwemveiligheid_nieuwkomers_juni_2025.pdf'] }
  },
  {
    id: 'toe-skin', group: 'habits', spot: null, short: 'Pulling skin off my toe',
    q: 'Why may I not pull the skin off my big toe?',
    steps: [
      ['A loose bit', 'On your big toe there is a loose bit of skin. Your fingers want to pull at it!', 'Lots of people like to pick. Often you do it without noticing: when you are bored, tense or watching TV.'],
      ['Your skin is a coat', 'Your skin is a coat that keeps germs out. The top is old and dead. Underneath it is alive.', 'The skin on your big toe is extra thick, because you push off with that toe at each step. It protects you.'],
      ['Rip! Too deep', 'If you pull, the skin often tears on into the living part. Then it hurts and bleeds.', 'Now there is a hole in your coat. Shoes and socks are damp and full of germs. They can get in, and your toe gets red, thick and sore.'],
      ['Do this instead', 'Tap to put cream and plasters on the sore spots!', 'Is a bit sticking out? Ask a grown-up to cut it off with clean nail scissors. Rub in some cream and put your socks on. Give your fingers something else, like a squeeze ball.']
    ],
    why: [
      ['Why does my skin peel?', 'Old skin comes off and new skin is underneath. If your feet were wet or sweaty, it comes off in bigger pieces.'],
      ['What if it is already bleeding?', 'Wash it with water, dab it dry and stick a plaster on.'],
      ['Why do I like doing it?', 'Your brain finds it calming for a moment. You can teach it something else.'],
      ['Will the skin grow back?', 'Yes, in one or two weeks, if you leave it alone.']
    ],
    quiz: [
      ['What is your skin for?', ['It keeps germs out', 'It makes noise', 'It keeps your toes together'], 'It is a coat around you.'],
      ['What can happen if you pull?', ['It tears and bleeds', 'Your toe gets longer', 'You get faster'], 'The skin tears on into the living part.'],
      ['What do you do with a loose bit?', ['Have it cut off', 'Pull at it', 'Bite it'], 'Clean scissors don’t tear.']
    ],
    adult: { tip: 'Don’t scold, but notice when it happens: bored, tense, tired? Agree on a secret signal and give the hands something to do. Wash, dry and cream the feet each evening. With bare feet the temptation is bigger.', help: 'See the doctor if the toe is red, warm, thick, or has pus or red streaks, or if walking hurts. Also if the skin between the toes flakes and itches, or if your child can’t stop and often makes wounds.', src: ['KidsHealth: Nail infection', 'https://kidshealth.org/RadyChildrens/en/parents/paronychia.html'] }
  },
  {
    id: 'clean-nose', group: 'habits', spot: null, short: 'Cleaning my nose',
    q: 'How do I clean my nose?',
    steps: [
      ['A full nose', 'Your nose is full. You sniff and sniff, but it keeps on running.', 'A blocked nose is annoying: you can’t smell or taste well and you sleep badly. So out with it!'],
      ['First practise blowing', 'Close your mouth. Hold a feather under your nose. Can you blow it away with your nose?', 'That is just the trick you need for blowing your nose. Blow through your mouth first, then through your nose. Now you can feel the difference.'],
      ['One side at a time', 'Take a tissue. Press one side shut and blow gently through the other. Then swap.', 'Don’t blow too hard. If you do, snot can shoot to your ears or into the holes behind your nose. Gently, two or three times, works better.'],
      ['Tidy up', 'Tap the snot away! Fold the tissue, bin it and wash your hands.', 'Is the snot thick or dried up? A few drops of salt water or a warm shower make it soft. Wipe the outside clean and rub on some cream if it is sore.']
    ],
    why: [
      ['May I sniff it up?', 'Now and then does no harm. But blowing gets rid of more.'],
      ['Can I use my sleeve?', 'Better not. The germs then ride along on your sleeve all day.'],
      ['Why is one side always blocked?', 'Your nose takes turns! One side rests and the other works. They swap every few hours.'],
      ['How do I use salt water?', 'A grown-up squirts it in while you hang over the basin. It feels funny, but it doesn’t hurt.']
    ],
    quiz: [
      ['How do you blow your nose?', ['One side at a time, gently', 'Both sides, very hard', 'With your mouth full'], 'So nothing shoots to your ears.'],
      ['What do you do with the tissue?', ['Put it in the bin', 'Give it to a friend', 'Keep it under your pillow'], 'It is full of germs.'],
      ['What makes hard snot soft?', ['Salt water or a warm shower', 'Glue', 'Cold wind'], 'Then it comes out easily.']
    ],
    adult: { tip: 'Practise as a game: blow a feather or a cotton ball across the table with the nose. Most children can do it from 3 or 4 years. Salt-water drops or spray are safe and may be used several times a day.', help: 'See the doctor if one nostril keeps giving smelly snot (something may be stuck in it), if the nose stays blocked for weeks, or if there is fever, pain in the face or earache as well.', src: ['Etos: Rinsing the nose (in Dutch)', 'https://www.etos.nl/advies/ziek/neus-spoelen'] }
  },
  {
    id: 'use-straw', group: 'habits', spot: null, short: 'Drinking with a straw',
    q: 'How do I drink with a straw?',
    steps: [
      ['A tube in your cup', 'A straw is a little tube. But how does the lemonade climb up?', 'Lemonade can’t climb by itself. You have to help it!'],
      ['Lips tight, cheeks in', 'Close your lips around the straw. Suck, and your cheeks go in.', 'Don’t bite the straw, or the road is shut. Put it on the front of your tongue, not deep in your mouth.'],
      ['The air pushes along', 'You suck the air out of the straw. Then the air outside pushes the drink up. Clever!', 'We live at the bottom of a sea of air. That air presses on the drink in your cup. If there is less air in the straw, up it goes. If there is a hole in the straw, it doesn’t work.'],
      ['Small sips', 'Tap the bubbles away! Suck, stop, swallow, breathe.', 'Only suck up as much as you can swallow. Sit still with a straw, because if you walk or trip it can poke in your mouth. And blowing bubbles is fun, but only if it is allowed at the table.']
    ],
    why: [
      ['It doesn’t work. What now?', 'Take a short, thick straw. Is there a hole in it, or are your lips open a bit?'],
      ['When is a straw handy?', 'If you have a sore mouth, a wobbly tooth, or a cup that spills quickly.'],
      ['Why are straws made of paper or metal now?', 'Plastic straws end up in the sea, where animals swallow them. One you can wash is best.'],
      ['Why do I burp from a straw?', 'You swallow some extra air with it.']
    ],
    quiz: [
      ['What do you do with your lips?', ['Close them round the straw', 'Leave them open', 'Paint them'], 'Otherwise you only suck in air.'],
      ['What pushes the drink up?', ['The air outside', 'A pump in the cup', 'The table'], 'It presses on the drink in your cup.'],
      ['How do you drink safely with a straw?', ['Sitting still', 'Running', 'Lying down'], 'Otherwise the straw can poke you.']
    ],
    adult: { tip: 'Hold your finger on the top of a full straw and lift it: the drink stays in. Then let go. Practise with a short straw and a thick drink such as yoghurt. Use metal straws only sitting at the table.', help: 'Talk to the doctor, dentist or a speech therapist if sucking doesn’t work after the age of about 3 to 4, if drink comes out of the nose, or if your child often chokes. Call your emergency number if a child is choking and can’t breathe.', src: ['NHS: How to stop a child from choking', 'https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/'] }
  },
  {
    id: 'eat-over-plate', group: 'habits', spot: null, short: 'Eating above my plate',
    q: 'Why do I have to eat above my plate?',
    steps: [
      ['Splat!', 'You look at the cat, and splat: your spaghetti is on the floor.', 'Eating is harder than you think. Your hands, eyes and mouth have to work together.'],
      ['The plate is a safety net', 'Bend a little over your plate. If something falls, it lands on your plate and not on your trousers.', 'Food always falls straight down. That is gravity. So the shorter the way from the plate to your mouth, the less you spill.'],
      ['Nose forward', 'Keep your nose above your plate while you take a bite. If you turn your head, the spoon misses your mouth!', 'There are two pipes in your throat: one for food and one for air. If you look round, talk or laugh with your mouth full, food can take the wrong pipe. Then you choke on it and cough.'],
      ['You can do it!', 'Tap the crumbs away! Chair close to the table, feet flat, small bites.', 'First chew and swallow, then look or tell your story. With your other hand you hold the plate. Then nothing can slide away.']
    ],
    why: [
      ['Why must my chair be close to the table?', 'Then your mouth is above the plate and the trip is short.'],
      ['What if I want to tell something?', 'Swallow your bite first. Then you turn your head and everyone understands you.'],
      ['Do grown-ups spill too?', 'Yes! Then they get a cloth, just like you.'],
      ['May I eat with my hands?', 'Some things, like bread or a chip. In many countries people eat with their hands very neatly.']
    ],
    quiz: [
      ['Why is your plate under your mouth?', ['It catches what falls', 'It is pretty', 'It keeps you warm'], 'It is a safety net.'],
      ['When do you turn your head?', ['When your mouth is empty', 'In the middle of a bite', 'All the time'], 'Then nothing takes the wrong pipe.'],
      ['How do you sit best?', ['Close by, feet flat', 'On one leg', 'Under the table'], 'Then your body is steady.']
    ],
    adult: { tip: 'Name what you want to see: “nose above your plate”, not “don’t spill”. A footrest and a table at elbow height make a big difference. Switch the TV off, and let your child wipe up as a normal part of eating.', help: 'Learn what to do when a child chokes. If they can’t cough or breathe: back blows, tummy thrusts from 1 year and your emergency number. See the doctor if your child often chokes on food or drink.', src: ['NHS: How to stop a child from choking', 'https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/'] }
  },
  {
    id: 'shower', group: 'clean', spot: null, short: 'Taking a shower',
    q: 'Why do I have to shower?',
    steps: [
      ['Do I have to?', 'You were playing so nicely. And now you have to take a shower!', 'After a day of playing there is sand, sweat, sunscreen and perhaps some jam on your skin.'],
      ['Your skin collects things', 'Every day your skin loses tiny bits of old skin. They mix with sweat and dirt.', 'You don’t notice, but thousands of bits come off every minute. Germs feed on them, and then you begin to smell.'],
      ['Water and a bit of soap', 'Water rinses off the sand. Soap takes the grease away. Rub it in and rinse it off.', 'You mostly need soap for your armpits, bottom and feet. Not all over every day, because your skin needs some of its own grease to stay soft.'],
      ['From top to toe', 'Tap the dirt away! Start with your face and finish with your feet.', 'Five to ten minutes is long enough, nice and lukewarm. Dry well between your toes, in your armpits and behind your ears. Then clean clothes on!']
    ],
    why: [
      ['Do I have to shower every day?', 'Not always. A few times a week is often enough for children. Do shower if you are dirty or sweaty, or after swimming.'],
      ['Why after swimming?', 'There is chlorine in the pool. It dries out your skin and makes it itch.'],
      ['Bath or shower?', 'Both are fine. A short shower uses less water.'],
      ['Why is hot water not good?', 'It takes the grease from your skin and it can burn you. Always feel with your hand first.']
    ],
    quiz: [
      ['What does soap take away?', ['Grease and dirt', 'Your freckles', 'Your colour'], 'Then the water rinses it all off.'],
      ['Where do you need soap most?', ['Armpits, bottom and feet', 'Your eyes', 'Your ears inside'], 'That is where you sweat most.'],
      ['What do you do first?', ['Feel if the water is warm enough', 'Jump under it', 'Eat something'], 'Water that is too hot burns.']
    ],
    adult: { tip: 'Make a fixed order on a picture card: face, neck, armpits, tummy, bottom, feet. Set the tap yourself for young children and stay near. Let them choose the song that decides how long it takes.', help: 'Hot water burned the skin? Cool at once with lukewarm running water for 10 to 20 minutes and call the doctor for blisters. See the doctor if the skin stays dry, red or itchy even with short showers.', src: ['American Academy of Dermatology: How often do children need a bath?', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/child-bathing'] }
  },
  {
    id: 'go-outside', group: 'strong', spot: null, short: 'Going outside',
    q: 'Why do I have to go outside?',
    steps: [
      ['But I’m cosy here!', 'You are nice and warm on the sofa. And then: “Go and play outside!” Why?', 'Your body was made for moving about in fresh air. Inside, the walls stop you. Outside you can run, climb, shout and get dirty.'],
      ['Your eyes love daylight', 'Outside is much more light than inside, and you can look far away. Your eyes need that.', 'Daylight makes your eye produce a stuff called dopamine. It helps your eye to keep its round shape. If you often look close by and hardly go out, your eye can grow too long. Then things far away get blurry.'],
      ['The sun makes a vitamin', 'Your skin uses sunlight to make vitamin D. That makes your bones strong.', 'In winter the sun is too low for that, so then you use up what you saved and what you eat. In summer a bit of sun is enough. Put on sunscreen when it is strong.'],
      ['What can you find outside?', 'Tap everything you find outside! Wind, birds, leaves and friends: there is always something new.', 'Playing outside makes you tired in a nice way, so you sleep better. And looking at green things and running about can make a grumpy head quiet.']
    ],
    why: [
      ['Do I have to go out when it rains?', 'You can! With boots and a coat you stay dry, and puddles are great for jumping. In a thunderstorm you do stay inside.'],
      ['Do I get a cold from being outside?', 'No. You get a cold from a virus. You catch it more easily inside, where people sit close together.'],
      ['How long should I be outside?', 'About two hours a day is good for your eyes. Walking to school and break time count too.'],
      ['Can I look at the sun?', 'No, never. The sun is so bright that it can damage your eyes, even with sunglasses on.']
    ],
    quiz: [
      ['What does your skin make from sunlight?', ['Vitamin D', 'Chocolate', 'Rain'], 'Vitamin D helps your bones to get strong.'],
      ['Why is outside good for your eyes?', ['There is lots of light and you look far away', 'There is no wind', 'Your eyes get a new colour'], 'Daylight and looking far away help your eyes to grow well.'],
      ['How do you get a cold?', ['From a virus', 'From playing outside', 'From jumping in puddles'], 'A virus jumps from one person to another.']
    ],
    adult: { tip: 'Make going out a fixed part of the day, such as straight after school. Aim for two hours in total: walking, break time and playing add up. Give a small mission: “find three yellow things”.', help: 'Talk to the doctor if your child gets out of breath much faster than other children, never wants to move or is always tired. Have the eyes tested if your child squints or can’t read the board. Protect the skin when the sun is strong, and ask at the child health clinic about vitamin D: children up to 4 need a daily supplement.', src: ['NOS: shortsightedness and playing outside (Dutch)', 'https://nos.nl/l/2540269'] }
  },
  {
    id: 'carrots', group: 'strong', spot: null, short: 'Eating carrots',
    q: 'Why do I have to eat carrots?',
    steps: [
      ['Crunch!', 'A carrot is orange, sweet and very crunchy. It sounds as if a rabbit lives in your mouth.', 'A carrot is a root. It grows under the ground and saves food for the plant. That is why it tastes a little sweet.'],
      ['The orange stuff', 'The orange in a carrot is called carotene. Your body turns it into vitamin A.', 'Your body makes only as much vitamin A as it needs from it. You keep the rest for later. Sweet potato, pumpkin, spinach and red pepper have this helper too.'],
      ['Helper for eyes, skin and guards', 'With vitamin A you can see when it gets dark. It also helps your skin and your guards.', 'At the back of your eye are tiny light catchers. They need vitamin A to work when there is little light. But you don’t get super eyes from eating extra carrots.'],
      ['Dig them up!', 'Tap the carrots to pull them out of the ground! Raw, cooked, grated or in soup: you choose.', 'Cooked carrot is softer and your body gets the orange stuff out more easily. Raw is nice and crunchy. A bit of oil or butter helps too. So switch around, and eat other vegetables as well.']
    ],
    why: [
      ['Will I turn orange from carrots?', 'If you eat a huge pile every day, your skin can get a bit yellow-orange. It isn’t dangerous and it goes away by itself.'],
      ['Do carrots give me eyes like a cat?', 'No. That is an old fairy tale. In the Second World War the English said their pilots saw so well because of carrots. Really they had radar!'],
      ['Do I have to peel a carrot?', 'No, washing it well is enough. The peel is fine to eat.'],
      ['Why don’t I like cooked carrot?', 'It is soft and tastes different from raw. Try both. Often you need to taste something ten times before you like it.']
    ],
    quiz: [
      ['What does your body make from the orange in carrots?', ['Vitamin A', 'Orange juice', 'Blood'], 'You need vitamin A for your eyes, skin and guards.'],
      ['Where does a carrot grow?', ['Under the ground', 'In a tree', 'In the sea'], 'A carrot is the root of a plant.'],
      ['Do you see like a cat if you eat lots of carrots?', ['No', 'Yes, straight away', 'Only on Mondays'], 'You need enough vitamin A, but extra doesn’t give you super eyes.']
    ],
    adult: { tip: 'Put raw carrot sticks on the table while you cook: hungry children taste more easily. Let your child wash, grate or stir. For children under 5, grate raw carrot or cut it into thin strips, because hard round pieces can cause choking.', help: 'Talk to the doctor if your child eats hardly any vegetables for a long time, is losing weight, or can suddenly see badly in the dark. If a child is choking and can’t breathe or cough, call the emergency number at once. Don’t give extra vitamin A pills without advice: too much of those is harmful.', src: ['NHS: Vitamin A', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-a/'] }
  },
  {
    id: 'no-touch-poo', group: 'habits', spot: null, short: 'Don’t touch pee and poo',
    q: 'Why can’t I touch pee and poo?',
    steps: [
      ['Hey, what is that?', 'There is something brown in the grass. You want to look at it, or poke it with your finger. Stop!', 'It is fine to be curious. Looking is allowed, touching isn’t. That goes for poo of dogs, cats, birds and people, and for poo in a nappy.'],
      ['Full of germs', 'Poo is what your body doesn’t need any more. There are lots and lots of germs in it.', 'Some of those germs help inside your bowels, but make you ill if they get into your mouth. Dog and cat poo can also have tiny worm eggs in it. They stay in the ground for a long time, even when you can’t see the poo any more.'],
      ['And pee?', 'Pee is water with waste in it. It has fewer germs than poo, but it isn’t clean.', 'Pee on the floor or the seat dries up, starts to smell and gets onto hands and clothes. And you can’t see whose it is, or whether that person is ill.'],
      ['What may you touch?', 'Tap everything that you may touch! Leave the poo and call a grown-up.', 'A grown-up picks it up with a bag or paper and cleans the spot. Did you touch it by accident? That can happen. Don’t put your hands in your mouth, and wash them with soap straight away.']
    ],
    why: [
      ['I touched it by accident. Is that bad?', 'No. Keep your hands away from your mouth and eyes, and wash them with soap for 20 seconds. Then it is all right.'],
      ['Why is a dog allowed to sniff at poo?', 'A dog’s nose reads poo and pee like a newspaper: who was here? But dogs can get worms from it too.'],
      ['What if I have an accident?', 'That happens to everybody. Tell a grown-up. They will help you to clean up and get changed. You don’t have to be ashamed.'],
      ['Why do farmers put poo on the field?', 'Plants grow well on manure. That is why you always wash vegetables before you eat them.']
    ],
    quiz: [
      ['You see dog poo. What do you do?', ['Walk around it and tell a grown-up', 'Poke it with your finger', 'Jump in it'], 'Looking is fine, touching isn’t.'],
      ['You touched poo by accident. What now?', ['Wash your hands with soap', 'Wipe them on your coat', 'Suck your thumb'], 'Soap makes the germs let go.'],
      ['What can be in cat poo?', ['Worm eggs', 'Sweets', 'Marbles'], 'That is why you wash your hands after playing in the sandpit.']
    ],
    adult: { tip: 'Stay calm and matter-of-fact: “You may look, but not touch. Come, we’ll wash your hands.” Shouting makes it more exciting. Cover the sandpit, scoop up dog poo right away and have pets wormed regularly.', help: 'Smearing poo sometimes happens with toddlers. Talk to the doctor or child health clinic if an older child does it, or keeps having accidents. Call the doctor if your child has diarrhoea with blood, a high temperature or hardly drinks.', src: ['NHS: Toxocariasis', 'https://www.nhs.uk/conditions/toxocariasis/'] }
  },
  {
    id: 'scratches', group: 'ouch', spot: null, short: 'Careful with scratches',
    q: 'Why do I have to be careful with scratches?',
    steps: [
      ['Scratch!', 'You crawl through the bushes and… scratch! A red stripe on your arm.', 'You can get scratches from twigs, thorns, a cat’s claw, a sharp edge or a long nail. Often you only notice it later, because you were playing so nicely.'],
      ['A little door in your skin', 'Your skin is a wall. A scratch is a small door in it, and germs like to go in.', 'Most scratches only go through the top layer. Your guards and your blood close the door quickly. But dirt can slip in before that, so cleaning is important.'],
      ['Hands off!', 'A scratch itches while it heals. If you pick at it, the door opens again.', 'There are germs under your nails. If you pick or scratch, they get in and the spot can get red, warm and thick. Then it takes longer and you may keep a mark.'],
      ['Rinse and cover', 'Tap the scratches to put a plaster on! First rinse them with water from the tap.', 'Rinse for one or two minutes, only with water. Pat it dry and put on a plaster if it still bleeds or rubs. And next time: long trousers in the bushes, and stroke the cat gently.']
    ],
    why: [
      ['How do I avoid scratches?', 'Wear long trousers and closed shoes in the woods. Look where you put your hands. Keep your nails short, for yourself and for others.'],
      ['Why did the cat scratch me?', 'A cat says “stop” with its claws. Is its tail swishing or are its ears flat? Then leave it alone.'],
      ['Do I have to stop playing wild?', 'No! A scratch now and then is part of playing. You learn from it what your body can do.'],
      ['Will the mark stay?', 'Mostly not. Small scratches are often gone after a week or so, if you leave them alone.']
    ],
    quiz: [
      ['What do you do first with a scratch?', ['Rinse it with water', 'Put sand on it', 'Pick at it'], 'Water washes the dirt and germs away.'],
      ['Why shouldn’t you pick at it?', ['The door opens again', 'It makes a noise', 'It changes colour'], 'Germs can get in and it takes longer.'],
      ['What helps against scratches in the woods?', ['Long trousers', 'Bare feet', 'A swimsuit'], 'Clothes are an extra layer over your skin.']
    ],
    adult: { tip: 'Rinse with lukewarm tap water for 1 to 2 minutes; soap or disinfectant in the wound isn’t needed. Praise your child for telling you. Practise together how you stroke a cat and when you leave it alone.', help: 'Call the doctor the same day for a bite by a person or an animal. Call as well if there is soil, street dirt or manure in the wound, if a scratch gets redder, thicker, warmer or has pus, or with a fever after a cat scratch. Call at once if the bleeding doesn’t stop or the edges of the wound gape.', src: ['NHS: Cuts and grazes', 'https://www.nhs.uk/conditions/cuts-and-grazes/'] }
  },
  {
    id: 'respect-old', group: 'me', spot: null, short: 'Respect for older people',
    q: 'Why should I be kind to older people?',
    steps: [
      ['Grandpa takes his time', 'You want to walk on quickly. But grandpa walks slowly and tells the same story again.', 'When you get older, your muscles are less strong and your joints are stiffer. Your ears and eyes work less well too. So everything takes a bit more time. That isn’t on purpose.'],
      ['A head full of stories', 'Older people were children too! They have seen, learned and made very many things.', 'They know what it was like without a phone or tablet. They can teach you a game, a song or a recipe. And they once looked after your mum or dad, and maybe after you.'],
      ['Respect goes both ways', 'Respect means: you matter to me. You listen, you wait your turn and you talk in a friendly way.', 'Older people should be kind to you too. You always decide about your own body: you don’t have to give a kiss or sit on a lap if you don’t want to. Waving or a high five is friendly too.'],
      ['What can you do?', 'Tap the hearts! Hold the door, give up your seat, ask a question or make a drawing.', 'Many older people live alone and sometimes miss company. If you visit or call, you make their day nicer. And yours too, because helping someone feels good.']
    ],
    why: [
      ['Why do I have to talk louder to granny?', 'Her ears catch less sound. Look at her and speak calmly and clearly. Shouting doesn’t help.'],
      ['Why does grandpa forget things?', 'Everybody forgets things. When you are old it happens more often. Some people get an illness of the brain. Then they need extra patience and kindness.'],
      ['Do I have to do everything an older person says?', 'No. If something feels wrong or strange, you may say no. And tell somebody you trust.'],
      ['When is somebody old?', 'It depends on who you ask! For a child of four, ten is old. Some people of eighty still swim and cycle.']
    ],
    quiz: [
      ['Grandma walks slowly. What do you do?', ['Walk along at her speed', 'Run away', 'Push her'], 'Then you are together, and that is the nicest.'],
      ['What is respect?', ['Showing that someone matters', 'Always being quiet', 'Giving presents'], 'You show it by listening, waiting and being friendly.'],
      ['Do you have to give a kiss if you don’t want to?', ['No, a wave is fine too', 'Yes, always', 'Only on birthdays'], 'You decide about your own body.']
    ],
    adult: { tip: 'Children copy what you do: let them hear how you talk to and about older people. Think up a list of questions for grandma or grandpa together, such as “What did you play when you were six?”. Respect a “no” to kissing and offer something else.', help: 'Is your child afraid of an older person, or do they suddenly not want to visit someone? Ask about it calmly and take the answer seriously. If a grandparent’s memory or behaviour changes suddenly, have that person’s doctor look at it, and explain it to your child honestly.', src: ['WHO: Ageism', 'https://www.who.int/news-room/q-a-detail/ageing-ageism'] }
  },
  {
    id: 'no-running-sharp', group: 'habits', spot: null, short: 'Don’t run with sharp things',
    q: 'Why can’t I run with something sharp?',
    steps: [
      ['Look what I made!', 'You have scissors in your hand and want to show your drawing, quickly! Stop. First put the scissors down.', 'Scissors, a knife, a pencil, a stick, a skewer or a fork: they are all fine as long as you sit still. Walking and running are a different story.'],
      ['If you trip, your hands go first', 'Running, you can trip over a toy. Then your hands shoot forward, with the sharp thing in them.', 'When you fall, your body wants to catch you with your hands. That goes by itself, faster than you can think. You have no time left to throw the scissors away.'],
      ['Your eyes and tummy are soft', 'A sharp point can go into your skin, your eye or your mouth. That hurts a lot.', 'Your bones protect a lot, but not everything. An eye is soft and hard to repair. That goes for things in your mouth too: don’t walk around with a toothbrush, a lolly or a straw in your mouth.'],
      ['This is how you do it', 'Tap the sharp things to put them safely in the box! Then you can run as much as you like.', 'Do you have to carry scissors? Close them, hold the closed blades in your fist, point them down and walk calmly. Give them to someone with the handles first.']
    ],
    why: [
      ['May I use scissors at all?', 'Yes! Sit at the table and cut away from yourself. Ask a grown-up for help with sharp scissors and knives.'],
      ['May I play with sticks?', 'Yes, but not while running, and never near anyone’s face. Hold the point down.'],
      ['What if I see someone running with scissors?', 'Call out calmly: “Stop, walk!” And tell a grown-up. That isn’t telling tales, that is helping.'],
      ['What if I find a broken glass?', 'Don’t touch it. Stay where you are, and call a grown-up. There can be tiny splinters on the floor.']
    ],
    quiz: [
      ['You want to walk with scissors. How do you hold them?', ['Closed, with the point down', 'Open, above your head', 'In your mouth'], 'Then the point can’t hurt anyone.'],
      ['What happens to your hands if you trip?', ['They shoot forward', 'They go into your pockets', 'They wave'], 'That is why nothing sharp should be in them.'],
      ['How do you give scissors to someone?', ['Handles first', 'Points first', 'You throw them'], 'Then the other person takes hold of the safe side.']
    ],
    adult: { tip: 'Keep the rule short: “Sharp? Then sit or walk.” Practise carrying and passing scissors together. Keep knives, skewers and razors out of reach, and let your child eat and brush teeth sitting or standing still.', help: 'Call the emergency number if something is stuck in the eye, neck, chest or belly, or if the bleeding doesn’t stop. Don’t pull it out: leave it in place and keep your child calm. Call the doctor at once for any injury to the eye, or if your child fell with something in the mouth.', src: ['KidsHealth: Preventing cuts', 'https://www.nemours.org/kidshealth/parents/articles/safety-cuts.html'] }
  },
  {
    id: 'bath-often', group: 'clean', spot: null, short: 'Bathing regularly',
    q: 'Why do I have to have a bath so often?',
    steps: [
      ['Again?', 'You only just had a bath! And now again. Is that really needed?', 'Your skin gets a little dirtier every day. You don’t notice, because it goes very slowly and your nose gets used to your own smell.'],
      ['Your skin starts again each time', 'After a bath you are clean. Then sweat, old skin and dirt come back, bit by bit.', 'If you wait very long, there is more and more food for the germs on your skin. Then you smell, and folds such as your armpits, groin and toes can get red and itchy.'],
      ['How often is regularly?', 'About once or twice a week in the bath or shower is enough for most children. Your face, hands and bottom need a wash every day.', 'After sport, mud, swimming or a hot day you add one. Older children who start to sweat more need to wash more often. Every day is allowed too, if you keep it short.'],
      ['Not too much either', 'Tap the ducks to see your bath week! Short, lukewarm and with a little soap.', 'Your skin makes its own grease. That is a kind of raincoat. If you soak in hot water for a long time with lots of foam, the raincoat washes off. Then your skin gets dry and itches.']
    ],
    why: [
      ['What if I never had a bath?', 'Then you would smell more and more, and your skin could get itchy and sore. Your friends wouldn’t like to sit next to you!'],
      ['Why does washing have to be every day for some parts?', 'Your hands touch everything, your face gets food on it, and your bottom has a bit of poo and pee. A flannel is enough.'],
      ['Can I bathe with my brother or sister?', 'Of course, if you both like it. Then you use less water too.'],
      ['Why does a grown-up have to stay near?', 'Even in a little water something can go wrong if you slip. That is why a grown-up stays with small children.']
    ],
    quiz: [
      ['How often is enough for most children?', ['Once or twice a week', 'Once a year', 'Ten times a day'], 'And more after sport, mud or swimming.'],
      ['What do you wash every day?', ['Face, hands and bottom', 'Only your knees', 'Nothing'], 'Those get dirty the fastest.'],
      ['Why not in a hot bath for hours?', ['Your skin gets dry', 'The duck gets tired', 'You turn blue'], 'Your skin loses its grease, its own raincoat.']
    ],
    adult: { tip: 'Choose fixed bath days and put them on the calendar, for example Wednesday and Sunday. Then you don’t need to argue about it. A bath before bed is also a quiet end to the day. Always stay with young children in the bath, even for a moment.', help: 'Does your child have eczema or very dry skin? Ask the doctor how often to bathe and which cream to use. See the doctor for red, broken or weeping skin in folds. Is your child suddenly afraid of water or of being undressed? Talk about it calmly and ask for help if you are worried.', src: ['American Academy of Dermatology: How often do children need a bath?', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/child-bathing'] }
  },
  {
    id: 'dont-look-sun', group: 'habits', spot: null, short: 'Don’t look at the sun',
    q: 'Why can’t I look at the sun?',
    steps: [
      ['It’s so bright!', 'The sun is shining. You want to see what it looks like. But don’t look straight at it!', 'The sun is very far away and still so bright that it lights up the whole earth. Your eyes squeeze shut by themselves. That is a warning: too much light!'],
      ['Your eye is like a magnifying glass', 'At the front of your eye is a lens. It gathers all the light into one small spot at the back.', 'At the back of your eye lies a thin layer that catches the light. With normal light that is exactly right. But all that sunlight on one spot is far too much. The spot gets damaged.'],
      ['You don’t feel it', 'The back of your eye can’t feel pain. So you don’t notice that something is going wrong.', 'Only later, sometimes after hours, you see it: a dark or blurry spot in the middle, just where you want to look. Often it gets better, but that can take months. Sometimes the spot stays for ever.'],
      ['How do you enjoy the sun safely?', 'Tap everything that is safe to look at! The sun itself is not one of them.', 'Turn your back to the sun, sit in the shade and wear a cap or sunglasses. Sunglasses help against bright light around you, but not enough to look at the sun.']
    ],
    why: [
      ['What if I looked by accident?', 'A tiny glance usually does no harm. You look away by yourself. Just don’t do it on purpose.'],
      ['Can I look if I have sunglasses on?', 'No. Even with sunglasses too much light gets in.'],
      ['What about when the moon slides in front of the sun?', 'That is a solar eclipse. You can only watch it with special eclipse glasses that are whole, together with a grown-up.'],
      ['Can I look through binoculars or a telescope?', 'Never at the sun! They make the light much stronger still, and your eye is damaged at once.']
    ],
    quiz: [
      ['Why can’t you look at the sun?', ['It can damage the back of your eye', 'The sun is shy', 'You get cold from it'], 'The lens gathers all that light on one small spot.'],
      ['Do you feel it straight away if your eye is damaged?', ['No', 'Yes, it tickles', 'Yes, it beeps'], 'The back of your eye can’t feel pain.'],
      ['What do you wear outside when the sun is bright?', ['A cap or sunglasses', 'A blindfold', 'A telescope'], 'And you still never look straight at the sun.']
    ],
    adult: { tip: 'Give an alternative: let your child draw the sun, look at shadows or make a pinhole picture of the sun on paper. For a solar eclipse, use only undamaged eclipse glasses meant for it and stay with your child the whole time.', help: 'Call the doctor or optician the same day if, after looking at the sun, your child sees a spot, sees blurry or wavy, or has painful eyes. Be careful with laser pointers as well: they can damage the eye within a few seconds.', src: ['Cleveland Clinic: Solar retinopathy', 'https://my.clevelandclinic.org/health/diseases/solar-retinopathy'] }
  },
  {
    id: 'mold', group: 'clean', spot: null, short: 'Why mold is bad',
    q: 'Why is mold bad?',
    steps: [
      ['What are those black spots?', 'There are black or green spots on the wall in the bathroom. That is mold.', 'Mold is a living thing, just like a mushroom, only much smaller. It isn’t a plant and it isn’t an animal. It loves wet places, such as a bathroom, a cold wall or a damp corner behind a cupboard.'],
      ['Mold sends out tiny specks', 'The spots let go of tiny specks. They float through the air and you can’t see them.', 'We call those specks spores. When a spore lands in a wet spot, new mold grows there. That is how one small spot becomes a big one.'],
      ['Your nose and lungs don’t like it', 'If you breathe in a lot of it, you may sneeze and cough. Your eyes can get red and itchy.', 'Children who have asthma, eczema or an allergy often notice it most. They can get short of breath from it. Not everyone gets ill from mold, but nobody needs it in their bedroom.'],
      ['No water, no mold', 'Tap the drops to dry them! Mold can’t grow where it is dry.', 'After a shower you wipe the wall dry and let the damp air out. Do you see a spot? Don’t touch it, but show it to a grown-up. They can clean it away.']
    ],
    why: [
      ['Is all mold bad?', 'No! Some cheeses are made with a special mold, and a well-known medicine was first found in mold. The mold on your wall is no use to you.'],
      ['Can I eat bread with a mold spot on it?', 'No. Throw the bread away. You see the spot, but thin threads of mold can run through the rest.'],
      ['Why does mold come in the bathroom?', 'Because it is warm and wet there. After a shower there is water on the walls and in the air.'],
      ['Can I scrub the mold away myself?', 'No, that is a job for a grown-up. You breathe in the specks when you scrub, and the cleaning stuff isn’t for children.']
    ],
    quiz: [
      ['What does mold need to grow?', ['Water', 'Toys', 'Music'], 'That is why it grows in wet places.'],
      ['What do you do if you see mold?', ['Tell a grown-up', 'Stroke it', 'Draw on it'], 'They can clean it away and find out where the water comes from.'],
      ['What can you get from a lot of mold in your room?', ['A cough and a runny nose', 'Longer hair', 'Blue feet'], 'The specks irritate your nose and your lungs.']
    ],
    adult: { tip: 'Remove small spots straight away, even a few specks: on hard surfaces use washing soda in warm water or an approved mold remover, with the window open. Someone with weak lungs should not do it. Then find the cause: shower for 5 minutes at most, wipe the wall dry, air the room and keep it heated a little. Never mix cleaning products.', help: 'See the doctor if your child keeps coughing, wheezes or gets short of breath, or if it gets better as soon as you are away from home. Does the mold keep coming back? Tell the landlord or have a leak looked for. In the Netherlands you can ask the GGD for advice.', src: ['NHS: Can damp and mould affect my health?', 'https://www.nhs.uk/CHQ/Pages/Can-damp-and-mould-affect-my-health.aspx'] }
  },
  {
    id: 'ventilation', group: 'habits', spot: null, short: 'Why fresh air inside is needed',
    q: 'Why does the window have to be open?',
    steps: [
      ['Brr, why is the window open?', 'It’s cold outside, and still the window is open a little. Why?', 'Air in a house gets used up a bit, just like bath water. You can’t see it, but the air in a closed room gets staler and staler. Letting in fresh air is called ventilating.'],
      ['Everything goes into the air', 'Breathing, showering, cooking and playing: it all makes the air damp and dirty.', 'From cooking come steam and tiny bits of smoke. From a shower comes damp. And when someone coughs, germs float through the room. If everything stays shut, it all piles up.'],
      ['Old air out, fresh air in', 'Through the gap the old air goes out and the fresh air comes in. The house breathes!', 'Just like you: breathe in, breathe out. With fresh air there is less damp, so less mold. The smells go away, and there are fewer germs in the air.'],
      ['Let the house breathe', 'Tap the windows to open them! A little gap is already enough.', 'A small gap or a vent can stay open all day and all night. After a shower, after cooking or after a party you open the windows wide for 10 to 15 minutes.']
    ],
    why: [
      ['Won’t it get cold then?', 'A small gap only makes it a little cooler. If you open it wide, do it for a short time. The walls and the furniture stay warm, so the room soon warms up again.'],
      ['Does a fan do the same?', 'No. A fan only stirs the same air round and round. You need air from outside.'],
      ['Do we have to do it in winter too?', 'Yes, especially then! In winter we are inside a lot, with everything shut.'],
      ['Can I open the window myself?', 'Ask a grown-up. Never climb on a window sill or a chair by the window, because you could fall out.']
    ],
    quiz: [
      ['What does ventilating mean?', ['Letting in fresh air', 'Turning on the light', 'Closing the curtains'], 'Old air goes out, fresh air comes in.'],
      ['When do you open the windows wide?', ['After a shower or cooking', 'Never', 'Only on your birthday'], 'Then there is a lot of damp in the air.'],
      ['What do you get if everything always stays shut?', ['Damp, stale air', 'Snow in the room', 'More toys'], 'And mold loves damp.']
    ],
    adult: { tip: 'Keep vents or a small window open day and night, and leave a mechanical system switched on. Air rooms for 10 to 15 minutes after showering, cooking or a visit. Clean the vents now and then. Put a lock or limiter on windows that a child can reach, and keep chairs and beds away from them.', help: 'See the doctor if your child often has a tight chest or a cough at home. Is the house always damp, even though you ventilate? Then there may be a leak or a broken fan: have it checked or tell the landlord.', src: ['RIVM: Ventilation (in Dutch)', 'https://www.rivm.nl/hygiene/ventilatie'] }
  },
  {
    id: 'co2', group: 'body', spot: null, short: 'Too much CO2 inside',
    q: 'Why is too much CO2 inside not good?',
    steps: [
      ['You breathe out CO2', 'In goes fresh air. Out comes air with CO2 in it. You do that all day long!', 'CO2 is a gas. You can’t see it and you can’t smell it. Your body makes it when it uses food to move, grow and think. Breathing it out is quite normal. The bubbles in fizzy drinks are CO2 too!'],
      ['A full room fills up', 'Lots of children in a closed classroom? Then there is more and more CO2 in the air.', 'Outside there is only a tiny bit of CO2. In a closed room it can become several times as much. It also means that you are breathing air that others have just breathed out.'],
      ['Yawn… stale air', 'In a stuffy room you may get sleepy or get a headache. Thinking gets harder too.', 'That isn’t only because of the CO2. Along with it come damp, smells and germs. CO2 is like a messenger: lots of CO2 means that it is time for fresh air.'],
      ['Let it out!', 'Tap the CO2 bubbles to send them out of the window! Then there is room for fresh air.', 'Some classrooms have a CO2 meter with a light. Green is good. Orange means: open the window a bit more. Red means: fresh air, now! A plant is lovely, but it can’t do this job.']
    ],
    why: [
      ['Is CO2 poisonous?', 'Not in the amounts you normally have at home or at school. Only a very, very large amount is dangerous. The air is mostly just stale.'],
      ['Why do plants like CO2?', 'Plants use CO2, water and sunlight to make their own food. They give back oxygen. But a few plants are far too small to refresh a whole room.'],
      ['Do I have to hold my breath then?', 'No, never! Breathing out is healthy. We just open a window.'],
      ['What does CO2 have to do with the weather?', 'There is CO2 from cars and factories outside too. It is like a blanket around the earth and makes it warmer. That is a different story from the air in your room.']
    ],
    quiz: [
      ['Where does the CO2 in a classroom come from?', ['From children breathing out', 'From the pencils', 'From the board'], 'Everyone breathes out CO2, all day long.'],
      ['What do you do if the CO2 meter is red?', ['Get fresh air in', 'Turn on the TV', 'Close the door'], 'Then the used air can go out.'],
      ['How can you feel that the air is stale?', ['You get sleepy or get a headache', 'You get taller', 'Your shoes come undone'], 'Then it’s time for a window or a walk outside.']
    ],
    adult: { tip: 'Below about 1200 ppm on a CO2 meter means there is enough ventilation; outside it is about 400 to 450. Hang the meter on a wall, away from windows and people’s breath. Leave a vent open in the bedroom at night. See the meter as a reminder to ventilate and not as an alarm for danger.', help: 'Don’t confuse CO2 with CO (carbon monoxide). CO comes from a faulty boiler, stove or barbecue indoors and is deadly, and a CO2 meter does not warn you about it. Hang up a CO alarm. Do several people at home get a headache, feel sick or drowsy? Go outside straight away and call the emergency number (112).', src: ['Health Canada: Carbon dioxide indoors', 'https://www.canada.ca/en/health-canada/services/publications/healthy-living/residential-indoor-air-quality-guidelines-carbon-dioxide.html'] }
  },
  {
    id: 'toilet-lid', group: 'clean', spot: null, short: 'Lid down when you flush',
    q: 'Why do I have to close the lid when I flush?',
    steps: [
      ['Wait, don’t flush yet!', 'You are done on the toilet. First the lid down, then flush.', 'The water shoots into the toilet with a lot of force. That is needed to take the poo along. But that water also splashes, and higher than you think.'],
      ['A fountain you can’t see', 'When you flush, tiny drops fly up. There can be germs from poo in them.', 'Most drops are so small that you can’t see them. The big ones fall down close by, on the seat and the floor. The small ones float around for a while.'],
      ['The lid is a roof', 'With the lid down, a lot of splashes and bacteria stay inside. Your toothbrush likes that too!', 'The lid doesn’t close completely. There is a gap under it, and very tiny viruses can still slip out. So the lid helps, but it isn’t enough on its own. That’s why washing your hands is still the most important thing.'],
      ['Lid down, flush, wash', 'Tap the toilets to close the lids! Then flush, and wash your hands with soap.', 'Always in the same order: wipe, lid down, flush, wash hands. That way you never forget a step. Is there still something in the toilet? Wait a moment and flush again.']
    ],
    why: [
      ['What if there is no lid, like at school?', 'Then just flush and step back. Wash your hands well with soap. That helps the most.'],
      ['Do I have to if I only had a wee?', 'Yes, make it a habit. There are still germs in the toilet bowl from last time.'],
      ['Can I get ill from the drops?', 'The chance is small. It matters more if someone at home has a tummy bug, because then there are lots of viruses in the toilet.'],
      ['Why else is a closed lid handy?', 'Nothing can fall in: no toys, no phone and no toothbrush. And it looks tidier!']
    ],
    quiz: [
      ['What do you do first?', ['Close the lid', 'Flush', 'Run away'], 'Then many of the splashes stay inside.'],
      ['What flies up when you flush?', ['Tiny drops', 'Butterflies', 'Soap bubbles'], 'You can’t see most of them.'],
      ['What is still the most important after the toilet?', ['Washing your hands with soap', 'Singing', 'Closing your eyes'], 'The lid helps, but it doesn’t stop everything.']
    ],
    adult: { tip: 'Put a drawing of the four steps next to the toilet: wipe, lid, flush, wash. Lower the lid gently and watch out for little fingers. Research shows that a closed lid holds back mainly larger drops and bacteria and hardly any viruses, so regular cleaning with a brush counts for more. Keep toothbrushes away from the toilet.', help: 'Does someone have a tummy bug? Clean the seat, lid, flush and door handle every day and give that person their own towel. Call the doctor if your child is drowsy, hardly drinks or wees, or has blood in the poo.', src: ['University of Arizona: Why closing the lid is not enough', 'https://cales.arizona.edu/news/preventing-viral-spread-restroom-and-why-closing-lid-not-enough'] }
  }
  ]
};

/* Small labels inside the drawings, and the names used for hotspots. */
window.LANGS.en.labels = {
  nail: 'nail', dirt: 'dirt', soap: 'soap', oil: 'oil on your skin', hole: 'hole', enamel: 'enamel', drum: 'eardrum', wax: 'wax',
  guard: 'guard', virus: 'virus', snot: 'snot', brain: 'brain', stomach: 'stomach', louse: 'louse', nit: 'egg (nit)', blood: 'blood',
  helpers: 'helpers', scab: 'scab', newskin: 'new skin', leak: 'leak', lungs: 'lungs', muscle: 'breathing muscle', door: 'little door',
  tinymuscle: 'tiny muscle', hair: 'hair', fibre: 'fibre', cream: 'sunscreen', practice: 'practice germ', pore: 'pore', gut: 'small intestine',
  day1: 'today', day3: 'day 2', day7: 'a week', day12: '2 weeks', eyes: 'eyes', skinl: 'guards', bloodl: 'blood',
  pollen: 'pollen', tube: 'tiny tube', room: 'little room', straw: 'straw', blister: 'blister', bone: 'bone', newbone: 'new bone', tear: 'tear-maker', drain: 'drain',
  heart: 'heart', valve: 'little door', full: 'full', empty: 'empty', big: 'big tooth', baby: 'baby tooth', bladder: 'bladder', kidney: 'kidney', lens: 'lens', picture: 'picture', back: 'back', grr: 'Grrr!',
  acid: 'acid', adrenaline: 'adrenaline', air: 'air', alarm: 'alarm', balance: 'balance meter', band: 'band', brake: 'brake', cord: 'cord', deadskin: 'old skin',
  deep: 'deep!', feelers: 'feelers', freckle: 'freckle', gas: 'gas', gland: 'the boss', growzone: 'growing zone', hairpipe: 'little pipe', lips: 'lips', muscles: 'muscle',
  nerve: 'nerve', paint: 'paint pot', paintmakers: 'paint makers', poison: 'poison', sheet: 'thin sheet', skull: 'skull', tears: 'tear', tearwater: 'tear', thinker: 'thinker',
  trapdoor: 'little door', voicebox: 'voice box', wind: 'wind', bowel: 'bowels', carotene: 'carotene', bricks: 'skin wall', skin: 'skin'
};
window.LANGS.en.labels.hic = 'Hic!';

/* Buttons, headings and messages. */
window.LANGS.en.ui = {
  parts: { hair: 'hair', eyes: 'eyes', ear: 'ear', mouth: 'mouth', shoulder: 'shoulder', upperarm: 'upper arm', hand: 'hand', shin: 'shin', forehead: 'head', nails: 'nails', nose: 'nose', arm: 'arm', armpit: 'armpit', heart: 'heart', tummy: 'tummy', knee: 'knee' },
  name: 'But why?', lead: 'Tap a spot on the body and find out how it works.', me: 'Who are you?', boy: 'Boy', girl: 'Girl', skin: 'Skin', hair: 'Hair', shirt: 'Shirt',
  level: 'How much explaining?', young: 'Ages 4 to 6', old: 'Ages 7 to 10', search: 'What do you want to know?', hint: 'For example: snot, scab, farts', none: 'I don’t know that one yet. Ask a grown-up or the doctor together.', all: 'All the questions',
  back: 'All questions', next: 'Next', prev: 'Back', read: 'Read aloud', stop: 'Stop', step: 'Picture', of: 'of', whys: 'Yes, but why?', quiz: 'Do you remember?', good: 'Well done!', almost: 'Almost! Try again.', done: 'Clever! You earned a star.', doneAll: 'You earned every star!',
  adult: 'For grown-ups', tip: 'How to explain it', help: 'When to get help', src: 'Source', tapleft: 'Tap them all! Left:', tapdone: 'That’s all of them. Great work!', tapname: 'Tap here', jump: 'Jump to a subject', again: 'Again', more: 'Next question', stars: 'stars',
  note: 'This app explains things, but it is not a doctor. Worried? Call your doctor, or your emergency number if it is life-threatening.', lang: 'Language', move: 'Movement', pause: 'Hold still', play: 'Let it move', q: 'Question', colour: 'colour', remember: 'Your stars and your character are kept on this device only.'
};
