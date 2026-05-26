window.motiv8App = function motiv8App() {
  return {
    // =============================================
    // REACTIVE DATA STATE
    // =============================================
    activeMode: 'Focus',           // Currently selected mindset mode
    currentMessage: '',            // Currently displayed motivational message
    allModes: [                    // Complete list of available mindset modes
      'Zen', 'Aggressive', 'Discipline', 'Stoic', 'Warrior', 'Survival', 
      'Builder', 'Focus', 'Recovery', 'Confidence', 'Heartbreak', 
      'Locked In', 'Anti-Procrastination'
    ],
    messagesMap: {},               // Object storing arrays of messages for each mode
    favorites: [],                 // Array of saved favorite messages (stored in localStorage)
    searchQuery: '',               // Current search/filter text
    toast: { show: false, message: '' },  // Toast notification state
    dailyMeta: { mode: '...', message: '...' }, // Today's motivational pick
    toastTimeout: null,            // Timer handle for auto-hiding toasts

    // =============================================
    // COMPUTED PROPERTIES (Getters)
    // Automatically updates when dependencies change
    // =============================================
    
    /**
     * filteredModes - Returns modes that match the search query
     * Filters by mode name OR if any message within that mode contains the search text
     * Used in the mode chips display
     */
    get filteredModes() {
      if (!this.searchQuery.trim()) return [...this.allModes];
      const query = this.searchQuery.trim().toLowerCase();
      return this.allModes.filter(mode => {
        if (mode.toLowerCase().includes(query)) return true;
        const messages = this.messagesMap[mode] || [];
        return messages.some(msg => msg.toLowerCase().includes(query));
      });
    },

    // =============================================
    // INITIALIZATION METHODS
    // =============================================
    
    /**
     * initApp - Main initialization function
     * Called when Alpine.js component loads via x-init
     * Sets up messages, loads favorites, generates daily message
     */
    initApp() {
      this.buildMessages();           // Populate messagesMap with motivational content
      this.randomMessageFromMode();   // Set initial random message for default mode
      this.generateDailyMotivator();  // Generate today's deterministic motivational message
      
      // Load saved favorites from browser's localStorage
      const stored = localStorage.getItem('motiv8_favorites');
      if (stored) {
        try {
          this.favorites = JSON.parse(stored);
        } catch(e) { 
          this.favorites = []; 
        }
      }
      
      this.searchQuery = '';          // Reset search on initialization
    },

    /**
     * buildMessages - Creates the message database for all modes
     * Each mode gets at least 10 unique, tone-appropriate messages
     * Messages are carefully crafted to match each mindset's energy
     */
    buildMessages() {
      this.messagesMap = {
        Zen: [
          "Let the moment hold you.",
          "Return to your breath again and again.",
          "Watch your thoughts like passing clouds.",
          "Do less. Feel more.",
          "The mountain does not rush the sunrise.",
          "Stillness is the root of clarity.",
          "Surrender to what is.",
          "A quiet mind is a full mind.",
          "You are not your thoughts.",
          "Breathe in calm. Breathe out chaos.",
          "Let the noise dissolve.",
          "Peace is not a destination. It is a choice.",
          "The river flows without effort.",
          "Rest in the here and now.",
          "Each breath resets everything.",
          "Silence speaks louder than struggle.",
          "You are enough in this exact moment.",
          "The sun does not compete. It just shines.",
          "Calm is a superpower.",
          "Let urgency fade.",
          "Be the eye of the storm.",
          "Nothing needs to be forced.",
          "Accept. Allow. Release.",
          "Still waters run deep.",
          "Your presence is your power.",
          "One mindful breath changes everything.",
          "Stop chasing. Start being.",
          "Gratitude turns what we have into enough.",
          "The pause is productive.",
          "Let your edges soften.",
          "You cannot push a flower to bloom.",
          "Return to zero. Begin again.",
          "The answer is always in the stillness.",
          "Drop the rope. Stop pulling.",
          "Everything is temporary. Even this.",
          "Sit. Wait. Listen.",
          "The wind does not ask for permission.",
          "Your inner peace is non-negotiable.",
          "Less reaction. More response.",
          "Observe the urge. Let it pass.",
          "You are not behind. You are on your path.",
          "The present is the only gift.",
          "Nothing is lacking right now.",
          "Let your breath anchor you.",
          "Be kind to your own mind.",
          "The leaf does not resist the wind.",
          "Stillness is not emptiness. It is fullness.",
          "Slow down to move faster later.",
          "Worry is a misuse of imagination.",
          "This moment is already complete.",
          "You are the sky. Thoughts are the weather.",
          "Let go of the outcome.",
          "Peace is not passive. It is powerful.",
          "Your calm is contagious.",
          "The wave returns to the ocean.",
          "Do not disturb your own peace.",
          "Everything unfolds as it should.",
          "Breathe deeper than your anxiety.",
          "You are safe right now.",
          "The mind is a garden. Tend to it quietly.",
          "No need to prove anything.",
          "Stillness is the seat of wisdom.",
          "Let the day come to you.",
          "You have already survived everything.",
          "Quiet the inner noise.",
          "There is power in softness.",
          "Each exhale releases tension.",
          "The stars do not rush across the sky.",
          "You are where you need to be.",
          "Peace begins when expectation ends.",
          "Let your heart be wide open and still.",
          "Do not cling to the calm. Be the calm.",
          "The empty cup receives the most.",
          "Rest your attention on nothing.",
          "You are not broken. You are breathing.",
          "The tree bends but does not break.",
          "Let the day wash over you.",
          "Nothing is urgent in eternity.",
          "Your breath is a bridge back to yourself.",
          "Silence is the language of the soul.",
          "Do not grasp. Do not push.",
          "The lamp does not beg for darkness.",
          "You are already home.",
          "Let the weight fall away.",
          "The only moment you have is now.",
          "Calm is not the absence of noise. It is the presence of you.",
          "Breathe in love. Breathe out fear.",
          "The river carves stone without effort.",
          "You are not in a race.",
          "Stillness is the foundation of action.",
          "Let your heart beat with the world.",
          "The answer is inside you. Be quiet enough to hear it.",
          "No storm lasts forever.",
          "You are not your resume. You are not your past.",
          "The flower does not compare itself to the tree.",
          "Let your presence be a gift to yourself.",
          "The mind is a tool. Not a master.",
          "Everything is exactly as it should be.",
          "You are the witness of your life.",
          "Peace is not found. It is cultivated.",
          "Let the waves come. Let them go.",
          "Your only task is to be here."
        ],
        Aggressive: [
          "Burn the boats. No way back.",
          "Your excuses are worthless.",
          "Outwork everyone in the room.",
          "Fear is a liar. Crush it.",
          "No mercy. No weakness.",
          "You are a problem for your enemies.",
          "Wake up. Grind. Repeat. Dominate.",
          "Comfort is the enemy of greatness.",
          "Your past does not define your future. Your actions do.",
          "Stop whining. Start winning.",
          "You are the predator, not the prey.",
          "Sweat is weakness leaving the body.",
          "Nobody cares about your struggle. Get results.",
          "Eat the pain. Drink the pressure.",
          "Your goals are not optional.",
          "Attack each day like a lion.",
          "Sleep when you are dead.",
          "Make failure afraid of you.",
          "You have more fight left. Prove it.",
          "Silence the noise. Execute.",
          "Your potential is screaming. Answer it.",
          "No one is coming to save you.",
          "Be a fucking problem.",
          "The world takes what is weak. Do not be weak.",
          "Grind until your idols become your rivals.",
          "Comfort is a slow death.",
          "You are built from harder stuff.",
          "Victory loves aggression.",
          "Show them what relentless looks like.",
          "Your only limit is your excuse.",
          "Blood, sweat, and zero tears.",
          "Hustle in the shadows. Shine in the light.",
          "The pain you avoid becomes your prison.",
          "Be undeniable.",
          "Stop planning. Start destroying.",
          "You are the hammer, not the nail.",
          "No surrender. No retreat.",
          "Let your actions scream louder than your mouth.",
          "The grind does not care about your feelings.",
          "Die with memories, not dreams.",
          "You are not tired. You are unmotivated. Fix it.",
          "Leave your comfort zone in ashes.",
          "Failure is not an option. It is a lesson. Learn it.",
          "Be obsessed or be average.",
          "Your competition is sleeping. Wake up.",
          "No excuses. No explanations. No mercy.",
          "The only easy day was yesterday.",
          "You are a weapon. Wield yourself.",
          "Stop looking for a way out. Find a way through.",
          "Pressure builds diamonds. You are next.",
          "Your hustle must be louder than your hurt.",
          "Act like you have been there before. Stay hungry.",
          "Do not hope for a win. Take it.",
          "The world owes you nothing. Earn everything.",
          "Be the wolf at the door.",
          "No breaks. No days off. No regrets.",
          "Your will is your weapon. Sharpen it.",
          "Less talk. More war.",
          "You are the master of your fate. Act like it.",
          "Get comfortable being uncomfortable.",
          "Destroy the old you.",
          "Make them remember your name.",
          "Your comeback must be greater than your setback.",
          "Stop waiting for permission.",
          "Fight for your right to be great.",
          "The obstacle is the way. Run through it.",
          "No one remembers scared.",
          "You are not here to be average.",
          "Crush the day before it crushes you.",
          "Your mental toughness is your greatest muscle.",
          "Be relentless in pursuit of your goals.",
          "Do not count the days. Make the days count.",
          "Your enemy is your old self. Kill him.",
          "Winning is not a sometimes thing. It is an all the time thing.",
          "Hate losing more than you love winning.",
          "Be the storm they warned you about.",
          "Your excuses are as weak as your mindset. Upgrade.",
          "No shiny object can distract you.",
          "The grind does not end. Neither do you.",
          "You are the creator of your own chaos and order.",
          "Do not flinch. Do not blink.",
          "Your legacy is written in sweat.",
          "Weakness is a choice. Choose strength.",
          "Be too busy improving to be triggered.",
          "The fire inside must be hotter than the fire around you.",
          "No one cares. Work harder.",
          "Stop being soft. Start being savage.",
          "Your goals do not care about your feelings.",
          "The only validation you need is results.",
          "Be the nightmare of your past self.",
          "You are not in competition with anyone else. Destroy your own limits.",
          "Wake up with purpose. Go to sleep with results.",
          "The world is a battlefield. Armor up.",
          "Your mind is your greatest weapon. Load it.",
          "Do not ask for an easy life. Ask for harder battles.",
          "You are the king of your own jungle.",
          "No retreat. No regret.",
          "Be the one who got back up.",
          "Your pain is your power. Use it."
        ],
        Discipline: [
          "Show up when you do not want to.",
          "One percent better every single day.",
          "Do not negotiate with yourself.",
          "The price of discipline is less than the price of regret.",
          "Consistency compounds.",
          "Do it twice. Then again. Then again.",
          "Your routine is your religion.",
          "Motivation is a spark. Discipline is the fire.",
          "No zero days. No matter what.",
          "The small daily choices become your destiny.",
          "Do it now. Not later.",
          "Your future self is watching. Make them proud.",
          "Discipline is the bridge between goals and accomplishment.",
          "Feel the resistance. Do it anyway.",
          "The pain of discipline is temporary. The pain of regret is forever.",
          "Lock in. Do the work. Repeat.",
          "Excuses are tools of the incompetent.",
          "Your body is a machine. Maintain it daily.",
          "Action cures fear. Discipline creates action.",
          "Do not trust your feelings. Trust your schedule.",
          "The gap between wanting and having is doing.",
          "Slay the dragon of procrastination every morning.",
          "Discipline is choosing what you want most over what you want now.",
          "No shortcuts. No hacks. Just work.",
          "The magic you are looking for is in the work you are avoiding.",
          "Be a creature of habit, not a victim of emotion.",
          "A goal without a plan is a wish.",
          "Make your bed. Keep your word. Show up early.",
          "Discipline is the art of showing up again and again.",
          "You cannot outsmart hard work.",
          "The routine wins when the motivation fails.",
          "Do the hardest thing first.",
          "Consistency over intensity.",
          "Do not break the chain.",
          "Small hinges swing big doors.",
          "You are what you do repeatedly.",
          "Stop starting. Start finishing.",
          "Discipline is freedom from regret.",
          "The master has failed more times than the beginner has tried.",
          "No one cares about your mood. Do the work.",
          "Your habits create your future.",
          "Do not wait for the perfect moment. Take the moment and make it perfect.",
          "Discipline is the difference between dreaming and becoming.",
          "The path is simple. Not easy.",
          "Suffer the pain of discipline or suffer the pain of regret.",
          "Every no to distraction is a yes to focus.",
          "Be boring. Do the same thing every day. Succeed.",
          "You have two choices: get better or get bitter.",
          "Discipline reveals your true character.",
          "Stop scrolling. Start doing.",
          "The work does not care if you are inspired.",
          "Your excuses are lies you tell yourself.",
          "Discipline is the ability to do what is hard before what is easy.",
          "Trust the process. Even when it is boring.",
          "The only bad workout is the one that did not happen.",
          "Do not let a bad day become a bad life.",
          "Reset. Refocus. Re-engage.",
          "Your mind quits before your body does. Ignore it.",
          "Stick to the plan when the plan sucks.",
          "Discipline is the ultimate form of self-respect.",
          "You cannot cheat the grind. It knows you.",
          "The system beats the goal every time.",
          "Do not break the rhythm.",
          "One day or day one. You decide.",
          "The most important step is the next one.",
          "Your future is built on your daily habits.",
          "Do not give up when it gets heavy. That is when the adaptation happens.",
          "The magic is in the mundane.",
          "Do it for the person you were. Do it for the person you will be.",
          "Discipline is the refusal to settle.",
          "No more zero days. Ever.",
          "Your best is a moving target. Chase it.",
          "The discipline you enforce today becomes the freedom you feel tomorrow.",
          "Do not let your feelings dictate your actions.",
          "Accountability is the backbone of discipline.",
          "The reward is in the repetition.",
          "If it matters, you will find a way. If not, you will find an excuse.",
          "Be the one who stayed when everyone left.",
          "Discipline is the difference between knowing the way and walking the way.",
          "You are the only variable you can control. Master yourself.",
          "Do not be a prisoner of your own comfort.",
          "The path to greatness is paved with boring, consistent action.",
          "Wake up. Work out. Work. Repeat. Win.",
          "Your worst enemy is your desire for ease.",
          "The system always wins over willpower.",
          "Make yourself proud.",
          "Stop negotiating with your weaknesses.",
          "Discipline is the silent partner of success.",
          "The sweat is the apology to your future self.",
          "One more rep. One more page. One more step.",
          "Do not save anything for the swim back.",
          "Your heart knows the way. Run in that direction every day.",
          "The wall is not there to stop you. It is there to test you.",
          "Be the person your past self needed.",
          "The boring path is the winning path.",
          "Discipline is the act of keeping your word to yourself.",
          "No more false promises to yourself.",
          "The struggle is the shortcut.",
          "You are the sum of your habits. Choose wisely.",
          "Do it ugly. Do it tired. Do it anyway."
        ],
        Stoic: [
          "You control your response, not the event.",
          "Amor fati. Love your fate completely.",
          "The obstacle is the way.",
          "Choose not to be harmed and you will not feel harmed.",
          "The soul becomes dyed with the color of its thoughts.",
          "Waste no more time arguing what a good man should be. Be one.",
          "It is not death that a man should fear, but never beginning to live.",
          "You have power over your mind, not outside events. Realize this and you will find strength.",
          "The happiness of your life depends upon the quality of your thoughts.",
          "Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.",
          "Dwell on the beauty of life. Watch the stars, and see yourself running with them.",
          "The soul becomes dyed with the color of its thoughts.",
          "When you wake up in the morning, tell yourself that the people you deal with today will be meddling.",
          "Very little is needed to make a happy life. It is all within yourself, in your way of thinking.",
          "You have been formed to bear what you are capable of bearing.",
          "Do not act as if you were going to live ten thousand years. Death hangs over you.",
          "The impediment to action advances action. What stands in the way becomes the way.",
          "Receive without pride, let go without attachment.",
          "If it is not right, do not do it. If it is not true, do not say it.",
          "The first rule is to keep an untroubled spirit. The second is to look things in the face and know them for what they are.",
          "You always own the option of having no opinion.",
          "It is not events that disturb people, it is their judgments concerning them.",
          "Luck is what happens when preparation meets opportunity.",
          "Better to trip with the feet than with the tongue.",
          "How much more grievous are the consequences of anger than the causes of it.",
          "To be like the rock that the waves keep crashing over. It stands unmoved and the raging of the sea falls still around it.",
          "No person has the power to have everything they want, but it is in their power not to want what they do not have.",
          "Don't let your imagination be crushed by life as a whole.",
          "Remember that very little is needed to make a happy life.",
          "The universe is change. Life is opinion.",
          "When someone does you wrong, do not harm him in return. Make it a habit to respond with kindness.",
          "No tree becomes deep-rooted and sturdy unless strong winds blow against it.",
          "A man's worth is no greater than the worth of his ambitions.",
          "If you are pained by any external thing, it is not the thing that disturbs you, but your judgment about it.",
          "The wise man sees in the misfortune of others what he should avoid.",
          "To live a good life: We have the potential for it. If we can learn to be indifferent to what makes no difference.",
          "You are a little soul carrying around a corpse.",
          "The best revenge is to be unlike him who performed the injury.",
          "What we do now echoes in eternity.",
          "Do not be overheard complaining about life. Not even to yourself.",
          "The nearer a man comes to a calm mind, the closer he is to strength.",
          "Everything is banal in experience, fleeting in duration, and filthy in substance.",
          "Keep constant watch over yourself and see that you are never mastered by pleasure.",
          "Remember that life is short. Live each day as if it were your last.",
          "The art of living is more like wrestling than dancing.",
          "Let your delight be in the mind that is cheerful and independent.",
          "A man is only as good as his intentions.",
          "What stands in the way becomes the way.",
          "You were not born to feel pleasure, but to do what is right.",
          "If you want to improve, be content to be thought foolish and stupid.",
          "The whole future lies in uncertainty. Live immediately.",
          "Do not disturb yourself by imagining your whole life at once.",
          "The greatest wealth is to live content with little.",
          "Don't let your reflection on the whole sweep of life crush you.",
          "Where a man can live, he can live well.",
          "Life is short. That is all there is to say.",
          "You could leave life right now. Let that determine what you do and say and think.",
          "It is not the man who has too little, but the man who craves more, that is poor.",
          "Be like the headland on which the waves break constantly. It stands firm and around it the boiling waters sink to rest.",
          "The best answer to anger is silence.",
          "To the wise, life is a problem. To the fool, it is a game.",
          "Ask yourself at every moment: Is this necessary?",
          "The happiness of your life depends on the quality of your thoughts.",
          "Look back over the past, with its changing empires that rose and fell, and you can foresee the future too.",
          "It is ridiculous not to escape from one's own vices, which is possible, while trying to escape the vices of others, which is impossible.",
          "The one thing that is truly yours is your mind.",
          "Receive prosperity without pride. Let go of adversity without resistance.",
          "Don't be pushed by your problems. Be led by your dreams.",
          "The only wealth which you will keep forever is the wealth you have given away.",
          "He who fears death will never do anything worthy of a living man.",
          "What is not good for the hive is not good for the bee.",
          "A noble man compares and estimates himself by an idea which is higher than himself.",
          "You have three components: body, breath, and mind. The first two are yours to care for, the third is yours to command.",
          "The wise man knows that the only thing he controls is his own will.",
          "Do not act as if you had ten thousand years to live. The sword of death hangs over you.",
          "Consider that everything is opinion, and opinion is in your power.",
          "Erase the false impressions. Stop being pulled by your passions. Limit the present to the moment.",
          "Turn your desire into a wish, and your wish into action.",
          "The soul is a circle. Its center is everywhere. Its circumference is nowhere.",
          "You are a little soul carrying a corpse, as Epictetus used to say.",
          "Silence is a lesson learned through life's many tragedies.",
          "The first step: Do not be anxious. The second: Do not be afraid of the truth.",
          "Keep your death before you every day. Then you will never have a mean thought or excessive desire.",
          "The secret of all victory lies in the organization of the non-obvious.",
          "Do not be disgusted or discouraged or dissatisfied if things do not go exactly as you hoped.",
          "Let your mind become a fortress. Nothing can harm you there unless you let it.",
          "The best way to avenge yourself is to not be like that.",
          "What is your business? To be good. To be strong. To be free.",
          "Choose not to be harmed, and you will not feel harmed. Do not feel harmed, and you have not been.",
          "A man is as miserable as he thinks he is.",
          "The art of living is more like wrestling than dancing, because an artful life requires us to stand ready to meet the unexpected.",
          "The more we value things outside our control, the less control we have.",
          "You have the mind. Do you need anything else? Nothing.",
          "Stop perceiving the pain and the pain itself stops.",
          "Everything harmonizes with me, which is harmonious to you, O Universe.",
          "The goal is not to live forever. The goal is to create something that will.",
          "You were born to be a part of the whole. Not to fight it.",
          "Do not let the future disturb you. You will meet it with the same weapons of reason that arm you against the present.",
          "The soul takes flight to the world that is invisible, but it arrives at the beautiful."
        ],
        Warrior: [
          "Stand your ground. The battle is not over.",
          "The warrior's greatest weapon is a quiet mind.",
          "Train harder than your demons.",
          "Every scar tells a story of survival.",
          "Fear is the mind killer. Crush it.",
          "The only fight you lose is the one you avoid.",
          "Armor up your spirit.",
          "The battlefield is inside your head. Win there first.",
          "Blood makes the grass grow. Sweat makes the soul grow.",
          "No retreat. No surrender.",
          "Your ancestors survived worse. So will you.",
          "The warrior does not seek comfort. They seek victory.",
          "Pain is temporary. Glory is forever.",
          "Rise from the dirt. Again and again.",
          "The blade is sharpened by the stone. You are sharpened by struggle.",
          "Honor is the only currency that matters.",
          "Stand like a mountain. Move like a storm.",
          "The war is long. The victory is in the daily battle.",
          "You are the shield for those you love.",
          "The only easy day was yesterday.",
          "Suffering is the forge of the warrior.",
          "Die with honor. Live with purpose.",
          "Do not pray for an easy life. Pray for the strength to endure a hard one.",
          "The warrior's heart bleeds but does not break.",
          "You are not a victim. You are a soldier.",
          "The battlefield is everywhere. Be ready.",
          "Your word is your bond. Your action is your legacy.",
          "The warrior rests but never surrenders.",
          "Fear is a fire. Let it warm you, not burn you.",
          "One more round. One more battle. One more victory.",
          "The arrow does not regret being shot. It flies.",
          "The warrior is measured by their recovery, not their fall.",
          "Keep your sword sharp and your heart sharper.",
          "Do not be afraid of the dark. Be the light that cuts through it.",
          "The warrior chooses the hard path because the easy path leads nowhere.",
          "Your spirit is indestructible. Prove it.",
          "The battle cry is silence. The action is the noise.",
          "Every morning you wake up, the war begins again.",
          "Do not fear the enemy. Fear your own hesitation.",
          "The warrior is the guardian of their own soul.",
          "Make peace with your pain. Then use it.",
          "The shield is not for hiding. It is for advancing.",
          "You have been knocked down. Now you know how to rise.",
          "The warrior's path is lonely. That is the price of greatness.",
          "Victory loves the prepared mind.",
          "Let your enemy underestimate you. Let your actions surprise them.",
          "The greatest battle is between the ears.",
          "Do not retreat into comfort. Advance into discomfort.",
          "The warrior does not need validation. They need results.",
          "You are the sum of your battles.",
          "The wound is the place where the light enters you. Fight on.",
          "Stand up one more time than you fall down.",
          "The warrior's soul is forged in fire.",
          "Your only competition is the person you were yesterday.",
          "The path of the warrior is the path of relentless improvement.",
          "No fear. No distraction. No mercy on yourself.",
          "The blade does not question the hand that wields it.",
          "You are the master of your own war.",
          "The battle is never lost until you quit.",
          "Honor your struggle. It built you.",
          "The warrior does not look back. The past is dead.",
          "Keep moving forward. The war waits for no one.",
          "Your pain is your power. Your scars are your strength.",
          "The warrior's mind is calmest in chaos.",
          "Do not show weakness. Show resilience.",
          "The blood of the warrior waters the tree of victory.",
          "Your word is your weapon. Keep it sharp.",
          "The warrior trains for the war they will fight, not the war they have fought.",
          "Let them sleep. You work.",
          "The battlefield is a mirror. It shows you who you really are.",
          "Do not flinch. Do not blink. Do not break.",
          "The warrior's greatest victory is over themselves.",
          "You are the general of your own life. Act like it.",
          "No one is coming to save you. Save yourself.",
          "The warrior's spirit is a fire that cannot be extinguished.",
          "Your potential is the enemy. Destroy your limits.",
          "The warrior knows that rest is a weapon. Use it wisely.",
          "Stand tall. Even when you are broken.",
          "The fight is not against others. It is against your own doubt.",
          "You were born to survive. Prove it again today.",
          "The warrior's heart beats for the fight.",
          "Do not count the hits. Make the hits count.",
          "The sword is an extension of the soul. Sharpen both.",
          "The battle does not end when the sun sets. It ends when you win.",
          "Your legacy is written in your daily battles.",
          "The warrior does not complain. They adapt.",
          "The enemy is not out there. The enemy is the voice telling you to stop.",
          "Victory is not a destination. It is a way of living.",
          "The warrior's code: Do what is right, not what is easy.",
          "Your comeback is your middle finger to the world.",
          "The warrior is not born. They are made through fire.",
          "Do not be afraid to walk alone. The lion does not fear the pack.",
          "The war is in the details. Master them.",
          "Your spirit is a fortress. Build it.",
          "The warrior does not hope for victory. They earn it.",
          "Every step is a battle. Win the step.",
          "The warrior's silence is louder than the enemy's scream.",
          "You are the weapon. Everything else is just a tool."
        ],
        Survival: [
          "Just get through the next five minutes.",
          "You have survived every bad day so far.",
          "One breath. One step. One moment.",
          "The storm will pass. You will remain.",
          "Barely standing is still standing.",
          "Your only job today is to survive.",
          "The night is darkest before the dawn.",
          "Hold on. Help is coming. Even if it is from yourself.",
          "You are tougher than you think.",
          "The candle flickers but does not go out.",
          "Do not look at the whole mountain. Look at the next step.",
          "Survival is victory.",
          "The human spirit is unbreakable. Prove it.",
          "You are not drowning. You are learning to swim.",
          "One more hour. You can do one more hour.",
          "The roots grow deep in the harshest soil.",
          "Your past does not define you. Your survival does.",
          "The only way out is through.",
          "You are a survivor. That is not a title. It is a fact.",
          "The fire will not burn forever. Keep breathing.",
          "You have come too far to give up now.",
          "The broken become the strongest.",
          "Survival is not elegant. It is messy. Do it anyway.",
          "The cold does not last forever. Neither does the pain.",
          "Your heart is still beating. That is enough.",
          "The survivor does not quit. They adapt.",
          "You are not stuck. You are in transit.",
          "The light at the end of the tunnel is real.",
          "Do not let the darkness convince you it is permanent.",
          "You have survived 100% of your worst days.",
          "The wounds heal. The scars remain. You keep going.",
          "Survival is the highest form of rebellion.",
          "The tide always turns. Wait for it.",
          "You are not broken. You are battle-tested.",
          "The survivor's greatest strength is stubbornness.",
          "Keep your head above water. Even if you are tired.",
          "The sun will rise again. It always does.",
          "You are the author of your survival story.",
          "The crash is not the end. It is the beginning of the rebuild.",
          "You are allowed to be tired. You are not allowed to quit.",
          "The survivor knows that hope is a strategy.",
          "Your situation is temporary. Your spirit is not.",
          "The anchor holds even in the fiercest storm.",
          "You are not a victim. You are a survivor.",
          "The comeback starts with a single breath.",
          "Do not let the fall break you. Let it teach you.",
          "The survivor is the one who stayed.",
          "You have been through hell. Keep walking.",
          "The weakest part of the day is before the dawn.",
          "Your survival is your greatest achievement.",
          "The rope is frayed but not broken.",
          "You are not alone in this. Others have survived. So will you.",
          "The storm is the teacher. Listen to it.",
          "Your resilience is your superpower.",
          "The survivor does not need motivation. They need momentum.",
          "One foot in front of the other. That is the secret.",
          "The ashes are the beginning, not the end.",
          "You are allowed to rest. Just do not stop.",
          "The survivor's heart is made of iron.",
          "Your story is not over. The best chapters are ahead.",
          "The fall broke you. The rising made you.",
          "You are the light in your own darkness.",
          "The survivor does not look back. They look forward.",
          "Your tears water the seeds of your future.",
          "The pain is the proof you are alive. Keep living.",
          "You have the right to survive. Take it.",
          "The survivor is not the strongest. They are the most stubborn.",
          "The cave you fear to enter holds the treasure you seek.",
          "Your survival is a gift to the world.",
          "The battle is not over. Rest and reload.",
          "You are not the storm. You are the shelter.",
          "The survivor's will is a muscle. Flex it.",
          "The night is long. The morning is coming.",
          "Your scars are not ugly. They are proof you won.",
          "The survivor does not ask why. They ask what is next.",
          "You have the power to endure. Use it.",
          "The broken road leads to the strongest destination.",
          "Your survival is the middle finger to everything that tried to break you.",
          "The survivor knows that every ending is a new beginning.",
          "Do not let the pain steal your future.",
          "You are the masterpiece built from chaos.",
          "The survivor's prayer is not for an easy life, but for strength to endure.",
          "Your heart is a muscle. Keep it beating.",
          "The survivor does not need hope. They need action.",
          "The darkness is a lie. The light is real. Keep moving toward it.",
          "You are not defined by your fall. You are defined by your rise.",
          "The survivor's anthem is a single word: Again.",
          "Your courage is contagious. Keep fighting.",
          "The storm does not break you. It reveals you.",
          "You are the ancestor of someone who survived worse.",
          "The survivor trusts the process, even when it hurts.",
          "Your pain is a chapter, not the whole book.",
          "The survivor does not compete. They complete.",
          "The fire refines you. Do not fear it.",
          "You are not the rubble. You are the builder.",
          "The survivor's motto: I am still here.",
          "Your survival is the beginning of everything."
        ],
        Builder: [
          "Build your empire one brick at a time.",
          "The system is the secret.",
          "Create. Iterate. Improve. Repeat.",
          "Your craft is your legacy.",
          "The builder does not wait for permission.",
          "Solve a problem every day.",
          "Progress over perfection.",
          "The scaffolding is not the building. Keep constructing.",
          "Your ideas are worthless without execution.",
          "The blueprint is a promise. The action is the delivery.",
          "Build for the long game.",
          "The builder knows that small hinges swing big doors.",
          "Shipping beats perfection.",
          "Your portfolio is your resume.",
          "The foundation is invisible but essential.",
          "Build assets, not liabilities.",
          "The builder is patient with the process but impatient with inaction.",
          "Your network is your net worth. Build it.",
          "The builder learns to love the boring work.",
          "Every master was once a disaster. Keep building.",
          "The prototype is the first step.",
          "Your systems will save you.",
          "The builder does not fear failure. They fear not trying.",
          "Compound effort is the builder's best friend.",
          "The architect dreams. The builder executes.",
          "Your daily actions are the bricks of your future.",
          "The builder knows that done is better than perfect.",
          "Create value. Everything else is noise.",
          "The builder's workshop is their mind. Keep it clean.",
          "Your mistakes are blueprints for success.",
          "The builder does not wait for inspiration. They start working.",
          "The structure is tested by the storm. Build it well.",
          "Your first draft will be ugly. That is okay.",
          "The builder focuses on the process, not the result.",
          "Your legacy is built in the mundane hours.",
          "The builder knows that consistency is the engine of growth.",
          "Build something that outlasts you.",
          "The builder's mantra: Start before you are ready.",
          "Your craft is a conversation with the future.",
          "The builder embraces constraints. They breed creativity.",
          "The feedback loop is the builder's best tool.",
          "Build for the user. Even if the user is your future self.",
          "The builder does not compare. They construct.",
          "Your work is a gift. Package it well.",
          "The builder knows that the first step is the hardest. Take it anyway.",
          "The scaffold is not the cathedral. Keep building.",
          "Build in public. Learn in public.",
          "Your failures are the tuition for your success.",
          "The builder does not ask for permission. They ask for forgiveness later.",
          "The blueprint is flexible. The vision is not.",
          "Build systems that do not rely on motivation.",
          "The builder's currency is action.",
          "Your portfolio is a garden. Tend to it daily.",
          "The builder knows that repetition is the mother of skill.",
          "Build the thing that scares you.",
          "The builder's workshop is never finished. That is the point.",
          "Your work is the answer to your prayers.",
          "The builder does not need a title. They need results.",
          "The foundation is laid in the dark. Keep digging.",
          "Your process is your product. Hone it.",
          "The builder knows that the best time to start was yesterday. The second best time is now.",
          "Build bridges, not walls.",
          "The builder's legacy is in the details.",
          "Your craft is a mirror. It shows you who you are.",
          "The builder does not wait for the muse. They chase it.",
          "The prototype is not the product. It is the teacher.",
          "Build for abundance, not scarcity.",
          "The builder's mind is a laboratory. Experiment constantly.",
          "Your work is a hammer. Swing it daily.",
          "The builder knows that the path is built by walking it.",
          "Build something that makes you proud.",
          "The builder's notebook is their greatest asset.",
          "Your constraints are your creative fuel.",
          "The builder does not fear the blank page. They fill it.",
          "The architecture is the invisible hand. Trust it.",
          "Build your tribe. They will build with you.",
          "The builder's mantra: Just ship.",
          "Your failures are the raw material. Forge them into success.",
          "The builder knows that the map is not the territory.",
          "Build the minimum viable product. Then improve it.",
          "The builder's joy is in the making.",
          "Your work is a conversation with your past self.",
          "The builder does not seek applause. They seek progress.",
          "The scaffold is temporary. The building is forever.",
          "Build systems that serve you, not enslave you.",
          "The builder's greatest tool is curiosity.",
          "Your mistakes are the mortar between the bricks of success.",
          "The builder does not wait for the perfect moment. They make it.",
          "The blueprint is a dream. The hammer is reality.",
          "Build with intention, not impulse.",
          "The builder's workshop is their sanctuary.",
          "Your work is the bridge between who you are and who you want to be.",
          "The builder knows that the process is the reward.",
          "Build something that solves a problem you have.",
          "The builder's legacy is in the lives they touch.",
          "Your daily practice is the cathedral. Build it.",
          "The builder does not fear the revision. They welcome it.",
          "The scaffold is not the enemy. It is the ally."
        ],
        Focus: [
          "Single-task like a laser.",
          "The deep work is the only work that matters.",
          "Ignore the noise. Pursue the signal.",
          "Tunnel vision on what matters.",
          "Distraction is the thief of progress.",
          "Your attention is your most valuable currency. Spend it wisely.",
          "One thing at a time. Done well.",
          "The focused mind moves mountains.",
          "Cut the clutter. Chase clarity.",
          "The zone is a place. Live there.",
          "Do not multitask. Multiply results by focusing.",
          "Your brain is not a browser. Close the tabs.",
          "The hour of power changes everything.",
          "Silence the phone. Silence the doubt. Work.",
          "The focused few achieve the extraordinary.",
          "Your to-do list is a suggestion. Your focus is the command.",
          "The rabbit chases two hares and catches none.",
          "The power of now is the power of one thing.",
          "Deep work is the shortcut to mastery.",
          "Your attention span is a muscle. Strengthen it.",
          "The distraction is a drug. Go cold turkey.",
          "The focused worker is the most dangerous person in the room.",
          "Your priorities are not what you say. They are what you focus on.",
          "The flow state is the cheat code.",
          "Do not let the urgent kill the important.",
          "The focused mind is a fortress.",
          "Your environment is your first line of defense. Protect it.",
          "One hour of focus beats eight hours of fragmentation.",
          "The sniper kills with one bullet. Be the sniper.",
          "Your focus determines your reality.",
          "The work expands to fill the time. So shrink the time.",
          "The focused few are the remembered few.",
          "Your mind is a spotlight. Shine it on what matters.",
          "The distraction is an invitation to mediocrity. Decline it.",
          "The depth of your focus determines the height of your success.",
          "Your next level requires deeper focus.",
          "The warrior concentrates on the single blow.",
          "Your phone is a trap. Do not look.",
          "The focused hour is the seed of the extraordinary day.",
          "Do not switch tasks. Switch off distractions.",
          "Your focus is your superpower. Unleash it.",
          "The monk works in silence. So should you.",
          "Your brain is a engine. Run it on one fuel at a time.",
          "The focused mind is a clean mind.",
          "The result is in the repetition of focus.",
          "Your attention is a beam. Focus it until it burns.",
          "The noise is a test. Ignore it.",
          "Your work deserves your full presence.",
          "The focused worker finishes before the distracted one starts.",
          "Your mind is a garden. Weed out the distractions.",
          "The zone is not a mystery. It is a discipline.",
          "Your focus is a muscle. Exercise it daily.",
          "The hour before noon is worth two after. Use it.",
          "The distraction is a thief. Lock the door.",
          "Your focus is the difference between busy and productive.",
          "The laser does not diffuse. Neither should you.",
          "Your attention is a contract with yourself. Keep it.",
          "The focused hour is the key to the free day.",
          "Do not let the notification control your nervous system.",
          "Your focus is your freedom.",
          "The monk works. The amateur scrolls. Choose.",
          "Your deep work is your competitive advantage.",
          "The focused mind is a quiet mind.",
          "Your output is a function of your focus.",
          "The distraction is a lie. Do not believe it.",
          "Your focus is the bridge between intention and result.",
          "The sniper breathes. The amateur fidgets. Focus.",
          "Your attention is your life. Do not waste it.",
          "The focused hour is the investment that pays forever.",
          "Do not let the urgent steal from the important.",
          "Your focus is the antidote to overwhelm.",
          "The master does one thing. The fool does everything.",
          "Your mind is a mirror. Clean it with focus.",
          "The deep work session is a meeting with your future self.",
          "Your attention is a spotlight. Shine it on the right stage.",
          "The distraction is a seduction. Refuse it.",
          "Your focus is the engine of your will.",
          "The monk does not check his phone. Neither should you.",
          "Your focus is your respect for your work.",
          "The hour of power is the hour of silence.",
          "Do not let the noise become your master.",
          "Your focus is the difference between drowning and swimming.",
          "The focused mind is a calm mind.",
          "Your attention is a flame. Do not let it flicker.",
          "The master works in the zone. The amateur works in the noise.",
          "Your focus is your commitment to excellence.",
          "The distraction is a doorway to regret. Do not enter.",
          "Your focus is the paintbrush of your reality.",
          "The deep work is the deep life.",
          "Your attention is the currency of the soul. Spend it on what matters.",
          "The focused hour is the rebellion against the chaotic world.",
          "Do not let the ping control your pulse.",
          "Your focus is your shield against mediocrity.",
          "The master ignores. The amateur reacts. Focus.",
          "Your mind is a temple. Keep it free of distractions.",
          "The focused worker creates the masterpiece.",
          "Your attention is your inheritance. Protect it.",
          "The zone is waiting. Enter it."
        ],
        Recovery: [
          "Rest is not a reward. It is a requirement.",
          "Healing is not linear. Be patient with yourself.",
          "Your body is whispering. Listen before it screams.",
          "The pause is productive.",
          "Recovery is where the growth happens.",
          "You cannot pour from an empty cup. Fill yours first.",
          "Sleep is the ultimate performance enhancer.",
          "The break is not the enemy. Burnout is.",
          "Your muscles grow during rest, not during the workout.",
          "The mind needs silence to reset.",
          "Healing is an active process. Do the work.",
          "The day off is part of the plan.",
          "Your nervous system needs a break. Give it one.",
          "The rest day is the secret to the strong day.",
          "Recovery is not laziness. It is strategy.",
          "The wound heals in the dark. So do you.",
          "Your best work comes from a rested mind.",
          "The nap is a weapon. Use it.",
          "Healing is a form of strength.",
          "The pause is not the end. It is the reset.",
          "Your body is a temple. Rest is the renovation.",
          "The recovery day is the investment in tomorrow.",
          "You are not a machine. Stop acting like one.",
          "The rest is the resistance against burnout.",
          "Your mind needs a vacation from itself.",
          "Healing takes time. Take the time.",
          "The break is the bridge to the breakthrough.",
          "Your sleep quality determines your life quality.",
          "The rest is not the enemy of progress. It is the partner.",
          "Your cells repair when you sleep. Let them work.",
          "The pause is the power.",
          "Recovery is the forgotten discipline. Master it.",
          "Your best ideas come when you rest.",
          "The nap is the reset button.",
          "Healing is a marathon, not a sprint.",
          "Your body knows what it needs. Listen.",
          "The rest day is the most important training day.",
          "Your mind is a garden. Rest is the rain.",
          "The break is not a weakness. It is wisdom.",
          "Recovery is the secret to longevity.",
          "Your spirit needs stillness to recharge.",
          "The pause is the propeller.",
          "Healing is a form of courage.",
          "Your nervous system is not a light switch. Dim it slowly.",
          "The rest is the resistance against the grind culture.",
          "Your best self emerges from rest, not from exhaustion.",
          "The nap is the cheat code to creativity.",
          "Healing is a practice. Practice it daily.",
          "Your body is a battery. Recharge before it dies.",
          "The pause is the path to the peak.",
          "Recovery is the art of doing nothing well.",
          "Your mind needs boredom to spark brilliance.",
          "The rest is the rocket fuel.",
          "Your sleep is the foundation of everything.",
          "The break is the beginning of the breakthrough.",
          "Healing is not a sign of weakness. It is a sign of humanity.",
          "Your best work is born from a rested soul.",
          "The nap is the ninja move.",
          "Recovery is the rhythm of life. Honor it.",
          "Your heart needs rest to beat stronger.",
          "The pause is the performance.",
          "Healing is a gift you give yourself.",
          "Your body is a instrument. Rest is tuning it.",
          "The rest is the rebellion against the hustle.",
          "Your mind needs white space.",
          "The break is the blessing.",
          "Recovery is the foundation of resilience.",
          "Your sleep is the secret weapon.",
          "The rest is the reward for the effort.",
          "Healing is the hero's journey inward.",
          "Your best days come after your best nights.",
          "The nap is the natural healer.",
          "Recovery is the practice of self-respect.",
          "Your body is a temple. Rest is the worship.",
          "The pause is the power source.",
          "Healing is the process of becoming whole again.",
          "Your mind needs the silence to find the signal.",
          "The rest is the root of the rise.",
          "Recovery is the quiet before the roar.",
          "Your sleep is the superpower.",
          "The break is the builder.",
          "Healing is the art of letting go.",
          "Your best work is the work of a rested mind.",
          "The nap is the necessity.",
          "Recovery is the rhythm. Do not break it.",
          "Your body is a chronicle of your rest. Write a good story.",
          "The pause is the protector.",
          "Healing is the path to power.",
          "Your mind needs the downtime to uptime.",
          "The rest is the recipe for the rise.",
          "Recovery is the science of strength.",
          "Your sleep is the salvation.",
          "The break is the blessing in disguise.",
          "Healing is the hero's work.",
          "Your best self is a rested self.",
          "The nap is the necessity, not the luxury.",
          "Recovery is the return to yourself."
        ],
        Confidence: [
          "You are enough. Right now. Exactly as you are.",
          "Walk like you own the room. Because you do.",
          "Your voice matters. Use it.",
          "The imposter syndrome is a liar. Do not believe it.",
          "Confidence is not 'they will like me'. Confidence is 'I will be fine if they do not'.",
          "Your worth is not negotiable.",
          "Speak your truth. Even if your voice shakes.",
          "You were born to be real, not to be perfect.",
          "The mirror sees you. See yourself.",
          "Your opinion of yourself is the only one that matters.",
          "Confidence is the memory of success.",
          "You have survived every challenge. You will survive this.",
          "Your uniqueness is your power.",
          "Stand tall. Even when you are scared.",
          "The confident person asks for what they want.",
          "You are not for everyone. That is okay.",
          "Your presence is a gift. Give it freely.",
          "Confidence is the willingness to be misunderstood.",
          "You deserve to take up space.",
          "Your self-worth is your birthright.",
          "The confident mind is a quiet mind.",
          "You are the author of your own story. Write boldly.",
          "Your flaws are not your identity. Your courage is.",
          "Confidence is not arrogance. It is self-respect.",
          "You have the right to say no.",
          "Your past does not determine your future. Your belief does.",
          "The confident person fails forward.",
          "You are not your mistakes. You are your resilience.",
          "Your heart knows the way. Trust it.",
          "Confidence is the ability to be at peace with uncertainty.",
          "You are worthy of love and success.",
          "Your voice is a power. Amplify it.",
          "The confident person does not compare.",
          "You are the CEO of your life. Act like it.",
          "Your self-talk is the script. Rewrite it.",
          "Confidence is the product of action.",
          "You are not afraid of the dark. You are afraid of what is in it. Face it.",
          "Your potential is unlimited.",
          "The confident person embraces discomfort.",
          "You have everything you need inside you.",
          "Your authenticity is your superpower.",
          "Confidence is the trust in your ability to handle any outcome.",
          "You are not behind. You are on your own path.",
          "Your courage is stronger than your fear.",
          "The confident person asks for help.",
          "You are the solution to the problem you see.",
          "Your boundaries are not walls. They are doors.",
          "Confidence is the freedom to be yourself.",
          "You are not a victim of circumstance. You are the master of response.",
          "Your imperfections are the beauty marks of your soul.",
          "The confident person celebrates others.",
          "You are the light in your own life.",
          "Your self-doubt is a liar. Fire it.",
          "Confidence is the willingness to be seen.",
          "You are not your anxiety. You are the one watching it.",
          "Your strength is in your softness.",
          "The confident person rests without guilt.",
          "You are the creator of your own confidence.",
          "Your value does not decrease based on someone's inability to see it.",
          "Confidence is the antidote to the approval addiction.",
          "You are the hero of your own journey.",
          "Your voice is a song. Sing it loud.",
          "The confident person fails publicly.",
          "You are not the opinion of others.",
          "Your intuition is your compass. Follow it.",
          "Confidence is the courage to start before you are ready.",
          "You are the architect of your own esteem.",
          "Your authenticity is your armor.",
          "The confident person says I love you first.",
          "You are not your fear. You are the one feeling it.",
          "Your dreams are not delusions. They are blueprints.",
          "Confidence is the trust in your own resilience.",
          "You are the source of your own validation.",
          "Your self-respect is the foundation of everything.",
          "The confident person walks away when necessary.",
          "You are not the rejection. You are the one who risked.",
          "Your confidence is a practice. Practice it daily.",
          "Confidence is the belief in your ability to figure it out.",
          "You are the owner of your own presence.",
          "Your peace is more important than their approval.",
          "The confident person apologizes when wrong.",
          "You are not your insecurity. You are the one observing it.",
          "Your courage is contagious.",
          "Confidence is the willingness to be bad at something new.",
          "You are the artist of your own life.",
          "Your self-belief is the seed of your success.",
          "The confident person is not afraid to be seen trying.",
          "You are not your past. You are your potential.",
          "Your power is in your presence.",
          "Confidence is the freedom from the need to impress.",
          "You are the master of your own mindset.",
          "Your worth is not a question. It is a fact.",
          "The confident person asks for what they need.",
          "You are not the criticism. You are the one who risked.",
          "Your confidence is your crown. Wear it.",
          "Confidence is the decision to trust yourself.",
          "You are the reason someone believes in miracles."
        ],
        Heartbreak: [
          "The broken heart opens wider than it ever closed.",
          "You are not the wound. You are the healing.",
          "The love you gave was not wasted. It was practice.",
          "Grief is love with nowhere to go. Let it flow.",
          "Your heart is not broken. It is expanding.",
          "The tears are the tide washing away the old.",
          "You will love again. Differently. Better.",
          "The pain is the price of the depth. Pay it.",
          "Your heart is a muscle. It will grow stronger.",
          "The ending is the beginning of something new.",
          "You are not the rejection. You are the one who risked love.",
          "The silence is not empty. It is full of you.",
          "Your grief is sacred. Honor it.",
          "The love you lost taught you what you need.",
          "You are not the loneliness. You are the one surviving it.",
          "The heartbreak is the breaking open of the seed.",
          "You are not the pain. You are the one feeling it.",
          "The tears are the rain that waters the new garden.",
          "Your vulnerability is your strength.",
          "The memory fades. The love does not. That is okay.",
          "You are not the absence. You are the presence of your own becoming.",
          "The healing is not forgetting. It is integrating.",
          "Your heart is a phoenix. It will rise.",
          "The loss is the lesson. Learn it.",
          "You are not the ghost. You are the one haunting your own growth.",
          "The empty space is the room for something new.",
          "Your sorrow is the shadow of your love. Both are real.",
          "The heartbreak is the crack that lets the light in.",
          "You are not the ending. You are the intermission.",
          "The tears are the forgiveness you give yourself.",
          "Your pain is the proof you are alive. Keep living.",
          "The goodbye is the doorway to the hello.",
          "You are not the broken one. You are the mending one.",
          "The grief is the tide. Let it ebb and flow.",
          "Your heart remembers. That is not a curse. It is a gift.",
          "The heartbreak is the fire that forges the new you.",
          "You are not the loss. You are the one who loved.",
          "The silence is the song of your own soul.",
          "Your tears are the paint for your new masterpiece.",
          "The healing is a spiral. Do not rush it.",
          "You are not the wound. You are the one nursing it.",
          "The grief is the guest. Let it stay, then let it leave.",
          "Your heart is not shattered. It is scattered. Gather it gently.",
          "The heartbreak is the rain that clears the air.",
          "You are not the sadness. You are the one holding it.",
          "The love was real. The pain is real. Both are valid.",
          "Your tears are the baptism into the new.",
          "The goodbye is not the end of love. It is the transformation of it.",
          "You are not the broken heart. You are the one healing it.",
          "The grief is the weight. You will grow strong enough to carry it.",
          "Your heart is a house. Rebuild it room by room.",
          "The heartbreak is the night before the dawn.",
          "You are not the ache. You are the one breathing through it.",
          "The memories are not the prison. They are the teachers.",
          "Your tears are the rain that grows the new forest.",
          "The loss is the space where you will plant the new.",
          "You are not the loneliness. You are the one learning to be alone.",
          "The grief is the river. Let it carry you to the sea.",
          "Your heart is a garden. The heartbreak is the compost.",
          "The heartbreak is the chisel that reveals the statue.",
          "You are not the pain. You are the one surviving the pain.",
          "The love you gave was not wasted. It was the tuition.",
          "Your tears are the medicine. Swallow them.",
          "The goodbye is the graduation. You passed.",
          "You are not the wound. You are the one bandaging it.",
          "The grief is the storm. You are the shelter.",
          "Your heart is a muscle. Tears are the workout.",
          "The heartbreak is the earthquake that reveals the gold.",
          "You are not the broken one. You are the mender.",
          "The memories are the ghosts. Let them visit, then let them leave.",
          "Your tears are the solvent dissolving the old.",
          "The loss is the teacher. The lesson is love.",
          "You are not the emptiness. You are the one filling it.",
          "The grief is the winter. Spring is coming.",
          "Your heart is a book. The heartbreak is the chapter you skip, then reread.",
          "The heartbreak is the flood that cleanses the land.",
          "You are not the pain. You are the one holding the pain.",
          "The love was the lesson. The loss is the exam.",
          "Your tears are the tears of the phoenix.",
          "The goodbye is the beginning of the hello to yourself.",
          "You are not the scar. You are the healing tissue.",
          "The grief is the night. You are the star.",
          "Your heart is a compass. The heartbreak is the recalibration.",
          "The heartbreak is the wind that breaks the old branches.",
          "You are not the broken one. You are the one gluing the pieces with gold.",
          "The memories are the tattoos on your soul. They are beautiful.",
          "Your tears are the ocean. You are the sailor.",
          "The loss is the door. You are the key.",
          "You are not the hurt. You are the one who loved enough to hurt.",
          "The grief is the clay. You are the potter.",
          "Your heart is a drum. The heartbreak is the rhythm.",
          "The heartbreak is the fire that burns the old forest.",
          "You are not the ashes. You are the new growth.",
          "The love was the song. The heartbreak is the silence between notes.",
          "Your tears are the rain that fills the new lake."
        ],
        "Locked In": [
          "Lock the doors. Silence the phone. Work.",
          "The obsession is the edge.",
          "Tunnel vision. No exits.",
          "You are not tired. You are unfocused. Relock.",
          "The grind does not stop. Neither do you.",
          "Eyes on the prize. Hands on the work.",
          "The zone is your home. Live there.",
          "No notifications. No distractions. No excuses.",
          "The mission is everything.",
          "Locked in means locked out of comfort.",
          "Your focus is your obsession. Feed it.",
          "The world does not exist. Only the work.",
          "The obsession is the path to mastery.",
          "Locked in until it is done.",
          "Your rhythm is your religion.",
          "No scrolling. No snoozing. No stopping.",
          "The target is the only thing that matters.",
          "Locked in means in love with the process.",
          "Your mind is a vault. Keep it locked on the goal.",
          "The obsession is not a choice. It is a necessity.",
          "Locked in until they notice. Then locked in harder.",
          "Your environment is your enemy. Fortify it.",
          "The flow state is the destination. Never leave.",
          "Locked in means deaf to the noise.",
          "Your focus is your superpower. Activate it.",
          "The obsession is the shortcut.",
          "Locked in until the work is unrecognizable.",
          "Your brain is a weapon. Aim it.",
          "No breaks. No doubts. No deviation.",
          "Locked in means locked in to the result.",
          "Your attention is your life. Guard it.",
          "The obsession is the difference between good and great.",
          "Locked in until the vision becomes reality.",
          "Your will is the lock. Your work is the key.",
          "No distractions. No discussions. Only execution.",
          "Locked in means married to the mission.",
          "Your focus is a fire. Feed it until it burns the house down.",
          "The obsession is the only antidote to average.",
          "Locked in until the critics are silent.",
          "Your mind is a laser. Do not diffuse it.",
          "No exit strategy. Only victory.",
          "Locked in means locked out of fear.",
          "Your obsession is your legacy.",
          "The flow state is the cheat code. Stay there.",
          "Locked in until the impossible looks easy.",
          "Your focus is your fingerprint. Unique and powerful.",
          "No mercy on your distractions.",
          "Locked in means in the zone and never leaving.",
          "Your will is the hammer. The work is the nail.",
          "The obsession is the engine.",
          "Locked in until they wonder how you did it.",
          "Your focus is a magnet. Attract only what matters.",
          "No apologies for the obsession.",
          "Locked in means blind to the noise.",
          "Your mind is a fortress. Nothing gets in.",
          "The obsession is the rebellion against mediocrity.",
          "Locked in until the goal is a memory.",
          "Your attention is a contract. Do not break it.",
          "No surrender. No retreat. No regret.",
          "Locked in means in love with the hard work.",
          "Your focus is the blade. Sharpen it daily.",
          "The obsession is the master key.",
          "Locked in until the voice in your head is quiet.",
          "Your will is the wall. The work is the door.",
          "No excuses. Only action.",
          "Locked in means locked on the target.",
          "Your mind is the cockpit. Do not look away.",
          "The obsession is the fire. The work is the fuel.",
          "Locked in until the finish line fades.",
          "Your focus is your weapon. Do not drop it.",
          "No days off from the obsession.",
          "Locked in means deaf to the doubters.",
          "Your will is the compass. The work is the journey.",
          "The obsession is the lighthouse.",
          "Locked in until the work speaks for itself.",
          "Your focus is the anchor. Hold fast.",
          "No compromise. No negotiation. No quitting.",
          "Locked in means locked into the now.",
          "Your mind is the mission. Protect it.",
          "The obsession is the avalanche. Start it.",
          "Locked in until the ordinary becomes extraordinary.",
          "Your focus is the arrow. Aim true.",
          "No looking back. Only forward.",
          "Locked in means locked into the process.",
          "Your will is the flame. The work is the oxygen.",
          "The obsession is the only option.",
          "Locked in until the vision hurts.",
          "Your focus is the lens. Burn the target.",
          "No half measures. Only full send.",
          "Locked in means locked out of the old self.",
          "Your mind is the engine. Redline it.",
          "The obsession is the current. Swim with it.",
          "Locked in until the dreams become plans.",
          "Your focus is the chisel. Carve the masterpiece.",
          "No distractions. Only direction.",
          "Locked in means locked into greatness.",
          "Your will is the storm. The work is the lightning."
        ],
        "Anti-Procrastination": [
          "Start before you are ready.",
          "The five minute rule: just begin.",
          "Tomorrow is a lie. Do it now.",
          "Do it badly. Just do it.",
          "Action cures anxiety.",
          "The hardest part is the first step. Take it.",
          "No zero days. Ever.",
          "Rip the bandaid off now.",
          "Put your phone away. Go.",
          "Motion creates momentum.",
          "The perfect moment is a myth. Start now.",
          "Your future self is begging you. Do it now.",
          "The task is not the enemy. The delay is.",
          "Break it into bites. Eat the first one.",
          "The countdown is three seconds. Go.",
          "Your feelings are irrelevant. The action is all.",
          "Do not think. Do.",
          "The procrastination is the thief of the life.",
          "Start small. Start stupid. Just start.",
          "Your to-do list is a lie until you start.",
          "The first minute is the hardest. Survive it.",
          "Do it now. Thank yourself later.",
          "The delay is the cost. Pay it now.",
          "Your brain is lying. Do not listen.",
          "The beginning is ugly. Embrace it.",
          "Action before motivation.",
          "Do not wait for the mood. Create it.",
          "The procrastination is the fear of imperfection. Be imperfect now.",
          "Your timer is your friend. Set it for five minutes.",
          "The hardest step is out the door. Open it.",
          "Do it now. Or regret it later. Choose.",
          "Your future self does not want to do this. Do it for them.",
          "The task is a monster. The first punch wins.",
          "Stop planning. Start doing.",
          "The procrastination is the comfort zone. Leave it.",
          "Your will is a muscle. Flex it with one small action.",
          "Do not let the perfect be the enemy of the done.",
          "The first draft is garbage. Write it anyway.",
          "Your resistance is the signal. Do the opposite.",
          "The done is better than the perfect.",
          "Your starting point does not matter. The starting does.",
          "The procrastination is the debt. Pay it in action.",
          "Do it now. Make it pretty later.",
          "Your fear is the compass. Move toward it.",
          "The five seconds are all you need. Go.",
          "The task is not as bad as the dread. Prove it.",
          "Your anxiety is the flame. Action is the water.",
          "Do not overthink. Overdo.",
          "The procrastination is the habit. Break it with one action.",
          "Your starting is the victory.",
          "The first step is the only step you need to think about.",
          "Do it now. The universe will rearrange.",
          "Your resistance is the dragon. Slay it with one click.",
          "The ugly start is the beautiful finish.",
          "Your future self is watching. Do not disappoint them.",
          "The procrastination is the delay of joy. Stop it.",
          "Do it now. The relief is immediate.",
          "Your mind is the excuse machine. Turn it off.",
          "The first minute is the down payment on the finished product.",
          "The action is the antidote to the paralysis.",
          "Do it now. The energy will follow.",
          "Your starting is the only thing that matters.",
          "The procrastination is the illusion. Action is the truth.",
          "Do it badly. Improve it later.",
          "Your fear is not the stop sign. It is the start signal.",
          "The beginning is the hardest. Get through it.",
          "Your first try is the practice. Practice now.",
          "Do it now. The magic happens in the doing.",
          "Your hesitation is the enemy. Attack it.",
          "The start is the end of the procrastination.",
          "Do it now. The how will appear.",
          "Your perfectionism is the prison. Escape with one action.",
          "The first step is the only step you control.",
          "Do it now. The motivation will chase you.",
          "Your excuse is the wall. Knock it down.",
          "The procrastination is the thief. Catch it.",
          "Do it now. The relief is the reward.",
          "Your starting is the revolution.",
          "The first five minutes are the key. Use them.",
          "Do it now. The rest is easy.",
          "Your fear is the fuel. Burn it.",
          "The procrastination is the loop. Break it.",
          "Do it now. The world will not end.",
          "Your action is the alarm. Wake up.",
          "The start is the hardest. Then it is just work.",
          "Do it now. The outcome is secondary.",
          "Your resistance is the test. Pass it.",
          "The first step is the only one you need to think about. Take it.",
          "Do it now. The future you will thank you.",
          "Your inaction is the disease. Action is the cure.",
          "The start is the decision. Make it.",
          "Do it now. The fear will shrink.",
          "Your procrastination is the weight. Lift it.",
          "The first minute is the victory. Claim it.",
          "Do it now. The flow will follow.",
          "Your beginning is the revolution.",
          "The start is the end of the waiting.",
          "Do it now. The rest is just details.",
          "Your action is the magic. Cast the spell."
        ]
      };
      
      // Fallback: ensure every mode has at least 10 messages
      for (let mode of this.allModes) {
        if (!this.messagesMap[mode] || this.messagesMap[mode].length < 10) {
          this.messagesMap[mode] = this.messagesMap[mode] || [];
          while(this.messagesMap[mode].length < 10) {
            this.messagesMap[mode].push("Keep pushing forward. You've got this.");
          }
        }
      }
    },

    // =============================================
    // CORE FUNCTIONALITY METHODS
    // =============================================
    
    /**
     * randomMessageFromMode - Selects a random message from current active mode
     * Updates currentMessage with new random motivational text
     */
    randomMessageFromMode() {
      const arr = this.messagesMap[this.activeMode];
      if (arr && arr.length) {
        const randomIndex = Math.floor(Math.random() * arr.length);
        this.currentMessage = arr[randomIndex];
      } else {
        this.currentMessage = "Stay motivated. You are capable.";
      }
    },

    /**
     * selectMode - Changes the active mindset mode
     * @param {string} mode - The mode to switch to
     * Automatically loads a random message from the new mode
     */
    selectMode(mode) {
      this.activeMode = mode;
      this.randomMessageFromMode();
    },

    /**
     * shuffleAll - Picks a completely random mode AND random message
     * Provides "surprise me" functionality for users
     */
    shuffleAll() {
      const randomModeIndex = Math.floor(Math.random() * this.allModes.length);
      const newMode = this.allModes[randomModeIndex];
      this.activeMode = newMode;
      const modeMessages = this.messagesMap[newMode];
      const randomMsg = modeMessages[Math.floor(Math.random() * modeMessages.length)];
      this.currentMessage = randomMsg;
      this.showToastMessage(`✨ Shuffled: ${newMode} mindset`);
    },

    // =============================================
    // FAVORITES MANAGEMENT
    // Persists user's saved messages to localStorage
    // =============================================
    
    /**
     * favoriteCurrent - Saves the currently displayed message to favorites
     * Prevents duplicate entries by checking existence
     * Adds timestamp for potential future sorting features
     */
    favoriteCurrent() {
      if (!this.currentMessage || !this.activeMode) return;
      
      const exists = this.favorites.some(fav => 
        fav.mode === this.activeMode && fav.text === this.currentMessage
      );
      
      if (exists) {
        this.showToastMessage("Already in favorites ❤️");
        return;
      }
      
      this.favorites.unshift({ 
        mode: this.activeMode, 
        text: this.currentMessage, 
        timestamp: Date.now() 
      });
      this.saveFavoritesToLocal();
      this.showToastMessage("Saved to favorites ⭐");
    },

    /**
     * removeFavorite - Removes a favorite by its index
     * @param {number} index - Position in favorites array
     */
    removeFavorite(index) {
      this.favorites.splice(index, 1);
      this.saveFavoritesToLocal();
      this.showToastMessage("Removed from favorites");
    },

    /**
     * clearAllFavorites - Removes all saved favorites
     * Shows confirmation dialog to prevent accidental deletion
     */
    clearAllFavorites() {
      if (this.favorites.length && confirm("Remove all favorites?")) {
        this.favorites = [];
        this.saveFavoritesToLocal();
        this.showToastMessage("All favorites cleared");
      }
    },

    /**
     * loadFavorite - Loads a saved favorite as the current message
     * @param {Object} fav - Favorite object containing mode and text
     * Switches active mode and displays the saved message
     */
    loadFavorite(fav) {
      this.activeMode = fav.mode;
      this.currentMessage = fav.text;
      this.showToastMessage(`Loaded: ${fav.mode} mindset`);
    },

    /**
     * saveFavoritesToLocal - Persists favorites to browser's localStorage
     * Enables favorites to survive page refreshes and browser restarts
     */
    saveFavoritesToLocal() {
      localStorage.setItem('motiv8_favorites', JSON.stringify(this.favorites));
    },

    // =============================================
    // SHARING & CLIPBOARD
    // Uses Web Share API when available, falls back to clipboard
    // =============================================
    
    /**
     * shareMessage - Shares the current message via native share dialog
     * Falls back to clipboard copy on unsupported browsers or if share fails
     */
    shareMessage() {
      const shareText = `✨ "${this.currentMessage}" — ${this.activeMode} mindset • via Motiv8`;
      
      if (navigator.share) {
        navigator.share({
          title: 'Motiv8 mindset',
          text: shareText,
        }).catch(() => this.copyToClipboard(shareText));
      } else {
        this.copyToClipboard(shareText);
      }
    },

    /**
     * copyToClipboard - Copies text to system clipboard
     * @param {string} text - The text to copy
     * Shows success/failure toast notification
     */
    copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToastMessage("📋 Copied to clipboard!");
      }).catch(() => {
        this.showToastMessage("Couldn't copy, but feel the vibe");
      });
    },

    // =============================================
    // UI HELPER METHODS
    // =============================================
    
    /**
     * showToastMessage - Displays a temporary notification
     * @param {string} msg - Message to display
     * @param {number} duration - How long to show (default 2200ms)
     * Auto-hides after duration and cleans up timeout
     */
    showToastMessage(msg, duration = 2200) {
      this.toast.message = msg;
      this.toast.show = true;
      
      clearTimeout(this.toastTimeout);
      this.toastTimeout = setTimeout(() => {
        this.toast.show = false;
      }, duration);
    },

    /**
     * generateDailyMotivator - Creates a deterministic daily message
     * Uses current date as seed - same message all day for a user
     * Different users may see different messages (based on date only)
     * NO STREAK TRACKING - just a daily touchpoint
     */
    generateDailyMotivator() {
      const today = new Date();
      const dateKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
      
      // Simple hash function to convert date string to number
      let hash = 0;
      for(let i = 0; i < dateKey.length; i++) {
        hash = ((hash << 5) - hash) + dateKey.charCodeAt(i);
        hash |= 0; // Convert to 32-bit integer
      }
      
      const absHash = Math.abs(hash);
      const modeIndex = absHash % this.allModes.length;
      const dailyMode = this.allModes[modeIndex];
      const messagesArr = this.messagesMap[dailyMode] || [];
      const msgIndex = (absHash >> 8) % messagesArr.length;
      const dailyMsg = messagesArr[msgIndex] || "Stay resilient today.";
      
      this.dailyMeta = { mode: dailyMode, message: dailyMsg };
    },

    /**
     * performSearch - Executes search for modes or message text
     * Finds first matching message across all modes
     * Updates current display to show the found message
     */
    performSearch() {
      const query = this.searchQuery.trim().toLowerCase();
      
      if (!query) {
        this.clearSearch();
        return;
      }
      
      let foundMode = null;
      let foundMessage = null;
      
      // Search through all modes and their messages
      for (let mode of this.allModes) {
        const msgs = this.messagesMap[mode];
        const matchMsg = msgs.find(msg => msg.toLowerCase().includes(query));
        if (matchMsg) {
          foundMode = mode;
          foundMessage = matchMsg;
          break;
        }
      }
      
      if (foundMode && foundMessage) {
        this.activeMode = foundMode;
        this.currentMessage = foundMessage;
        this.showToastMessage(`🔍 Found in “${foundMode}”`);
      } else {
        this.showToastMessage(`No message matches “${query}”`);
      }
    },

    /**
     * clearSearch - Resets search query and clears search results
     * Restores full mode list in chips
     */
    clearSearch() {
      this.searchQuery = '';
      this.showToastMessage("Search cleared");
    }
  }
}