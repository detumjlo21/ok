// Each row contains a sentence with a blank, the correct form, then three distractors.
const banks = {
  abilities: [
    'I can _____ in the pool.|swim|swims|swimming|to swim',
    'She can _____ a cat.|draw|draws|drawing|to draw',
    'They can _____ together.|dance|dances|dancing|to dance',
    'He _____ sing yet.|can’t|doesn’t can|not can|can to',
    '_____ you ride a bike?|Can|Do can|Are can|Does can'
  ],
  'past-holiday': [
    'I _____ my grandparents last weekend.|visited|visit|visits|am visiting',
    'We _____ to the beach yesterday.|went|go|goes|goed',
    'Last summer, we _____ at a hotel.|stayed|stay|stays|will stay',
    'She _____ photos on yesterday’s trip.|took|takes|take|has taken',
    'He didn’t _____ last summer.|travel|travelled|travels|travelling'
  ],
  comparatives: [
    'My brother is _____ than me.|taller|tall|more taller|tallest',
    'This village is _____ than that city.|smaller|smallest|more smaller|small',
    'The market is _____ than the park.|more crowded|crowded|most crowded|more crowd',
    'This bag is more expensive _____ that one.|than|as|to|of',
    'This route is _____ than the old one.|better|good|best|more better'
  ],
  connectors: [
    'I stayed inside _____ it was raining.|because|so|or|but',
    'My hands were cold, _____ I put on gloves.|so|because|or|but',
    'I was tired, _____ I still finished my homework.|but|because|or|so',
    'She speaks both English _____ French.|and|or|because|but',
    'You can choose either tea _____ juice.|or|and|but|because'
  ],
  'first-conditional': [
    'If it _____ tomorrow, we’ll stay indoors.|rains|will rain|rain|raining',
    'If we _____ now, we’ll arrive on time.|leave|will leave|leaving|leaves',
    'You’ll improve if you _____ every day.|practise|will practise|practises|practising',
    'If we fix the tap, we will _____ water.|save|saves|saving|saved',
    'If you leave late, you _____ the bus.|will miss|will misses|will missing|will to miss'
  ],
  'reported-speech': [
    '“I am tired,” Mia said yesterday. Mia said that she _____ tired then.|was|were|will be|be',
    'Leo _____ me that he needed help.|told|said|says|spoke',
    '“Are you ready?” she asked. She asked _____ I was ready.|if|that|what|where',
    '“Where do you live?” he asked. He asked where _____.|I lived|did I live|do I live|lived I',
    '“Wait here,” the guide said to us. The guide told us _____ there.|to wait|wait|waiting|waited'
  ],
  passive: [
    'Paper _____ every Friday.|is collected|is collect|collects|is collecting',
    'The bridge _____ in 2010.|was built|is built|builds|has been built',
    'All students _____ to yesterday’s ceremony.|were invited|was invited|are invited|invited',
    'The books will _____ tomorrow.|be delivered|delivered|delivers|be delivering',
    'These jars can _____ many times.|be reused|been reused|are reused|be reuse'
  ],
  perfect: [
    'We have lived here _____ six years.|for|since|ago|yet',
    'Mai has studied here _____ September.|since|for|ago|yet',
    'He has already _____ the report.|finished|finish|finishes|finishing',
    'We haven’t received it _____.|yet|ago|yesterday|last week',
    'This is new to me. I have never _____ it before.|tried|try|tries|trying'
  ],
  'complex-sentences': [
    '_____ the task was difficult, we completed it.|Although|Despite|Because of|In spite of',
    '_____ the delay, we finished on time.|Despite|Although|Even though|Unless',
    'Even though she _____ nervous, she spoke clearly.|was|being|be|been',
    'If I _____ more time, I would practise daily.|had|would have|having|has',
    'If I had enough experience, I _____ for the job.|would apply|would applied|would applying|would to apply'
  ]
};

export const grammarQuestions = Object.fromEntries(
  Object.entries(banks).map(([id, rows]) => [id, rows.map(row => {
    const [prompt, ...answers] = row.split('|');
    return { prompt, answers };
  })])
);
