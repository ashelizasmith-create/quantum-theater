// The questions. To make a new version:
//   1. change "version" and "updated"
//   2. edit, add, remove or reorder questions
//   3. keep a question's id when you reword it; give a new question a new id
// The id is how the Sheet lines up answers across versions.
//
// The coat check attendant:
//   "aside" is a note shown at the top of a part, or just before a question.
//   "reply" appears once someone has answered. For a choice, one reply per option, in order.
//   Keep jokes away from consent, access, off-table topics and the true/false questions.
//   Turn the whole attendant off with "attendant: false" in config.js.
window.FORM = {
  sign: "Coat check. Leave your coat, your umbrella, and one or two things you've never told anyone.",
  goodbye: {
    before: "We've had this conversation before. It went differently.",
    after: "That's the end of my shift. Get home safe, and please check it's your coat."
  },
  version: "v13",
  updated: "28 December 2026",
  parts: [
    { id: "practical", aside: "Hi. I'm on the coat check until five. I'll take your name, your number, and anything heavy.", form: "before", title: "The practical", intro: "We need two things here: your email, and an answer on consent. Everything else can stay blank.", questions: [
      { id: "name", text: "Name and pronouns", type: "line", voice: false },
      { id: "email", text: "Email", need: "Please add your email, so your ticket can reach you.", hint: "We'll send you a ticket code, in case you want to change or take back your answers.", type: "email", voice: false },
      { id: "phone", text: "A phone number, if we can text you the day of", type: "tel", voice: false },
      { id: "session", text: "Which session you're signing up for, if any", hint: "“No session, just submitting from a distance” is a valid answer.", type: "line", voice: false },
      { id: "access", text: "Anything we should know about access, mobility, hearing, light, food" },
      { id: "off-table", text: "Topics you'd prefer we keep off the table this session", hint: "For example grief, specific relationships, money, bodies. One line is enough. We won't ask why." },
      { id: "what-drew-you", text: "What drew you to this?", hint: "One line." },
      { id: "done-before", text: "Have you done anything like this before?", hint: "Improv, LARP, tabletop RPG, podcast, live performance, a long train ride with a stranger that went somewhere." },
      { id: "quantum-feel", reply: ["Perfect. The particles are also new here.", "That's how it gets you.", "Good. Nobody has finished it.", "Please check them with your umbrella."], text: "How do you feel about quantum mechanics?", type: "choice", voice: false, options: ["Totally new to me", "Vaguely curious", "I've read some", "I have strong opinions"] },
      { id: "quantum-line", reply: ["Excuse me. This is a coat check.", "Done. Check your pockets for somebody else's keys.", "Looking away now.", "We're going to need a bigger coat rack.", "Understood. They've been spoken to."], text: "Which line works on you?", type: "choice", voice: false, options: ["Two-slit me up, baby", "Let's get entangled", "Don't look at me, I'll collapse", "All of them at once", "None. Please keep your particles to yourself."] },
      { id: "consent", aside: "Serious part. No jokes for a minute. Tick only what you mean.", text: "Consent, check all that apply", need: "Please tick at least one. “None of these” is a fine answer.", hint: "You can say no to all of it and still take part.", type: "consent", voice: false, options: [
        { id: "audio-archive", text: "Audio of my session can be used in the research archive" },
        { id: "video-archive", text: "Video can be used in the research archive" },
        { id: "use-in-session", text: "My answers below can be recombined by the system as hints, prompts, or scene seeds during the session" },
        { id: "anon-future", text: "My answers can be anonymized and used in future playtests with other strangers" },
        { id: "distance-seed", text: "I don't have a specific session booked; my answers can be used as seed material for future runs with people I'll never meet" },
        { id: "prototype", text: "I understand this is a prototype and things may break" },
        { id: "quote-feedback", text: "My feedback from before and after the session can be quoted in notes shared with the research team (anonymized unless I say otherwise)" },
        { id: "consent-none", none: true, text: "None of these" }
      ] },
      // Keeps the id "voice-archive" so the script already in the Sheet needs no change.
      { id: "imagination-archive", text: "The imagination archive", need: "Please choose yes or no.", hint: "We're building a long-term archive of how people imagine: the lives they almost lived, the futures they'd share with a stranger. If you'd like your answers to be part of it, tick this box. We'll keep them with no end date, for this piece and for future research and artworks by our team. You can take them back whenever you like.", type: "consent", voice: false, options: [
        { id: "voice-archive", text: "Yes, keep my written answers and voice notes in the imagination archive" },
        { id: "archive-none", none: true, text: "No, keep mine out of the archive" }
      ] }
    ] },
    { id: "small-true-things", form: "before", title: "Small true things", intro: "Short answers. Five words is plenty.", questions: [
      { id: "most-hours", text: "What you spend most of your hours on" },
      { id: "last-city", text: "The last city you lived in that wasn't this one" },
      { id: "place-to-live", reply: "There's a version of you there already. They say the neighbors are loud.", text: "A city or place you've always wanted to live in" },
      { id: "hidden-habit", text: "A habit nobody who sees you at work would guess" },
      { id: "off-resume", text: "Something you're good at that doesn't go on a resume" },
      { id: "song-hundred", reply: "The neighbors have confirmed this.", text: "A song you've played more than a hundred times" },
      { id: "past-2am", text: "The last time you stayed up past 2am, and why" },
      { id: "smell", text: "A smell from before you were twelve, and what made it" },
      { id: "room", text: "A room you still think about" },
      { id: "weather", reply: "Weather requested. Please allow four to six weeks.", text: "The weather you'd choose, and who else it would be good for" },
      { id: "ordered", reply: "Good choice. The other you got the soup.", text: "What you ordered the last time someone else was cooking" }
    ] },
    { id: "grain", aside: "Your coat is fine. It's making friends.", form: "before", title: "Grain", intro: "Slightly longer. A sentence or two.", questions: [
      { id: "waited-for", text: "Something you waited for once. Did it come?" },
      { id: "old-room", text: "Who has your old room now?" },
      { id: "four-am", text: "Something you did at four in the morning" },
      { id: "almost-friend", text: "A person you almost became friends with" },
      { id: "felt-watched", text: "The last time you felt watched" },
      { id: "promise-remembered", text: "A promise someone made you that you still remember" },
      { id: "family-word", text: "A word your family has stopped using" },
      { id: "stranger-depends", text: "What does a stranger depend on you for, without knowing it?" }
    ] },
    { id: "could-be-true", aside: "Shift change. The last attendant clocked out. I have your coat, your file, and a strong feeling we've met.", form: "before", title: "What could be true", open: "tap",
      intro: "These are the ones the system will lean on hardest. Some ask what you'd want to be true. Some are the questions you can only ask a stranger. A few are silly on purpose. The silly ones make space to let the hard ones land. Answer the ones that pull on you. Skip the ones that don't. Short is fine.", questions: [
      { id: "shared-past", text: "If you and a stranger turned out to have shared a past, where would it have happened, and what else was there?" },
      { id: "shared-future", text: "If you and a stranger turned out to share a future, what would you want it to be?" },
      { id: "invented-secret", text: "A secret you'd be willing to invent together with someone you've just met" },
      { id: "dumbest-belief", reply: "For what it's worth, the coat check believed it too.", text: "The dumbest thing you believed as a child" },
      { id: "gesture", text: "A gesture you'd recognize across a crowded room, even from someone you'd never met" },
      { id: "been-waiting", text: "What you'd want someone to say to you if they'd been waiting" },
      { id: "scariest-animal", reply: "It has been told you mean well.", text: "The animal most afraid of you?" },
      { id: "last-lie", text: "The last lie you told that still bothers you" },
      { id: "terrible-news", text: "Who you'd call first with terrible news (no name, just the relation)" },
      { id: "apples-oranges", reply: "In the next room, you said the other one.", text: "Apples or oranges?" },
      { id: "almost-did", text: "What you almost did that would have changed everything" },
      { id: "job-almost", text: "The job you almost took, or the one you still think about" },
      { id: "most-used-app", reply: "It says hello. It misses you already.", text: "Most used app on your phone, and who's on the other end of it?" },
      { id: "almost-became", text: "The person you almost became" },
      { id: "life-version", text: "A version of your life that could have happened but didn't, that you still think about" },
      { id: "both-futures", text: "A decision point in your life where you can still feel both futures open" },
      { id: "two-possibilities", text: "A time you've felt two possibilities at once about something that hadn't resolved yet" },
      { id: "still-linked", text: "Someone or something you still feel linked to, however far away" },
      { id: "love-more-than-one", text: "Have you ever been in love with more than one person at the same time?" },
      { id: "two-lives", text: "Have you ever not been able to decide between two jobs, two cities, two lives? What was each one promising?" },
      { id: "alternate-you", text: "The alternate-you you'd most want to meet" },
      { id: "other-way", text: "Something you've done that still feels like it could have gone the other way" },
      { id: "memory-mixed", text: "If a stranger's memory got mixed with yours, what would you want them to have taken" },
      { id: "embarrassing-song", text: "A song you'd be embarrassed to be caught crying to" },
      { id: "line-said-back", text: "A line you'd want said back to you, in someone else's voice" },
      { id: "promise-already", text: "A promise you'd accept being told you'd already made" },
      { id: "name-robot", reply: "The robot has asked for some time to think about it.", text: "What would a robot name you?" },
      { id: "truth-easier", text: "A truth that would be easier to say if someone else said it first" },
      { id: "carry", text: "Something you'd be willing to carry for someone, or something, you'll never meet" },
      { id: "flat-sparkling", reply: "Noted. The water has been informed.", aside: "You've been here a while. Would you like a chair? The chair is also a stranger.", text: "Flat or sparkling?" },
      { id: "would-notice", text: "What living thing, other than a person, would notice if you were gone?" },
      { id: "one-song", reply: "Now playing, forever. You did this.", text: "One song to listen to for the rest of your life, no changes allowed" },
      { id: "older-than-you", text: "What do you use every week that's older than you?" },
      { id: "before-street", text: "What was here before your street?" },
      { id: "dogs-cats", reply: "Forwarded to a cat. No reply so far.", text: "Dogs or cats? Answer as the animal." },
      { id: "throw-out", reply: "It knows.", text: "The one thing you own that you should throw out, and where it would go next" },
      { id: "last-thing-known", aside: "Two left. These are the heavy coats. Keep them on if you like.", text: "The last thing you'd want a stranger to know about you, offered on purpose" },
      { id: "never-told", text: "The thing you've never told anyone, in whatever form is safe to write" }
    ] },
    { id: "in-the-room", aside: "Nearly at the door. One house rule, and it's a real one: stop always means stop.", form: "before", title: "In the room", intro: "", questions: [
      { id: "stop-signal", text: "A word or small gesture we can agree on that means “I need to stop”", hint: "You can also just say “stop”." },
      { id: "notice", text: "Anything you'd like us to notice about how you play" },
      { id: "good-session", text: "What would make this a good {minutes} minutes for you?" }
    ] },
    // Quantum literacy. The "entangled" question and the four true/false ones repeat in the
    // after form with the same ids, so before and after can be compared. Keep the wording identical.
    { id: "quantum-hunches", form: "before", title: "Quantum hunches", intro: "Guessing is fine, and so is “not sure.” This helps us learn what people bring into the room.", questions: [
      { id: "computer-doing", reply: "We called to check. It put us on hold.", text: "What do you imagine a quantum computer is doing right now?", hint: "Wrong answers welcome." },
      { id: "entangled-words", text: "In your own words, what does “entangled” mean?" },
      { id: "lit-superposition", text: "Before it is measured, a quantum particle can be in a combination of several states at once.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-measurement", text: "Measuring a quantum system can change it.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-entanglement", text: "Two entangled particles can be used to send a message faster than light.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-computing", text: "A quantum computer works by trying every possible answer at once and reading out the right one.", type: "choice", voice: false, options: ["True", "False", "Not sure"] }
    ] },
    // For playtesting the form itself. Delete this part once the form is settled.
    { id: "about-this-form", aside: "Your turn. Look under the counter, check our pockets, tell us everything.", form: "before", title: "About this form", intro: "We're testing the form too. Tell us where it worked and where it lost you.", questions: [
      { id: "form-time", text: "Roughly how long did this take, and did it feel long?" },
      { id: "form-pulled", text: "Which question pulled on you most?" },
      { id: "form-skipped", text: "Which one did you skip, or want to, and why?" },
      { id: "form-voice", text: "Did you record anything? What made you talk, or type?" },
      { id: "form-confused", text: "Anything confusing, or anything you wish we'd asked?" }
    ] },
    { id: "after-the-shift", aside: "You're back. I kept your coat warm. It has questions.", form: "after", title: "After the shift", intro: "Three to five minutes, while the room is still close. Write or talk.", questions: [
      { id: "surprised", text: "What happened in the room that surprised you?" },
      { id: "trust", text: "A moment where you trusted the machine when you shouldn't have, or trusted your gut when you should have trusted the machine" },
      { id: "host", text: "Something the host said or did that you want to remember" },
      { id: "differently", text: "One thing you wish the room had done differently" },
      { id: "came-back", text: "Did anything you told us beforehand come back during the session in a way that landed? Or in a way that misfired?" },
      { id: "entangled-words", text: "In your own words, what does “entangled” mean?" },
      { id: "lit-superposition", text: "Before it is measured, a quantum particle can be in a combination of several states at once.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-measurement", text: "Measuring a quantum system can change it.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-entanglement", text: "Two entangled particles can be used to send a message faster than light.", type: "choice", voice: false, options: ["True", "False", "Not sure"] },
      { id: "lit-computing", text: "A quantum computer works by trying every possible answer at once and reading out the right one.", type: "choice", voice: false, options: ["True", "False", "Not sure"] }
    ] }
  ]
};
