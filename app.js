// ── Vocabulary Dataset (~400 words) ──────────────────────────────
const VOCAB_DATA = [
  // A
  { word: "Abate", pos: "Verb", definition: "Become less intense or widespread.", antonym: "Intensify", example: "The storm suddenly abated." },
  { word: "Aberration", pos: "Noun", definition: "A departure from what is normal or expected.", antonym: "Normality", example: "The outbreak of violence was an aberration." },
  { word: "Abstruse", pos: "Adjective", definition: "Difficult to understand; obscure.", antonym: "Clear", example: "He presented an abstruse philosophical inquiry." },
  { word: "Acerbic", pos: "Adjective", definition: "Sharp and forthright; biting in tone or manner.", antonym: "Mild", example: "His acerbic wit could sting even his closest friends." },
  { word: "Acrimony", pos: "Noun", definition: "Bitterness or ill feeling, especially in speech or manner.", antonym: "Goodwill", example: "The dispute was settled without acrimony." },
  { word: "Acumen", pos: "Noun", definition: "The ability to make good judgments and quick decisions.", antonym: "Stupidity", example: "She had remarkable business acumen." },
  { word: "Admonish", pos: "Verb", definition: "Warn or reprimand someone firmly.", antonym: "Praise", example: "He was admonished for arriving late." },
  { word: "Adroit", pos: "Adjective", definition: "Clever or skillful in using the hands or mind.", antonym: "Clumsy", example: "An adroit politician, he was able to balance competing interests." },
  { word: "Affable", pos: "Adjective", definition: "Friendly, good-natured, and easy to talk to.", antonym: "Unfriendly", example: "She was an affable and approachable manager." },
  { word: "Aggrandize", pos: "Verb", definition: "Increase the power, status, or wealth of; make appear greater.", antonym: "Diminish", example: "He used his position to aggrandize himself at others' expense." },
  { word: "Alacrity", pos: "Noun", definition: "Brisk and cheerful readiness.", antonym: "Apathy", example: "She accepted the invitation with alacrity." },
  { word: "Alleviate", pos: "Verb", definition: "Make suffering, deficiency, or a problem less severe.", antonym: "Worsen", example: "The drug can alleviate symptoms of depression." },
  { word: "Aloof", pos: "Adjective", definition: "Not friendly or forthcoming; cool and distant.", antonym: "Friendly", example: "He seemed aloof and uninterested in the conversation." },
  { word: "Altruistic", pos: "Adjective", definition: "Showing a selfless concern for the well-being of others.", antonym: "Selfish", example: "Her altruistic nature led her to volunteer every weekend." },
  { word: "Ambiguous", pos: "Adjective", definition: "Open to more than one interpretation.", antonym: "Explicit", example: "The politician gave an ambiguous answer." },
  { word: "Ambivalent", pos: "Adjective", definition: "Having mixed feelings or contradictory ideas about something.", antonym: "Certain", example: "She felt ambivalent about the job offer abroad." },
  { word: "Ameliorate", pos: "Verb", definition: "Make something bad or unsatisfactory better.", antonym: "Worsen", example: "Measures were taken to ameliorate the situation." },
  { word: "Amicable", pos: "Adjective", definition: "Having a spirit of friendliness; without serious disagreement.", antonym: "Hostile", example: "The two parties reached an amicable settlement." },
  { word: "Anachronism", pos: "Noun", definition: "A thing belonging to a period other than that in which it exists.", antonym: "Contemporary", example: "A dial-up modem today would be a glaring anachronism." },
  { word: "Anarchy", pos: "Noun", definition: "A state of disorder due to absence or non-recognition of authority.", antonym: "Order", example: "The loss of the king threw the kingdom into anarchy." },
  { word: "Anomaly", pos: "Noun", definition: "Something that deviates from what is standard or expected.", antonym: "Norm", example: "The sudden drop in temperature was an anomaly." },
  { word: "Antipathy", pos: "Noun", definition: "A deep-seated feeling of dislike.", antonym: "Affinity", example: "His antipathy towards the new rules was obvious." },
  { word: "Apathy", pos: "Noun", definition: "Lack of interest, enthusiasm, or concern.", antonym: "Enthusiasm", example: "Widespread apathy among voters resulted in low turnout." },
  { word: "Approbation", pos: "Noun", definition: "Approval or praise.", antonym: "Condemnation", example: "She looked to her mentor for approbation after the presentation." },
  { word: "Archaic", pos: "Adjective", definition: "Very old or old-fashioned; belonging to an earlier period.", antonym: "Modern", example: "The archaic legal language was difficult to interpret." },
  { word: "Arduous", pos: "Adjective", definition: "Involving or requiring strenuous effort; difficult.", antonym: "Easy", example: "It was an arduous climb to the summit of the mountain." },
  { word: "Ascertain", pos: "Verb", definition: "Find something out for certain; make sure of.", antonym: "Guess", example: "An attempt to ascertain the cause of the accident." },
  { word: "Assuage", pos: "Verb", definition: "Make an unpleasant feeling less intense; soothe.", antonym: "Aggravate", example: "The letter assuaged the fears of most members." },
  { word: "Astute", pos: "Adjective", definition: "Having an ability to assess situations or people cleverly.", antonym: "Naive", example: "The astute investor recognized the opportunity early." },
  { word: "Atone", pos: "Verb", definition: "Make amends or reparation for a wrong or injury.", antonym: "Offend", example: "He tried to atone for his mistake by working extra hours." },
  { word: "Attenuate", pos: "Verb", definition: "Reduce the force, effect, or value of something.", antonym: "Strengthen", example: "Measures were taken to attenuate the impact of the decision." },
  { word: "Audacious", pos: "Adjective", definition: "Showing a willingness to take surprisingly bold risks.", antonym: "Timid", example: "A series of audacious takeovers shocked the industry." },
  { word: "Auspicious", pos: "Adjective", definition: "Conducive to success; favorable.", antonym: "Ominous", example: "The contract was signed on an auspicious occasion." },
  { word: "Austere", pos: "Adjective", definition: "Severe or strict in manner; having no comforts or luxuries.", antonym: "Lavish", example: "The monk lived an austere life of quiet contemplation." },
  { word: "Avarice", pos: "Noun", definition: "Extreme greed for wealth or material gain.", antonym: "Generosity", example: "His avarice knew no bounds; he hoarded every penny." },
  { word: "Aversion", pos: "Noun", definition: "A strong dislike or disinclination.", antonym: "Attraction", example: "She had a deep aversion to public speaking." },
  // B
  { word: "Banal", pos: "Adjective", definition: "So lacking in originality as to be obvious and boring.", antonym: "Original", example: "Songs with banal, repeated lyrics failed to connect." },
  { word: "Beguile", pos: "Verb", definition: "Charm or enchant, sometimes in a deceptive way.", antonym: "Repel", example: "He was beguiled by her eloquence and grace." },
  { word: "Belligerent", pos: "Adjective", definition: "Hostile and aggressive.", antonym: "Peaceful", example: "A bull-necked, belligerent old man blocked the entrance." },
  { word: "Bemoan", pos: "Verb", definition: "Express discontent or sorrow over something.", antonym: "Celebrate", example: "The critics bemoaned the loss of traditional values." },
  { word: "Benevolent", pos: "Adjective", definition: "Well-meaning and kindly; generous and charitable.", antonym: "Malevolent", example: "The benevolent donor gave millions to charity." },
  { word: "Benign", pos: "Adjective", definition: "Gentle and kindly; not harmful in effect.", antonym: "Malignant", example: "His intentions were entirely benign, despite appearances." },
  { word: "Berate", pos: "Verb", definition: "Scold or criticize someone angrily and at length.", antonym: "Praise", example: "The coach berated the player for missing two practices." },
  { word: "Blithe", pos: "Adjective", definition: "Showing a casual and cheerful indifference to consequences.", antonym: "Anxious", example: "She spoke with a blithe disregard for the danger." },
  { word: "Bolster", pos: "Verb", definition: "Support or strengthen; prop up.", antonym: "Undermine", example: "The fall in interest rates is starting to bolster confidence." },
  { word: "Bombastic", pos: "Adjective", definition: "High-sounding but with little meaning; inflated.", antonym: "Understated", example: "The senator's bombastic speech impressed no one." },
  { word: "Brevity", pos: "Noun", definition: "Concise and exact use of words; shortness of time.", antonym: "Verbosity", example: "Brevity is the soul of wit." },
  { word: "Burgeon", pos: "Verb", definition: "Begin to grow or increase rapidly; flourish.", antonym: "Shrink", example: "The city's suburbs have burgeoned out from the center." },
  // C
  { word: "Cacophony", pos: "Noun", definition: "A harsh, discordant mixture of sounds.", antonym: "Harmony", example: "A cacophony of deafening alarm bells filled the building." },
  { word: "Callous", pos: "Adjective", definition: "Showing or having an insensitive disregard for others.", antonym: "Compassionate", example: "His callous remarks hurt everyone in the room." },
  { word: "Candor", pos: "Noun", definition: "The quality of being open and honest in expression.", antonym: "Deception", example: "She spoke with unusual candor about her struggles." },
  { word: "Capitulate", pos: "Verb", definition: "Cease to resist an opponent or demand; yield.", antonym: "Resist", example: "The army was forced to capitulate after weeks of siege." },
  { word: "Capricious", pos: "Adjective", definition: "Given to sudden and unpredictable changes of mood or behavior.", antonym: "Consistent", example: "A capricious and often brutal administration held power." },
  { word: "Castigate", pos: "Verb", definition: "Reprimand someone severely.", antonym: "Praise", example: "He was castigated for not setting a good example." },
  { word: "Catalyst", pos: "Noun", definition: "A person or thing that precipitates an event.", antonym: "Hindrance", example: "The governor's speech acted as a catalyst for debate." },
  { word: "Caustic", pos: "Adjective", definition: "Sarcastic in a scathing and bitter way.", antonym: "Mild", example: "The players were making caustic comments about the refereeing." },
  { word: "Censure", pos: "Verb", definition: "Express severe disapproval of someone or something officially.", antonym: "Praise", example: "The committee voted to censure the congressman." },
  { word: "Champion", pos: "Verb", definition: "Support the cause of; defend or fight for.", antonym: "Oppose", example: "He has championed the rights of the disabled." },
  { word: "Circumspect", pos: "Adjective", definition: "Wary and unwilling to take risks; cautious.", antonym: "Reckless", example: "A circumspect investor avoids highly speculative ventures." },
  { word: "Coerce", pos: "Verb", definition: "Persuade an unwilling person to do something through force or threats.", antonym: "Persuade", example: "He was coerced into signing the contract under duress." },
  { word: "Cogent", pos: "Adjective", definition: "Clear, logical, and convincing.", antonym: "Vague", example: "She made a cogent argument for expanding the program." },
  { word: "Commensurate", pos: "Adjective", definition: "Corresponding in size or degree; proportionate.", antonym: "Disproportionate", example: "His salary was commensurate with his experience." },
  { word: "Compunction", pos: "Noun", definition: "A feeling of guilt or moral scruple about an action.", antonym: "Indifference", example: "He felt no compunction about lying to save himself." },
  { word: "Conciliatory", pos: "Adjective", definition: "Intended to make someone less angry; placating.", antonym: "Antagonistic", example: "The president adopted a conciliatory tone in negotiations." },
  { word: "Condone", pos: "Verb", definition: "Accept or allow behavior considered wrong to continue.", antonym: "Condemn", example: "The school refused to condone bullying in any form." },
  { word: "Confound", pos: "Verb", definition: "Cause surprise or confusion; prove wrong.", antonym: "Clarify", example: "The new evidence completely confounded the investigators." },
  { word: "Congenial", pos: "Adjective", definition: "Pleasant because of qualities similar to one's own; agreeable.", antonym: "Disagreeable", example: "She found the atmosphere at the new firm congenial." },
  { word: "Consummate", pos: "Adjective", definition: "Having great skill and flair; complete and perfect.", antonym: "Incompetent", example: "He was a consummate professional in every respect." },
  { word: "Contentious", pos: "Adjective", definition: "Causing or likely to cause an argument; controversial.", antonym: "Agreeable", example: "The proposed tax reform was a highly contentious issue." },
  { word: "Contrite", pos: "Adjective", definition: "Feeling or expressing remorse for wrongdoing.", antonym: "Unrepentant", example: "He was genuinely contrite about his past behavior." },
  { word: "Copious", pos: "Adjective", definition: "Abundant in supply or quantity.", antonym: "Sparse", example: "She took copious notes during every lecture." },
  { word: "Corroborate", pos: "Verb", definition: "Confirm or give support to a statement, theory, or finding.", antonym: "Contradict", example: "The witness corroborated the boy's account of the attack." },
  { word: "Credence", pos: "Noun", definition: "Belief in or acceptance of something as true.", antonym: "Skepticism", example: "Her testimony lent credence to his otherwise shaky alibi." },
  { word: "Credulous", pos: "Adjective", definition: "Having or showing too great a readiness to believe things.", antonym: "Suspicious", example: "A ceremony staged for credulous tourists." },
  { word: "Cursory", pos: "Adjective", definition: "Hasty and therefore not thorough or detailed.", antonym: "Thorough", example: "He gave the contract only a cursory glance before signing." },
  { word: "Cynical", pos: "Adjective", definition: "Believing that people are motivated purely by self-interest.", antonym: "Idealistic", example: "After years in politics, she had grown deeply cynical." },
  // D
  { word: "Dauntless", pos: "Adjective", definition: "Showing fearlessness and determination; not discouraged.", antonym: "Timid", example: "The dauntless explorer pressed on through the blizzard." },
  { word: "Dearth", pos: "Noun", definition: "A scarcity or lack of something.", antonym: "Abundance", example: "There is a dearth of evidence linking them to the crime." },
  { word: "Debacle", pos: "Noun", definition: "A sudden and ignominious failure; a complete disaster.", antonym: "Success", example: "The product launch turned into a complete debacle." },
  { word: "Debilitate", pos: "Verb", definition: "Make someone or something very weak or infirm.", antonym: "Strengthen", example: "The illness debilitated him for months afterward." },
  { word: "Decadent", pos: "Adjective", definition: "Characterized by moral or cultural decline; self-indulgent.", antonym: "Austere", example: "The decadent lifestyle of the Roman aristocracy." },
  { word: "Decorum", pos: "Noun", definition: "Behavior in keeping with good taste and propriety.", antonym: "Impropriety", example: "The ceremony was conducted with appropriate decorum." },
  { word: "Defamation", pos: "Noun", definition: "The action of damaging someone's reputation with false statements.", antonym: "Praise", example: "The article was a clear act of defamation." },
  { word: "Deference", pos: "Noun", definition: "Humble submission and respect toward another person.", antonym: "Disrespect", example: "He addressed her with the deference due to her age." },
  { word: "Deleterious", pos: "Adjective", definition: "Causing harm or damage.", antonym: "Beneficial", example: "Smoking has a deleterious effect on health." },
  { word: "Demagogue", pos: "Noun", definition: "A political leader who uses rhetoric to appeal to prejudice over reason.", antonym: "Statesman", example: "The demagogue stirred the crowd with inflammatory speeches." },
  { word: "Demure", pos: "Adjective", definition: "Reserved, modest, and shy.", antonym: "Brazen", example: "She gave a demure smile and looked away." },
  { word: "Deprecate", pos: "Verb", definition: "Express disapproval of; belittle or disparage.", antonym: "Praise", example: "He deprecated his own achievements out of modesty." },
  { word: "Deride", pos: "Verb", definition: "Express contempt for; ridicule.", antonym: "Praise", example: "Critics derided the proposals as clumsy and short-sighted." },
  { word: "Desiccate", pos: "Verb", definition: "Remove the moisture from something, typically to preserve it.", antonym: "Hydrate", example: "The relentless sun desiccated the crops." },
  { word: "Despondent", pos: "Adjective", definition: "In low spirits from loss of hope or courage.", antonym: "Hopeful", example: "She felt utterly despondent after the repeated rejection." },
  { word: "Desultory", pos: "Adjective", definition: "Lacking a plan, purpose, or enthusiasm; going from one thing to another.", antonym: "Systematic", example: "A few people were left, dancing in a desultory fashion." },
  { word: "Deter", pos: "Verb", definition: "Discourage someone from doing something through doubt or fear.", antonym: "Encourage", example: "The high price was enough to deter most potential buyers." },
  { word: "Diatribe", pos: "Noun", definition: "A forceful and bitter verbal attack against someone or something.", antonym: "Compliment", example: "A diatribe against the Roman Catholic Church." },
  { word: "Dichotomy", pos: "Noun", definition: "A division or contrast between two things that are opposed.", antonym: "Synthesis", example: "A rigid dichotomy between science and mysticism." },
  { word: "Diffident", pos: "Adjective", definition: "Modest or shy because of a lack of self-confidence.", antonym: "Confident", example: "A diffident youth who rarely spoke in class." },
  { word: "Digress", pos: "Verb", definition: "Leave the main subject temporarily in speech or writing.", antonym: "Focus", example: "I digressed from the main point and quickly had to recover." },
  { word: "Dilate", pos: "Verb", definition: "Make or become wider, larger, or more open.", antonym: "Contract", example: "Her eyes dilated with horror at the sight." },
  { word: "Dilettante", pos: "Noun", definition: "A person who cultivates an area of interest without real commitment or knowledge.", antonym: "Professional", example: "A wealthy literary dilettante who never finished a book." },
  { word: "Diligent", pos: "Adjective", definition: "Having or showing care and conscientiousness in one's work.", antonym: "Lazy", example: "A diligent student, she never missed a single deadline." },
  { word: "Dirge", pos: "Noun", definition: "A lament for the dead, especially forming part of a funeral rite.", antonym: "Anthem", example: "Singers chanted slow, mournful dirges." },
  { word: "Disabuse", pos: "Verb", definition: "Persuade someone that an idea or belief is mistaken.", antonym: "Deceive", example: "He quickly disabused me of my fanciful notions." },
  { word: "Discern", pos: "Verb", definition: "Perceive or recognize something.", antonym: "Overlook", example: "I can discern no difference between the two policies." },
  { word: "Discordant", pos: "Adjective", definition: "Disagreeing or incongruous; not in harmony.", antonym: "Harmonious", example: "The principle was discordant with claims of inherited worth." },
  { word: "Disparate", pos: "Adjective", definition: "Essentially different in kind; not allowing comparison.", antonym: "Similar", example: "They inhabit disparate worlds of thought." },
  { word: "Disparity", pos: "Noun", definition: "A great difference or inequality.", antonym: "Similarity", example: "There is a growing disparity between the rich and poor." },
  { word: "Dissemble", pos: "Verb", definition: "Conceal one's true motives, feelings, or beliefs.", antonym: "Reveal", example: "An honest, sincere person with no need to dissemble." },
  { word: "Docile", pos: "Adjective", definition: "Ready to accept control or instruction; submissive.", antonym: "Stubborn", example: "The normally docile crowd grew restless by midnight." },
  { word: "Dogmatic", pos: "Adjective", definition: "Inclined to lay down principles as incontrovertibly true.", antonym: "Open-minded", example: "He was too dogmatic to consider alternative perspectives." },
  { word: "Dubious", pos: "Adjective", definition: "Hesitating or doubting; not to be relied upon.", antonym: "Certain", example: "His alibi seemed dubious at best." },
  // E
  { word: "Ebullient", pos: "Adjective", definition: "Cheerful and full of energy.", antonym: "Depressed", example: "She sounded ebullient and happy after the promotion." },
  { word: "Eccentric", pos: "Adjective", definition: "Unconventional and slightly strange; deviating from norms.", antonym: "Conventional", example: "The eccentric professor wore mismatched shoes every day." },
  { word: "Eclectic", pos: "Adjective", definition: "Deriving ideas from a broad and diverse range of sources.", antonym: "Homogeneous", example: "Universities offering an eclectic mix of courses." },
  { word: "Efficacy", pos: "Noun", definition: "The ability to produce a desired or intended result.", antonym: "Inefficacy", example: "There is little information on the efficacy of this treatment." },
  { word: "Egregious", pos: "Adjective", definition: "Outstandingly bad; shocking.", antonym: "Minor", example: "The ruling was an egregious miscarriage of justice." },
  { word: "Elegy", pos: "Noun", definition: "A poem of serious reflection, typically a lament for the dead.", antonym: "Paean", example: "He wrote a moving elegy on his mentor's passing." },
  { word: "Elicit", pos: "Verb", definition: "Evoke or draw out a response, answer, or fact.", antonym: "Suppress", example: "The question elicited an angry reaction from the crowd." },
  { word: "Eloquent", pos: "Adjective", definition: "Fluent or persuasive in speaking or writing.", antonym: "Inarticulate", example: "An eloquent speech that moved the entire audience." },
  { word: "Embellish", pos: "Verb", definition: "Make more attractive by adding details; exaggerate.", antonym: "Simplify", example: "She tended to embellish stories to make them interesting." },
  { word: "Emulate", pos: "Verb", definition: "Match or surpass a person or achievement by imitation.", antonym: "Neglect", example: "Lesser men trying to emulate his greatness." },
  { word: "Endemic", pos: "Adjective", definition: "Regularly found among particular people or in a certain area.", antonym: "Rare", example: "Corruption was endemic throughout the entire region." },
  { word: "Enervate", pos: "Verb", definition: "Cause someone to feel drained of energy or vitality.", antonym: "Invigorate", example: "The oppressive heat enervated us all." },
  { word: "Engender", pos: "Verb", definition: "Cause or give rise to a feeling, situation, or condition.", antonym: "Destroy", example: "The issue engendered continuing controversy." },
  { word: "Enigma", pos: "Noun", definition: "A person or thing that is mysterious and difficult to understand.", antonym: "Transparency", example: "He remained an enigma even to those who knew him." },
  { word: "Ephemeral", pos: "Adjective", definition: "Lasting for a very short time; transitory.", antonym: "Permanent", example: "Fashions are ephemeral; trends come and go." },
  { word: "Equanimity", pos: "Noun", definition: "Mental calmness and composure, especially in difficult situations.", antonym: "Anxiety", example: "She accepted the bad news with great equanimity." },
  { word: "Equivocal", pos: "Adjective", definition: "Open to more than one interpretation; ambiguous.", antonym: "Certain", example: "The equivocal nature of her remarks left everyone confused." },
  { word: "Erudite", pos: "Adjective", definition: "Having or showing great knowledge or learning.", antonym: "Ignorant", example: "Ken could turn any conversation into an erudite discussion." },
  { word: "Esoteric", pos: "Adjective", definition: "Intended to be understood by only a small number of people.", antonym: "Common", example: "Esoteric philosophical debates that few could follow." },
  { word: "Eulogy", pos: "Noun", definition: "A speech or piece of writing that praises someone highly.", antonym: "Condemnation", example: "His good friend delivered a heartfelt eulogy." },
  { word: "Euphemism", pos: "Noun", definition: "A mild expression substituted for one considered too harsh.", antonym: "Dysphemism", example: "'Downsizing' is a euphemism for mass job cuts." },
  { word: "Evanescent", pos: "Adjective", definition: "Soon passing out of sight, memory, or existence.", antonym: "Permanent", example: "Fame can be evanescent in the world of pop music." },
  { word: "Exacerbate", pos: "Verb", definition: "Make a problem, bad situation, or negative feeling worse.", antonym: "Alleviate", example: "The cost of land only exacerbated the problem." },
  { word: "Exculpate", pos: "Verb", definition: "Show or declare that someone is not guilty of wrongdoing.", antonym: "Convict", example: "The new article exculpated the wrongly accused mayor." },
  { word: "Exigent", pos: "Adjective", definition: "Pressing; demanding immediate action.", antonym: "Easy", example: "The exigent demands of the music took a toll on her voice." },
  { word: "Exonerate", pos: "Verb", definition: "Absolve someone from blame or criminal charges.", antonym: "Blame", example: "The new evidence exonerated the wrongly convicted man." },
  { word: "Expedient", pos: "Adjective", definition: "Convenient and practical, despite possibly being improper.", antonym: "Impractical", example: "It was expedient to accept the terms, even if unfair." },
  { word: "Explicit", pos: "Adjective", definition: "Stated clearly and in detail, leaving no room for confusion.", antonym: "Implicit", example: "The contract contained explicit terms about payment." },
  { word: "Extol", pos: "Verb", definition: "Praise enthusiastically.", antonym: "Criticize", example: "The coach extolled the team's effort after the comeback." },
  { word: "Extrapolate", pos: "Verb", definition: "Extend the application of a method or conclusion to an unknown situation.", antonym: "Interpolate", example: "The results cannot be extrapolated to other patient groups." },
  // F
  { word: "Facetious", pos: "Adjective", definition: "Treating serious issues with inappropriate humor.", antonym: "Serious", example: "His facetious comments were poorly timed at the funeral." },
  { word: "Fallacious", pos: "Adjective", definition: "Based on a mistaken belief; logically unsound.", antonym: "Sound", example: "The argument was clever but fundamentally fallacious." },
  { word: "Fallow", pos: "Adjective", definition: "Plowed and harrowed but left unsown; dormant.", antonym: "Cultivated", example: "Incentives for farmers to let the land lie fallow." },
  { word: "Fastidious", pos: "Adjective", definition: "Very attentive to and concerned about accuracy and detail.", antonym: "Lax", example: "He chooses his words with fastidious care." },
  { word: "Fatuous", pos: "Adjective", definition: "Silly and pointless; self-complacently foolish.", antonym: "Sensible", example: "A fatuous comment that revealed his ignorance." },
  { word: "Fawning", pos: "Adjective", definition: "Displaying exaggerated flattery or affection; obsequious.", antonym: "Aloof", example: "Fawning paparazzi followed her everywhere." },
  { word: "Feckless", pos: "Adjective", definition: "Lacking initiative or strength of character; irresponsible.", antonym: "Capable", example: "The feckless employee never completed assigned tasks on time." },
  { word: "Fecund", pos: "Adjective", definition: "Producing or capable of producing an abundance of results.", antonym: "Barren", example: "The fecund farmland yielded record crops every year." },
  { word: "Feign", pos: "Verb", definition: "Pretend to feel or be affected by something.", antonym: "Reveal", example: "She feigned indifference, though she was deeply hurt." },
  { word: "Felicitous", pos: "Adjective", definition: "Well chosen or suited to the circumstances.", antonym: "Inappropriate", example: "A felicitous phrase that captured the moment perfectly." },
  { word: "Fervent", pos: "Adjective", definition: "Having or displaying a passionate intensity.", antonym: "Apathetic", example: "A fervent disciple of tax reform." },
  { word: "Fickle", pos: "Adjective", definition: "Changing frequently, especially regarding loyalty or affection.", antonym: "Steadfast", example: "The fickle audience turned against the once-popular star." },
  { word: "Flagrant", pos: "Adjective", definition: "Conspicuously or obviously offensive; blatant.", antonym: "Subtle", example: "The call was a flagrant foul that the referee ignored." },
  { word: "Flippant", pos: "Adjective", definition: "Not showing a serious attitude; disrespectfully casual.", antonym: "Serious", example: "His flippant remark offended everyone in the room." },
  { word: "Florid", pos: "Adjective", definition: "Elaborately or excessively intricate or complicated.", antonym: "Plain", example: "Florid operatic-style music that overwhelmed the senses." },
  { word: "Foment", pos: "Verb", definition: "Instigate or stir up an undesirable sentiment or course of action.", antonym: "Suppress", example: "They accused him of fomenting political unrest." },
  { word: "Forthright", pos: "Adjective", definition: "Direct and outspoken; straightforward and confident.", antonym: "Secretive", example: "She was forthright about her concerns with the plan." },
  { word: "Furtive", pos: "Adjective", definition: "Attempting to avoid notice; secretive and shifty.", antonym: "Open", example: "He cast a furtive glance over his shoulder." },
  // G
  { word: "Garrulous", pos: "Adjective", definition: "Excessively talkative, especially on trivial matters.", antonym: "Taciturn", example: "Polonius is portrayed as a foolish, garrulous old man." },
  { word: "Germane", pos: "Adjective", definition: "Relevant to a subject under consideration.", antonym: "Irrelevant", example: "The comment was not germane to the current discussion." },
  { word: "Glib", pos: "Adjective", definition: "Fluent but insincere and shallow; lacking depth.", antonym: "Sincere", example: "He gave a glib answer that satisfied absolutely no one." },
  { word: "Gregarious", pos: "Adjective", definition: "Fond of company; sociable.", antonym: "Reclusive", example: "He was a popular and gregarious man at the firm." },
  { word: "Guile", pos: "Noun", definition: "Sly or cunning intelligence used to deceive.", antonym: "Honesty", example: "He used all his guile and guts to free himself." },
  // H
  { word: "Hackneyed", pos: "Adjective", definition: "Lacking significance through having been overused; trite.", antonym: "Fresh", example: "Hackneyed old sayings that no longer carry meaning." },
  { word: "Halcyon", pos: "Adjective", definition: "Denoting a period of time in the past that was idyllically happy.", antonym: "Turbulent", example: "The halcyon days of the mid-1980s, when profits were soaring." },
  { word: "Hapless", pos: "Adjective", definition: "Unfortunate; unlucky.", antonym: "Fortunate", example: "The hapless traveler missed three connecting flights in a row." },
  { word: "Harangue", pos: "Noun", definition: "A lengthy and aggressive speech.", antonym: "Whisper", example: "They were subjected to a ten-minute harangue by border guards." },
  { word: "Haughty", pos: "Adjective", definition: "Arrogantly superior and disdainful.", antonym: "Humble", example: "She wore a haughty expression that made others uncomfortable." },
  { word: "Hedonism", pos: "Noun", definition: "The pursuit of pleasure; sensual self-indulgence.", antonym: "Asceticism", example: "The hedonism of the 1920s shocked conservative society." },
  { word: "Hegemony", pos: "Noun", definition: "Leadership or dominance, especially by one country over others.", antonym: "Subordination", example: "Germany was united under Prussian hegemony after 1871." },
  { word: "Heretical", pos: "Adjective", definition: "Believing in or practicing something contrary to accepted doctrine.", antonym: "Orthodox", example: "His heretical views were rejected by the establishment." },
  { word: "Histrionic", pos: "Adjective", definition: "Overly theatrical or melodramatic in character or style.", antonym: "Understated", example: "Her histrionic reaction to a minor setback alarmed colleagues." },
  { word: "Hypocritical", pos: "Adjective", definition: "Behaving in a way that contradicts one's stated beliefs.", antonym: "Sincere", example: "It was hypocritical of him to preach honesty while lying." },
  // I
  { word: "Iconoclast", pos: "Noun", definition: "A person who attacks or criticizes cherished beliefs or institutions.", antonym: "Conformist", example: "She is an iconoclast who consistently challenges the establishment." },
  { word: "Idiosyncrasy", pos: "Noun", definition: "A mode of behavior peculiar to an individual.", antonym: "Convention", example: "Her biggest idiosyncrasy was alphabetizing her spice rack." },
  { word: "Idolatry", pos: "Noun", definition: "Extreme admiration, love, or reverence for something or someone.", antonym: "Contempt", example: "We must not allow idolatry of art to obscure political issues." },
  { word: "Ignominy", pos: "Noun", definition: "Public shame or disgrace.", antonym: "Honor", example: "The scandal brought great ignominy upon the entire family." },
  { word: "Illusory", pos: "Adjective", definition: "Based on illusion; not real.", antonym: "Genuine", example: "The sense of security they felt proved entirely illusory." },
  { word: "Immutable", pos: "Adjective", definition: "Unchanging over time or unable to be changed.", antonym: "Variable", example: "The laws of mathematics are immutable facts." },
  { word: "Impassive", pos: "Adjective", definition: "Not feeling or showing emotion.", antonym: "Expressive", example: "Impassive passersby ignored the performers on the street." },
  { word: "Impasse", pos: "Noun", definition: "A situation in which no progress is possible; a deadlock.", antonym: "Breakthrough", example: "Negotiations reached an impasse after weeks of talks." },
  { word: "Impecunious", pos: "Adjective", definition: "Having little or no money.", antonym: "Wealthy", example: "A titled but impecunious family that had lost its fortune." },
  { word: "Imperious", pos: "Adjective", definition: "Arrogant and domineering.", antonym: "Humble", example: "Her imperious manner alienated many of her subordinates." },
  { word: "Imperturbable", pos: "Adjective", definition: "Unable to be upset or excited; calm.", antonym: "Excitable", example: "He maintained an imperturbable tranquility under pressure." },
  { word: "Impervious", pos: "Adjective", definition: "Not allowing fluid to pass through; unable to be affected by.", antonym: "Permeable", example: "She seemed impervious to criticism, no matter how harsh." },
  { word: "Impetuous", pos: "Adjective", definition: "Acting or done quickly and without thought or care.", antonym: "Cautious", example: "Her friend was headstrong and impetuous." },
  { word: "Implacable", pos: "Adjective", definition: "Unable to be placated or appeased.", antonym: "Yielding", example: "He proved to be an implacable enemy of progress." },
  { word: "Implicit", pos: "Adjective", definition: "Suggested though not directly expressed.", antonym: "Explicit", example: "There was an implicit threat in his seemingly friendly tone." },
  { word: "Impunity", pos: "Noun", definition: "Exemption from punishment or freedom from injurious consequences.", antonym: "Accountability", example: "He believed he could act with complete impunity." },
  { word: "Inchoate", pos: "Adjective", definition: "Just begun and not fully formed or developed; rudimentary.", antonym: "Developed", example: "A still inchoate democracy struggling to find its footing." },
  { word: "Incisive", pos: "Adjective", definition: "Intelligently analytical and clear-thinking; sharp.", antonym: "Vague", example: "The journalist was known for her incisive questioning." },
  { word: "Incongruous", pos: "Adjective", definition: "Not in harmony or keeping with the surroundings.", antonym: "Consistent", example: "The modern sculpture looked incongruous in the ancient square." },
  { word: "Incorrigible", pos: "Adjective", definition: "Not able to be corrected or reformed.", antonym: "Reformable", example: "The incorrigible troublemaker was finally expelled from school." },
  { word: "Indolent", pos: "Adjective", definition: "Wanting to avoid activity or exertion; habitually lazy.", antonym: "Industrious", example: "His indolent habits prevented him from making real progress." },
  { word: "Inept", pos: "Adjective", definition: "Having or showing no skill; clumsy or incompetent.", antonym: "Skilled", example: "The inept repair made the plumbing leak much worse." },
  { word: "Infamous", pos: "Adjective", definition: "Well known for some bad quality or deed.", antonym: "Celebrated", example: "He was infamous for his dishonest business practices." },
  { word: "Ingenuous", pos: "Adjective", definition: "Innocent and unsuspecting; artlessly frank.", antonym: "Cunning", example: "He eyed her with wide, ingenuous eyes of a child." },
  { word: "Inimical", pos: "Adjective", definition: "Tending to obstruct or harm; hostile.", antonym: "Friendly", example: "Actions inimical to our national interests." },
  { word: "Innocuous", pos: "Adjective", definition: "Not harmful or offensive.", antonym: "Harmful", example: "It seemed like an innocuous question at the time." },
  { word: "Insidious", pos: "Adjective", definition: "Proceeding in a gradual, subtle way with harmful effects.", antonym: "Overt", example: "The insidious spread of misinformation is hard to combat." },
  { word: "Insipid", pos: "Adjective", definition: "Lacking flavor; lacking vigor or interest.", antonym: "Exciting", example: "Many artists continued to churn out insipid, shallow works." },
  { word: "Integrity", pos: "Noun", definition: "The quality of being honest and having strong moral principles.", antonym: "Corruption", example: "She performed all her duties with absolute integrity." },
  { word: "Intransigent", pos: "Adjective", definition: "Unwilling or refusing to change one's views or agree about something.", antonym: "Compliant", example: "Her father had tried persuasion, but she was intransigent." },
  { word: "Intrepid", pos: "Adjective", definition: "Fearless; adventurous.", antonym: "Timid", example: "The intrepid reporter ventured alone into the war zone." },
  { word: "Inundate", pos: "Verb", definition: "Overwhelm someone with things or people to be dealt with.", antonym: "Drain", example: "We've been inundated with complaints from listeners." },
  { word: "Irascible", pos: "Adjective", definition: "Having or showing a tendency to be easily angered.", antonym: "Even-tempered", example: "The irascible old professor snapped at every student." },
  { word: "Irrefutable", pos: "Adjective", definition: "Impossible to deny or disprove; indisputable.", antonym: "Dubious", example: "The DNA evidence against him was irrefutable." },
  // J
  { word: "Jocular", pos: "Adjective", definition: "Fond of or characterized by joking; playful.", antonym: "Serious", example: "His jocular manner put everyone at ease at the party." },
  { word: "Judicious", pos: "Adjective", definition: "Having, showing, or done with good judgment; wise.", antonym: "Rash", example: "A judicious leader weighs all options before making decisions." },
  { word: "Juxtapose", pos: "Verb", definition: "Place or deal with two things close together for contrasting effect.", antonym: "Separate", example: "The exhibit juxtaposes modern art with Renaissance paintings." },
  // L
  { word: "Laconic", pos: "Adjective", definition: "Using very few words.", antonym: "Verbose", example: "His laconic reply suggested a lack of interest." },
  { word: "Lament", pos: "Verb", definition: "Express passionate grief about; mourn deeply.", antonym: "Celebrate", example: "She lamented the untimely loss of her beloved mentor." },
  { word: "Languid", pos: "Adjective", definition: "Displaying a disinclination for physical exertion; dreamily relaxed.", antonym: "Energetic", example: "She moved with a languid grace that mesmerized onlookers." },
  { word: "Laud", pos: "Verb", definition: "Praise a person or their achievements highly.", antonym: "Condemn", example: "The obituary lauded him as a great statesman and soldier." },
  { word: "Laudable", pos: "Adjective", definition: "Deserving praise and commendation.", antonym: "Blameworthy", example: "His efforts to improve the community were truly laudable." },
  { word: "Lax", pos: "Adjective", definition: "Not sufficiently strict or careful; relaxed.", antonym: "Strict", example: "The lax enforcement of rules led to widespread violations." },
  { word: "Lethargy", pos: "Noun", definition: "A lack of energy and enthusiasm; sluggishness.", antonym: "Vitality", example: "The oppressive heat induced a lethargy that made work impossible." },
  { word: "Listless", pos: "Adjective", definition: "Lacking energy or enthusiasm; languid.", antonym: "Energetic", example: "He felt listless and unmotivated after the major setback." },
  { word: "Lithe", pos: "Adjective", definition: "Thin, supple, and graceful.", antonym: "Stiff", example: "The gymnast moved with lithe and effortless precision." },
  { word: "Loathe", pos: "Verb", definition: "Feel intense dislike or disgust for.", antonym: "Adore", example: "She loathed the pervasive smell of cigarette smoke." },
  { word: "Loquacious", pos: "Adjective", definition: "Tending to talk a great deal; talkative.", antonym: "Silent", example: "Never loquacious, Sarah was now totally lost for words." },
  { word: "Lucid", pos: "Adjective", definition: "Expressed clearly; easy to understand.", antonym: "Confusing", example: "A lucid account of the events that led to the crisis." },
  { word: "Luminous", pos: "Adjective", definition: "Full of or shedding light; bright or shining.", antonym: "Dark", example: "The luminous dial on his watch glowed in the dark." },
  // M
  { word: "Magnanimous", pos: "Adjective", definition: "Generous or forgiving, especially toward a rival.", antonym: "Selfish", example: "She was magnanimous in victory, praising her opponent." },
  { word: "Magnanimity", pos: "Noun", definition: "The quality of being generous or forgiving.", antonym: "Meanness", example: "Both sides will have to show magnanimity." },
  { word: "Malingerer", pos: "Noun", definition: "A person who feigns illness to avoid work or duty.", antonym: "Hard worker", example: "The doctor suspected the patient was a malingerer." },
  { word: "Malleable", pos: "Adjective", definition: "Easily influenced; pliable.", antonym: "Rigid", example: "Anna was shaken enough to be malleable." },
  { word: "Malevolent", pos: "Adjective", definition: "Having or showing a wish to do evil to others.", antonym: "Benevolent", example: "The villain gave a malevolent grin before disappearing." },
  { word: "Malice", pos: "Noun", definition: "The desire to harm someone; deep ill will.", antonym: "Goodwill", example: "The attack was committed with clear malice aforethought." },
  { word: "Maudlin", pos: "Adjective", definition: "Tearfully or weakly emotional; overly sentimental.", antonym: "Stoic", example: "After a glass of wine, he became maudlin about his childhood." },
  { word: "Maverick", pos: "Noun", definition: "An unorthodox or independent-minded person.", antonym: "Conformist", example: "He's the maverick of the senate, voting his conscience." },
  { word: "Mendacious", pos: "Adjective", definition: "Not telling the truth; lying.", antonym: "Truthful", example: "Mendacious propaganda spread through the populace." },
  { word: "Mendacity", pos: "Noun", definition: "Untruthfulness; habitual lying.", antonym: "Honesty", example: "The politician's mendacity eventually caught up with him." },
  { word: "Mercenary", pos: "Adjective", definition: "Primarily concerned with making money at the expense of ethics.", antonym: "Altruistic", example: "His mercenary motives were thinly disguised as charity." },
  { word: "Mercurial", pos: "Adjective", definition: "Subject to sudden or unpredictable changes of mood.", antonym: "Stable", example: "His mercurial temperament made him difficult to work with." },
  { word: "Meticulous", pos: "Adjective", definition: "Showing great attention to detail.", antonym: "Careless", example: "He had always been so meticulous about his appearance." },
  { word: "Mirth", pos: "Noun", definition: "Amusement; gaiety expressed in laughter.", antonym: "Sorrow", example: "The hall was filled with mirth and laughter." },
  { word: "Misnomer", pos: "Noun", definition: "A wrong or inaccurate name or designation.", antonym: "Accurate label", example: "'Starfish' is a misnomer, as they are not fish at all." },
  { word: "Mitigate", pos: "Verb", definition: "Make less severe, serious, or painful.", antonym: "Aggravate", example: "He wanted to mitigate misery in the world." },
  { word: "Mollify", pos: "Verb", definition: "Appease the anger or anxiety of someone.", antonym: "Enrage", example: "Nature reserves were set up to mollify local conservationists." },
  { word: "Morose", pos: "Adjective", definition: "Sullen and ill-tempered.", antonym: "Cheerful", example: "She was morose and silent when she got home." },
  { word: "Mundane", pos: "Adjective", definition: "Lacking interest or excitement; dull.", antonym: "Extraordinary", example: "Seeking a way out of his mundane existence." },
  { word: "Myopic", pos: "Adjective", definition: "Nearsighted; lacking imagination or insight.", antonym: "Farsighted", example: "The government still has a myopic attitude to public spending." },
  { word: "Myriad", pos: "Adjective", definition: "A countless or extremely large number of something.", antonym: "Few", example: "She faced a myriad of challenges after moving abroad." },
  // N
  { word: "Nascent", pos: "Adjective", definition: "Just coming into existence and displaying signs of future potential.", antonym: "Mature", example: "The nascent space industry had enormous promise." },
  { word: "Nebulous", pos: "Adjective", definition: "In the form of a cloud or haze; vague and ill-defined.", antonym: "Clear", example: "A giant nebulous glow surrounded the distant star." },
  { word: "Nefarious", pos: "Adjective", definition: "Wicked or criminal.", antonym: "Good", example: "The nefarious activities of the organized-crime syndicates." },
  { word: "Negate", pos: "Verb", definition: "Make ineffective; nullify; deny the existence of.", antonym: "Affirm", example: "One serious mistake can negate years of good work." },
  { word: "Neophyte", pos: "Noun", definition: "A person who is new to a subject, skill, or belief.", antonym: "Expert", example: "Cooking classes are offered to neophytes and experts alike." },
  { word: "Nonchalant", pos: "Adjective", definition: "Feeling or appearing casually calm and relaxed.", antonym: "Anxious", example: "She was surprisingly nonchalant about the missing documents." },
  { word: "Nostalgic", pos: "Adjective", definition: "Experiencing a sentimental longing for the past.", antonym: "Forward-looking", example: "He grew nostalgic whenever he heard that old song." },
  { word: "Noxious", pos: "Adjective", definition: "Harmful, poisonous, or very unpleasant.", antonym: "Harmless", example: "The factory released noxious fumes into the surrounding air." },
  { word: "Nuance", pos: "Noun", definition: "A subtle difference in or shade of meaning, expression, or sound.", antonym: "Uniformity", example: "The nuances of facial expression and body language." },
  // O
  { word: "Obdurate", pos: "Adjective", definition: "Stubbornly refusing to change one's opinion or course of action.", antonym: "Pliant", example: "I argued this point with him, but he was obdurate." },
  { word: "Obfuscate", pos: "Verb", definition: "Render obscure, unclear, or unintelligible.", antonym: "Clarify", example: "The spelling changes will obfuscate their etymological origins." },
  { word: "Oblivious", pos: "Adjective", definition: "Not aware of or concerned about what is happening around one.", antonym: "Aware", example: "He was completely oblivious to the danger around him." },
  { word: "Obsequious", pos: "Adjective", definition: "Obedient or attentive to an excessive or servile degree.", antonym: "Domineering", example: "They were served by obsequious waiters at every turn." },
  { word: "Obstinate", pos: "Adjective", definition: "Stubbornly refusing to change one's opinion or chosen course.", antonym: "Flexible", example: "Her obstinate determination to pursue a career in radio." },
  { word: "Obviate", pos: "Verb", definition: "Remove a need or difficulty.", antonym: "Involve", example: "The Venetian blinds obviated the need for curtains." },
  { word: "Occlude", pos: "Verb", definition: "Stop, close up, or obstruct an opening or passage.", antonym: "Open", example: "Thick makeup can occlude the pores and cause breakouts." },
  { word: "Ominous", pos: "Adjective", definition: "Giving the impression that something bad is about to happen.", antonym: "Promising", example: "Dark, ominous clouds gathered on the horizon." },
  { word: "Omniscient", pos: "Adjective", definition: "Knowing everything.", antonym: "Ignorant", example: "A third-person omniscient narrator knows every character's thoughts." },
  { word: "Onerous", pos: "Adjective", definition: "Involving an amount of effort and difficulty that is oppressively burdensome.", antonym: "Easy", example: "He found his duties increasingly onerous." },
  { word: "Opaque", pos: "Adjective", definition: "Not able to be seen through; not transparent.", antonym: "Transparent", example: "The windows were opaque with condensed steam." },
  { word: "Opprobrium", pos: "Noun", definition: "Harsh criticism or censure; public disgrace.", antonym: "Praise", example: "His films generated immense critical opprobrium." },
  { word: "Ostensible", pos: "Adjective", definition: "Stated or appearing to be true, but not necessarily so.", antonym: "Genuine", example: "His ostensible reason for leaving was mere fatigue." },
  { word: "Ostentatious", pos: "Adjective", definition: "Characterized by vulgar or pretentious display.", antonym: "Modest", example: "Books that people buy and display ostentatiously but never finish." },
  { word: "Overt", pos: "Adjective", definition: "Done openly; not secret.", antonym: "Covert", example: "His hostility was overt and impossible to miss." },
  // P
  { word: "Pacify", pos: "Verb", definition: "Quell the anger of someone; bring peace to a situation.", antonym: "Provoke", example: "She tried to pacify the crying child with gentle words." },
  { word: "Panacea", pos: "Noun", definition: "A solution or remedy for all difficulties or diseases.", antonym: "Specific remedy", example: "Some see technology as a panacea for all social problems." },
  { word: "Paradigm", pos: "Noun", definition: "A typical example or pattern of something; a model.", antonym: "Anomaly", example: "There is a new paradigm for public art in this country." },
  { word: "Paradox", pos: "Noun", definition: "A seemingly absurd or self-contradictory statement.", antonym: "Axiom", example: "In a paradox, stepping back increased his job satisfaction." },
  { word: "Paragon", pos: "Noun", definition: "A person or thing regarded as a perfect example of a quality.", antonym: "Flaw", example: "It would have taken a paragon of virtue not to feel jealous." },
  { word: "Pariah", pos: "Noun", definition: "An outcast; a person rejected by society.", antonym: "Insider", example: "They were treated as social pariahs by the community." },
  { word: "Partisan", pos: "Adjective", definition: "Prejudiced in favor of a particular cause.", antonym: "Unbiased", example: "Newspapers have become increasingly partisan in their coverage." },
  { word: "Patronize", pos: "Verb", definition: "Treat in a condescending manner; be a regular customer of.", antonym: "Respect", example: "He tended to patronize those he considered less educated." },
  { word: "Paucity", pos: "Noun", definition: "The presence of something only in small or insufficient quantities.", antonym: "Abundance", example: "A paucity of evidence linking them to the crime." },
  { word: "Pedantic", pos: "Adjective", definition: "Excessively concerned with minor details and rules.", antonym: "Imprecise", example: "Many of the essays are too pedantic to hold wide appeal." },
  { word: "Pejorative", pos: "Adjective", definition: "Expressing contempt or disapproval.", antonym: "Complimentary", example: "Permissiveness is used as a pejorative term in this context." },
  { word: "Penchant", pos: "Noun", definition: "A strong or habitual liking for something.", antonym: "Dislike", example: "He has a penchant for adopting stray animals." },
  { word: "Penitent", pos: "Adjective", definition: "Feeling or showing regret for past wrongdoing.", antonym: "Unrepentant", example: "The penitent criminal asked for forgiveness in court." },
  { word: "Penury", pos: "Noun", definition: "Extreme poverty.", antonym: "Wealth", example: "He died in a state of virtual penury, alone." },
  { word: "Perennial", pos: "Adjective", definition: "Lasting or existing for a long or apparently infinite time.", antonym: "Temporary", example: "The question of funding is a perennial challenge." },
  { word: "Perfidious", pos: "Adjective", definition: "Deceitful and untrustworthy.", antonym: "Faithful", example: "A perfidious lover who lied at every turn." },
  { word: "Perfunctory", pos: "Adjective", definition: "Carried out with minimum effort or reflection.", antonym: "Thorough", example: "He gave a perfunctory nod and kept walking." },
  { word: "Peripheral", pos: "Adjective", definition: "Relating to or situated on the edge or periphery of something.", antonym: "Central", example: "The peripheral areas of Europe lag behind in development." },
  { word: "Permeable", pos: "Adjective", definition: "Allowing liquids or gases to pass through it.", antonym: "Impermeable", example: "A frog's skin is permeable to water." },
  { word: "Pervasive", pos: "Adjective", definition: "Spreading widely throughout an area or a group of people.", antonym: "Localized", example: "Ageism is pervasive and entrenched in our society." },
  { word: "Perspicacious", pos: "Adjective", definition: "Having a ready insight into things; shrewd.", antonym: "Obtuse", example: "The perspicacious detective spotted the clue immediately." },
  { word: "Pertinent", pos: "Adjective", definition: "Relevant or applicable to a particular matter.", antonym: "Irrelevant", example: "Please ensure your remarks are pertinent to the topic." },
  { word: "Phlegmatic", pos: "Adjective", definition: "Having an unemotional and stolidly calm disposition.", antonym: "Excitable", example: "The phlegmatic British character rarely shows extremes." },
  { word: "Piety", pos: "Noun", definition: "The quality of being religious or reverent.", antonym: "Irreverence", example: "Acts of piety and charity defined her daily life." },
  { word: "Pique", pos: "Verb", definition: "Stimulate interest or curiosity; cause to feel irritated.", antonym: "Bore", example: "The unusual headline piqued her curiosity instantly." },
  { word: "Placate", pos: "Verb", definition: "Make someone less angry or hostile.", antonym: "Provoke", example: "They attempted to placate the students with promises." },
  { word: "Platitude", pos: "Noun", definition: "A remark that has been used too often to be interesting.", antonym: "Originality", example: "She began uttering tired liberal platitudes." },
  { word: "Plausible", pos: "Adjective", definition: "Seeming reasonable or probable.", antonym: "Implausible", example: "His explanation sounded plausible enough to believe." },
  { word: "Plethora", pos: "Noun", definition: "A large or excessive amount of something.", antonym: "Dearth", example: "A plethora of committees and subcommittees bogged things down." },
  { word: "Plummet", pos: "Verb", definition: "Fall or drop straight down at high speed.", antonym: "Soar", example: "A climber was killed when he plummeted 300 feet." },
  { word: "Polemical", pos: "Adjective", definition: "Relating to or involving strongly critical, controversial writing.", antonym: "Amicable", example: "A polemical essay that outraged the academic establishment." },
  { word: "Pompous", pos: "Adjective", definition: "Affectedly grand, solemn, or self-important.", antonym: "Humble", example: "The pompous official insisted on lengthy formal introductions." },
  { word: "Portent", pos: "Noun", definition: "A sign or warning that something momentous is likely to happen.", antonym: "Normalcy", example: "The eclipse was seen as a portent of coming disaster." },
  { word: "Pragmatic", pos: "Adjective", definition: "Dealing with things sensibly and realistically.", antonym: "Idealistic", example: "A pragmatic approach to the complex political situation." },
  { word: "Precarious", pos: "Adjective", definition: "Not securely held; dangerously likely to fall or fail.", antonym: "Secure", example: "She found herself in a precarious position on the narrow ledge." },
  { word: "Precipitate", pos: "Verb", definition: "Cause an event or situation to happen suddenly.", antonym: "Delay", example: "The assassination precipitated a devastating political crisis." },
  { word: "Precursor", pos: "Noun", definition: "A person or thing that comes before another of the same kind.", antonym: "Follower", example: "A three-stringed precursor of the modern violin." },
  { word: "Presumptuous", pos: "Adjective", definition: "Failing to observe the limits of what is permitted or appropriate.", antonym: "Modest", example: "I hope I won't be considered presumptuous if I offer advice." },
  { word: "Pretentious", pos: "Adjective", definition: "Attempting to impress by affecting greater importance than possessed.", antonym: "Genuine", example: "The pretentious critic dismissed the popular film as lowbrow." },
  { word: "Prevaricate", pos: "Verb", definition: "Speak or act in an evasive way; avoid the truth.", antonym: "Confront", example: "He seemed to prevaricate when journalists asked direct questions." },
  { word: "Pristine", pos: "Adjective", definition: "In its original condition; unspoiled.", antonym: "Sullied", example: "Pristine copies of the early magazine were incredibly rare." },
  { word: "Probity", pos: "Noun", definition: "The quality of having strong moral principles; honesty.", antonym: "Untrustworthiness", example: "She was widely admired for her financial probity." },
  { word: "Problematic", pos: "Adjective", definition: "Constituting or presenting a problem or difficulty.", antonym: "Straightforward", example: "The situation was deeply problematic for all involved." },
  { word: "Prodigal", pos: "Adjective", definition: "Spending money or resources freely and recklessly.", antonym: "Thrifty", example: "Prodigal spending habits eventually led to bankruptcy." },
  { word: "Prodigious", pos: "Adjective", definition: "Remarkably great in extent, size, or degree.", antonym: "Ordinary", example: "She had a prodigious talent for mathematics." },
  { word: "Profound", pos: "Adjective", definition: "Very great or intense; having deep insight.", antonym: "Superficial", example: "The discovery led to profound social changes." },
  { word: "Profuse", pos: "Adjective", definition: "Excessively abundant; produced or existing in great quantity.", antonym: "Sparse", example: "He offered profuse apologies for his inexcusable behavior." },
  { word: "Prolific", pos: "Adjective", definition: "Present in large numbers; producing much output.", antonym: "Barren", example: "The prolific author published three novels in a single year." },
  { word: "Propitiate", pos: "Verb", definition: "Win or regain the favor of a god, spirit, or person.", antonym: "Alienate", example: "The pagans propitiated the gods with ritual sacrifices." },
  { word: "Propitious", pos: "Adjective", definition: "Giving or indicating a good chance of success; favorable.", antonym: "Unfavorable", example: "The timing seemed propitious for launching the new venture." },
  { word: "Propriety", pos: "Noun", definition: "The state of conforming to conventionally accepted standards.", antonym: "Impropriety", example: "He always behaved with the utmost propriety in public." },
  { word: "Proscribe", pos: "Verb", definition: "Forbid, especially by law.", antonym: "Allow", example: "Strikes remained proscribed in the armed forces." },
  { word: "Prudent", pos: "Adjective", definition: "Acting with or showing care and thought for the future; wise.", antonym: "Reckless", example: "It was prudent to save money before making large purchases." },
  { word: "Pungent", pos: "Adjective", definition: "Having a sharply strong taste or smell.", antonym: "Bland", example: "The pungent smell of frying onions filled the kitchen." },
  // Q
  { word: "Qualified", pos: "Adjective", definition: "Not complete or absolute; limited in some way.", antonym: "Unconditional", example: "I could only give a qualified yes to the proposal." },
  { word: "Quibble", pos: "Verb", definition: "Argue or raise objections about a trivial matter.", antonym: "Agree", example: "They are always quibbling about the exact amount." },
  { word: "Quiescent", pos: "Adjective", definition: "In a state or period of inactivity or dormancy.", antonym: "Active", example: "Workers who had previously been quiescent now went on strike." },
  { word: "Quixotic", pos: "Adjective", definition: "Exceedingly idealistic; unrealistic and impractical.", antonym: "Pragmatic", example: "A vast and perhaps quixotic project to end world hunger." },
  { word: "Quotidian", pos: "Adjective", definition: "Of or occurring every day; daily and ordinary.", antonym: "Unusual", example: "The car sped off through the quotidian morning traffic." },
  // R
  { word: "Rancor", pos: "Noun", definition: "Bitterness or resentfulness, especially when long-standing.", antonym: "Goodwill", example: "Years of rancor between the two families finally ended." },
  { word: "Rarefy", pos: "Verb", definition: "Make or become less dense or solid.", antonym: "Condense", example: "As we ascend higher, the mountain air rarefies." },
  { word: "Ratify", pos: "Verb", definition: "Sign or give formal consent to; make officially valid.", antonym: "Reject", example: "The senate voted to ratify the historic peace treaty." },
  { word: "Raucous", pos: "Adjective", definition: "Making or constituting a disturbingly harsh and loud noise.", antonym: "Quiet", example: "The raucous crowd cheered and sang all night long." },
  { word: "Recalcitrant", pos: "Adjective", definition: "Having an obstinately uncooperative attitude.", antonym: "Docile", example: "A class of recalcitrant fifteen-year-olds challenged every rule." },
  { word: "Recant", pos: "Verb", definition: "Say that one no longer holds an opinion or belief.", antonym: "Affirm", example: "Heretics were burned if they would not recant." },
  { word: "Recluse", pos: "Noun", definition: "A person who lives a solitary life and tends to avoid others.", antonym: "Socialite", example: "She has turned into a virtual recluse, rarely leaving home." },
  { word: "Recondite", pos: "Adjective", definition: "Little known; abstruse.", antonym: "Familiar", example: "The book is full of recondite historical information." },
  { word: "Rectify", pos: "Verb", definition: "Put something right; correct an error or fault.", antonym: "Worsen", example: "The company moved quickly to rectify the billing error." },
  { word: "Redundant", pos: "Adjective", definition: "Not or no longer needed; using more words than necessary.", antonym: "Necessary", example: "The new software made several entire positions redundant." },
  { word: "Refute", pos: "Verb", definition: "Prove a statement or theory to be wrong or false.", antonym: "Prove", example: "These claims have not been convincingly refuted." },
  { word: "Relegate", pos: "Verb", definition: "Consign or dismiss to an inferior rank or position.", antonym: "Promote", example: "They aim to prevent women from being relegated to secondary roles." },
  { word: "Remorse", pos: "Noun", definition: "Deep regret or guilt for a wrongdoing.", antonym: "Indifference", example: "He expressed deep remorse for the harm he had caused." },
  { word: "Renounce", pos: "Verb", definition: "Formally declare one's abandonment of a claim or right.", antonym: "Claim", example: "She renounced her citizenship in protest against the war." },
  { word: "Reproach", pos: "Verb", definition: "Express disapproval of someone; find fault with.", antonym: "Praise", example: "Critics reproached the president for his failure to act." },
  { word: "Reprobate", pos: "Noun", definition: "An unprincipled person; an immoral or dishonest person.", antonym: "Saint", example: "He had to play the charming but roguish old reprobate." },
  { word: "Repudiate", pos: "Verb", definition: "Refuse to accept or be associated with.", antonym: "Embrace", example: "She repudiated policies associated with the previous leaders." },
  { word: "Rescind", pos: "Verb", definition: "Revoke, cancel, or repeal a law, order, or agreement.", antonym: "Enforce", example: "The government eventually rescinded the unpopular directive." },
  { word: "Resilient", pos: "Adjective", definition: "Able to withstand or recover quickly from difficult conditions.", antonym: "Fragile", example: "Children are often more resilient than adults expect." },
  { word: "Resolution", pos: "Noun", definition: "A firm decision to do or not to do something.", antonym: "Indecision", example: "She kept her resolution not to see her ex any more." },
  { word: "Resolve", pos: "Verb", definition: "Settle or find a solution to a problem or contentious matter.", antonym: "Complicate", example: "The firm aims to resolve all problems within 30 days." },
  { word: "Reticent", pos: "Adjective", definition: "Not revealing one's thoughts or feelings readily.", antonym: "Expansive", example: "She was extremely reticent about her personal affairs." },
  { word: "Reverent", pos: "Adjective", definition: "Feeling or showing deep and solemn respect.", antonym: "Irreverent", example: "A reverent silence fell over the assembled crowd." },
  { word: "Revere", pos: "Verb", definition: "Feel deep respect or admiration for.", antonym: "Despise", example: "Students revered the professor for his profound wisdom." },
  { word: "Rhetoric", pos: "Noun", definition: "The art of effective or persuasive speaking or writing.", antonym: "Candor", example: "His speech was full of soaring rhetoric but little substance." },
  { word: "Rigorous", pos: "Adjective", definition: "Extremely thorough and careful.", antonym: "Lax", example: "The study followed a rigorous scientific methodology." },
  { word: "Robust", pos: "Adjective", definition: "Strong and healthy; vigorous.", antonym: "Fragile", example: "The economy remained robust despite global uncertainty." },
  // S
  { word: "Sacrosanct", pos: "Adjective", definition: "Too important or valuable to be interfered with.", antonym: "Profane", example: "For him, the family weekend was utterly sacrosanct." },
  { word: "Sage", pos: "Noun", definition: "A profoundly wise person.", antonym: "Fool", example: "Consult a sage for guidance when facing difficult choices." },
  { word: "Salubrious", pos: "Adjective", definition: "Health-giving; healthy and pleasant.", antonym: "Unhealthy", example: "The salubrious mountain climate attracted many visitors." },
  { word: "Sanction", pos: "Noun", definition: "A threatened penalty for disobeying a law or rule.", antonym: "Reward", example: "A range of sanctions aimed at deterring insider abuse." },
  { word: "Sardonic", pos: "Adjective", definition: "Grimly mocking or cynical.", antonym: "Sincere", example: "He gave a sardonic smile when they announced the winner." },
  { word: "Satiate", pos: "Verb", definition: "Satisfy a desire or appetite to the full.", antonym: "Deprive", example: "He folded up his newspaper, his curiosity fully satiated." },
  { word: "Saturate", pos: "Verb", definition: "Cause something to become thoroughly soaked.", antonym: "Desiccate", example: "The overnight rain completely saturated the soil." },
  { word: "Scrutinize", pos: "Verb", definition: "Examine or inspect closely and thoroughly.", antonym: "Overlook", example: "The auditors scrutinized every line of the financial report." },
  { word: "Sedulous", pos: "Adjective", definition: "Showing dedication and diligence; assiduous.", antonym: "Lazy", example: "A sedulous worker who never left a task unfinished." },
  { word: "Serene", pos: "Adjective", definition: "Calm, peaceful, and untroubled.", antonym: "Agitated", example: "The mountain lake was breathtakingly serene at dawn." },
  { word: "Skeptical", pos: "Adjective", definition: "Not easily convinced; having doubts or reservations.", antonym: "Credulous", example: "She was skeptical about the claims made in the ad." },
  { word: "Slander", pos: "Noun", definition: "False spoken statements damaging to a person's reputation.", antonym: "Praise", example: "He sued the tabloid for slander after the false story." },
  { word: "Solace", pos: "Noun", definition: "Comfort or consolation in a time of grief or distress.", antonym: "Distress", example: "She found solace in music after the painful loss." },
  { word: "Somber", pos: "Adjective", definition: "Dark or dull in color or tone; oppressively solemn.", antonym: "Cheerful", example: "The mood at the memorial service was understandably somber." },
  { word: "Soporific", pos: "Adjective", definition: "Tending to induce drowsiness or sleep.", antonym: "Stimulating", example: "The professor's soporific lectures put many students to sleep." },
  { word: "Specious", pos: "Adjective", definition: "Superficially plausible, but actually wrong.", antonym: "Valid", example: "A specious argument that seemed convincing at first glance." },
  { word: "Sporadic", pos: "Adjective", definition: "Occurring at irregular intervals or only in a few places.", antonym: "Frequent", example: "Sporadic fighting broke out across the contested border region." },
  { word: "Steadfast", pos: "Adjective", definition: "Resolutely or dutifully firm and unwavering.", antonym: "Wavering", example: "She remained steadfast in her commitment to justice." },
  { word: "Stigma", pos: "Noun", definition: "A mark of disgrace associated with a particular circumstance.", antonym: "Honor", example: "The stigma of having gone to prison will always follow him." },
  { word: "Stoic", pos: "Adjective", definition: "Enduring pain or hardship without showing feelings or complaining.", antonym: "Emotional", example: "He was stoic in the face of devastating personal news." },
  { word: "Strenuous", pos: "Adjective", definition: "Requiring or using great effort or exertion.", antonym: "Easy", example: "The mountain trail was strenuous but ultimately rewarding." },
  { word: "Stymie", pos: "Verb", definition: "Prevent or hinder the progress of.", antonym: "Aid", example: "The lack of funding stymied the researchers' ambitious plans." },
  { word: "Subjugate", pos: "Verb", definition: "Bring under domination or control, especially by conquest.", antonym: "Liberate", example: "The empire sought to subjugate every neighboring kingdom." },
  { word: "Substantiate", pos: "Verb", definition: "Provide evidence to support or prove the truth of.", antonym: "Disprove", example: "They had found nothing to substantiate the serious allegations." },
  { word: "Succinct", pos: "Adjective", definition: "Briefly and clearly expressed.", antonym: "Verbose", example: "Her succinct explanation clarified everything in one sentence." },
  { word: "Superfluous", pos: "Adjective", definition: "Unnecessary, especially through being more than enough.", antonym: "Essential", example: "The purchaser should avoid asking for superfluous information." },
  // T
  { word: "Taciturn", pos: "Adjective", definition: "Reserved or uncommunicative in speech; saying little.", antonym: "Talkative", example: "After such gatherings she would be taciturn and morose." },
  { word: "Tenacious", pos: "Adjective", definition: "Tending to keep a firm hold; persistent and determined.", antonym: "Irresolute", example: "A tenacious grip on power that lasted decades." },
  { word: "Tenuous", pos: "Adjective", definition: "Very weak or slight; thin and insubstantial.", antonym: "Firm", example: "The connection between the two events was tenuous at best." },
  { word: "Tepid", pos: "Adjective", definition: "Showing little enthusiasm; lukewarm.", antonym: "Enthusiastic", example: "The audience gave a tepid response to the opening act." },
  { word: "Terse", pos: "Adjective", definition: "Sparing in the use of words; brief and abrupt.", antonym: "Verbose", example: "His terse reply ended the conversation immediately." },
  { word: "Timorous", pos: "Adjective", definition: "Showing or suffering from nervousness or a lack of confidence.", antonym: "Bold", example: "The timorous witness spoke barely above a whisper." },
  { word: "Torpor", pos: "Noun", definition: "A state of physical or mental inactivity; lethargy.", antonym: "Vitality", example: "He emerged from his torpor only when someone mentioned food." },
  { word: "Tractable", pos: "Adjective", definition: "Easy to control or influence; easy to deal with.", antonym: "Stubborn", example: "The problem proved less tractable than expected." },
  { word: "Treacherous", pos: "Adjective", definition: "Guilty of betrayal; hazardous because of unpredictable conditions.", antonym: "Trustworthy", example: "The treacherous mountain path was closed every winter." },
  { word: "Trepidation", pos: "Noun", definition: "A feeling of fear or anxiety about something that may happen.", antonym: "Confidence", example: "She entered the interview room with obvious trepidation." },
  { word: "Trite", pos: "Adjective", definition: "Overused and consequently of little originality or freshness.", antonym: "Original", example: "His speech was full of trite phrases and tired clichés." },
  { word: "Truculent", pos: "Adjective", definition: "Eager or quick to argue or fight; aggressively defiant.", antonym: "Peaceful", example: "The truculent debater interrupted every single opponent." },
  { word: "Turbulent", pos: "Adjective", definition: "Characterized by conflict, disorder, or confusion.", antonym: "Calm", example: "It was a turbulent period marked by war and revolution." },
  // U
  { word: "Ubiquitous", pos: "Adjective", definition: "Present, appearing, or found everywhere.", antonym: "Rare", example: "His ubiquitous influence was felt throughout the family." },
  { word: "Unequivocal", pos: "Adjective", definition: "Leaving no doubt; unambiguous.", antonym: "Ambiguous", example: "The verdict was unequivocal: not guilty on all counts." },
  { word: "Usurp", pos: "Verb", definition: "Take a position of power illegally or by force.", antonym: "Relinquish", example: "The general attempted to usurp the elected president's authority." },
  // V
  { word: "Vacillate", pos: "Verb", definition: "Waver between different opinions or actions; be indecisive.", antonym: "Decide", example: "He vacillated for so long that the opportunity passed him by." },
  { word: "Vehement", pos: "Adjective", definition: "Showing strong feeling; forceful and passionate.", antonym: "Mild", example: "She was vehement in her denial of all the allegations." },
  { word: "Venerate", pos: "Verb", definition: "Regard with great respect; revere.", antonym: "Disdain", example: "The villagers venerated the ancient tradition for centuries." },
  { word: "Veracity", pos: "Noun", definition: "Conformity to facts; truthfulness.", antonym: "Dishonesty", example: "The veracity of the witness's account was never in doubt." },
  { word: "Verbose", pos: "Adjective", definition: "Using or expressed in more words than are needed; wordy.", antonym: "Concise", example: "His verbose explanation confused rather than clarified the issue." },
  { word: "Viable", pos: "Adjective", definition: "Capable of working successfully; feasible.", antonym: "Unworkable", example: "The team presented three viable solutions to the problem." },
  { word: "Vindicate", pos: "Verb", definition: "Clear of blame or suspicion; show to be right.", antonym: "Blame", example: "The new evidence finally vindicated the wrongly accused man." },
  { word: "Vitriolic", pos: "Adjective", definition: "Filled with bitter criticism or malice.", antonym: "Mild", example: "Her vitriolic editorial attacked the senator's entire character." },
  { word: "Vivacious", pos: "Adjective", definition: "Attractively lively and animated.", antonym: "Dull", example: "Her vivacious personality lit up every room she entered." },
  { word: "Vociferous", pos: "Adjective", definition: "Expressing feelings or opinions in a loud and forceful way.", antonym: "Quiet", example: "The vociferous protesters gathered outside the courthouse." },
  { word: "Volatile", pos: "Adjective", definition: "Liable to change rapidly and unpredictably; unstable.", antonym: "Stable", example: "The volatile market made investors nervous about their portfolios." },
  { word: "Voracious", pos: "Adjective", definition: "Wanting or devouring great quantities; eager.", antonym: "Moderate", example: "She was a voracious reader who finished a book every week." },
  // W
  { word: "Wanton", pos: "Adjective", definition: "Open, deliberate, and unprovoked; merciless.", antonym: "Justified", example: "The wanton destruction of public property shocked the community." },
  { word: "Wary", pos: "Adjective", definition: "Feeling or showing caution about possible dangers.", antonym: "Reckless", example: "She was wary of signing any contract without reading it." },
  { word: "Whimsical", pos: "Adjective", definition: "Playfully quaint or fanciful; based on unpredictable impulse.", antonym: "Serious", example: "The whimsical design of the playground delighted the children." },
  { word: "Wistful", pos: "Adjective", definition: "Having or showing a feeling of vague longing or regret.", antonym: "Content", example: "She gave a wistful sigh as she looked at old photographs." },
  // Z
  { word: "Zealous", pos: "Adjective", definition: "Having or showing zeal; passionate and dedicated.", antonym: "Apathetic", example: "The council was extremely zealous in applying the regulations." },
];

const WORDS_PER_SESSION = 5;
const total = VOCAB_DATA.length;

// ── Date helpers (LOCAL time, not UTC — fixes streak bug) ──────────
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

// ── Seeded daily shuffle ───────────────────────────────────────────
function simpleHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = (((h << 5) + h) ^ str.charCodeAt(i)) >>> 0;
  return h || 1;
}
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function getDailyIndices(today) {
  const seed = simpleHash(today);
  const indices = Array.from({ length: total }, (_, i) => i);
  return seededShuffle(indices, seed);
}

// ── Storage ───────────────────────────────────────────────────────
function loadState() {
  try {
    const raw = localStorage.getItem('sat_v2');
    const s = raw ? JSON.parse(raw) : {};
    const today = todayStr();
    if (s.today !== today) {
      s.today = today;
      s.morningDone = false;
      s.eveningDone = false;
      s.dailyIndices = null;
    }
    if (!s.dailyIndices || s.dailyIndices.length !== total) {
      s.dailyIndices = getDailyIndices(today);
    }
    const lastSundayReviewDate = s.lastSundayReviewDate || null;
    return {
      progress: s.progress || 0,
      streak: s.streak || 0,
      streakDate: s.streakDate || null,
      today,
      morningDone: !!s.morningDone,
      eveningDone: !!s.eveningDone,
      lastSundayReviewDate,
      sundayDone: lastSundayReviewDate === today,
      completedDates: Array.isArray(s.completedDates) ? s.completedDates : [],
      dailyIndices: s.dailyIndices,
    };
  } catch(e) {
    const today = todayStr();
    return { progress: 0, streak: 0, streakDate: null, today, morningDone: false, eveningDone: false, lastSundayReviewDate: null, sundayDone: false, completedDates: [], dailyIndices: getDailyIndices(today) };
  }
}
function saveState(s) {
  try { localStorage.setItem('sat_v2', JSON.stringify(s)); } catch(e) {}
}

// ── Completed-dates tracker ───────────────────────────────────────
function addCompletedDate(dateStr) {
  if (!Array.isArray(S.store.completedDates)) S.store.completedDates = [];
  if (!S.store.completedDates.includes(dateStr)) S.store.completedDates.push(dateStr);
}

// ── Mistake tracker ───────────────────────────────────────────────
function loadMistakes() {
  try { return JSON.parse(localStorage.getItem('sat_mistakes') || '[]'); } catch(e) { return []; }
}
function saveMistakes(arr) {
  try { localStorage.setItem('sat_mistakes', JSON.stringify(arr)); } catch(e) {}
}
function addMistake(word) {
  const mistakes = loadMistakes();
  if (!mistakes.some(m => m.word === word.word)) {
    mistakes.push(word);
    saveMistakes(mistakes);
  }
}
function removeMistake(wordName) {
  const mistakes = loadMistakes().filter(m => m.word !== wordName);
  saveMistakes(mistakes);
}

// ── Smart grading (fuzzy + keyword) ──────────────────────────────
function bigramSim(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return 0.9;
  const bg = s => { const r = new Set(); for (let i = 0; i < s.length - 1; i++) r.add(s.slice(i, i+2)); return r; };
  const ba = bg(a), bb = bg(b);
  let inter = 0;
  for (const g of ba) if (bb.has(g)) inter++;
  return (2 * inter) / (ba.size + bb.size) || 0;
}
function stemMatch(a, b) {
  const minLen = Math.min(a.length, b.length, 5);
  return minLen >= 4 && a.slice(0, minLen) === b.slice(0, minLen);
}
const STOP = new Set(['a','an','the','or','and','of','in','to','is','it','as','at','by','for','on','with','from','that','this','be','are','was','were','not','but','have','has','been','its','their','they','than','also','one','who','what','which','when','where','into','about','very','more','most','just','only','so','yet','some','any','all','each','both','few','such','than','after','before','especially','typically','usually','often']);
function gradeAnswer(typed, definition) {
  if (!typed || typed.trim().length < 2) return false;
  const keyWords = definition.toLowerCase().split(/[\s,;:.!?()'"\-\/]+/).filter(w => w.length > 3 && !STOP.has(w));
  if (keyWords.length === 0) return true;
  const typedWords = typed.toLowerCase().split(/[\s,;:.!?()'"\-\/]+/).filter(w => w.length > 2);
  const matches = keyWords.filter(kw =>
    typedWords.some(tw => tw === kw || tw.includes(kw) || kw.includes(tw) || stemMatch(tw, kw) || bigramSim(tw, kw) > 0.65)
  );
  return matches.length >= Math.max(1, Math.ceil(keyWords.length * 0.28));
}

// ── Word selection ────────────────────────────────────────────────
// Spaced repetition: inject 2 mistake words per session (20% of 10),
// seeded by today+session so the same 2 are shown on reload, not new ones.
function getSessionWords(dailyIndices, session) {
  const start = session === 'morning' ? 0 : WORDS_PER_SESSION;
  const dailyWords = dailyIndices.slice(start, start + WORDS_PER_SESSION).map(i => VOCAB_DATA[i]);

  const mistakes = loadMistakes();
  if (mistakes.length === 0) return dailyWords;

  const INJECT_COUNT = 2;
  const seed = simpleHash(todayStr() + session + 'spaced-rep');
  const shuffledMistakes = seededShuffle(mistakes, seed);
  // Exclude any mistake words that already appear in today's daily set
  const dailyWordNames = new Set(dailyWords.map(w => w.word));
  const candidates = shuffledMistakes.filter(m => !dailyWordNames.has(m.word));
  const injected = candidates.slice(0, INJECT_COUNT);

  // Replace the last N daily words with mistake words
  const base = dailyWords.slice(0, WORDS_PER_SESSION - injected.length);
  return [...base, ...injected];
}
function getWeeklyReviewWords() {
  const TARGET = 70;
  const seen = new Set();
  const words = [];
  for (let i = 1; i <= 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    getDailyIndices(dateStr).slice(0, 10).forEach(idx => {
      if (!seen.has(idx)) { seen.add(idx); words.push(VOCAB_DATA[idx]); }
    });
  }
  // Backfill to exactly 70 if weekly pool has duplicates or is short
  if (words.length < TARGET) {
    const backfillPool = seededShuffle(
      Array.from({ length: total }, (_, i) => i).filter(i => !seen.has(i)),
      simpleHash(todayStr() + 'backfill')
    );
    for (let i = 0; words.length < TARGET && i < backfillPool.length; i++) {
      words.push(VOCAB_DATA[backfillPool[i]]);
    }
  }
  // Shuffle final set so order varies each Sunday
  return seededShuffle(words.slice(0, TARGET), simpleHash(todayStr() + 'sunday'));
}

// ── App state ─────────────────────────────────────────────────────
let S = {
  screen: 'home',
  session: null,
  quizMode: 'session',   // 'session' | 'mistakes'
  words: [],
  cardIndex: 0,
  maxCardSeen: -1,
  quizIndex: 0,
  quizScore: 0,
  mistakesQuizCount: 0,
  store: loadState(),
};

// ── Render dispatcher ─────────────────────────────────────────────
function render() {
  const app = document.getElementById('app');
  app.innerHTML = '';
  ({
    'home': renderHome,
    'hub': renderHub,
    'flashcard': renderFlashcard,
    'quiz': renderQuiz,
    'session-done': renderSessionDone,
    'day-done': renderDayDone,
    'mistakes': renderMistakes,
    'mistakes-done': renderMistakesDone,
    'sunday-done': renderSundayDone,
  }[S.screen] || renderHome)(app);
}

// ── Home ──────────────────────────────────────────────────────────
function renderHome(app) {
  const { streak, morningDone, eveningDone, progress, sundayDone } = S.store;
  const isSunday = new Date().getDay() === 0;
  const sessionStats = isSunday ? '' : `
        <div class="stat-card session-stat ${morningDone ? 'done' : ''}">
          <div class="stat-icon">☀️</div>
          <div class="stat-value">${morningDone ? '✓' : '—'}</div>
          <div class="stat-label">Morning</div>
        </div>
        <div class="stat-card session-stat ${eveningDone ? 'done' : ''}">
          <div class="stat-icon">🌙</div>
          <div class="stat-value">${eveningDone ? '✓' : '—'}</div>
          <div class="stat-label">Evening</div>
        </div>`;
  const actionBtn = isSunday
    ? (sundayDone
        ? `<button class="btn-primary btn-primary--done" disabled>Weekly Review Complete ✓</button>`
        : `<button class="btn-primary" onclick="S.screen='hub';render()">Start Weekly Review 🚀</button>`)
    : `<button class="btn-primary" onclick="S.screen='hub';render()">Start Today's Sessions 🚀</button>`;
  app.innerHTML = `
    <div class="screen home-screen">
      <div class="home-top">
        <div class="app-title">SAT Vocab</div>
        <div class="app-subtitle">Master Every Word</div>
      </div>
      <div class="stats-row">
        <div class="stat-card stat-card--clickable" onclick="showCalendar()">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">${streak}</div>
          <div class="stat-label">Day Streak</div>
        </div>
        ${sessionStats}
      </div>
      <div class="progress-section">
        <div class="progress-label">Overall Progress</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width:${Math.min((progress / total) * 100, 100)}%"></div>
        </div>
        <div class="progress-text">${Math.min(progress, total)}/${total} words</div>
      </div>
      ${actionBtn}
      <div class="reset-hint" onclick="resetAll()">Reset progress</div>
    </div>`;
}

// ── Hub ───────────────────────────────────────────────────────────
function renderHub(app) {
  const isSunday = new Date().getDay() === 0;
  if (isSunday) { renderSundayHub(app); return; }

  const { morningDone, eveningDone } = S.store;
  const eveningLocked = !morningDone;
  const mistakeCount = loadMistakes().length;
  app.innerHTML = `
    <div class="screen hub-screen">
      <button class="back-btn" onclick="S.screen='home';render()">‹ Back</button>
      <div class="hub-title">Today's Plan</div>
      <div class="hub-subtitle">Complete both to earn your streak 🔥</div>
      <div class="hub-cards">
        <div class="hub-card ${morningDone ? 'hub-card--done' : ''}" onclick="${morningDone ? '' : "startSession('morning')"}">
          <div class="hub-card-icon">☀️</div>
          <div class="hub-card-label">Morning Session</div>
          <div class="hub-card-detail">5 words · Flashcards + Quiz</div>
          ${morningDone ? '<div class="hub-badge">Complete ✓</div>' : '<div class="hub-badge hub-badge--start">Start</div>'}
        </div>
        <div class="hub-card ${eveningLocked ? 'hub-card--locked' : ''} ${eveningDone ? 'hub-card--done' : ''}" onclick="${eveningLocked || eveningDone ? '' : "startSession('evening')"}">
          <div class="hub-card-icon">${eveningLocked ? '🔒' : '🌙'}</div>
          <div class="hub-card-label">Evening Session</div>
          <div class="hub-card-detail">5 words · Flashcards + Quiz</div>
          ${eveningDone ? '<div class="hub-badge">Complete ✓</div>' : eveningLocked ? '<div class="hub-badge hub-badge--locked">Finish Morning first</div>' : '<div class="hub-badge hub-badge--start">Start</div>'}
        </div>
        <div class="hub-card hub-card--mistakes ${mistakeCount === 0 ? 'hub-card--locked' : ''}" onclick="${mistakeCount > 0 ? "S.screen='mistakes';render()" : ''}">
          <div class="hub-card-icon">📖</div>
          <div class="hub-card-label">Mistake Tracker</div>
          <div class="hub-card-detail">${mistakeCount} word${mistakeCount !== 1 ? 's' : ''} to review</div>
          ${mistakeCount > 0 ? '<div class="hub-badge hub-badge--mistakes">Review</div>' : '<div class="hub-badge hub-badge--locked">No mistakes yet!</div>'}
        </div>
      </div>
      ${morningDone && eveningDone ? '<div class="hub-allDone">🎉 Both sessions done today!</div>' : ''}
    </div>`;
}

function renderSundayHub(app) {
  const { sundayDone } = S.store;
  const mistakeCount = loadMistakes().length;
  app.innerHTML = `
    <div class="screen hub-screen">
      <button class="back-btn" onclick="S.screen='home';render()">‹ Back</button>
      <div class="hub-title">Sunday Review</div>
      <div class="hub-subtitle">Quiz 70 words from the past week to keep your streak 🧠</div>
      <div class="sunday-hero">
        <div class="sunday-hero-icon">${sundayDone ? '🏆' : '📚'}</div>
        <div class="sunday-hero-label">Weekly Review Quiz</div>
        <div class="sunday-hero-detail">70 words · ~20 minutes</div>
        ${sundayDone
          ? '<div class="sunday-done-badge">Complete ✓</div>'
          : '<button class="btn-primary sunday-start-btn" onclick="startSundayQuiz()">Start Weekly Review 🚀</button>'}
      </div>
      <div class="hub-cards" style="margin-top:16px;">
        <div class="hub-card hub-card--mistakes ${mistakeCount === 0 ? 'hub-card--locked' : ''}" onclick="${mistakeCount > 0 ? "S.screen='mistakes';render()" : ''}">
          <div class="hub-card-icon">📖</div>
          <div class="hub-card-label">Mistake Tracker</div>
          <div class="hub-card-detail">${mistakeCount} word${mistakeCount !== 1 ? 's' : ''} to review</div>
          ${mistakeCount > 0 ? '<div class="hub-badge hub-badge--mistakes">Review</div>' : '<div class="hub-badge hub-badge--locked">No mistakes yet!</div>'}
        </div>
      </div>
      ${sundayDone ? '<div class="hub-allDone">🎉 Streak extended! See you tomorrow.</div>' : ''}
    </div>`;
}

// ── Flashcard ─────────────────────────────────────────────────────
function renderFlashcard(app) {
  const word = S.words[S.cardIndex];
  const canQuiz = S.maxCardSeen >= S.words.length - 1;
  app.innerHTML = `
    <div class="screen flashcard-screen">
      <div class="fc-header">
        <button class="back-btn" onclick="S.screen='hub';render()">‹ Hub</button>
        <div class="fc-session-label">${S.session === 'morning' ? '☀️ Morning' : '🌙 Evening'}</div>
      </div>
      <div class="fc-progress-row">
        ${S.words.map((_, i) => `<div class="fc-dot ${i <= S.maxCardSeen ? 'fc-dot--seen' : ''} ${i === S.cardIndex ? 'fc-dot--active' : ''}"></div>`).join('')}
      </div>
      <div class="fc-counter">${S.cardIndex + 1} / ${S.words.length}</div>
      <div class="card-wrap" onclick="flipCard()">
        <div class="card-inner" id="card-inner">
          <div class="card-face card-front">
            <div class="card-hint">Tap to reveal definition</div>
            <div class="card-word">${word.word}</div>
            <div class="card-pos">${word.pos}</div>
          </div>
          <div class="card-face card-back">
            <div class="card-back-word">${word.word}</div>
            <div class="card-def">${word.definition}</div>
            <div class="card-meta-row"><span class="card-key">Antonym:</span> ${word.antonym}</div>
            <div class="card-meta-row card-example"><span class="card-key">Example:</span> <em>${word.example}</em></div>
          </div>
        </div>
      </div>
      <div class="fc-nav">
        <button class="btn-nav" ${S.cardIndex === 0 ? 'disabled' : ''} onclick="prevCard()">‹ Previous</button>
        <button class="btn-nav btn-nav--next" ${S.cardIndex === S.words.length - 1 ? 'disabled' : ''} onclick="nextCard()">Next ›</button>
      </div>
      ${canQuiz ? `<button class="btn-primary btn-quiz-start" onclick="startQuiz()">Take Quiz 📝</button>` : `<div class="fc-quiz-hint">View all cards to unlock the quiz</div>`}
    </div>`;
}

function flipCard() {
  document.getElementById('card-inner')?.classList.toggle('flipped');
}
function prevCard() {
  if (S.cardIndex > 0) { S.cardIndex--; render(); }
}
function nextCard() {
  if (S.cardIndex < S.words.length - 1) {
    S.cardIndex++;
    if (S.cardIndex > S.maxCardSeen) S.maxCardSeen = S.cardIndex;
    render();
  }
}

// ── Typing Quiz ───────────────────────────────────────────────────
function renderQuiz(app) {
  const word = S.words[S.quizIndex];
  const sessionLabel = S.quizMode === 'mistakes' ? '📖 Mistakes Quiz'
    : S.quizMode === 'sunday' ? '📚 Weekly Review'
    : (S.session === 'morning' ? '☀️ Morning' : '🌙 Evening');
  app.innerHTML = `
    <div class="screen quiz-screen">
      <div class="quiz-top-bar">
        <div class="quiz-session-label">${sessionLabel} · Quiz</div>
        <div class="quiz-counter">${S.quizIndex + 1} / ${S.words.length}</div>
      </div>
      <div class="quiz-progress-bar-bg"><div class="quiz-progress-bar-fill" style="width:${((S.quizIndex + 1) / S.words.length) * 100}%"></div></div>
      <div class="quiz-word-card" style="position:relative;">
        <button class="btn-hint" id="btn-hint" onclick="toggleHint()">Hint</button>
        <div class="quiz-word">${word.word}</div>
        <div class="quiz-pos-label">${word.pos}</div>
      </div>
      <div class="hint-area" id="hint-area" style="display:none;">
        <div class="hint-row"><span class="hint-key">Antonym:</span> ${word.antonym}</div>
        <div class="hint-row hint-example"><span class="hint-key">Example:</span> <em>${word.example}</em></div>
      </div>
      <div class="quiz-prompt">Type the definition:</div>
      <textarea id="quiz-input" class="quiz-input" placeholder="What does this word mean?" rows="3" oninput="updateSubmitBtn()"></textarea>
      <button class="btn-primary btn-submit" id="btn-submit" onclick="submitAnswer()" disabled>Submit</button>
    </div>`;
  setTimeout(() => document.getElementById('quiz-input')?.focus(), 100);
}

function toggleHint() {
  const area = document.getElementById('hint-area');
  const btn = document.getElementById('btn-hint');
  if (!area || !btn) return;
  const showing = area.style.display !== 'none';
  area.style.display = showing ? 'none' : 'block';
  btn.classList.toggle('btn-hint--active', !showing);
}

function updateSubmitBtn() {
  const val = document.getElementById('quiz-input')?.value || '';
  const btn = document.getElementById('btn-submit');
  if (btn) btn.disabled = val.trim().length < 2;
}

function submitAnswer() {
  const typed = document.getElementById('quiz-input')?.value || '';
  const word = S.words[S.quizIndex];
  const correct = gradeAnswer(typed, word.definition);
  if (!correct) addMistake(word);
  else if (S.quizMode === 'mistakes') removeMistake(word.word);
  showFeedback(correct, word);
}

function showFeedback(isCorrect, word) {
  const modal = document.createElement('div');
  modal.className = `feedback-modal ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
  modal.innerHTML = `
    <div class="feedback-inner">
      <div class="feedback-label">${isCorrect ? '✓ Correct!' : '✗ Not quite'}</div>
      <div class="feedback-word">${word.word}</div>
      <div class="feedback-def">${word.definition}</div>
      <div class="feedback-row"><span class="feedback-key">Antonym:</span> ${word.antonym}</div>
      <div class="feedback-row"><span class="feedback-key">Example:</span> <em>${word.example}</em></div>
      <button class="btn-continue" onclick="advanceQuiz(${isCorrect})">Continue</button>
    </div>`;
  document.getElementById('app').appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('show'));
}

function advanceQuiz(isCorrect) {
  if (isCorrect) S.quizScore++;
  S.quizIndex++;
  if (S.quizIndex >= S.words.length) {
    if (S.quizMode === 'mistakes') finishMistakesQuiz();
    else if (S.quizMode === 'sunday') finishSundayQuiz();
    else finishSession();
  } else {
    render();
  }
}

// ── Session complete ──────────────────────────────────────────────
function finishSession() {
  const store = S.store;
  if (S.session === 'morning') store.morningDone = true;
  else store.eveningDone = true;

  if (store.morningDone && store.eveningDone) {
    store.progress = Math.min(store.progress + WORDS_PER_SESSION * 2, total);
    const today = todayStr();
    const yesterday = yesterdayStr();
    // Forgiving streak: only increment on consecutive days; never reset on a missed day
    if (store.streakDate === yesterday) {
      store.streak += 1;
    }
    // streakDate !== today means first completion today — lock it in
    // streakDate === today means already counted — leave streak unchanged
    if (store.streakDate !== today) {
      store.streakDate = today;
      addCompletedDate(today);
    }
    saveState(store);
    S.screen = 'day-done';
  } else {
    saveState(store);
    S.screen = 'session-done';
  }
  render();
}

function renderSessionDone(app) {
  const score = S.quizScore;
  const pct = Math.round((score / S.words.length) * 100);
  app.innerHTML = `
    <div class="screen session-done-screen">
      <div class="sd-icon">☀️</div>
      <div class="sd-title">Morning Complete!</div>
      <div class="sd-score">${score} / ${S.words.length} correct</div>
      <div class="sd-pct">${pct}%</div>
      <div class="sd-msg">Evening session is now unlocked 🌙</div>
      <button class="btn-primary" onclick="S.screen='hub';render()">Back to Hub</button>
    </div>`;
}

function renderDayDone(app) {
  const score = S.quizScore;
  const pct = Math.round((score / S.words.length) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪';
  app.innerHTML = `
    <div class="screen complete-screen">
      <canvas id="confetti-canvas"></canvas>
      <div class="complete-content">
        <div class="complete-emoji">${emoji}</div>
        <div class="complete-title">Day Complete!</div>
        <div class="complete-score">${score} / ${S.words.length}</div>
        <div class="complete-pct">${pct}% on evening quiz</div>
        <div class="streak-display">
          <span class="streak-fire">🔥</span>
          <span class="streak-num">${S.store.streak}</span>
          <span class="streak-label"> day streak!</span>
        </div>
        <div class="complete-msg">See you tomorrow! Keep it up!</div>
        <button class="btn-primary" onclick="S.screen='home';render()">Back to Home</button>
      </div>
    </div>`;
  runConfetti();
}

// ── Mistakes page ─────────────────────────────────────────────────
function renderMistakes(app) {
  const mistakes = loadMistakes();
  app.innerHTML = `
    <div class="screen mistakes-screen">
      <div class="fc-header">
        <button class="back-btn" onclick="S.screen='hub';render()">‹ Hub</button>
        <div class="fc-session-label">📖 Mistakes</div>
      </div>
      ${mistakes.length === 0 ? `
        <div class="mistakes-empty">
          <div class="mistakes-empty-icon">🎉</div>
          <div class="mistakes-empty-title">No mistakes yet!</div>
          <div class="mistakes-empty-msg">Words you get wrong in quizzes will appear here.</div>
        </div>` : `
        <div class="mistakes-quiz-bar">
          <div class="mistakes-count-label">${mistakes.length} word${mistakes.length !== 1 ? 's' : ''} to review</div>
          <button class="btn-mistakes-quiz" onclick="showMistakesSetup()">Quiz My Mistakes ✏️</button>
        </div>
        <div id="mistakes-setup" class="mistakes-setup" style="display:none">
          <div class="setup-label">How many words to quiz? (max ${mistakes.length})</div>
          <div class="setup-row">
            <input type="number" id="quiz-count" class="quiz-count-input" min="1" max="${mistakes.length}" value="${Math.min(10, mistakes.length)}" />
            <button class="btn-primary btn-start-mq" onclick="startMistakesQuiz()">Start Quiz</button>
          </div>
        </div>
        <div class="mistakes-grid">
          ${mistakes.map(w => `
            <div class="mistake-card">
              <div class="mistake-word">${w.word}</div>
              <div class="mistake-pos">${w.pos}</div>
              <div class="mistake-def">${w.definition}</div>
              <div class="mistake-meta"><span class="mistake-key">Antonym:</span> ${w.antonym}</div>
              <div class="mistake-meta mistake-ex"><span class="mistake-key">Example:</span> <em>${w.example}</em></div>
            </div>`).join('')}
        </div>`}
    </div>`;
}

function showMistakesSetup() {
  const el = document.getElementById('mistakes-setup');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function startMistakesQuiz() {
  const mistakes = loadMistakes();
  const countInput = document.getElementById('quiz-count');
  let count = parseInt(countInput?.value || '5');
  count = Math.max(1, Math.min(count, mistakes.length));
  // Shuffle mistakes and take `count`
  const shuffled = seededShuffle([...mistakes], simpleHash(todayStr() + count));
  S.words = shuffled.slice(0, count);
  S.quizMode = 'mistakes';
  S.quizIndex = 0;
  S.quizScore = 0;
  S.screen = 'quiz';
  render();
}

function finishMistakesQuiz() {
  S.screen = 'mistakes-done';
  render();
}

function renderMistakesDone(app) {
  const score = S.quizScore;
  const pct = Math.round((score / S.words.length) * 100);
  const remaining = loadMistakes().length;
  app.innerHTML = `
    <div class="screen session-done-screen">
      <div class="sd-icon">📖</div>
      <div class="sd-title">Mistakes Quiz Done!</div>
      <div class="sd-score">${score} / ${S.words.length} correct</div>
      <div class="sd-pct">${pct}%</div>
      <div class="sd-msg">${remaining} mistake${remaining !== 1 ? 's' : ''} remaining in tracker</div>
      <button class="btn-primary" onclick="S.screen='mistakes';render()">Back to Mistakes</button>
    </div>`;
}

// ── Sunday Weekly Review ──────────────────────────────────────────
function startSundayQuiz() {
  S.words = getWeeklyReviewWords();
  S.quizMode = 'sunday';
  S.quizIndex = 0;
  S.quizScore = 0;
  S.screen = 'quiz';
  render();
}

function finishSundayQuiz() {
  const store = S.store;
  const today = todayStr();
  const yesterday = yesterdayStr();
  store.lastSundayReviewDate = today;
  store.sundayDone = true;
  // Forgiving streak: increment only on consecutive days, never reset
  if (store.streakDate === yesterday) {
    store.streak += 1;
  }
  if (store.streakDate !== today) {
    store.streakDate = today;
    addCompletedDate(today);
  }
  saveState(store);
  S.screen = 'sunday-done';
  render();
}

function renderSundayDone(app) {
  const score = S.quizScore;
  const pct = Math.round((score / S.words.length) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪';
  app.innerHTML = `
    <div class="screen complete-screen">
      <canvas id="confetti-canvas"></canvas>
      <div class="complete-content">
        <div class="complete-emoji">${emoji}</div>
        <div class="complete-title">Weekly Review Done!</div>
        <div class="complete-score">${score} / ${S.words.length}</div>
        <div class="complete-pct">${pct}% correct</div>
        <div class="streak-display">
          <span class="streak-fire">🔥</span>
          <span class="streak-num">${S.store.streak}</span>
          <span class="streak-label"> day streak!</span>
        </div>
        <div class="complete-msg">Great work reviewing the week! See you tomorrow!</div>
        <button class="btn-primary" onclick="S.screen='home';render()">Back to Home</button>
      </div>
    </div>`;
  runConfetti();
}

// ── Actions ───────────────────────────────────────────────────────
function startSession(session) {
  S.session = session;
  S.quizMode = 'session';
  S.words = getSessionWords(S.store.dailyIndices, session);
  S.cardIndex = 0;
  S.maxCardSeen = 0;
  S.quizIndex = 0;
  S.quizScore = 0;
  S.screen = 'flashcard';
  render();
}
function startQuiz() {
  S.quizIndex = 0;
  S.quizScore = 0;
  S.screen = 'quiz';
  render();
}
function resetAll() {
  if (confirm('Reset all progress? This cannot be undone.')) {
    localStorage.removeItem('sat_v2');
    localStorage.removeItem('sat_mistakes');
    S.store = loadState();
    S.screen = 'home';
    render();
  }
}

// ── Confetti ──────────────────────────────────────────────────────
function runConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
    w: 8 + Math.random() * 6, h: 12 + Math.random() * 6,
    color: ['#4ade80','#facc15','#60a5fa','#f472b6','#fb923c','#a78bfa'][Math.floor(Math.random() * 6)],
    rot: Math.random() * 360, speed: 2 + Math.random() * 3,
    spin: (Math.random() - 0.5) * 4, drift: (Math.random() - 0.5) * 1.5,
  }));
  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save(); ctx.translate(p.x + p.w/2, p.y + p.h/2); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
      p.y += p.speed; p.x += p.drift; p.rot += p.spin;
      if (p.y > canvas.height) { p.y = -p.h; p.x = Math.random() * canvas.width; }
    });
    frame = requestAnimationFrame(draw);
  }
  draw();
  setTimeout(() => cancelAnimationFrame(frame), 5000);
}

// ── Streak Calendar ───────────────────────────────────────────────
function showCalendar() {
  const completedDates = new Set(S.store.completedDates || []);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthName = now.toLocaleString('default', { month: 'long' });

  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayDate = now.getDate();

  const dayHeaders = ['Su','Mo','Tu','We','Th','Fr','Sa']
    .map(d => `<div class="cal-header-cell">${d}</div>`).join('');

  let cells = '';
  for (let i = 0; i < firstDay; i++) cells += '<div class="cal-cell cal-cell--empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const done = completedDates.has(dateStr);
    const isToday = d === todayDate;
    cells += `<div class="cal-cell${done ? ' cal-cell--done' : ''}${isToday ? ' cal-cell--today' : ''}">
      <span class="cal-day-num">${d}</span>${done ? '<span class="cal-flame">🔥</span>' : ''}
    </div>`;
  }

  const overlay = document.createElement('div');
  overlay.id = 'cal-overlay';
  overlay.className = 'cal-overlay';
  overlay.innerHTML = `
    <div class="cal-modal">
      <div class="cal-modal-header">
        <div class="cal-month-title">${monthName} ${year}</div>
        <button class="cal-close-btn" onclick="closeCalendar()">✕</button>
      </div>
      <div class="cal-streak-line">🔥 ${S.store.streak}-day streak</div>
      <div class="cal-grid-headers">${dayHeaders}</div>
      <div class="cal-grid">${cells}</div>
    </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) closeCalendar(); });
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
}

function closeCalendar() {
  const overlay = document.getElementById('cal-overlay');
  if (!overlay) return;
  overlay.classList.remove('show');
  setTimeout(() => overlay.remove(), 250);
}

// ── One-time Progress Recovery ────────────────────────────────────
// Guard: only runs when streak is 0 or missing (i.e. after a localStorage wipe).
// Safe to leave in permanently — tomorrow's streak will be > 0, so it never re-fires.
function recoverProgress() {
  try {
    const raw = localStorage.getItem('sat_v2');
    const existing = raw ? JSON.parse(raw) : {};
    if (existing.streak && existing.streak > 0) return; // already has data — skip

    const today = todayStr();
    // progress: 200 — this is the app's single learned-words counter.
    // Daily words are chosen by seeded shuffle (not sequential), so setting
    // progress = 200 correctly reflects 200 words learned and positions the
    // progress bar at 200/413. Tomorrow's session will continue normally.
    const recovered = {
      progress: 200,
      streak: 26,
      streakDate: today,       // today's sessions are marked done, so streak is current
      today,
      morningDone: true,
      eveningDone: true,
      lastSundayReviewDate: existing.lastSundayReviewDate || null,
      dailyIndices: getDailyIndices(today),
    };
    localStorage.setItem('sat_v2', JSON.stringify(recovered));
    // sat_mistakes is left completely untouched
  } catch(e) {}
}

// ── Mistake Recovery ──────────────────────────────────────────────
// Temporary one-time restore: rebuilds sat_mistakes from the user's backup
// by looking up each word name in VOCAB_DATA, guaranteeing complete objects.
// Guard: skips if sat_mistakes already contains valid (non-corrupted) entries.
function recoverMistakes() {
  try {
    const raw = localStorage.getItem('sat_mistakes');
    const existing = raw ? JSON.parse(raw) : [];
    const isValid = Array.isArray(existing) && existing.length > 0 &&
      existing.every(e => e && typeof e === 'object' && typeof e.word === 'string');
    if (isValid) return;

    const BACKUP_WORDS = [
      "Fallow","Pedantic","Congenial","Arduous","Commensurate","Perfunctory",
      "Sedulous","Ebullient","Acrimony","Attenuate","Idiosyncrasy","Admonish",
      "Dogmatic","Diatribe","Quotidian","Corroborate","Callous","Anarchy",
      "Erudite","Irascible","Whimsical","Fervent","Alacrity","Belligerent",
      "Pacify","Laudable","Florid","Mercurial","Propitious","Alleviate",
      "Aggrandize","Resilient","Fallacious","Benevolent","Taciturn","Loquacious",
      "Deter","Polemical","Neophyte","Pejorative","Dubious","Probity","Venerate",
      "Credence","Obfuscate","Blithe","Onerous","Turbulent","Profound","Profuse",
      "Bombastic","Flagrant","Sporadic","Benign","Furtive","Morose","Saturate",
      "Astute","Forthright","Equivocal","Unequivocal","Solace","Laconic","Acumen",
      "Censure","Prudent","Discordant","Inchoate","Inept","Ratify","Archaic",
      "Maverick","Champion","Cursory","Consummate","Piety","Permeable","Brevity",
      "Wanton","Fecund","Bolster","Credulous","Acerbic","Prodigious","Ameliorate",
      "Raucous","Gregarious","Prevaricate","Proscribe","Dauntless","Mirth",
      "Austere","Quibble","Propitiate","Ominous","Deleterious","Avarice",
      "Auspicious","Superfluous","Obsequious","Recondite","Prolific","Engender",
      "Catalyst","Renounce","Ambiguous","Deprecate","Enervate","Opprobrium",
      "Hedonism","Myriad","Candor","Facetious","Vindicate","Penitent","Glib",
      "Loathe","Deride","Plethora","Impunity","Euphemism","Phlegmatic",
      "Ambivalent","Indolent","Intransigent","Fawning"
    ];

    const vocabMap = {};
    VOCAB_DATA.forEach(w => { vocabMap[w.word] = w; });
    const restored = BACKUP_WORDS.map(name => vocabMap[name]).filter(Boolean);
    localStorage.setItem('sat_mistakes', JSON.stringify(restored));
  } catch(e) {}
}

// ── Calendar Backfill ─────────────────────────────────────────────
// One-time restore: writes 26 consecutive completed dates backwards from
// 2026-08-14, skipping 2026-08-15 (the one missed day).
// Guard: no-op once completedDates already has 25+ entries.
function backfillCalendar() {
  try {
    const raw = localStorage.getItem('sat_v2');
    const s = raw ? JSON.parse(raw) : {};
    const existing = Array.isArray(s.completedDates) ? s.completedDates : [];
    if (existing.length >= 25) return; // already backfilled

    const SKIP = '2026-08-15';
    const ANCHOR = new Date('2026-08-14T12:00:00'); // start date, go backwards
    const dates = [];
    let day = new Date(ANCHOR);
    while (dates.length < 26) {
      const str = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`;
      if (str !== SKIP) dates.push(str);
      day.setDate(day.getDate() - 1);
    }

    // Merge with any existing dates, no duplicates
    const merged = Array.from(new Set([...existing, ...dates]));
    s.completedDates = merged;
    localStorage.setItem('sat_v2', JSON.stringify(s));
  } catch(e) {}
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  recoverProgress();   // no-op if streak already exists
  recoverMistakes();   // no-op if sat_mistakes already has valid entries
  backfillCalendar();  // no-op once completedDates has 25+ entries
  S.store = loadState();
  // Allow ?streak=N in the URL to restore a lost streak
  const params = new URLSearchParams(window.location.search);
  if (params.has('streak')) {
    const n = parseInt(params.get('streak'), 10);
    if (!isNaN(n) && n > 0) {
      S.store.streak = n;
      S.store.streakDate = yesterdayStr();
      saveState(S.store);
      // Clean the URL without reloading
      history.replaceState(null, '', window.location.pathname);
    }
  }
  render();
});
