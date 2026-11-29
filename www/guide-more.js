/* More poses and prompts, merged into GUIDE. Pose: [name, how to set it up, what to say, lens, Pinterest search]. */
(function(){
var M = {
 wedding: {
  q: {
   'The forehead rest': 'wedding couple foreheads touching eyes closed portrait',
   'Look back over the shoulder': 'bride leading groom by hand looking back',
   'Veil or jacket shelter': 'wedding couple under veil photo',
   'The slow spin': 'bride twirl groom wedding photo',
   'Wide and small': 'wedding couple small in landscape epic wide',
   'The cheer': 'wedding party cheering photo',
   'The walk': 'wedding party walking towards camera',
   'Couple and their people': 'wedding party huddle around couple',
   'First look': 'wedding first look tap on shoulder',
   'Reading letters': 'bride groom reading letters back to back',
   'Ring close-up': 'wedding rings on bouquet macro'
  },
  poses: [
   ['Couple portraits', [
    ['Hold and whisper', 'Close embrace. One whispers in the other’s ear, both faces towards you.', 'Whisper the worst joke you know.', '85mm', 'wedding couple whisper laugh candid'],
    ['Walk away, look back', 'Couple walks away holding hands. One looks back over their shoulder at you.', '', '35mm', 'wedding couple walking away looking back'],
    ['Cheek kiss, eyes to camera', 'One kisses the other’s cheek, and the other smiles straight at you.', '', '85mm', 'groom kissing bride cheek she smiles at camera'],
    ['Framed in a doorway', 'Couple in an arch, doorway or castle window, with the frame around them.', '', '35mm', 'wedding couple framed doorway arch'],
    ['Silhouette', 'Couple against a bright sky at sunset. Expose for the sky.', 'Lean in for a kiss, slowly, and stop just before.', '85mm', 'wedding couple silhouette sunset'],
    ['Dress in the wind', 'The dress or veil caught by the breeze on a hill or the shore.', '', '35mm', 'bride veil blowing wind coast wedding']
   ]],
   ['Bride', [
    ['Bouquet low', 'Standing side-on, bouquet held low at hip height, looking down at it.', 'Smell the flowers and think about who’s waiting for you.', '85mm', 'bridal portrait bouquet low looking down'],
    ['Over the shoulder', 'Back to you, turning her head over her shoulder.', '', '85mm', 'bride over the shoulder portrait'],
    ['Window light', 'By a big window, side-on, looking out.', '', '35mm', 'bride window light portrait getting ready'],
    ['Dress detail', 'The back of the dress, buttons or lace.', '', '105mm macro', 'wedding dress back buttons detail']
   ]],
   ['Groom', [
    ['Cufflinks', 'Adjusting cufflinks or jacket button, eyes down.', '', '85mm', 'groom adjusting cufflinks'],
    ['Hands in pockets', 'Leaning on a wall, one hand in a pocket, looking off.', 'Think about the first time you saw her.', '85mm', 'groom portrait leaning wall'],
    ['Groom and his people', 'Groomsmen in a loose V, the groom slightly forward.', 'Tell the groom one thing you’ll never let him forget.', '35mm', 'groomsmen V formation photo']
   ]],
   ['Getting ready', [
    ['Last touches', 'Someone close fastening the dress or tie, the face in focus.', '', '35mm', 'mother helping bride with dress buttons'],
    ['The mirror', 'Reflection in a mirror while they get ready.', '', '35mm', 'bride getting ready mirror reflection'],
    ['Details flat lay', 'Invitation, rings, shoes and perfume laid out on a plain surface.', '', '35mm', 'wedding details flat lay invitation rings']
   ]]
  ],
  prompts: [
   ['Family groups', ['Can I have the bride’s family, starting with Mum and Dad?', 'Squeeze in like you actually like each other!', 'Everyone look at me, not the phones behind me.', 'Grandparents front and centre, please.']],
   ['Getting ready', ['Tell me one thing that’s gone wrong today already.', 'Read the card from your partner now.', 'Mum, help with that last button.']]
  ]
 },
 couples: {
  q: {
   'Nose to nose': 'couple nose to nose eyes closed photo',
   'Back hug': 'couple back hug chin on shoulder',
   'Cosy in a coat': 'couple wrapped in blanket together winter photo',
   'The dip': 'couple dip kiss photo',
   'Hand in hand': 'couple walking hand in hand towards camera',
   'The pull': 'couple pulling by hand running',
   'Piggyback': 'couple piggyback photo shoot',
   'Leaning in': 'couple sitting head on shoulder',
   'Between the knees': 'couple sitting between legs hug photo',
   'Looking out': 'couple sitting looking at view from behind',
   'Heads together': 'couple lying heads together from above',
   'Propped up': 'couple lying on stomach photo shoot'
  },
  poses: [
   ['Standing', [
    ['Hand on the jaw', 'One cups the other’s face, thumbs on the cheek, faces close.', 'Look at their lips, then their eyes, then laugh.', '85mm', 'couple hand on face intimate portrait'],
    ['Forehead kiss', 'One kisses the other’s forehead, and the other closes their eyes and smiles.', '', '85mm', 'couple forehead kiss photo'],
    ['Sway', 'Holding each other loosely and swaying, like a slow dance.', 'Hum your first dance song.', '35mm', 'couple slow dancing outside']
   ]],
   ['Walking', [
    ['Bump and walk', 'Walking side by side, bumping hips.', 'Try to knock each other off the path.', '35mm', 'couple walking bumping laughing'],
    ['Lead the way', 'One leads, arm outstretched behind, and the other follows.', '', '35mm', 'follow me to couple photo'],
    ['Coat swap', 'One drapes their coat over the other while walking.', '', '85mm', 'couple coat over shoulders walking']
   ]],
   ['Sitting', [
    ['Lap sit', 'One sits on the other’s lap on a bench or wall, arms around the neck.', 'Tell them what you’d cook them tonight.', '35mm', 'couple lap sit bench photo'],
    ['Sitting back to back', 'Back to back on the ground, heads leaning together.', '', '35mm', 'couple back to back sitting'],
    ['Feet in the water', 'Sitting on the edge of a jetty or rocks, feet dangling.', '', '20mm', 'couple sitting on dock feet in water']
   ]],
   ['Lying down', [
    ['Hair spread', 'One lies back, hair spread on the blanket. The other leans over them.', '', '35mm', 'couple lying on blanket from above hair']
   ]],
   ['Playful', [
    ['Spin out', 'Holding one hand, one spins out to arm’s length, then back in.', '', '35mm', 'couple spinning dance outdoor'],
    ['Lift', 'One lifts the other off the ground in a hug.', 'Pick them up like you’ve not seen them in a year.', '35mm', 'couple lift hug off ground'],
    ['Run at the camera', 'Holding hands and running towards you.', 'Race me, the loser buys dinner.', '35mm', 'couple running towards camera holding hands'],
    ['Splash', 'At the shore, kicking water at each other.', '', '85mm', 'couple splashing in sea photo']
   ]]
  ],
  prompts: [
   ['Silly', ['Give them your best “model face”, then your real face.', 'Pretend you’re in a perfume advert.', 'Do your worst impression of each other.', 'Steal a kiss, then pretend nothing happened.']],
   ['Memories', ['What did you think of them on your first date?', 'Tell them the moment you knew.', 'What’s the most “them” thing they do?']]
  ]
 },
 family: {
  q: {
   'The squeeze': 'family sitting on blanket close together photo',
   'The walk': 'family walking holding hands towards camera',
   'Tickle heap': 'family lying on grass tickle photo',
   'The airplane': 'dad lifting child airplane photo',
   'Ring-a-roses': 'family holding hands circle spinning',
   'Race to the camera': 'kids running towards camera family session',
   'Parents’ moment': 'parents forehead to forehead family session',
   'Watching them play': 'parents watching kids play background',
   'Up close': 'child portrait eye level outdoor',
   'Whisper secret': 'child whispering secret in ear photo',
   'Tiny details': 'baby hand in parent hand detail'
  },
  poses: [
   ['Siblings', [
    ['Big hug', 'Siblings squeeze each other tight, cheeks together.', 'Squeeze your brother until he squeaks!', '85mm', 'siblings hugging tight photo'],
    ['Holding hands walk', 'Siblings walking away hand in hand down a path, then turning back.', '', '35mm', 'siblings walking holding hands field'],
    ['Whisper', 'Older one whispers a secret into the younger one’s ear.', 'Whisper what you’re having for tea.', '85mm', 'siblings whispering secret photo'],
    ['Piggyback', 'Older sibling gives the younger one a piggyback.', '', '35mm', 'older sibling piggyback younger']
   ]],
   ['Individual', [
    ['Peekaboo', 'Child peeks round a tree or a parent’s leg.', 'Where did you go?!', '85mm', 'child peeking behind tree photo'],
    ['Flower crown or treasure', 'Child holding a flower, shell or stick they found.', 'Show me the best thing you’ve found.', '85mm', 'child holding flower portrait outdoors'],
    ['Big jump', 'Child jumps off a log or step.', 'How high can you jump?', '35mm', 'child jumping off log photo']
   ]],
   ['Motherhood', [
    ['Nose kiss', 'Mum and child nose to nose, eyes closed.', 'Give Mummy an Eskimo kiss.', '85mm', 'mother child nose to nose photo'],
    ['Up in the air', 'Mum lifts the child high above her, smiling up.', '', '35mm', 'mom lifting child up in air'],
    ['Cuddle on the hip', 'Child on Mum’s hip, head on her shoulder.', '', '85mm', 'mother holding child on hip cuddle']
   ]],
   ['Fatherhood', [
    ['Shoulders', 'Child on Dad’s shoulders, Dad holding their hands.', '', '35mm', 'child on dad shoulders walking'],
    ['Upside down', 'Dad dangles the child gently upside down.', '', '35mm', 'dad holding child upside down laughing'],
    ['Big and small hands', 'Child’s hand in Dad’s, close up.', '', '105mm macro', 'dad and child hands close up']
   ]],
   ['Extended family', [
    ['Generations', 'Grandparent, parent and child together, oldest to youngest.', 'Three generations of trouble, smile!', '35mm', 'three generations family portrait'],
    ['Grandparent cuddle', 'Grandchild on a grandparent’s lap, reading or laughing.', 'Tell Nain the funniest thing you did this week.', '85mm', 'grandparent with grandchild on lap photo']
   ]]
  ],
  prompts: [
   ['Toddlers', ['Can you find me a big stick?', 'Show me your monster roar!', 'Let’s count Daddy’s nose hairs!', 'Run to Mummy as fast as you can!']],
   ['Older kids', ['Tell me your worst joke.', 'Who’s the messiest in your family? Point at them!', 'Pretend you’ve just won the lottery.']]
  ]
 },
 pet: {
  q: {
   'The head tilt': 'dog head tilt portrait photo',
   'Paws up': 'dog paws up on log portrait',
   'Nose close-up': 'dog nose macro close up',
   'Run to you': 'dog running towards camera action shot',
   'Shake-off': 'dog shaking off water photo',
   'Nose kiss': 'dog owner nose kiss photo',
   'Walk away': 'owner and dog walking away path',
   'Big hug': 'owner hugging dog photo session'
  },
  poses: [
   ['Portraits', [
    ['Sit and stay, low', 'Pet sitting, you lying on the ground for a heroic low angle.', '', '35mm', 'dog portrait low angle wide'],
    ['Look up', 'Shoot from above while the pet looks up at a treat by your lens.', '', '35mm', 'dog looking up at camera from above']
   ]],
   ['Action', [
    ['Mid-air catch', 'Throw a ball or treat straight up and catch the moment of the jump.', '', '85mm', 'dog catching ball mid air'],
    ['Zoomies', 'Let them run around freely, and pan with them.', '', '85mm', 'dog running on beach panning']
   ]],
   ['With their people', [
    ['Side by side', 'Owner and dog sitting together, looking out at the view.', '', '20mm', 'owner and dog sitting looking at view'],
    ['Kids and the dog', 'Children cuddling or walking the family pet.', '', '35mm', 'child and dog cuddle family photo']
   ]]
  ],
  prompts: [
   ['Cats', ['Dangle a feather toy just above the lens.', 'Let them explore and come to you. Patience wins.', 'Crinkle paper or a treat bag.']]
  ]
 },
 event: {
  q: {
   'Team line-up': 'corporate team group photo staggered',
   'Walking team': 'business team walking towards camera',
   'Sponsor board': 'event photo in front of sponsor banner',
   'Speaker in action': 'conference speaker photography audience',
   'Headshot-style': 'event headshot natural light',
   'Handshake moment': 'award handshake photo event',
   'Room before guests': 'event venue setup photography wide',
   'Branding': 'event branding detail photography',
   'Atmosphere': 'event crowd from behind stage lights'
  },
  poses: [
   ['People', [
    ['Laughing pair', 'Two guests chatting, shot from a little distance, catching the laugh.', '', '85mm', 'networking event candid laughing'],
    ['Over-the-shoulder audience', 'Shoot over audience shoulders towards the speaker.', '', '35mm', 'over shoulder audience speaker photo']
   ]],
   ['Groups', [
    ['Cheers moment', 'Small group raising glasses together.', 'On three, glasses up and cheers!', '35mm', 'group raising glasses cheers event'],
    ['Award winners row', 'Winners in a row holding certificates or trophies.', '', '35mm', 'award winners group photo trophies']
   ]],
   ['Outdoor and evening', [
    ['Light-up countdown', 'The crowd counting down, with the lights coming on behind.', '', '20mm', 'christmas lights switch on crowd photo'],
    ['Faces in the glow', 'Children’s faces lit by festive lights or lanterns.', '', '85mm', 'child face lit by christmas lights photo']
   ]]
  ],
  prompts: [
   ['Candids', ['Carry on talking, pretend I’m not here.', 'Can you two say hello again for me?', 'What are you most excited about tonight?']]
  ]
 }
};
var G = window.GUIDE;
Object.keys(M).forEach(function(t){
 var T = G.types[t], m = M[t]; if(!T) return;
 T.q = m.q || {};
 m.poses.forEach(function(c){
  var hit = null; T.poses.forEach(function(x){ if(x[0] === c[0]) hit = x; });
  if(hit) hit[1] = hit[1].concat(c[1]); else T.poses.push(c);
 });
 m.prompts.forEach(function(p){ T.prompts.push(p); });
});
})();
