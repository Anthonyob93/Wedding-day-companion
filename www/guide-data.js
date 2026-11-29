/* Shoot guides: camera settings, poses, prompts and locations.
   Settings are starting points for a Sony a7C II with the Viltrox 20mm f/2.8, Sony 35mm f/1.8,
   Sony 85mm f/1.8, Sigma 105mm f/2.8 macro and a Godox V1.
   Light keys (lt): sun, shade, golden, blue, indoor, night, any. The app shows real times for golden and blue hour. */
window.GUIDE = {
 order: ['wedding', 'couples', 'family', 'pet', 'event'],
 basics: [
  'Auto ISO with a minimum shutter speed (Menu › Exposure › ISO Auto Min. SS) saves you chasing ISO when the light changes.',
  'Flash sync on the a7C II is 1/160. Faster than that with the Godox V1, turn on HSS on the flash.',
  'Electronic (silent) shutter is great for ceremonies, but LED and fluorescent lights can cause banding. Check a frame on the screen first.',
  'Turn on Eye AF (Human or Animal) with AF-C and Tracking: Wide for anything moving.',
  'Shoot RAW. The Kelvin numbers are a starting point so the back screen looks right; fine-tune in editing.'
 ],
 types: {
  wedding: {
   label: 'Weddings',
   settings: [
    {t: 'Bright sun', lt: 'sun', when: 'Midday outdoors, no cloud', lens: '85mm or 35mm', f: 'f/2.8–4', ss: '1/1000+', iso: '100', k: '5200–5600',
     tips: ['Put the sun behind the couple and expose for their faces (+0.3 to +0.7 EV).', 'Look for open shade: a doorway, a tree line or the shady side of the venue.', 'Above 1/4000 at f/1.8, use the electronic shutter or stop down.']},
    {t: 'Shade or overcast', lt: 'shade', when: 'Most Welsh days. Soft, even light', lens: '85mm', f: 'f/1.8–2.8', ss: '1/500+', iso: '100–400', k: '6000–6500',
     tips: ['Warm up the Kelvin a little: shade looks blue on the screen.', 'Stand them at the edge of the shade, facing out into the light, for catchlights.']},
    {t: 'Golden hour', lt: 'golden', when: 'About the last hour before sunset', lens: '85mm or 35mm', f: 'f/1.8–2.8', ss: '1/500+', iso: '100–400', k: '5500–6500',
     tips: ['Backlight them with the sun low behind, for rim light on hair and veil.', 'Take the lens hood off and tilt slightly into the sun for flare.', 'In valleys and next to castle walls the sun goes early. Check the Light card.']},
    {t: 'Blue hour', lt: 'blue', when: 'From sunset until about 40 minutes after', lens: '35mm or 85mm', f: 'f/1.8–2', ss: '1/160 with flash, 1/200 without', iso: '800–3200', k: '4500–5500',
     tips: ['Expose for the sky, then light the couple with the V1 off camera or bounced, at about −1 EV.', 'Great for the couple against the sea or the castle lit up.']},
    {t: 'Getting ready', lt: 'indoor', when: 'Hotel rooms and homes, window light', lens: '35mm, 105mm for details', f: 'f/1.8–2.2', ss: '1/250', iso: '400–1600', k: '5000–5500',
     tips: ['Turn off the room lights so the colour isn’t mixed.', 'Put them side-on to the window for shape.']},
    {t: 'Ceremony indoors', lt: 'indoor', when: 'Churches, chapels, registry offices', lens: '85mm from the back, 35mm wide', f: 'f/1.8–2.8', ss: '1/250', iso: '1600–6400', k: '3800–4500',
     tips: ['Silent shutter during vows, but check for banding under LEDs.', 'No flash during the ceremony unless the registrar or vicar says it’s OK.', '1/250 freezes the ring exchange and the kiss.']},
    {t: 'Rings and details', lt: 'any', when: 'Rings, invitations, flowers, cake', lens: 'Sigma 105mm macro', f: 'f/4–8', ss: '1/200', iso: '400–1600', k: 'Match the room',
     tips: ['Use window light or the V1 bounced off a wall.', 'For rings, use manual focus with magnification, and lean on something steady.']},
    {t: 'Confetti', lt: 'any', when: 'Straight after the ceremony', lens: '35mm', f: 'f/4', ss: '1/1000', iso: 'Auto', k: 'Auto',
     tips: ['Continuous Hi burst, AF-C, Tracking: Wide.', 'Walk backwards in front of them and keep shooting.']},
    {t: 'Group photos', lt: 'any', when: 'Family groups and wedding party', lens: '35mm, 20mm for everyone', f: 'f/4–5.6 (f/8 for big groups)', ss: '1/250', iso: '100–800', k: 'Match the light',
     tips: ['Two or more rows need f/5.6 or more.', 'Stand on a chair or step for the big group, so every face shows.', 'Take three frames of each group for blinks.']},
    {t: 'Reception and speeches', lt: 'night', when: 'Candlelight and warm room light', lens: '85mm for speeches, 35mm for the room', f: 'f/1.8–2', ss: '1/200', iso: '3200–6400', k: '3200–3800',
     tips: ['Watch the guests, not just the speaker. Reactions are the best shots.', 'Stay at 1/200 so laughing faces stay sharp.']},
    {t: 'First dance and party', lt: 'night', when: 'Dance floor with DJ lights', lens: '20mm or 35mm', f: 'f/2.8–4', ss: '1/60–1/160 with flash', iso: '1600–3200', k: '3200–4000',
     tips: ['Bounce the V1 off the ceiling, or hold it off camera.', 'For motion trails, drag the shutter to 1/15–1/30 with rear-curtain sync.']}
   ],
   poses: [
    ['Couple portraits', [
     ['The forehead rest', 'Facing each other, close. Foreheads touching, eyes closed.', 'Take a breath together and just enjoy this bit.', '85mm'],
     ['Look back over the shoulder', 'One walks a few steps ahead, holding the other’s hand, and looks back.', 'Lead them somewhere, then look back like you’re checking they’re still following.', '85mm'],
     ['Veil or jacket shelter', 'Veil or jacket held over both their heads, faces close underneath.', 'Tell each other a secret under there.', '35mm'],
     ['The slow spin', 'One partner twirls the other slowly, then pulls them in.', 'Spin, and catch them on the way back.', '35mm'],
     ['Wide and small', 'Couple small in a big landscape: the castle, the beach, the mountains.', 'Walk towards me, holding hands, and ignore me.', '20mm']
    ]],
    ['Wedding party', [
     ['The cheer', 'Wedding party in a line or bunched behind the couple. Everyone raises a hand or drinks.', 'On three, the loudest cheer you’ve ever done.', '35mm'],
     ['The walk', 'Wedding party walking towards you in a loose line, chatting.', 'Walk slowly towards me and talk about the best bit of the day so far.', '35mm'],
     ['Couple and their people', 'Couple in the middle, everyone around them leaning in.', 'Everyone squeeze in like it’s a tiny lift.', '35mm']
    ]],
    ['Moments', [
     ['First look', 'One waits with their back turned. The other walks up and taps their shoulder.', 'Take your time turning round.', '85mm'],
     ['Reading letters', 'Each reads a letter from the other, apart or back to back.', '', '85mm'],
     ['Ring close-up', 'Hands together on a sleeve or the bouquet. Rings facing the light.', '', '105mm macro']
    ]]
   ],
   prompts: [
    ['Couple', ['Tell each other what you’re most looking forward to tonight.', 'Whisper what you thought when you first saw them today.', 'Walk like you’ve just got away with something.', 'Kiss like nobody’s watching, then laugh about how many people are watching.', 'Squeeze their hand three times when you’re ready.']],
    ['Groups', ['Everyone look at the person who’ll be first on the dance floor.', 'Big smiles. Now look at the couple.', 'One more, I saw a blink.']]
   ],
   places: [
    ['Caernarfon Castle and the Aber', 'Late afternoon to sunset', 'The waterfront looks west across the Menai, so the light is lovely at sunset.'],
    ['Llyn Padarn, Llanberis', 'Morning, or an hour before sunset', 'Lake, lone tree and mountains. The valley loses the sun early, especially in winter.'],
    ['Dinas Dinlle beach', 'Golden hour and blue hour', 'West-facing beach with a sunset over the sea and Llŷn.'],
    ['Portmeirion', 'Overcast days and open shade', 'Colourful buildings give shade all day. Check photo permission and tickets first.'],
    ['Nant Gwrtheyrn', 'Midday to mid-afternoon', 'A steep valley, so the sun goes behind the hills early.']
   ]
  },
  couples: {
   label: 'Couples & engagements',
   settings: [
    {t: 'Golden hour backlight', lt: 'golden', when: 'The best light for couples', lens: '85mm', f: 'f/1.8–2.8', ss: '1/500+', iso: '100–400', k: '5500–6500',
     tips: ['Sun behind them, exposure +0.3 to +0.7 EV for their faces.', 'Shoot just as the sun touches the horizon or hills for the glow.']},
    {t: 'Overcast', lt: 'shade', when: 'Cloudy days, beaches and open spaces', lens: '85mm or 35mm', f: 'f/1.8–2.8', ss: '1/500', iso: '200–800', k: '6000–6500',
     tips: ['The light is soft from every side, so work the background and movement.', 'Warm the Kelvin up so skin doesn’t go grey.']},
    {t: 'Woodland', lt: 'shade', when: 'Forest paths with dappled light', lens: '85mm', f: 'f/1.8–2', ss: '1/400', iso: '400–1600', k: '5500–6000',
     tips: ['Avoid spots of sun on faces. Find even shade, with sunlit trees behind.', 'Green bounces onto skin. Find a gap with more open sky.']},
    {t: 'Blue hour with flash', lt: 'blue', when: 'Just after sunset', lens: '35mm', f: 'f/1.8–2.8', ss: '1/160', iso: '800–2000', k: '5000',
     tips: ['Expose the sky a stop dark, then add the V1 off to one side.', 'A torch or phone light makes a good backlight.']},
    {t: 'At home', lt: 'indoor', when: 'Lifestyle sessions by a window', lens: '35mm', f: 'f/1.8–2.2', ss: '1/250', iso: '800–3200', k: '5000–5500',
     tips: ['Turn off the lamps and use only window light.', 'Shoot from the doorway for an in-the-moment feel.']}
   ],
   poses: [
    ['Standing', [
     ['Nose to nose', 'Facing each other, noses touching, eyes closed, a soft smile.', 'Try to make them laugh without saying a word.', '85mm'],
     ['Back hug', 'One stands behind with their arms wrapped round, chin on the shoulder.', 'Sway side to side, really slowly.', '85mm'],
     ['Cosy in a coat', 'Both wrapped up in one coat or blanket, close together.', 'Keep each other warm, it’s freezing!', '85mm'],
     ['The dip', 'One partner dips the other back, slowly, for a kiss.', 'Go slowly. If it wobbles, the laugh is the photo.', '35mm']
    ]],
    ['Walking', [
     ['Hand in hand', 'Walking towards you holding hands, looking at each other.', 'Talk about your first date while you walk.', '85mm'],
     ['The pull', 'One leads, pulling the other along by the hand.', 'Drag them towards the best view.', '35mm'],
     ['Piggyback', 'One gives the other a piggyback, walking or turning.', 'Race me to that tree.', '35mm']
    ]],
    ['Sitting', [
     ['Leaning in', 'Sitting on a wall or rock, one leaning on the other’s shoulder.', 'Tell them what you love about them, quietly.', '85mm'],
     ['Between the knees', 'One sits behind with the other between their knees, arms around.', 'Rest back and close your eyes.', '35mm'],
     ['Looking out', 'Sitting side by side, looking at the view, shot from behind or side.', '', '20mm']
    ]],
    ['Lying down', [
     ['Heads together', 'Lying on a blanket, heads touching, shot from directly above.', 'Point out shapes in the clouds.', '35mm'],
     ['Propped up', 'Lying on their fronts, propped on elbows, facing you, shoulders touching.', 'Nudge each other like you’re in trouble.', '85mm']
    ]]
   ],
   prompts: [
    ['Talking', ['Tell me how you met, but get it slightly wrong.', 'Whisper your favourite thing about them.', 'Who said “I love you” first? Argue about it.', 'Describe your dream holiday together.']],
    ['Movement', ['Walk away, then one of you turns back and kisses them.', 'Slow dance, and hum your song.', 'Spin, and pull them back in.', 'Try to tickle each other without breaking eye contact.']],
    ['Quiet', ['Close your eyes and listen to the sea.', 'Take a big breath in together, and out.', 'Count each other’s freckles.']]
   ],
   places: [
    ['Llanddwyn Island', 'Golden hour', 'Lighthouses, coves and pines. Check the tide before you go.'],
    ['Dinas Dinlle beach', 'Sunset and blue hour', 'Open west-facing beach.'],
    ['Llyn Padarn, Llanberis', 'Hour before sunset', 'Lake and mountains, with woodland nearby.'],
    ['Newborough Forest', 'Midday on sunny days', 'Shade under the pines when the sun is high.'],
    ['Beddgelert and the Aberglaslyn Pass', 'Overcast days', 'River, woods and stone bridges.']
   ]
  },
  family: {
   label: 'Families',
   settings: [
    {t: 'Open shade', lt: 'shade', when: 'The easiest light for families', lens: '35mm or 85mm', f: 'f/2.8–4', ss: '1/500', iso: '200–800', k: '5800–6500',
     tips: ['f/2.8 keeps two rows sharp. Use f/4 if they’re standing at different distances.', 'Face them out of the shade, towards the open sky.']},
    {t: 'Golden hour', lt: 'golden', when: 'The hour before sunset, if bedtimes allow', lens: '85mm', f: 'f/2.8', ss: '1/500+', iso: '200–800', k: '5500–6500',
     tips: ['Book in winter, when sunset is early and kids are still awake.', 'Backlight with the sun low, expose for faces.']},
    {t: 'Kids on the move', lt: 'any', when: 'Running, jumping, spinning', lens: '35mm', f: 'f/2.8–4', ss: '1/1000+', iso: 'Auto', k: 'Match the light',
     tips: ['AF-C, Tracking: Wide, Eye AF on, Hi burst.', 'Get down to their eye level.']},
    {t: 'Bright beach', lt: 'sun', when: 'Midday at the seaside', lens: '35mm', f: 'f/4', ss: '1/1000–1/2000', iso: '100', k: '5200–5600',
     tips: ['Sun behind or to the side, so they’re not squinting.', 'Sand and sea reflect a lot of light. Watch for blown highlights.']},
    {t: 'At home', lt: 'indoor', when: 'Lifestyle and newborn-at-home', lens: '35mm', f: 'f/2–2.8', ss: '1/250', iso: '800–3200', k: '5000–5500',
     tips: ['Find the biggest window and move everyone near it.', 'Bounce the V1 off the ceiling behind you if it’s dark.']}
   ],
   poses: [
    ['Together', [
     ['The squeeze', 'Everyone sat close on a blanket, little ones on laps.', 'Everyone squeeze in like a family sandwich!', '35mm'],
     ['The walk', 'Holding hands in a line, walking towards you.', 'Swing the little one up on three.', '35mm'],
     ['Tickle heap', 'Parents lying down, kids on top.', 'Mum and Dad, tickle attack!', '35mm']
    ]],
    ['Play', [
     ['The airplane', 'One parent lifts a child high and flies them around.', '', '35mm'],
     ['Ring-a-roses', 'Everyone holding hands in a circle, spinning, then falling down.', '', '20mm'],
     ['Race to the camera', 'Kids race towards you from a mark.', 'Ready, steady... wait for it... go!', '35mm']
    ]],
    ['Parents', [
     ['Parents’ moment', 'Kids on a snack break. Parents close together, forehead to forehead.', 'Remember life before these two?', '85mm'],
     ['Watching them play', 'Parents arm in arm, watching the kids play in the background.', '', '85mm']
    ]],
    ['Little ones', [
     ['Up close', 'One child at a time, at their eye level.', 'Is there a bird on my head?', '85mm'],
     ['Whisper secret', 'Child whispers into a sibling’s or parent’s ear.', 'Whisper the silliest word you know.', '85mm'],
     ['Tiny details', 'Little hands in big hands, tiny shoes, toes.', '', '105mm macro']
    ]]
   ],
   prompts: [
    ['Games for kids', ['Don’t you dare smile!', 'Can you squeeze Daddy until he says “ouch”?', 'What noise does a cow make? A dinosaur?', 'Is there a banana in my ear?', 'Find something blue and bring it to me.']],
    ['Parents', ['Whisper the funniest thing your kids have said this week.', 'Look at each other like it’s the first time you’ve had five minutes alone.']]
   ],
   places: [
    ['Dinas Dinlle beach', 'Golden hour', 'Flat sand for running about. It can be windy.'],
    ['Glynllifon Park', 'Any time, shade all day', 'Woodland and paths near home.'],
    ['Criccieth', 'Late afternoon', 'Beach and castle.'],
    ['Client’s home or garden', 'Morning or late afternoon', 'Relaxed, and the kids know the space.']
   ]
  },
  pet: {
   label: 'Pets',
   settings: [
    {t: 'Running and fetch', lt: 'any', when: 'Action on the beach or field', lens: '85mm', f: 'f/2.8–4', ss: '1/1600–1/2000', iso: 'Auto', k: 'Match the light',
     tips: ['Animal Eye AF, AF-C, Tracking: Wide, Hi burst.', 'Get low and have them run towards you, slightly off-centre.']},
    {t: 'Calm portraits', lt: 'shade', when: 'Sitting or lying, in shade', lens: '85mm', f: 'f/1.8–2.8', ss: '1/500', iso: '200–800', k: '5800–6500',
     tips: ['Focus on the nearest eye. At f/1.8 the nose can go soft, so use f/2.8 for long snouts.', 'Hold a treat just above the lens to get the head tilt.']},
    {t: 'Dark or light coats', lt: 'any', when: 'Black or white dogs and cats', lens: 'Any', f: 'Any', ss: 'Any', iso: 'Any', k: 'Any',
     tips: ['Black coats: +0.7 to +1 EV so the fur has detail.', 'White coats: −0.3 to −0.7 EV so it doesn’t blow out.']},
    {t: 'Indoors', lt: 'indoor', when: 'Cats and cosy home sessions', lens: '35mm or 85mm', f: 'f/1.8–2', ss: '1/250+', iso: '1600–6400', k: '5000',
     tips: ['No direct flash in their eyes. Bounce off the ceiling or use the window.']}
   ],
   poses: [
    ['Portraits', [
     ['The head tilt', 'Pet sitting, you crouched at eye level.', 'Make a squeaky noise just once.', '85mm'],
     ['Paws up', 'Front paws on a log, rock or bench.', '', '85mm'],
     ['Nose close-up', 'Close-up of the nose and whiskers.', '', '105mm macro']
    ]],
    ['Action', [
     ['Run to you', 'Owner holds the pet, then calls them past you.', '', '85mm'],
     ['Shake-off', 'Straight after a swim, when they shake.', '', '85mm']
    ]],
    ['With their people', [
     ['Nose kiss', 'Owner and pet nose to nose.', '', '85mm'],
     ['Walk away', 'Owner and pet walking away down a path, side by side.', '', '35mm'],
     ['Big hug', 'Owner on their knees, arms around the pet.', 'Tell them they’re the best dog in the world.', '35mm']
    ]]
   ],
   prompts: [
    ['Getting attention', ['Squeaky toy, but save it for the shot. They get used to it fast.', 'Crinkle a treat bag.', 'Say their favourite word: walk, dinner, squirrel.', 'Make a strange noise once: a kiss, a meow, a whistle.']]
   ],
   places: [
    ['Dinas Dinlle beach', 'Morning or golden hour', 'Check seasonal dog restrictions.'],
    ['Glynllifon Park', 'Any time', 'Woodland and open lawns.'],
    ['Llyn Padarn', 'Late afternoon', 'Lakeside paths.']
   ]
  },
  event: {
   label: 'Events',
   settings: [
    {t: 'Function room', lt: 'indoor', when: 'Mixed LED and ceiling lights', lens: '35mm', f: 'f/2.8–4', ss: '1/160', iso: '1600–3200', k: '4000–4500',
     tips: ['Bounce the V1 off the ceiling or a wall to even out ugly light.', 'Check a frame for LED banding if you use the electronic shutter.']},
    {t: 'Stage and speakers', lt: 'indoor', when: 'Spotlit speakers and bands', lens: '85mm', f: 'f/1.8–2.8', ss: '1/250', iso: '1600–6400', k: '3500–4500',
     tips: ['Spot metering on the face, or −0.7 EV, so faces don’t blow out.', 'Shoot between gestures and wait for mouths closed.']},
    {t: 'Awards and handovers', lt: 'indoor', when: 'Certificate, cheque or trophy moments', lens: '35mm', f: 'f/4', ss: '1/160', iso: '800–1600', k: '4000–4500',
     tips: ['Flash for sharp, even faces. Ask them to pause, shake hands and look at you.', 'Take the grip-and-grin, then a candid as they walk away.']},
    {t: 'Evening outdoors', lt: 'night', when: 'Light-ups, fireworks, outdoor evening events', lens: '35mm or 20mm', f: 'f/1.8–2.8', ss: '1/125', iso: '3200–6400', k: '3500–4500',
     tips: ['A little V1 fill on faces, at about −1.5 EV, with the lights behind.', 'For fireworks, use a tripod, f/8, ISO 100 and 2–4 seconds.']},
    {t: 'Group photos', lt: 'any', when: 'Teams, committees, sponsors', lens: '35mm, 20mm for big groups', f: 'f/5.6–8', ss: '1/160', iso: '800–3200', k: 'Match the light',
     tips: ['Tallest at the back, front row slightly turned.', 'Shoot from a little above eye level.']},
    {t: 'Networking candids', lt: 'any', when: 'Drinks, mingling', lens: '85mm', f: 'f/1.8–2', ss: '1/200', iso: '1600–6400', k: 'Match the light',
     tips: ['Shoot from a little distance so people stay natural.', 'Catch laughs mid-conversation. Avoid people eating.']}
   ],
   poses: [
    ['Groups', [
     ['Team line-up', 'Staggered heights, shoulders angled in, a tight gap.', 'Everyone shuffle in, you can’t be too close.', '35mm'],
     ['Walking team', 'Group walks towards you, chatting.', '', '35mm'],
     ['Sponsor board', 'Sponsor or banner visible, people either side.', '', '35mm']
    ]],
    ['People', [
     ['Speaker in action', 'From the side aisle, gesturing, the audience in the frame.', '', '85mm'],
     ['Headshot-style', 'Against a plain wall, turned 45°, chin forward.', 'Think of someone you like, then look at me.', '85mm'],
     ['Handshake moment', 'Both facing you, shaking hands, holding the award.', 'Hold it there, now look at each other.', '35mm']
    ]],
    ['Venue and details', [
     ['Room before guests', 'Wide, from a corner, lights on.', '', '20mm'],
     ['Branding', 'Logos, signs, name badges, programmes.', '', '105mm macro'],
     ['Atmosphere', 'The crowd from behind, with the stage or lights in view.', '', '20mm']
    ]]
   ],
   prompts: [
    ['Directing groups', ['Can I borrow you all for 60 seconds?', 'Everyone look at the person who organised this.', 'Last one, big smiles, then go and get a drink!']],
    ['Organiser', ['Who are the must-have people tonight?', 'When are the speeches or awards, roughly?', 'Is there anyone who doesn’t want to be photographed?']]
   ],
   places: [
    ['Garth Pier, Bangor', 'Evening', 'Lights on the pier, the Menai and Anglesey behind.'],
    ['Caernarfon town and Castle Square', 'Evening events and markets', 'Mixed street light, so use flash fill.'],
    ['Galeri, Caernarfon', 'Indoor events', 'Function rooms with mixed light.']
   ]
  }
 }
};
