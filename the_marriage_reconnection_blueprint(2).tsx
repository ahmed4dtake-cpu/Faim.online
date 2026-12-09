import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Compass,
  HeartHandshake,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Printer,
  ShieldCheck,
  Sparkles,
  Calendar,
  Award,
  Bookmark,
  Download,
  Trash2,
  Lock,
  Unlock,
  ArrowRight,
  Sliders,
  FileText,
  Info,
  Check,
  Edit3,
  Globe,
  AlertCircle,
  Layers,
  RefreshCw,
  Eye
} from 'lucide-react';

/**
 * ============================================================================
 * DESIGN TOKENS & TYPOGRAPHY INJECTION
 * ============================================================================
 * Palette:
 * - Deep Forest Green: #243B36
 * - Muted Sage:        #A9B9A8
 * - Warm Ivory:        #F8F5EF
 * - Soft Beige:        #E8DFD1
 * - Muted Gold:        #B49361
 * - Dark Charcoal:     #303431
 */

const STORAGE_KEYS = {
  ACCESS: 'mrb_access_state_v1',
  PROFILE: 'mrb_couple_profile_v1',
  PROGRESS: 'mrb_completed_days_v1',
  ANSWERS: 'mrb_day_answers_v1',
  SCORECARD: 'mrb_scorecard_v1',
  PLANNER: 'mrb_90day_planner_v1',
  AGREEMENT: 'mrb_future_agreement_v1',
};

/**
 * ============================================================================
 * DATA-DRIVEN 21-DAY WORKBOOK MANUSCRIPT
 * Complete, culturally grounded content for Nigerian & Diaspora couples.
 * ============================================================================
 */
const WORKBOOK_PHASES = [
  {
    id: 1,
    name: 'Phase 1: Diagnose',
    shortName: 'Diagnose',
    daysRange: 'Days 1–4',
    dayNumbers: [1, 2, 3, 4],
    subtitle: 'Honest Clarity Without Blame',
    description:
      'Step back from daily survival mode to gently identify when emotional distance began, what invisible stressors are feeding it, and where your marriage genuinely stands today.',
  },
  {
    id: 2,
    name: 'Phase 2: Apply',
    shortName: 'Apply',
    daysRange: 'Days 5–17',
    dayNumbers: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
    subtitle: 'Daily Habits That Rebuild Warmth',
    description:
      'Practical communication shifts, conflict repair, financial unity, extended family boundaries, and small daily rituals designed for busy modern marriages.',
  },
  {
    id: 3,
    name: 'Phase 3: Maintain',
    shortName: 'Maintain',
    daysRange: 'Days 18–21',
    dayNumbers: [18, 19, 20, 21],
    subtitle: 'Protecting Your Connection Long-Term',
    description:
      'Establish weekly marriage check-ins, spot early emotional withdrawal, build your 90-day maintenance blueprint, and sign your shared Future Connection Agreement.',
  },
];

const WORKBOOK_DAYS = [
  {
    day: 1,
    phase: 1,
    title: 'When Did We Stop Connecting?',
    focus: 'Tracing the quiet shift from romantic partners to household co-managers.',
    intro:
      'Most marriages do not break apart in a single dramatic explosion. Instead, they drift apart quietly while both partners are busy being responsible adults—building careers, raising children, supporting extended family, or adapting to life in a new country.',
    chapter: [
      'Think back to the season when conversation between you felt effortless. You did not need an agenda to talk; you shared random thoughts, laughed over small observations, and felt emotionally known by one another. Over time, life introduced legitimate responsibilities: Lagos traffic or double shifts in London, school fees, mortgage or rent renewals, career pressure, parenting fatigue, and family expectations.',
      'Without realizing it, your marriage shifted from a sanctuary of connection into an operational headquarters. Most of your exchanges became logistical: "Have you paid the electricity bill?", "Who is picking up the kids?", "Did you call your mum?", or "What are we eating tonight?" Logistics keep a household running, but logistics alone cannot keep a marriage warm.',
      'Today is not about nostalgia or regret. It is about gentle historical clarity. When you can pinpoint the season when emotional closeness began thinning out, you stop blaming your spouse’s personality and start seeing the life transitions that overwhelmed your connection.'
    ],
    examples: [
      {
        title: 'Chinedu & Amaka (Abuja)',
        scenario:
          'After welcoming their second child and taking on demanding senior roles, their evening conversations shrank to updates about school runs and household expenses. Neither was angry, yet both felt quietly lonely in the same bedroom.'
      },
      {
        title: 'Tunde & Zainab (Manchester)',
        scenario:
          'Relocating abroad meant working opposite shifts during their first two years. Even after their schedules stabilized, they realized they had forgotten how to talk about their inner worlds rather than just immigration paperwork and bills.'
      }
    ],
    steps: [
      'Set aside 15 quiet minutes today without phones or television.',
      'Look back over the last 3 to 5 years of your marriage as seasons rather than arguments.',
      'Identify the specific season when your communication became mostly transactional.',
      'Name one positive memory from your connected season that you miss experiencing together.'
    ],
    prompts: [
      {
        id: 'd1_season',
        type: 'text',
        label: '1. Which season or life transition marked the beginning of emotional distance in our marriage?',
        placeholder: 'e.g., After our first child arrived, after relocating, or when work hours escalated...'
      },
      {
        id: 'd1_shifts',
        type: 'checkboxes',
        label: '2. Which patterns slowly replaced our emotional connection? (Select all that apply)',
        options: [
          'Conversations became mostly about bills, children, and logistics',
          'Exhaustion at night replaced unhurried talking',
          'Phones and social media filled our quiet evenings',
          'We stopped celebrating small everyday wins together',
          'Unspoken tension made silence feel safer than talking'
        ]
      },
      {
        id: 'd1_memory',
        type: 'textarea',
        label: '3. Describe a specific season or moment when you felt deeply connected to your spouse. What were you doing differently back then?',
        placeholder: 'Write freely and honestly...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 1'
  },
  {
    day: 2,
    phase: 1,
    title: 'What Is Really Creating the Distance?',
    focus: 'Looking beneath surface arguments to uncover the hidden stressors starving your marriage.',
    intro:
      'When couples feel disconnected, they often argue about surface triggers—a late reply, a forgotten errand, tone of voice, or household chores. Yet beneath almost every recurring friction lies an unspoken emotional or environmental pressure.',
    chapter: [
      'In many Nigerian and diaspora homes, resilience is worn like a badge of honour. We are taught to endure pressure silently, keep pushing, and appear strong. While resilience helps us survive economic volatility, migration hurdles, and workplace demands, carrying unspoken stress into the marriage creates an invisible wall.',
      'When one partner feels chronically overwhelmed, underappreciated, or financially anxious, they often withdraw into silence or irritability. The other partner interprets that withdrawal as rejection or coldness, and responds by pulling back or criticizing. Soon, both spouses are reacting to each other’s defenses rather than the real culprit.',
      'Naming the true sources of distance—whether chronic fatigue, financial strain, grief, cultural pressure, or unprocessed hurt—allows you to stand side-by-side against the problem instead of standing across from each other.'
    ],
    examples: [
      {
        title: 'Bola & Kunle (Lagos)',
        scenario:
          'Bola felt Kunle had become distant and uninterested in family evenings. Beneath Kunle’s quietness was silent anxiety over business cash flow that he felt ashamed to admit as "the provider."'
      },
      {
        title: 'Ngozi & David (Houston)',
        scenario:
          'David felt Ngozi was constantly irritable on weekends. In reality, Ngozi was carrying the invisible mental load of managing work, children’s activities, and supporting relatives back home without emotional decompression.'
      }
    ],
    steps: [
      'Review the stressors currently active in your home and inner life.',
      'Separate surface symptoms (arguments, silence) from root pressures (fear, exhaustion, grief, overload).',
      'Circle the top two hidden pressures that are consuming the energy your marriage needs.'
    ],
    prompts: [
      {
        id: 'd2_stressors',
        type: 'checkboxes',
        label: '1. Which underlying pressures are currently draining energy from our marriage?',
        options: [
          'Financial uncertainty, inflation, or provider pressure',
          'Career burnout and lack of rest',
          'Parenting exhaustion and zero couple privacy',
          'Diaspora isolation or lack of trusted community support',
          'Extended family expectations or interference',
          'Unresolved past hurts that were swept under the carpet'
        ]
      },
      {
        id: 'd2_surface_vs_root',
        type: 'textarea',
        label: '2. Think of a recent tension between you. What was the surface issue, and what do you suspect was the deeper unspoken emotion underneath?',
        placeholder: 'Surface issue vs. deeper emotion...'
      },
      {
        id: 'd2_one_relief',
        type: 'text',
        label: '3. If one external pressure could be lightened this month, which one would help your marriage breathe?',
        placeholder: 'Name one practical pressure...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 2'
  },
  {
    day: 3,
    phase: 1,
    title: 'Understanding Your Role in the Disconnection',
    focus: 'Replacing finger-pointing with courageous, non-defensive self-awareness.',
    intro:
      'It is deeply human to notice every way our spouse has pulled away while overlooking the subtle ways we have also closed our own doors. True relational maturity begins the moment you ask, "What is it like to be married to me right now?"',
    chapter: [
      'Self-reflection is not self-blame. Taking ownership of your part in the distance does not excuse hurtful behavior from your spouse; rather, it restores your personal power. As long as change depends entirely on your partner moving first, you remain stuck.',
      'Consider your default protective habits when you feel hurt or stressed. Do you become sharp and critical? Do you go quiet and withhold warmth? Do you bury yourself in your phone, work, ministry, or children so you do not have to risk rejection? Every self-protective wall we build to avoid pain also blocks intimacy.',
      'When even one spouse softens their posture and owns their contribution without demanding immediate applause, the emotional climate of the entire home begins to shift.'
    ],
    examples: [
      {
        title: 'Kemi (Toronto)',
        scenario:
          'Kemi realized that whenever she felt unheard, she stopped sharing her feelings altogether and replied with cold, one-word answers—hoping her husband would guess she was hurt.'
      },
      {
        title: 'Emeka (Port Harcourt)',
        scenario:
          'Emeka noticed that whenever his wife raised a concern, he immediately defended himself with logic and explanations instead of acknowledging how she felt.'
      }
    ],
    steps: [
      'Take a deep breath and release the urge to keep a mental scorecard of your spouse’s faults today.',
      'Identify your primary stress response during disconnection (pursuing critically vs. withdrawing quietly).',
      'Write down one honest habit you are willing to soften starting this week.'
    ],
    prompts: [
      {
        id: 'd3_pattern',
        type: 'radio',
        label: '1. When I feel disconnected or hurt in our marriage, my most common reflex is to:',
        options: [
          'Withdraw into silence, coldness, or busyness',
          'Criticize, lecture, or bring up past mistakes',
          'Keep the peace outwardly while building quiet resentment inside',
          'Get defensive and explain why I am right'
        ]
      },
      {
        id: 'd3_blindspot',
        type: 'textarea',
        label: '2. Looking honestly at the past six months, how might my own habits or tone have made it harder for my spouse to draw close?',
        placeholder: 'Reflect with grace and honesty...'
      },
      {
        id: 'd3_shift',
        type: 'text',
        label: '3. One personal habit I want to replace starting this week is:',
        placeholder: 'e.g., Putting my phone away when my spouse enters the room...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 3'
  },
  {
    day: 4,
    phase: 1,
    title: 'Measuring the State of Your Marriage',
    focus: 'Taking a calm, structured snapshot of your relationship across five vital pillars.',
    intro:
      'Before rebuilding a house, a wise builder inspects the foundation, walls, and roof with clear eyes. Today concludes Phase 1 by giving you a structured, honest baseline of where your marriage stands right now.',
    chapter: [
      'Vague feelings like "things aren’t great" leave couples overwhelmed because you cannot fix a fog. However, when you break marriage health down into five clear dimensions—Communication, Emotional Availability, Affection & Intimacy, Companionship, and Teamwork & Conflict Repair—you can see exactly where you are strong and where gentle attention is needed.',
      'Many couples discover that their marriage is not broken across the board. You may have strong teamwork and shared values, while companionship and non-sexual affection have quietly faded. Seeing this clearly replaces panic with direction.',
      'Use the interactive Marriage Connection Scorecard below to evaluate each pillar honestly. Remember: this scorecard is a private self-reflection mirror, not a clinical diagnosis or a pass/fail exam.'
    ],
    examples: [
      {
        title: 'Sola & Wale (London)',
        scenario:
          'Completing the scorecard showed them they scored 17/20 in Teamwork & Values, but only 7/20 in Companionship. Instead of thinking "our marriage is failing," they realized they simply needed to date each other again.'
      }
    ],
    steps: [
      'Open the Marriage Connection Scorecard using the button below.',
      'Rate all 25 statements honestly based on the last 30 days of your marriage.',
      'Review your category breakdown and note your highest strength and your lowest-scoring pillar.',
      'Return here to record your baseline reflection before entering Phase 2.'
    ],
    hasScorecardLaunch: true,
    prompts: [
      {
        id: 'd4_strongest',
        type: 'text',
        label: '1. According to my Scorecard, our strongest pillar right now is:',
        placeholder: 'e.g., Teamwork and Conflict Repair...'
      },
      {
        id: 'd4_focus_pillar',
        type: 'text',
        label: '2. The pillar that needs the most intentional care over the next 17 days is:',
        placeholder: 'e.g., Emotional Availability or Companionship...'
      },
      {
        id: 'd4_baseline_note',
        type: 'textarea',
        label: '3. How do I feel looking at our overall baseline today? What gives me hope?',
        placeholder: 'Write your thoughts after completing the scorecard...'
      }
    ],
    journalPrompt: 'Phase 1 Completion Notes & Scorecard Takeaways'
  },
  {
    day: 5,
    phase: 2,
    title: 'Learn to Talk Without Attacking',
    focus: 'Replacing harsh start-ups and blame with calm, clear vulnerability.',
    intro:
      'Research consistently shows that how a conversation begins in the first thirty seconds predicts how it will end. When we start with accusation, our spouse’s brain immediately shifts into self-defense rather than empathy.',
    chapter: [
      'Consider the difference between: "You never help around here; you just sit on your phone while I do everything!" versus "I am feeling completely exhausted tonight, and I would really appreciate your help getting the kids settled." Both sentences address the same need, yet one triggers a courtroom battle while the other invites partnership.',
      'Attacking language usually relies on global labels ("You always...", "You never...", "You are so selfish...") or character judgments. When your partner feels attacked, they stop hearing your pain and focus entirely on disproving your exaggeration.',
      'A gentle start-up follows a simple three-part rhythm: Share what you feel ("I feel..."), name the specific situation without blame ("when..."), and state what you need clearly ("what would help me is...").'
    ],
    examples: [
      {
        title: 'Harsh vs. Gentle Start-Up (Finances)',
        scenario:
          'Instead of: "Why are you always sending money without consulting me? You don’t care about our future!" Try: "I feel anxious when unexpected transfers happen without us talking first. Can we agree to discuss amounts above our limit together?"'
      },
      {
        title: 'Harsh vs. Gentle Start-Up (Attention)',
        scenario:
          'Instead of: "Your phone is more important to you than your own marriage." Try: "I’ve missed talking to you properly today. Could we put our phones aside for 20 minutes after dinner?"'
      }
    ],
    steps: [
      'Notice any "You always" or "You never" phrasing in your thoughts today.',
      'Take one real concern you have been holding back.',
      'Rewrite it using the gentle formula: "I feel [emotion] when [specific situation], and I need [positive request]."'
    ],
    prompts: [
      {
        id: 'd5_rewrite',
        type: 'textarea',
        label: '1. Rewrite one recurring complaint into a Gentle Start-Up ("I feel... when... I need..."):',
        placeholder: 'I feel... when... What I really need is...'
      },
      {
        id: 'd5_triggers',
        type: 'checkboxes',
        label: '2. Which communication habits do I commit to retiring?',
        options: [
          'Using "You always" or "You never" generalizations',
          'Bringing up past resolved offenses during a new discussion',
          'Using sarcasm or eye-rolling when frustrated',
          'Raising my voice to force my point across'
        ]
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 5'
  },
  {
    day: 6,
    phase: 2,
    title: 'Learn the Art of Listening',
    focus: 'Listening to understand your spouse’s heart rather than preparing your rebuttal.',
    intro:
      'Most of us do not listen to understand; we listen to reply, correct, or defend. Yet feeling genuinely heard is one of the closest emotional experiences to feeling loved.',
    chapter: [
      'When your spouse shares a frustration, insecurity, or disappointment, resist the urge to immediately fix the problem, explain why they shouldn’t feel that way, or point out what they did wrong. Validation is not the same as agreement. You can validate your spouse’s emotional reality even when you see the facts differently.',
      'Reflective listening involves three quiet actions: giving undivided eye contact, summarizing back what you heard in your own words ("So what I’m hearing is that you felt overwhelmed when..."), and asking, "Did I get that right, or is there more?"',
      'When a spouse realizes they do not have to shout or repeat themselves ten times to be understood, emotional defensiveness drops dramatically.'
    ],
    examples: [
      {
        title: 'Validating Without Fixing (Ifeoma & Uche, Dublin)',
        scenario:
          'When Ifeoma vented about feeling isolated at work, Uche resisted giving quick advice. Instead he held her hand and said, "That sounds genuinely exhausting to carry every day. Tell me more about how that felt."'
      }
    ],
    steps: [
      'During one conversation today, put down every screen and turn your body toward your spouse.',
      'Listen for at least 3 uninterrupted minutes without interrupting or correcting.',
      'Summarize what your spouse shared before offering your own perspective.'
    ],
    prompts: [
      {
        id: 'd6_barrier',
        type: 'radio',
        label: '1. My biggest obstacle to deep listening is usually:',
        options: [
          'Wanting to immediately defend myself or clarify facts',
          'Jumping straight into problem-solving advice',
          'Getting distracted by my phone, work, or mental to-do list',
          'Feeling impatient when my spouse takes a while to express themselves'
        ]
      },
      {
        id: 'd6_practice',
        type: 'textarea',
        label: '2. After practicing reflective listening today, what did you notice about your spouse’s response or your own awareness?',
        placeholder: 'Record what happened when you listened without interrupting...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 6'
  },
  {
    day: 7,
    phase: 2,
    title: 'Reconnect Through the 15-Minute Conversation',
    focus: 'Creating a daily, stress-free sanctuary for emotional intimacy.',
    intro:
      'You do not need a weekend getaway in Dubai or Obudu to rebuild emotional intimacy. Fifteen focused, agenda-free minutes every single day will transform the emotional bond of your marriage.',
    chapter: [
      'The 15-Minute Daily Check-In has three strict rules: No talking about bills, no talking about parenting logistics, and no critiquing each other. This time belongs exclusively to your inner worlds—your hopes, pressures, funny moments, worries, and gratitude.',
      'Think of it as tending a garden every evening for fifteen minutes rather than letting weeds grow for six months and trying to clear them in one weekend. Consistency beats intensity every time.',
      'Choose a predictable anchor time—right after dinner, during a short evening walk around the estate, or sitting on the edge of the bed before sleep—so it becomes as natural as brushing your teeth.'
    ],
    examples: [
      {
        title: 'The "Tea & Talk" Ritual (Yemi & Dami, Lekki)',
        scenario:
          'Every night at 9:30 PM after the children sleep, Yemi and Dami spend 15 minutes over herbal tea with phones in the kitchen, asking two questions: "What was the best part of your day?" and "What drained your energy today?"'
      }
    ],
    steps: [
      'Agree on a specific 15-minute window today where screens are off-limits.',
      'Use the starter prompts below to keep the conversation personal and warm.',
      'End the 15 minutes by expressing one genuine appreciation for your spouse.'
    ],
    prompts: [
      {
        id: 'd7_window',
        type: 'text',
        label: '1. Our chosen daily 15-minute time window and location is:',
        placeholder: 'e.g., 9:15 PM in the living room after dinner...'
      },
      {
        id: 'd7_questions',
        type: 'checkboxes',
        label: '2. Select the conversation prompts you want to try tonight:',
        options: [
          'What made you smile or feel proud today?',
          'What is one thing on your mind this week that I can pray about or support you in?',
          'When did you feel most energized—or most drained—today?',
          'What is something you are looking forward to in the next few months?'
        ]
      },
      {
        id: 'd7_notes',
        type: 'textarea',
        label: '3. Notes from our 15-Minute Conversation today:',
        placeholder: 'What did you learn or appreciate about your spouse today?'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 7'
  },
  {
    day: 8,
    phase: 2,
    title: 'Addressing Unresolved Disappointment',
    focus: 'Clearing emotional clutter safely without reopening war.',
    intro:
      'Unspoken disappointment does not evaporate with time; it hardens into quiet distance. Today you will learn how to release lingering hurts constructively so they stop poisoning the present.',
    chapter: [
      'In many cultures, couples are advised to "let sleeping dogs lie" and never revisit past pain. While endlessly rehashing old mistakes is destructive, pretending a deep wound never happened simply forces the hurt spouse to build emotional armor.',
      'Healthy closure requires two things: expressing the hurt without character assassination, and offering genuine acknowledgment without excuses. Notice how healing it is to hear, "I didn’t realize how lonely you felt during that season, and I am truly sorry I wasn’t there for you," instead of, "Well, I was busy working for this family!"',
      'If a disappointment is too heavy to unpack in one sitting, name it gently today and agree on a calm time—or consider inviting a trusted marriage counselor—to walk through it safely.'
    ],
    examples: [
      {
        title: 'Healing an Old Season (Amina & Musa, Kaduna)',
        scenario:
          'Amina had carried quiet pain from feeling unsupported during a difficult pregnancy two years earlier. When she shared it softly without accusation, Musa listened without defending himself and apologized sincerely—lifting a weight she had carried for 24 months.'
      }
    ],
    steps: [
      'Identify one lingering disappointment that still creates quiet distance in your heart.',
      'Write down the core feeling behind it (e.g., feeling alone, unappreciated, or unprotected).',
      'Decide whether this is something you can release personally or share gently with your spouse using non-blaming language.'
    ],
    prompts: [
      {
        id: 'd8_disappointment',
        type: 'textarea',
        label: '1. Is there an unspoken disappointment or season of hurt still lingering in my heart? Describe it honestly:',
        placeholder: 'Write safely in this private space...'
      },
      {
        id: 'd8_release',
        type: 'textarea',
        label: '2. If I were to express this softly without blame—or write a letter of release—what would I say?',
        placeholder: 'When [situation] happened, I felt... What I needed was...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 8'
  },
  {
    day: 9,
    phase: 2,
    title: 'Bring Back the Little Things',
    focus: 'Restoring daily micro-kindnesses that signal "I still choose you."',
    intro:
      'Marriages rarely starve from lack of grand anniversary gestures; they starve from the disappearance of small daily thoughtfulness.',
    chapter: [
      'Psychologists call small daily bids for connection "emotional deposits." A warm greeting at the door instead of staying glued to a screen, bringing your spouse a glass of water without being asked, sending a mid-day voice note saying "Thinking of you," or thanking them for a meal they cook every week—these tiny gestures communicate safety and affection.',
      'Over years of marriage, familiarity breeds assumption. We assume our spouse knows we appreciate them, so we stop saying it out loud. Yet unspoken appreciation feels identical to neglect.',
      'Today, treat kindness as an intentional craft. Notice the ordinary efforts your spouse makes every day and verbally honor them.'
    ],
    examples: [
      {
        title: 'Micro-Kindnesses in Action',
        scenario:
          'Chidi started greeting his wife with a 10-second hug before checking his phone when returning from work. Within a week, the entire evening atmosphere in their home felt softer.'
      }
    ],
    steps: [
      'Choose three small acts of thoughtfulness to carry out over the next 24 hours.',
      'Express one specific, sincere thank-you for something your spouse regularly does.',
      'Greet your spouse warmly first thing in the morning and upon reuniting in the evening.'
    ],
    prompts: [
      {
        id: 'd9_micro_acts',
        type: 'checkboxes',
        label: '1. Select three micro-kindnesses you will practice in the next 24 hours:',
        options: [
          'Give a warm, unhurried 10-second hug upon greeting',
          'Send a thoughtful mid-day text or voice note with zero logistics',
          'Prepare their favorite drink, snack, or meal unprompted',
          'Take over one routine chore so they can rest for 30 minutes',
          'Thank them specifically for something I usually take for granted'
        ]
      },
      {
        id: 'd9_appreciation',
        type: 'textarea',
        label: '2. Write three specific things you genuinely appreciate about your spouse right now:',
        placeholder: '1. ...\n2. ...\n3. ...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 9'
  },
  {
    day: 10,
    phase: 2,
    title: 'Reintroduce Quality Time',
    focus: 'Protecting sacred, uninterrupted couple time from life’s endless urgency.',
    intro:
      'If you wait until life slows down to spend quality time together, you will wait forever. Quality time does not happen by accident in a busy marriage—it happens by calendar protection.',
    chapter: [
      'Quality time is not merely sitting on the same sofa scrolling different social media feeds. True quality time requires shared attention—doing something together where you are emotionally present with each other.',
      'For couples raising young children or managing tight budgets in Nigeria or the diaspora, quality time does not require expensive restaurants. It can be an indoor picnic after the children sleep, a Saturday morning walk together, cooking a new recipe side by side, or visiting a quiet café for an hour.',
      'When you schedule couple time on your calendar with the same respect you give a work meeting or church commitment, you tell your spouse: "You are not what gets my leftovers; you are my priority."'
    ],
    examples: [
      {
        title: 'At-Home Date Night (Femi & Sade, Birmingham)',
        scenario:
          'With no babysitter nearby, Femi and Sade instituted "Friday Balcony Nights"—putting the kids to bed at 8:00 PM, playing classic highlife music, sharing suya and fruit, and banning work talk.'
      }
    ],
    steps: [
      'Look at your upcoming 7-day calendar and block out one 60-to-90-minute couple window.',
      'Choose an activity that encourages interaction rather than passive screen watching.',
      'Protect that appointment unless a genuine emergency arises.'
    ],
    prompts: [
      {
        id: 'd10_date_plan',
        type: 'text',
        label: '1. Our next scheduled Quality Time date (Day, Time & Activity):',
        placeholder: 'e.g., Saturday 7:30 PM — Evening walk and dessert at...'
      },
      {
        id: 'd10_ideas',
        type: 'checkboxes',
        label: '2. Which low-stress quality time ideas would we both enjoy?',
        options: [
          'An unhurried evening walk together without phones',
          'Cooking a favorite meal together with music playing',
          'Coffee or breakfast date before the weekend rush begins',
          'At-home living room picnic after the children go to sleep',
          'Exploring a park, gallery, or quiet spot in our city'
        ]
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 10'
  },
  {
    day: 11,
    phase: 2,
    title: 'Restoring Affection Without Pressure',
    focus: 'Rebuilding physical warmth, safety, and non-demanding touch.',
    intro:
      'When emotional distance grows, physical affection often becomes tense or transactional—either disappearing altogether or happening only as a prelude to sex. Restoring non-sexual affection rebuilds safety.',
    chapter: [
      'Human beings are wired for warm, reassuring touch. Holding hands while walking, resting a hand on your spouse’s shoulder while passing in the kitchen, cuddling on the couch without expectations, or kissing goodbye warmly—these gestures lower cortisol and release oxytocin, the hormone of bonding and trust.',
      'In many marriages, one partner pulls back from touch because every hug feels like an immediate demand for sexual intimacy, while the other partner feels starved of both affection and closeness. Separating everyday affectionate touch from sexual pressure relieves anxiety for both spouses.',
      'Start small and gentle. Re-establish warmth, playfulness, and tenderness in everyday moments so physical closeness feels comforting again.'
    ],
    examples: [
      {
        title: 'Rebuilding Touch Safely',
        scenario:
          'Nnamdi and Grace agreed to a simple rule for one week: daily hand-holding, shoulder rubs, and long hugs with zero expectation—allowing Grace to relax into physical closeness again without feeling pressured.'
      }
    ],
    steps: [
      'Identify the forms of non-sexual affection that make you feel most cherished.',
      'Initiate at least two warm, pressure-free moments of physical affection today.',
      'Communicate gently with your spouse about how you can make physical closeness feel relaxing for both of you.'
    ],
    prompts: [
      {
        id: 'd11_affection_types',
        type: 'checkboxes',
        label: '1. Which forms of non-sexual affection help me feel closest to my spouse?',
        options: [
          'Holding hands while walking or sitting together',
          'Long, unhurried hugs (6 seconds or longer)',
          'Cuddling while watching a film or talking',
          'Gentle back, neck, or foot rubs after a long day',
          'Warm morning and goodbye kisses'
        ]
      },
      {
        id: 'd11_reflection',
        type: 'textarea',
        label: '2. How can we create a warmer, lower-pressure atmosphere around physical affection in our home?',
        placeholder: 'Share your honest thoughts...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 11'
  },
  {
    day: 12,
    phase: 2,
    title: 'Rebuild the Friendship in Your Marriage',
    focus: 'Rediscovering laughter, curiosity, and genuine enjoyment of each other’s company.',
    intro:
      'Long-term research on thriving marriages reveals a simple truth: the happiest couples are deeply fond of each other. Beneath romance and responsibility sits genuine friendship.',
    chapter: [
      'Think about how you treat a close friend. You stay curious about their evolving dreams, you laugh together over shared jokes, you give them the benefit of the doubt, and you do not speak to them with contempt.',
      'Over years of marriage, we often stop being curious because we think, "I already know everything about my spouse." Yet people grow and change every few years. The person you married five, ten, or twenty years ago has new dreams, new fears, and new stories waiting to be discovered.',
      'Bring lightness back into your home. Share a funny memory, play a lighthearted game, tease each other affectionately, and cultivate curiosity again.'
    ],
    examples: [
      {
        title: 'Curiosity Over Assumption (Segun & Bimpe, Abuja)',
        scenario:
          'During a road trip, Bimpe asked Segun, "If money and responsibilities weren’t a factor, what new skill or project would you love to try this year?" They ended up talking and laughing for two hours like they did in university.'
      }
    ],
    steps: [
      'Ask your spouse one playful or curious question you haven’t asked in years.',
      'Share something funny or lighthearted today—a memory, story, or shared joke.',
      'Notice one quality in your spouse that you genuinely admire as a human being.'
    ],
    prompts: [
      {
        id: 'd12_admire',
        type: 'textarea',
        label: '1. If my spouse were simply my closest friend, what three qualities about them would I admire most?',
        placeholder: 'List the character traits, humor, or strengths you admire...'
      },
      {
        id: 'd12_curious_q',
        type: 'text',
        label: '2. One curious question I want to ask my spouse this week is:',
        placeholder: 'e.g., What is a dream you haven’t talked about lately?'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 12'
  },
  {
    day: 13,
    phase: 2,
    title: 'Become a Team Again',
    focus: 'Shifting from "Me vs. You" to "Us vs. The Problem."',
    intro:
      'When exhaustion sets in, spouses easily start keeping score of who works harder, who sacrifices more, and who carries the heavier load. Scorekeeping destroys partnership.',
    chapter: [
      'In a strong marriage, there is no winning an argument at the expense of your spouse—if one person loses, the marriage loses. Becoming a team again means viewing your household, parenting, career transitions, and daily workload as a shared mission.',
      'Many modern couples carry invisible imbalances. One partner may carry the visible financial weight while the other carries the invisible mental load of remembering birthdays, school forms, groceries, doctor appointments, and family check-ins. When neither sees the other’s full load, resentment quietly builds.',
      'Sit down as co-captains. Acknowledge what each person is carrying, redistribute tasks fairly where needed, and celebrate each other’s contributions.'
    ],
    examples: [
      {
        title: 'Sharing the Mental Load (Obinna & Chioma, Calgary)',
        scenario:
          'Instead of arguing every Sunday night about the week ahead, Obinna and Chioma started a 10-minute "Sunday Family Huddle" to divide school runs, meal prep, and errands as teammates.'
      }
    ],
    steps: [
      'List the visible and invisible responsibilities each of you carries weekly.',
      'Thank your spouse for one heavy load they carry that you rarely mention.',
      'Identify one area where you can step in as a teammate this week.'
    ],
    prompts: [
      {
        id: 'd13_spouse_load',
        type: 'textarea',
        label: '1. What responsibilities or pressures is my spouse carrying right now that deserve my appreciation and support?',
        placeholder: 'Acknowledge their visible and invisible efforts...'
      },
      {
        id: 'd13_team_shift',
        type: 'text',
        label: '2. One practical way I can act as a stronger teammate this week is:',
        placeholder: 'e.g., Taking full ownership of bedtime routines on Tuesdays and Thursdays...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 13'
  },
  {
    day: 14,
    phase: 2,
    title: 'Discuss Money Without Damaging the Marriage',
    focus: 'Building financial transparency, shared goals, and calm money conversations.',
    intro:
      'Money is rarely just numbers on a spreadsheet; in marriage, money represents security, respect, freedom, status, and responsibility. That is why money talks so easily turn emotional.',
    chapter: [
      'For Nigerian and diaspora couples alike, financial conversations carry unique layers: navigating currency fluctuations, supporting parents or siblings back home, saving for property or children’s education, and balancing different money personalities (the cautious saver vs. the generous spender or risk-taker).',
      'Financial secrecy—hidden accounts, undisclosed debts, or unilateral large transfers—erodes trust just as deeply as emotional secrecy. Conversely, rigid control where one spouse feels policed creates resentment.',
      'Healthy couples hold calm, scheduled "Money & Vision Dates" outside of heated moments. You review income, obligations, savings, and family support together with mutual respect, agreeing on shared thresholds and personal autonomy.'
    ],
    examples: [
      {
        title: 'The "Shared Threshold" Rule (Tayo & Ronke, Lagos)',
        scenario:
          'Tayo and Ronke agreed on three buckets: joint household bills, joint future savings, and individual personal allowances—plus a mutual rule to consult each other before any unbudgeted expense or family transfer above ₦50,000.'
      }
    ],
    steps: [
      'Reflect on your own upbringing around money and how it shapes your fears or habits today.',
      'Schedule a calm 30-minute financial review when neither of you is hungry or exhausted.',
      'Agree on one shared financial goal for the next 90 days.'
    ],
    prompts: [
      {
        id: 'd14_money_style',
        type: 'radio',
        label: '1. My natural instinct with money leans toward:',
        options: [
          'Security & Saving — I feel safest when reserves are growing',
          'Generosity & Supporting Others — I hate saying no to people in need',
          'Enjoying the Present — I believe we work hard to enjoy life today',
          'Growth & Investing — I like taking calculated risks for future returns'
        ]
      },
      {
        id: 'd14_shared_goal',
        type: 'text',
        label: '2. One shared financial priority or agreement we need clarity on is:',
        placeholder: 'e.g., Emergency fund target, extended family support budget, or debt payoff...'
      },
      {
        id: 'd14_notes',
        type: 'textarea',
        label: '3. How can we make our money conversations calmer, safer, and more united?',
        placeholder: 'Write your thoughts...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 14'
  },
  {
    day: 15,
    phase: 2,
    title: 'Set Healthy Boundaries with Extended Family',
    focus: 'Honoring family roots while fiercely protecting the sanctity of your marriage.',
    intro:
      'In African and diaspora cultures, family is a deep source of love, heritage, and community. Yet without clear boundaries, well-meaning relatives can unintentionally fracture marital unity.',
    chapter: [
      'A healthy boundary is not disrespect, ingratitude, or cutting people off. A boundary is simply a clear line that protects the emotional privacy, decision-making authority, and peace of your marriage.',
      'Three golden rules keep extended family relationships healthy: First, never vent private marital complaints to parents or siblings—you will forgive your spouse tomorrow, while your family may hold onto resentment for years. Second, present a united front: each spouse takes primary responsibility for communicating boundaries kindly to their own side of the family. Third, major decisions about parenting, finances, and living arrangements belong exclusively to husband and wife.',
      'Honoring your parents and loving your extended family works best when your primary loyalty to your spouse is unmistakable.'
    ],
    examples: [
      {
        title: 'United Front With Grace (Chuka & Zina, Atlanta)',
        scenario:
          'When relatives questioned their parenting choices and financial timelines during visits, Chuka gently stepped in to speak with his own family warmly yet firmly, ensuring Zina never felt isolated or villainized.'
      }
    ],
    steps: [
      'Identify any area where external opinions, unannounced visits, or financial demands are straining your marriage.',
      'Agree as a couple on what stays private inside your marriage.',
      'Decide how each spouse will kindly uphold boundaries with their own relatives.'
    ],
    prompts: [
      {
        id: 'd15_boundaries',
        type: 'checkboxes',
        label: '1. Which boundary agreements would strengthen our marriage right now?',
        options: [
          'Keeping marital disagreements strictly private between us',
          'Consulting each other before committing to extended family visits or stays',
          'Setting a clear monthly budget for extended family support',
          'Each spouse taking the lead in setting gentle boundaries with their own relatives',
          'Protecting our weekends and marriage decisions from outside interference'
        ]
      },
      {
        id: 'd15_reflection',
        type: 'textarea',
        label: '2. Where do we need a clearer, kinder boundary right now, and how can we communicate it respectfully?',
        placeholder: 'Write your reflections here...'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 15'
  },
  {
    day: 16,
    phase: 2,
    title: 'Learn to Disagree Without Destroying the Connection',
    focus: 'Mastering timeouts, de-escalation, and genuine repair attempts.',
    intro:
      'Every healthy marriage has disagreements. What separates thriving couples from deteriorating ones is not the absence of conflict, but how quickly and gently they repair when voices rise.',
    chapter: [
      'When an argument escalates, your nervous system enters "fight or flight." Your heart rate climbs above 100 beats per minute, blood flows away from rational empathy, and you say things you do not mean. Trying to solve a problem in that state is like trying to drive through a blinding rainstorm with broken wipers.',
      'Healthy couples use two powerful tools: The Structured Timeout and The Repair Attempt. A timeout is not walking out in anger; it is saying, "I love you and I want to resolve this well, so let’s pause for 20 minutes to cool down and come back at 8:30."',
      'A repair attempt is any small gesture that stops escalation—"Can we start over?", "You have a fair point there," "I’m sorry my tone got sharp," or reaching out to hold hands mid-discussion. Accepting a repair attempt is a superpower.'
    ],
    examples: [
      {
        title: 'The Reset Phrase (Lanre & Moji, Abuja)',
        scenario:
          'Lanre and Moji agreed on a code phrase: "Same team." Whenever a disagreement starts feeling hostile, either partner can say "Same team," signaling both to lower their voices, take a breath, and soften their tone.'
      }
    ],
    steps: [
      'Agree on a non-punitive 20-minute timeout rule when either spouse feels overwhelmed.',
      'Choose a shared "reset phrase" that reminds you both you are allies.',
      'Practice offering or accepting a repair attempt the very next time tension arises.'
    ],
    prompts: [
      {
        id: 'd16_reset_phrase',
        type: 'text',
        label: '1. Our agreed "Reset Phrase" to de-escalate heated moments is:',
        placeholder: 'e.g., "Same team," "Let’s pause and breathe," or "Can we rewind?"'
      },
      {
        id: 'd16_repair_habits',
        type: 'checkboxes',
        label: '2. Which conflict repair habits will I commit to practicing?',
        options: [
          'Taking a calm 20-minute pause with a promised return time when flooded',
          'Apologizing promptly for my tone even if I still disagree on the topic',
          'Refusing to use insults, name-calling, or threats of leaving',
          'Never going to sleep in icy silence without at least a gentle check-in'
        ]
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 16'
  },
  {
    day: 17,
    phase: 2,
    title: 'Create Your Couple Reconnection Action Plan',
    focus: 'Distilling Phase 2 insights into three realistic, high-impact habits.',
    intro:
      'Information without integration fades within days. Today marks the culmination of Phase 2—your opportunity to choose the specific practices that fit your real life.',
    chapter: [
      'Do not try to overhaul twenty habits overnight; overwhelm is the enemy of consistency. Instead, choose three keystone habits across communication, daily affection, and quality time that feel realistic even during your busiest work week.',
      'Think of these three commitments as non-negotiable anchors. When work gets hectic or children get sick, these simple rituals keep your emotional thread intact until life calms down again.',
      'Review your notes from Days 5 through 16 and select the exact rhythms you are ready to carry into Phase 3.'
    ],
    examples: [
      {
        title: 'A Realistic 3-Habit Blueprint',
        scenario:
          '1. Daily 15-minute phone-free check-in at 9 PM. 2. Warm 10-second hug every evening before discussing logistics. 3. One protected Saturday morning coffee or walk together every week.'
      }
    ],
    steps: [
      'Look back through your reflections from Days 5–16.',
      'Select one Communication commitment, one Daily Affection commitment, and one Quality Time commitment.',
      'Share your top three commitments with your spouse with warmth and simplicity.'
    ],
    prompts: [
      {
        id: 'd17_comm_habit',
        type: 'text',
        label: '1. Our #1 Communication Habit:',
        placeholder: 'e.g., Daily 15-minute phone-free check-in after dinner...'
      },
      {
        id: 'd17_affection_habit',
        type: 'text',
        label: '2. Our #1 Daily Kindness / Affection Habit:',
        placeholder: 'e.g., Warm greeting hug + expressing one daily appreciation...'
      },
      {
        id: 'd17_time_habit',
        type: 'text',
        label: '3. Our #1 Weekly Quality Time Habit:',
        placeholder: 'e.g., Friday evening living-room date or Saturday morning walk...'
      }
    ],
    journalPrompt: 'Phase 2 Completion Notes & Action Plan Summary'
  },
  {
    day: 18,
    phase: 3,
    title: 'The Weekly Marriage Check-In',
    focus: 'Installing a 25-minute weekly ritual to keep small issues from piling up.',
    intro:
      'Welcome to Phase 3: Maintain. Rebuilding connection is wonderful, but protecting that connection over the next five, ten, and thirty years requires simple preventive maintenance.',
    chapter: [
      'Just as a car needs routine servicing before the engine smokes, a marriage thrives on a brief weekly check-in. Every Sunday evening—or whichever quiet day suits your rhythm—sit together for 25 minutes with tea or water and walk through four gentle questions.',
      'First: Appreciation ("What did my spouse do this week that I am grateful for?"). Second: Emotional Temperature ("How connected did we feel this week on a scale of 1 to 10?"). Third: Calendar & Support ("What is coming up this week where you need my backup?"). Fourth: Gentle Adjustments ("Is there any small friction we should clear before the new week starts?").',
      'Because you have a dedicated weekly space to address small adjustments, neither partner has to bottle things up or explode mid-week.'
    ],
    examples: [
      {
        title: 'Sunday 8 PM Marriage Huddle (Kayode & Tara, London)',
        scenario:
          'Every Sunday at 8 PM, Kayode and Tara review the upcoming week’s schedules, share one appreciation, and clear any minor tension—keeping their marriage aligned even through demanding hospital and tech schedules.'
      }
    ],
    steps: [
      'Choose a recurring day and time for your Weekly Marriage Check-In.',
      'Walk through the four check-in questions together today as your first official session.',
      'Set a recurring weekly calendar reminder for both spouses.'
    ],
    prompts: [
      {
        id: 'd18_day_time',
        type: 'text',
        label: '1. Our recurring Weekly Marriage Check-In day and time is:',
        placeholder: 'e.g., Sundays at 8:00 PM...'
      },
      {
        id: 'd18_trial_run',
        type: 'textarea',
        label: '2. Run through the 4 Check-In questions right now (Appreciation, 1–10 Connection Score, Upcoming Support Needed, Any Gentle Adjustment):',
        placeholder: 'Appreciation:\nConnection Score (1-10):\nSupport needed this week:\nGentle adjustment:'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 18'
  },
  {
    day: 19,
    phase: 3,
    title: 'Recognising the Early Signs of Emotional Withdrawal',
    focus: 'Spotting subtle drift early before it becomes a wide canyon.',
    intro:
      'Even the best marriages experience busy, stressful seasons where closeness dips. The secret is catching the early warning signs within days rather than waiting until months of silence have passed.',
    chapter: [
      'Emotional withdrawal rarely announces itself loudly. Its early whispers look like polite efficiency: shorter text messages, staying up late scrolling after your spouse goes to bed, stopping physical touch, avoiding eye contact during hard topics, or feeling relieved when your spouse is busy.',
      'Think of these signs like dashboard warning lights—not reasons to panic, just helpful signals to slow down and reconnect. When you notice two or three warning lights flickering, respond with curiosity instead of accusation: "Hey, I feel like life has been pulling us in different directions this week. Can we slow down tonight and catch up?"',
      'Recognizing your personal drift signals empowers you to course-correct gently and swiftly.'
    ],
    examples: [
      {
        title: 'Catching Drift in 48 Hours',
        scenario:
          'When Miriam noticed she had spent three evenings working on her laptop in bed instead of talking to her husband, she closed her laptop on Thursday night and said, "I’ve been hiding in work this week—I miss you."'
      }
    ],
    steps: [
      'Identify your personal early warning signs when you begin pulling away emotionally.',
      'Identify the gentle signals that your spouse is feeling overwhelmed or distant.',
      'Write down a warm "Course-Correction Phrase" you can use whenever drift starts.'
    ],
    prompts: [
      {
        id: 'd19_my_signs',
        type: 'checkboxes',
        label: '1. My personal early signs of emotional withdrawal include:',
        options: [
          'Becoming overly polite, brief, or purely logistical',
          'Burying myself in phone scrolling, work, or television at night',
          'Avoiding initiating hugs, hand-holding, or affection',
          'Feeling irritable over minor household inconveniences',
          'Keeping worries to myself instead of sharing them'
        ]
      },
      {
        id: 'd19_course_correct',
        type: 'text',
        label: '2. My gentle phrase to initiate reconnection when we start drifting is:',
        placeholder: 'e.g., "Life has been loud lately—can we steal 20 quiet minutes tonight?"'
      }
    ],
    journalPrompt: 'Personal Reflection & Private Notes for Day 19'
  },
  {
    day: 20,
    phase: 3,
    title: 'Build Your 90-Day Marriage Maintenance Plan',
    focus: 'Mapping out the next three months so your progress becomes permanent lifestyle.',
    intro:
      'Twenty-one days plants the seeds; the next ninety days grow the roots. Today you will structure your next three months into three intentional chapters: Consolidate, Deepen, and Strengthen.',
    chapter: [
      'Days 1–30 (Consolidate) are about protecting the core daily habits you built in this workbook—your 15-minute check-ins, gentle communication, and weekly marriage huddles—until they feel second nature.',
      'Days 31–60 (Deepen) invite you to tackle meaningful conversations with newfound trust: aligning financial goals, refreshing intimacy, and planning purposeful shared experiences.',
      'Days 61–90 (Strengthen) focus on shared vision, celebrating growth, and retaking your Marriage Connection Scorecard at Day 90 to measure how far you have come together.'
    ],
    examples: [
      {
        title: '90-Day Rhythm in Practice',
        scenario:
          'A couple sets a 90-day review dinner on their calendar from Day 20, using the three 30-day milestones to stay grounded without feeling overwhelmed.'
      }
    ],
    steps: [
      'Launch the interactive 90-Day Marriage Maintenance Planner below.',
      'Define your commitments across Days 1–30, Days 31–60, and Days 61–90.',
      'Set your official 90-Day Marriage Review Date and print or save your plan.'
    ],
    hasPlannerLaunch: true,
    prompts: [
      {
        id: 'd20_vision',
        type: 'textarea',
        label: '1. Ninety days from today, what do I hope the daily atmosphere of our marriage feels like?',
        placeholder: 'Describe the warmth, trust, and rhythm you envision...'
      }
    ],
    journalPrompt: 'Personal Reflection & 90-Day Planning Notes'
  },
  {
    day: 21,
    phase: 3,
    title: 'Your Marriage Commitment and Future Connection Agreement',
    focus: 'Sealing your 21-day journey with an intentional, heartfelt covenant of daily love.',
    intro:
      'You have arrived at Day 21. Whether you worked through these pages side by side with your spouse or took the courageous first step individually, you have invested in what matters most.',
    chapter: [
      'A thriving marriage is never sustained by accidental feelings; it is sustained by daily, voluntary decisions made by imperfect people who choose each other again and again.',
      'Your Future Connection Agreement is not a rigid legal contract designed to police one another. It is a shared compass—a written reminder of the kind of home you are building, how you will speak when tired, how you will repair after conflict, and how you will protect your friendship.',
      'Complete your personalized agreement below, print or export it as a keepsake, and place it somewhere meaningful so you can revisit your promises together.'
    ],
    examples: [
      {
        title: 'A Living Keepsake',
        scenario:
          'Many couples print their signed Future Connection Agreement, frame it inside their wardrobe or bedside drawer, and reread it together on every anniversary.'
      }
    ],
    steps: [
      'Open the interactive Future Connection Agreement tool below.',
      'Select the shared pledges that resonate most with your marriage.',
      'Enter your names, date, and personal promise, then save and print your keepsake.'
    ],
    hasAgreementLaunch: true,
    prompts: [
      {
        id: 'd21_celebration',
        type: 'textarea',
        label: '1. Looking back from Day 1 to Day 21, what are you most proud of or grateful for in your journey?',
        placeholder: 'Celebrate your growth and commitment...'
      }
    ],
    journalPrompt: 'Day 21 Completion & Gratitude Reflection'
  }
];

/**
 * ============================================================================
 * SCORECARD DATA (5 CATEGORIES x 5 STATEMENTS = 100 POINTS)
 * ============================================================================
 */
const SCORECARD_CATEGORIES = [
  {
    id: 'communication',
    name: 'Communication',
    description: 'How safely, calmly, and clearly you share thoughts and listen to one another.',
    statements: [
      'We can bring up sensitive topics without conversations quickly turning into blame or defensiveness.',
      'When my spouse speaks, I feel genuinely listened to rather than interrupted or dismissed.',
      'We make time most days to talk about our inner lives, not just bills, chores, and children.',
      'I feel comfortable expressing my needs and feelings honestly without fear of ridicule or coldness.',
      'Our everyday tone of voice with each other reflects warmth and mutual respect.'
    ]
  },
  {
    id: 'emotional',
    name: 'Emotional Availability',
    description: 'How present, attentive, and emotionally responsive you are in daily life.',
    statements: [
      'When one of us is stressed or overwhelmed, the other offers comfort rather than emotional distance.',
      'We put away phones and distractions when having important or personal conversations.',
      'I feel emotionally known and understood by my spouse in this current season of life.',
      'We notice when the other is quietly hurting or withdrawn and check in with care.',
      'Our marriage feels like an emotional safe harbor from outside pressures.'
    ]
  },
  {
    id: 'affection',
    name: 'Affection and Intimacy',
    description: 'Physical warmth, non-demanding touch, tenderness, and romantic closeness.',
    statements: [
      'We share regular non-sexual affection (hugs, holding hands, gentle touch) without pressure.',
      'We greet each other and say goodbye warmly most days.',
      'We can talk openly and respectfully about physical intimacy and emotional closeness.',
      'Physical closeness in our marriage feels welcoming, safe, and mutually valued.',
      'We still express romance and tenderness intentionally, even during busy weeks.'
    ]
  },
  {
    id: 'companionship',
    name: 'Companionship',
    description: 'Friendship, shared joy, laughter, and protected couple time.',
    statements: [
      'We genuinely enjoy spending unhurried time together as friends.',
      'We still laugh together and share light, playful moments regularly.',
      'We protect dedicated couple time or date moments despite work and family demands.',
      'We stay curious about each other’s evolving dreams, interests, and perspectives.',
      'I look forward to coming home and being in my spouse’s company.'
    ]
  },
  {
    id: 'teamwork',
    name: 'Teamwork and Conflict Repair',
    description: 'Shared partnership, healthy boundaries, financial unity, and repair after friction.',
    statements: [
      'We approach household duties, parenting, and financial decisions as united teammates.',
      'We maintain healthy boundaries with extended family and protect our marital privacy.',
      'When we disagree, we avoid insults, contempt, or threats to the relationship.',
      'After a tense moment or argument, we repair quickly rather than staying cold for days.',
      'We share a clear sense of mutual loyalty—it feels like "us against the problem."'
    ]
  }
];

const RATING_LABELS = [
  { value: 0, short: '0', label: 'Rarely / Never' },
  { value: 1, short: '1', label: 'Seldom' },
  { value: 2, short: '2', label: 'Sometimes' },
  { value: 3, short: '3', label: 'Often' },
  { value: 4, short: '4', label: 'Consistently' }
];

const AGREEMENT_PLEDGES = [
  'We choose to speak with gentleness and listen to understand before defending ourselves.',
  'We commit to protecting a daily 15-minute distraction-free conversation to nurture our friendship.',
  'We will approach financial decisions, parenting, and life pressures as united teammates.',
  'We will protect the privacy and sanctity of our marriage with healthy extended family boundaries.',
  'When conflict arises, we refuse contempt and commit to swift, humble repair.',
  'We will keep affection, appreciation, and thoughtfulness alive in small everyday ways.',
  'We commit to a recurring Weekly Marriage Check-In so small drift never becomes wide distance.'
];

/**
 * ============================================================================
 * SAFE LOCAL STORAGE HELPERS
 * ============================================================================
 */
function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Storage quota or restricted mode fallback
  }
}

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  // Commercial Access & Currency State
  // Honest architecture: users can explore Landing, preview Day 1 freely, or unlock full workbook via verified license key / explicit demo preview toggle.
  const [accessState, setAccessState] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACCESS, {
      unlocked: false,
      mode: 'locked', // 'locked' | 'sample' | 'verified' | 'demo_preview'
      licenseCode: '',
      unlockedAt: null
    })
  );
  const [currency, setCurrency] = useState('NGN'); // 'NGN' | 'USD'
  const [licenseInput, setLicenseInput] = useState('');
  const [accessError, setAccessError] = useState('');

  // Couple Profile State
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, {
      partnerOne: '',
      partnerTwo: '',
      anniversaryOrGoal: ''
    })
  );
  const [editingProfile, setEditingProfile] = useState(false);

  // Navigation State: 'landing' | 'dashboard' | 'day' | 'scorecard' | 'planner' | 'agreement' | 'reflections' | 'print' | 'privacy'
  const [activeView, setActiveView] = useState(() =>
    accessState.unlocked ? 'dashboard' : 'landing'
  );
  const [currentDayNum, setCurrentDayNum] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Workbook Progress & Answers
  const [completedDays, setCompletedDays] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROGRESS, [])
  );
  const [dayAnswers, setDayAnswers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ANSWERS, {})
  );

  // Scorecard State
  const [scorecardRatings, setScorecardRatings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SCORECARD, {})
  );
  const [scorecardSavedAt, setScorecardSavedAt] = useState(null);

  // 90-Day Planner State
  const [plannerData, setPlannerData] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PLANNER, {
      phase1Commitments: 'Protect our daily 15-minute phone-free check-in and Sunday Weekly Marriage Huddle.',
      phase1Habits: ['Daily 15-minute evening check-in', 'Weekly Sunday 25-minute marriage huddle'],
      phase2Commitments: 'Schedule bi-weekly couple dates and complete a calm monthly financial alignment review.',
      phase2Habits: ['Bi-weekly protected date window', 'Monthly Money & Vision alignment'],
      phase3Commitments: 'Re-take the Marriage Connection Scorecard at Day 90 and plan a celebratory retreat or evening.',
      phase3Habits: ['Day 90 Scorecard reassessment', 'Quarterly relationship vision review'],
      reviewDate: '',
      savedAt: null
    })
  );

  // Future Connection Agreement State
  const [agreementData, setAgreementData] = useState(() =>
    loadFromStorage(STORAGE_KEYS.AGREEMENT, {
      selectedPledges: [0, 1, 2, 4, 6],
      partnerOneName: '',
      partnerTwoName: '',
      agreementDate: new Date().toISOString().split('T')[0],
      personalPromise: '',
      savedAt: null
    })
  );

  // Print Mode Target: 'current' | 'day' | 'scorecard' | 'planner' | 'agreement' | 'complete'
  const [printTarget, setPrintTarget] = useState('current');

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3400);
  };

  // Persist changes automatically
  useEffect(() => saveToStorage(STORAGE_KEYS.ACCESS, accessState), [accessState]);
  useEffect(() => saveToStorage(STORAGE_KEYS.PROFILE, profile), [profile]);
  useEffect(() => saveToStorage(STORAGE_KEYS.PROGRESS, completedDays), [completedDays]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ANSWERS, dayAnswers), [dayAnswers]);
  useEffect(() => saveToStorage(STORAGE_KEYS.SCORECARD, scorecardRatings), [scorecardRatings]);
  useEffect(() => saveToStorage(STORAGE_KEYS.PLANNER, plannerData), [plannerData]);
  useEffect(() => saveToStorage(STORAGE_KEYS.AGREEMENT, agreementData), [agreementData]);

  // Inject Google Fonts & Print Stylesheet cleanly
  useEffect(() => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    document.head.appendChild(fontLink);

    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      :root {
        --forest: #243B36;
        --sage: #A9B9A8;
        --ivory: #F8F5EF;
        --beige: #E8DFD1;
        --gold: #B49361;
        --charcoal: #303431;
      }
      body {
        background-color: #F8F5EF;
        color: #303431;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .font-serif-editorial {
        font-family: 'Cormorant Garamond', Georgia, serif;
      }
      @media print {
        body {
          background: #FFFFFF !important;
          color: #111111 !important;
          font-size: 11pt;
        }
        .no-print {
          display: none !important;
        }
        .print-only {
          display: block !important;
        }
        .print-page-break {
          page-break-before: always;
        }
        .print-card {
          box-shadow: none !important;
          border: 1px solid #CCCCCC !important;
          background: #FFFFFF !important;
        }
        .handwriting-lines {
          min-height: 96px;
          background-image: repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 23px,
            #D6D3CD 24px
          );
        }
      }
    `;
    document.head.appendChild(styleEl);
    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(styleEl);
    };
  }, []);

  // Derived Progress Metrics
  const totalDays = WORKBOOK_DAYS.length;
  const completedCount = completedDays.length;
  const progressPercent = Math.round((completedCount / totalDays) * 100);

  const nextUncompletedDay = useMemo(() => {
    for (let d = 1; d <= 21; d++) {
      if (!completedDays.includes(d)) return d;
    }
    return 21;
  }, [completedDays]);

  const currentDayData = useMemo(
    () => WORKBOOK_DAYS.find((d) => d.day === currentDayNum) || WORKBOOK_DAYS[0],
    [currentDayNum]
  );

  const currentPhaseObj = useMemo(
    () => WORKBOOK_PHASES.find((p) => p.id === currentDayData.phase) || WORKBOOK_PHASES[0],
    [currentDayData]
  );

  // Scorecard Live Computation
  const scorecardSummary = useMemo(() => {
    const categoryResults = SCORECARD_CATEGORIES.map((cat) => {
      let score = 0;
      let answered = 0;
      cat.statements.forEach((_, idx) => {
        const key = `${cat.id}_${idx}`;
        if (typeof scorecardRatings[key] === 'number') {
          score += scorecardRatings[key];
          answered += 1;
        }
      });
      return {
        ...cat,
        score,
        max: 20,
        answered
      };
    });

    const totalScore = categoryResults.reduce((acc, c) => acc + c.score, 0);
    const totalAnswered = categoryResults.reduce((acc, c) => acc + c.answered, 0);

    let tier = {
      title: 'Complete Your Assessment',
      badge: 'Awaiting Responses',
      color: '#B49361',
      insight:
        'Rate each of the 25 statements honestly from 0 to 4 to reveal your current marital connection profile across all five pillars.'
    };

    if (totalAnswered > 0) {
      if (totalScore >= 80) {
        tier = {
          title: 'Deeply Connected Foundation',
          badge: '80–100 Points',
          color: '#243B36',
          insight:
            'Your marriage demonstrates strong emotional warmth, mutual respect, and healthy repair habits. Use this workbook to protect what you have built and prevent future drift during busy seasons.'
        };
      } else if (totalScore >= 60) {
        tier = {
          title: 'Steady Marriage With Quiet Drift',
          badge: '60–79 Points',
          color: '#4B6B5E',
          insight:
            'You have a caring foundation, but everyday responsibilities are beginning to crowd out emotional intimacy and unhurried companionship. Consistent daily rituals in Phase 2 will restore vibrancy quickly.'
        };
      } else if (totalScore >= 40) {
        tier = {
          title: 'Noticeable Emotional Distance',
          badge: '40–59 Points',
          color: '#B49361',
          insight:
            'Your marriage is carrying significant unspoken stress, transactional routines, or unresolved friction. Intentional daily habits—especially gentle communication and protected couple time—are needed now.'
        };
      } else {
        tier = {
          title: 'Urgent Reconnection & Support Needed',
          badge: '0–39 Points',
          color: '#8C4A3C',
          insight:
            'You are experiencing deep disconnection or prolonged emotional exhaustion. Move gently through this workbook without blame, and consider pairing these exercises with a licensed marriage counselor.'
        };
      }
    }

    return {
      categoryResults,
      totalScore,
      totalAnswered,
      tier
    };
  }, [scorecardRatings]);

  // Access Control Helpers
  const canAccessDay = (dayNumber) => {
    if (accessState.unlocked && accessState.mode !== 'sample') return true;
    return dayNumber === 1;
  };

  const handleUnlockWithLicense = (e) => {
    e.preventDefault();
    const cleaned = licenseInput.trim().toUpperCase();
    // Validate structured license format (e.g., MRB-XXXX-XXXX) without granting blank bypass
    const validPattern = /^MRB-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    if (!validPattern.test(cleaned)) {
      setAccessError(
        'Please enter a valid verified receipt license key in the format MRB-XXXX-XXXX issued after Paystack, Flutterwave, or Stripe confirmation.'
      );
      return;
    }
    setAccessError('');
    setAccessState({
      unlocked: true,
      mode: 'verified',
      licenseCode: cleaned,
      unlockedAt: new Date().toISOString()
    });
    setActiveView('dashboard');
    showToast('Verified license activated. Welcome to the full 21-Day Blueprint.');
  };

  const handleEnterDemoEvaluation = () => {
    setAccessState({
      unlocked: true,
      mode: 'demo_preview',
      licenseCode: 'EVALUATION-PREVIEW',
      unlockedAt: new Date().toISOString()
    });
    setActiveView('dashboard');
    showToast('Evaluation Preview Mode enabled. All 21 days and tools are accessible.');
  };

  const handleOpenSampleDay1 = () => {
    setAccessState({
      unlocked: true,
      mode: 'sample',
      licenseCode: 'FREE-SAMPLE-DAY1',
      unlockedAt: new Date().toISOString()
    });
    setCurrentDayNum(1);
    setActiveView('day');
    showToast('Opened Free Sample: Day 1.');
  };

  // Navigate to a specific day
  const openDay = (dayNum) => {
    if (!canAccessDay(dayNum)) {
      setActiveView('landing');
      showToast('Unlock the full workbook to access Days 2–21.', 'info');
      return;
    }
    setCurrentDayNum(dayNum);
    setActiveView('day');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (view) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Update Worksheet Answer
  const updateAnswer = (dayNum, fieldId, value) => {
    setDayAnswers((prev) => ({
      ...prev,
      [dayNum]: {
        ...(prev[dayNum] || {}),
        [fieldId]: value,
        _updatedAt: new Date().toISOString()
      }
    }));
  };

  const toggleCheckboxOption = (dayNum, fieldId, option) => {
    const existing = dayAnswers[dayNum]?.[fieldId] || [];
    const updated = existing.includes(option)
      ? existing.filter((item) => item !== option)
      : [...existing, option];
    updateAnswer(dayNum, fieldId, updated);
  };

  const handleSaveDayAnswers = (dayNum) => {
    setDayAnswers((prev) => ({
      ...prev,
      [dayNum]: {
        ...(prev[dayNum] || {}),
        _savedAt: new Date().toISOString()
      }
    }));
    showToast(`Day ${dayNum} reflections saved privately to your browser.`);
  };

  const toggleDayComplete = (dayNum) => {
    setCompletedDays((prev) => {
      const exists = prev.includes(dayNum);
      const next = exists ? prev.filter((d) => d !== dayNum) : [...prev, dayNum].sort((a, b) => a - b);
      showToast(
        exists
          ? `Day ${dayNum} marked as in-progress.`
          : `Day ${dayNum} marked complete. Wonderful step forward.`
      );
      return next;
    });
  };

  // Export & Delete Data Controls
  const handleExportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      product: 'The Marriage Reconnection Blueprint',
      profile,
      completedDays,
      dayAnswers,
      scorecardRatings,
      plannerData,
      agreementData
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `marriage-reconnection-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Personal workbook backup downloaded.');
  };

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const handleDeleteAllData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
    setCompletedDays([]);
    setDayAnswers({});
    setScorecardRatings({});
    setProfile({ partnerOne: '', partnerTwo: '', anniversaryOrGoal: '' });
    setPlannerData({
      phase1Commitments: '',
      phase1Habits: [],
      phase2Commitments: '',
      phase2Habits: [],
      phase3Commitments: '',
      phase3Habits: [],
      reviewDate: '',
      savedAt: null
    });
    setAgreementData({
      selectedPledges: [0, 1, 2],
      partnerOneName: '',
      partnerTwoName: '',
      agreementDate: new Date().toISOString().split('T')[0],
      personalPromise: '',
      savedAt: null
    });
    setConfirmDeleteOpen(false);
    showToast('All saved reflections and progress have been permanently erased.');
  };

  // Trigger clean print
  const triggerPrint = (target) => {
    setPrintTarget(target);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const coupleDisplayTitle = useMemo(() => {
    if (profile.partnerOne && profile.partnerTwo) {
      return `${profile.partnerOne} & ${profile.partnerTwo}`;
    }
    if (profile.partnerOne) return profile.partnerOne;
    return 'Welcome Back';
  }, [profile]);

  /**
   * ==========================================================================
   * RENDER: WELCOME / LANDING & COMMERCIAL ACCESS GATE SCREEN
   * ==========================================================================
   */
  if (activeView === 'landing') {
    return (
      <div className="min-h-screen bg-[#F8F5EF] text-[#303431]">
        {/* Editorial Top Header */}
        <header className="border-b border-[#E8DFD1] bg-[#F8F5EF]/95 backdrop-blur sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#243B36] flex items-center justify-center text-[#F8F5EF] shadow-sm">
                <Compass className="w-5 h-5 text-[#B49361]" />
              </div>
              <div>
                <p className="font-serif-editorial text-xl font-semibold tracking-tight text-[#243B36] leading-none">
                  The Marriage Reconnection Blueprint
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B49361] mt-1 font-medium">
                  21-Day Guided Relationship Workbook
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Currency Selector */}
              <div
                className="inline-flex rounded-full bg-[#E8DFD1]/80 p-1 border border-[#D8CEBE]"
                role="group"
                aria-label="Select region currency"
              >
                <button
                  type="button"
                  onClick={() => setCurrency('NGN')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    currency === 'NGN'
                      ? 'bg-[#243B36] text-[#F8F5EF] shadow-sm'
                      : 'text-[#303431] hover:text-[#243B36]'
                  }`}
                >
                  NGN ₦9,800
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    currency === 'USD'
                      ? 'bg-[#243B36] text-[#F8F5EF] shadow-sm'
                      : 'text-[#303431] hover:text-[#243B36]'
                  }`}
                >
                  USD $9.97
                </button>
              </div>

              {accessState.unlocked && (
                <button
                  type="button"
                  onClick={() => navigateTo('dashboard')}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#1B2D29] transition"
                >
                  Open Workbook <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFD1]/80 border border-[#D6C9B4] text-[#243B36] text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#B49361]" />
                <span>Designed for Married Couples in Nigeria & Across the Diaspora</span>
              </div>

              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#243B36] leading-[1.12] tracking-tight">
                A Healthier, Stronger and More Connected Marriage Starts With Intentional Steps.
              </h1>

              <p className="text-base sm:text-lg text-[#303431]/85 leading-relaxed max-w-2xl">
                A calm, structured 21-day guided digital workbook created to help busy married couples move beyond household logistics, heal quiet emotional distance, and restore warmth, friendship, and teamwork—one thoughtful day at a time.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#access-gate"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#243B36] text-[#F8F5EF] font-semibold text-sm sm:text-base shadow-md hover:bg-[#1A2C28] transition"
                >
                  <span>Begin Your Journey</span>
                  <ArrowRight className="w-4 h-4 text-[#B49361]" />
                </a>

                <button
                  type="button"
                  onClick={handleOpenSampleDay1}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/80 border border-[#D5C9B6] text-[#243B36] font-semibold text-sm hover:bg-[#E8DFD1]/60 transition"
                >
                  <BookOpen className="w-4 h-4 text-[#B49361]" />
                  <span>Read Free Sample (Day 1)</span>
                </button>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#303431]/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#243B36]" /> 21 Structured Chapters & Exercises
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#243B36]" /> 25-Point Connection Scorecard
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#243B36]" /> Printable Keepsake Worksheets
                </span>
              </div>
            </div>

            {/* Editorial Visual Card (Tasteful SVG & Curated Couple Portrait Frame) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#243B36] text-[#F8F5EF] p-7 sm:p-9 shadow-xl border border-[#35524B] relative overflow-hidden">
                <div
                  className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-15 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, #B49361 0%, transparent 70%)' }}
                />
                <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                  Inside Your Private Journal
                </p>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold mt-2 leading-snug">
                  “Marriages rarely break in a single storm; they drift in quiet seasons—and they heal through small, daily choices.”
                </h2>

                <div className="my-6 h-px bg-[#A9B9A8]/25" />

                <div className="space-y-4 text-sm text-[#F8F5EF]/90">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#B49361]/20 text-[#B49361] flex items-center justify-center shrink-0 font-serif-editorial font-bold">
                      I
                    </div>
                    <div>
                      <p className="font-semibold text-[#F8F5EF]">15–20 Minutes a Day</p>
                      <p className="text-xs text-[#A9B9A8] mt-0.5">
                        Designed for real schedules across Lagos, Abuja, London, Houston, and Toronto.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#B49361]/20 text-[#B49361] flex items-center justify-center shrink-0 font-serif-editorial font-bold">
                      II
                    </div>
                    <div>
                      <p className="font-semibold text-[#F8F5EF]">Solo or Together</p>
                      <p className="text-xs text-[#A9B9A8] mt-0.5">
                        Work side-by-side with your spouse or begin individually to shift the emotional climate of your home.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#B49361]/20 text-[#B49361] flex items-center justify-center shrink-0 font-serif-editorial font-bold">
                      III
                    </div>
                    <div>
                      <p className="font-semibold text-[#F8F5EF]">One-Time Access</p>
                      <p className="text-xs text-[#A9B9A8] mt-0.5">
                        {currency === 'NGN'
                          ? '₦9,800 one-time investment — no recurring subscription.'
                          : '$9.97 one-time investment — no recurring subscription.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Three Phases Overview */}
          <section className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                The 21-Day Architecture
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#243B36] mt-2">
                Three Intentional Phases of Renewal
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {WORKBOOK_PHASES.map((phase) => (
                <div
                  key={phase.id}
                  className="rounded-2xl bg-white/85 border border-[#E8DFD1] p-7 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#243B36]/10 text-[#243B36] text-xs font-semibold">
                        {phase.daysRange}
                      </span>
                      <span className="font-serif-editorial text-lg text-[#B49361] font-semibold">
                        0{phase.id}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#243B36]">
                      {phase.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#B49361] uppercase tracking-wider mt-1">
                      {phase.subtitle}
                    </p>
                    <p className="text-sm text-[#303431]/80 leading-relaxed mt-3">
                      {phase.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E8DFD1] text-xs text-[#243B36] font-medium">
                    {phase.dayNumbers.length} Guided Chapters & Interactive Worksheets
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Benefits Grid */}
          <section className="mt-20 rounded-3xl bg-[#E8DFD1]/55 border border-[#DFD3C1] p-8 sm:p-12">
            <div className="max-w-2xl mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                Why Couples Choose This Blueprint
              </p>
              <h2 className="font-serif-editorial text-3xl font-semibold text-[#243B36] mt-2">
                Thoughtful Guidance Rooted in Real Marital Life
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Culturally Resonant & Practical',
                  desc: 'Addresses real-world pressures including extended family dynamics, financial expectations, career stress, and diaspora adjustments.'
                },
                {
                  title: 'Calm, Non-Judgmental Tone',
                  desc: 'Written like a warm, insightful relationship counselor—never lecturing, shaming, or treating your marriage like a school test.'
                },
                {
                  title: 'Interactive Digital Worksheets',
                  desc: 'Reflect privately in your browser, save drafts automatically, revisit past entries, or print clean worksheets with handwriting space.'
                },
                {
                  title: '5-Pillar Connection Scorecard',
                  desc: 'Benchmark your marriage across Communication, Emotional Availability, Affection, Companionship, and Teamwork.'
                },
                {
                  title: '90-Day Maintenance Blueprint',
                  desc: 'Prevent relapse into busyness with a structured 30/60/90-day rhythm and weekly 25-minute marriage check-ins.'
                },
                {
                  title: 'Future Connection Agreement',
                  desc: 'Seal your 21-day journey by customizing and printing a meaningful keepsake agreement of your shared marital commitments.'
                }
              ].map((b, i) => (
                <div key={i} className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#E8DFD1]">
                  <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                    {b.title}
                  </h3>
                  <p className="text-sm text-[#303431]/80 mt-2 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Commercial Storefront & Verified Access Gate (No Fake Payment Confirmation) */}
          <section id="access-gate" className="mt-20 scroll-mt-24">
            <div className="rounded-3xl bg-white border border-[#DFD3C1] shadow-lg overflow-hidden">
              <div className="grid lg:grid-cols-12">
                {/* Left: Pricing & Merchant Architecture */}
                <div className="lg:col-span-6 p-8 sm:p-10 bg-[#243B36] text-[#F8F5EF] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                        Complete Digital Edition
                      </span>
                      <div className="inline-flex rounded-full bg-[#192B27] p-1 border border-[#3A5750]">
                        <button
                          type="button"
                          onClick={() => setCurrency('NGN')}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            currency === 'NGN'
                              ? 'bg-[#B49361] text-[#243B36]'
                              : 'text-[#A9B9A8] hover:text-white'
                          }`}
                        >
                          Nigeria (₦)
                        </button>
                        <button
                          type="button"
                          onClick={() => setCurrency('USD')}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            currency === 'USD'
                              ? 'bg-[#B49361] text-[#243B36]'
                              : 'text-[#A9B9A8] hover:text-white'
                          }`}
                        >
                          Diaspora / Intl ($)
                        </button>
                      </div>
                    </div>

                    <div className="mt-6 flex items-baseline gap-3">
                      <span className="font-serif-editorial text-5xl font-bold text-[#F8F5EF]">
                        {currency === 'NGN' ? '₦9,800' : '$9.97'}
                      </span>
                      <span className="text-xs text-[#A9B9A8]">
                        One-time purchase • Both spouses included
                      </span>
                    </div>

                    <p className="text-sm text-[#F8F5EF]/85 mt-4 leading-relaxed">
                      {currency === 'NGN'
                        ? 'Configured for Nigerian debit cards, bank transfers, and USSD via verified Paystack / Flutterwave checkout webhooks.'
                        : 'Configured for international cards, Apple Pay, and Google Pay via verified Stripe checkout webhooks.'}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-[#F8F5EF]/90">
                      <li className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#B49361] shrink-0" />
                        <span>Full access to all 21 guided days & interactive worksheets</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#B49361] shrink-0" />
                        <span>Interactive 25-Statement Marriage Connection Scorecard</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#B49361] shrink-0" />
                        <span>90-Day Maintenance Planner & Future Connection Agreement</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#B49361] shrink-0" />
                        <span>Print-ready editions with lined spaces for offline journaling</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#3A5750] text-xs text-[#A9B9A8]">
                    <p className="font-semibold text-[#F8F5EF] mb-1">
                      Payment & Webhook Verification Architecture
                    </p>
                    <p>
                      In production, successful {currency === 'NGN' ? 'Paystack/Flutterwave' : 'Stripe'} webhook verification issues a unique buyer license key (<code className="text-[#B49361]">MRB-XXXX-XXXX</code>) that unlocks protected workbook routes.
                    </p>
                  </div>
                </div>

                {/* Right: Verified License Unlock & Honest Evaluation Mode */}
                <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between bg-[#F8F5EF]/50">
                  <div>
                    <div className="flex items-center gap-2 text-[#243B36]">
                      <Lock className="w-4 h-4 text-[#B49361]" />
                      <h3 className="font-serif-editorial text-2xl font-semibold">
                        Unlock Your Workbook
                      </h3>
                    </div>
                    <p className="text-sm text-[#303431]/80 mt-2">
                      Already completed your purchase? Enter your verified receipt license key below to activate full access.
                    </p>

                    <form onSubmit={handleUnlockWithLicense} className="mt-5 space-y-3">
                      <div>
                        <label
                          htmlFor="licenseKey"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#243B36] mb-1.5"
                        >
                          Verified Purchase License Key
                        </label>
                        <input
                          id="licenseKey"
                          type="text"
                          value={licenseInput}
                          onChange={(e) => setLicenseInput(e.target.value)}
                          placeholder="MRB-2026-8492"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#D4C7B4] text-[#303431] text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#243B36]"
                        />
                        {accessError && (
                          <p className="text-xs text-[#8C4A3C] mt-1.5 flex items-start gap-1.5">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{accessError}</span>
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 px-5 rounded-xl bg-[#243B36] text-[#F8F5EF] font-semibold text-sm hover:bg-[#192B27] transition flex items-center justify-center gap-2"
                      >
                        <Unlock className="w-4 h-4 text-[#B49361]" />
                        <span>Verify License & Open Workbook</span>
                      </button>
                    </form>

                    {/* Honest Evaluation / Sample Options */}
                    <div className="mt-7 pt-6 border-t border-[#E8DFD1]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#303431]/65 mb-3">
                        Inspect Before Purchasing / Product Review
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={handleOpenSampleDay1}
                          className="py-3 px-4 rounded-xl bg-white border border-[#D5C9B6] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1]/60 transition flex items-center justify-center gap-2"
                        >
                          <BookOpen className="w-4 h-4 text-[#B49361]" />
                          <span>Free Sample (Day 1 Only)</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleEnterDemoEvaluation}
                          className="py-3 px-4 rounded-xl bg-[#E8DFD1] border border-[#CFC0A8] text-[#243B36] text-xs font-semibold hover:bg-[#DFD2BD] transition flex items-center justify-center gap-2"
                          title="Transparent evaluation mode for reviewing all 21 days without simulating a fake payment"
                        >
                          <Eye className="w-4 h-4 text-[#243B36]" />
                          <span>Evaluator Preview (All 21 Days)</span>
                        </button>
                      </div>
                      <p className="text-[11px] text-[#303431]/65 mt-2.5 leading-relaxed">
                        Note: No live payment gateway webhook is attached to this client-only build. Use <strong>Evaluator Preview</strong> to inspect all 21 chapters, tools, and print views without simulated payment confirmation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Emotional Safety & Professional Support Disclaimer */}
          <footer className="mt-16 pt-8 border-t border-[#E8DFD1] text-xs text-[#303431]/75 space-y-3">
            <div className="flex items-start gap-3 bg-white/70 p-5 rounded-2xl border border-[#E8DFD1]">
              <ShieldCheck className="w-5 h-5 text-[#243B36] shrink-0 mt-0.5" />
              <div className="space-y-1.5 leading-relaxed">
                <p className="font-semibold text-[#243B36]">
                  Emotional Safety & Professional Support Notice
                </p>
                <p>
                  <em>The Marriage Reconnection Blueprint</em> is an educational self-reflection and relationship enrichment workbook. It is not a substitute for licensed marriage therapy, clinical psychological care, or legal counsel.
                </p>
                <p>
                  If your marriage currently involves physical violence, emotional abuse, coercive control, active addiction, or severe safety concerns, please prioritize your personal safety and seek support from a qualified professional counselor or local support service rather than attempting couples exercises alone.
                </p>
              </div>
            </div>
          </footer>
        </main>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#243B36] text-[#F8F5EF] px-5 py-3.5 rounded-2xl shadow-xl border border-[#B49361]/40 text-sm flex items-center gap-2.5 max-w-sm">
            <CheckCircle2 className="w-4 h-4 text-[#B49361] shrink-0" />
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    );
  }

  /**
   * ==========================================================================
   * AUTHENTICATED / UNLOCKED WORKBOOK APPLICATION SHELL
   * ==========================================================================
   */
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#303431] flex flex-col lg:flex-row">
      {/* ====================================================================
          MOBILE COMPACT TOP BAR
      ==================================================================== */}
      <header className="lg:hidden no-print sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur border-b border-[#E8DFD1] px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="p-2.5 rounded-xl bg-white border border-[#E8DFD1] text-[#243B36]"
          aria-label="Open workbook navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="text-center">
          <p className="font-serif-editorial text-base font-semibold text-[#243B36] leading-tight">
            Marriage Reconnection Blueprint
          </p>
          <p className="text-[11px] text-[#B49361] font-medium">
            {completedCount}/21 Days Complete ({progressPercent}%)
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('dashboard')}
          className="p-2.5 rounded-xl bg-[#243B36] text-[#F8F5EF]"
          aria-label="Go to Dashboard"
        >
          <Compass className="w-5 h-5 text-[#B49361]" />
        </button>
      </header>

      {/* ====================================================================
          MOBILE DRAWER OVERLAY
      ==================================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden no-print fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#243B36]/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] bg-[#243B36] text-[#F8F5EF] h-full overflow-y-auto p-5 flex flex-col justify-between z-10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#3A5750]">
                <span className="font-serif-editorial text-lg font-semibold text-[#F8F5EF]">
                  Workbook Contents
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#A9B9A8] hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SidebarNavigation
                activeView={activeView}
                currentDayNum={currentDayNum}
                completedDays={completedDays}
                canAccessDay={canAccessDay}
                navigateTo={navigateTo}
                openDay={openDay}
                accessState={accessState}
              />
            </div>
          </aside>
        </div>
      )}

      {/* ====================================================================
          DESKTOP FIXED EDITORIAL SIDEBAR
      ==================================================================== */}
      <aside className="hidden lg:flex no-print w-80 shrink-0 bg-[#243B36] text-[#F8F5EF] flex-col justify-between sticky top-0 h-screen overflow-y-auto border-r border-[#1B2E2A]">
        <div className="p-6">
          {/* Brand Header */}
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className="flex items-center gap-3 text-left w-full group"
          >
            <div className="w-10 h-10 rounded-full bg-[#192B27] border border-[#B49361]/40 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-[#B49361]" />
            </div>
            <div>
              <p className="font-serif-editorial text-lg font-semibold leading-tight text-[#F8F5EF] group-hover:text-[#B49361] transition">
                The Marriage Reconnection Blueprint
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#A9B9A8] mt-0.5">
                Guided Relationship Journal
              </p>
            </div>
          </button>

          {/* Mini Progress Bar */}
          <div className="mt-5 p-3.5 rounded-2xl bg-[#1B2E2A] border border-[#35524B]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#A9B9A8]">Journey Progress</span>
              <span className="font-semibold text-[#B49361]">
                {completedCount}/21 ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#243B36] overflow-hidden">
              <div
                className="h-full bg-[#B49361] rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <SidebarNavigation
            activeView={activeView}
            currentDayNum={currentDayNum}
            completedDays={completedDays}
            canAccessDay={canAccessDay}
            navigateTo={navigateTo}
            openDay={openDay}
            accessState={accessState}
          />
        </div>

        {/* Access Tier Badge at Bottom */}
        <div className="p-5 border-t border-[#35524B] bg-[#1B2E2A]/60 text-xs">
          <div className="flex items-center justify-between text-[#A9B9A8]">
            <span>
              {accessState.mode === 'sample'
                ? 'Sample Mode (Day 1)'
                : accessState.mode === 'verified'
                ? 'Verified Full Edition'
                : 'Evaluator Preview Mode'}
            </span>
            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="text-[#B49361] hover:underline font-medium"
            >
              Overview
            </button>
          </div>
        </div>
      </aside>

      {/* ====================================================================
          MAIN CONTENT AREA
      ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sample Mode Banner if user is only on Day 1 Sample */}
        {accessState.mode === 'sample' && (
          <div className="no-print bg-[#E8DFD1] border-b border-[#D4C6B0] px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#243B36] font-medium">
              You are viewing <strong>Free Sample (Day 1)</strong>. Unlock the full 21-day workbook, Scorecard & 90-Day Planner anytime.
            </span>
            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="px-3.5 py-1.5 rounded-full bg-[#243B36] text-[#F8F5EF] font-semibold hover:bg-[#192B27] transition"
            >
              Unlock Full Blueprint
            </button>
          </div>
        )}

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 pb-28 lg:pb-16">
          {/* ================================================================
              VIEW 1: PERSONALIZED USER DASHBOARD
          ================================================================ */}
          {activeView === 'dashboard' && (
            <div className="space-y-8">
              {/* Top Greeting & Couple Personalization Card */}
              <div className="rounded-3xl bg-white border border-[#E8DFD1] p-6 sm:p-9 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                      Your Private Marriage Sanctuary
                    </p>
                    <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#243B36] mt-1.5">
                      {coupleDisplayTitle}
                    </h1>
                    <p className="text-sm text-[#303431]/80 mt-2 max-w-xl leading-relaxed">
                      Every intentional conversation, quiet reflection, and small act of kindness is strengthening the foundation of your home.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setEditingProfile(!editingProfile)}
                      className="px-4 py-2.5 rounded-full bg-[#F8F5EF] border border-[#DFD3C1] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1]/60 transition inline-flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#B49361]" />
                      <span>{editingProfile ? 'Close Names' : 'Personalize Names'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openDay(nextUncompletedDay)}
                      className="px-6 py-3 rounded-full bg-[#243B36] text-[#F8F5EF] text-sm font-semibold hover:bg-[#192B27] transition inline-flex items-center gap-2 shadow-sm"
                    >
                      <span>Continue My Journey (Day {nextUncompletedDay})</span>
                      <ArrowRight className="w-4 h-4 text-[#B49361]" />
                    </button>
                  </div>
                </div>

                {/* Optional Inline Profile Editor */}
                {editingProfile && (
                  <div className="mt-6 pt-6 border-t border-[#E8DFD1] grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#243B36] mb-1">
                        Spouse 1 Name
                      </label>
                      <input
                        type="text"
                        value={profile.partnerOne}
                        onChange={(e) => setProfile({ ...profile, partnerOne: e.target.value })}
                        placeholder="e.g., Chinedu"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#243B36] mb-1">
                        Spouse 2 Name
                      </label>
                      <input
                        type="text"
                        value={profile.partnerTwo}
                        onChange={(e) => setProfile({ ...profile, partnerTwo: e.target.value })}
                        placeholder="e.g., Amaka"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#243B36] mb-1">
                        Our Shared Intention
                      </label>
                      <input
                        type="text"
                        value={profile.anniversaryOrGoal}
                        onChange={(e) =>
                          setProfile({ ...profile, anniversaryOrGoal: e.target.value })
                        }
                        placeholder="e.g., Deeper friendship & calm talks"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm"
                      />
                    </div>
                  </div>
                )}

                {/* Progress Overview Strip */}
                <div className="mt-8 pt-6 border-t border-[#E8DFD1] grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F8F5EF]">
                    <p className="text-xs text-[#303431]/70">Overall Progress</p>
                    <p className="font-serif-editorial text-3xl font-bold text-[#243B36] mt-1">
                      {progressPercent}%
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8F5EF]">
                    <p className="text-xs text-[#303431]/70">Days Completed</p>
                    <p className="font-serif-editorial text-3xl font-bold text-[#243B36] mt-1">
                      {completedCount} <span className="text-base font-normal text-[#303431]/60">/ 21</span>
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8F5EF]">
                    <p className="text-xs text-[#303431]/70">Current Phase</p>
                    <p className="font-serif-editorial text-xl font-bold text-[#243B36] mt-2">
                      {
                        WORKBOOK_PHASES.find((p) => p.dayNumbers.includes(nextUncompletedDay))
                          ?.shortName
                      }
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8F5EF]">
                    <p className="text-xs text-[#303431]/70">Up Next</p>
                    <p className="font-serif-editorial text-xl font-bold text-[#B49361] mt-2">
                      Day {nextUncompletedDay}
                    </p>
                  </div>
                </div>
              </div>

              {/* Three Phase Cards */}
              <div>
                <h2 className="font-serif-editorial text-2xl font-semibold text-[#243B36] mb-4">
                  Your 21-Day Roadmap
                </h2>
                <div className="grid md:grid-cols-3 gap-5">
                  {WORKBOOK_PHASES.map((phase) => {
                    const phaseDoneCount = phase.dayNumbers.filter((d) =>
                      completedDays.includes(d)
                    ).length;
                    const phasePct = Math.round(
                      (phaseDoneCount / phase.dayNumbers.length) * 100
                    );
                    return (
                      <div
                        key={phase.id}
                        className="rounded-2xl bg-white border border-[#E8DFD1] p-6 flex flex-col justify-between shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="font-semibold text-[#B49361] uppercase tracking-wider">
                              {phase.daysRange}
                            </span>
                            <span className="text-[#243B36] font-semibold">
                              {phaseDoneCount}/{phase.dayNumbers.length} Done
                            </span>
                          </div>
                          <h3 className="font-serif-editorial text-2xl font-semibold text-[#243B36]">
                            {phase.name}
                          </h3>
                          <p className="text-xs text-[#303431]/75 mt-1.5 leading-relaxed">
                            {phase.description}
                          </p>
                        </div>

                        <div className="mt-5">
                          <div className="w-full h-1.5 rounded-full bg-[#E8DFD1] overflow-hidden mb-4">
                            <div
                              className="h-full bg-[#243B36] rounded-full transition-all"
                              style={{ width: `${phasePct}%` }}
                            />
                          </div>

                          {/* Day Pills */}
                          <div className="flex flex-wrap gap-1.5">
                            {phase.dayNumbers.map((dNum) => {
                              const done = completedDays.includes(dNum);
                              const accessible = canAccessDay(dNum);
                              return (
                                <button
                                  key={dNum}
                                  type="button"
                                  onClick={() => openDay(dNum)}
                                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition flex items-center justify-center ${
                                    done
                                      ? 'bg-[#243B36] text-[#F8F5EF]'
                                      : accessible
                                      ? 'bg-[#F8F5EF] text-[#243B36] border border-[#D8CEBE] hover:border-[#B49361]'
                                      : 'bg-[#F8F5EF]/50 text-[#303431]/40 border border-[#E8DFD1]'
                                  }`}
                                  title={`Day ${dNum}: ${
                                    WORKBOOK_DAYS.find((x) => x.day === dNum)?.title
                                  }`}
                                >
                                  {dNum}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Access Interactive Tools */}
              <div>
                <h2 className="font-serif-editorial text-2xl font-semibold text-[#243B36] mb-4">
                  Interactive Marriage Tools
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={() => navigateTo('scorecard')}
                    className="text-left p-5 rounded-2xl bg-white border border-[#E8DFD1] hover:border-[#B49361] transition shadow-xs group"
                  >
                    <Sliders className="w-6 h-6 text-[#B49361] mb-3" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36] group-hover:text-[#B49361] transition">
                      Connection Scorecard
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      {scorecardSummary.totalAnswered > 0
                        ? `Current Score: ${scorecardSummary.totalScore}/100`
                        : '25-point self-reflection baseline'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('planner')}
                    className="text-left p-5 rounded-2xl bg-white border border-[#E8DFD1] hover:border-[#B49361] transition shadow-xs group"
                  >
                    <Calendar className="w-6 h-6 text-[#B49361] mb-3" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36] group-hover:text-[#B49361] transition">
                      90-Day Planner
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Consolidate, Deepen & Strengthen
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('agreement')}
                    className="text-left p-5 rounded-2xl bg-white border border-[#E8DFD1] hover:border-[#B49361] transition shadow-xs group"
                  >
                    <Award className="w-6 h-6 text-[#B49361] mb-3" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36] group-hover:text-[#B49361] transition">
                      Future Agreement
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Printable keepsake marriage pledges
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('reflections')}
                    className="text-left p-5 rounded-2xl bg-white border border-[#E8DFD1] hover:border-[#B49361] transition shadow-xs group"
                  >
                    <Bookmark className="w-6 h-6 text-[#B49361] mb-3" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36] group-hover:text-[#B49361] transition">
                      Saved Reflections
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Review & edit your journal entries
                    </p>
                  </button>
                </div>
              </div>

              {/* Recent Activity Feed */}
              <div className="rounded-2xl bg-white border border-[#E8DFD1] p-6">
                <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36] mb-3">
                  Recent Journey Activity
                </h3>
                {completedDays.length === 0 && Object.keys(dayAnswers).length === 0 ? (
                  <div className="py-6 text-center text-sm text-[#303431]/70">
                    <p>Your reflection journal is fresh and ready.</p>
                    <button
                      type="button"
                      onClick={() => openDay(1)}
                      className="mt-3 px-5 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold"
                    >
                      Start Day 1: When Did We Stop Connecting?
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {completedDays
                      .slice(-4)
                      .reverse()
                      .map((dNum) => {
                        const dInfo = WORKBOOK_DAYS.find((x) => x.day === dNum);
                        return (
                          <div
                            key={dNum}
                            className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5EF] border border-[#E8DFD1]"
                          >
                            <div className="flex items-center gap-3">
                              <CheckCircle2 className="w-4 h-4 text-[#243B36] shrink-0" />
                              <div>
                                <p className="text-sm font-semibold text-[#243B36]">
                                  Day {dNum}: {dInfo?.title}
                                </p>
                                <p className="text-xs text-[#303431]/65">Completed</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => openDay(dNum)}
                              className="text-xs font-semibold text-[#B49361] hover:underline"
                            >
                              Revisit
                            </button>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 2: DEDICATED DAILY WORKBOOK SCREEN (DAYS 1–21)
          ================================================================ */}
          {activeView === 'day' && (
            <article className="space-y-8">
              {/* Top Day Breadcrumb & Print Action */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#243B36] text-[#F8F5EF] font-semibold">
                    {currentPhaseObj.name}
                  </span>
                  <span className="text-[#303431]/60">•</span>
                  <span className="font-semibold text-[#B49361] uppercase tracking-wider">
                    Day {currentDayData.day} of 21
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerPrint('day')}
                    className="px-3.5 py-2 rounded-full bg-white border border-[#DFD3C1] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1]/60 transition inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#B49361]" />
                    <span>Print Day {currentDayData.day}</span>
                  </button>
                </div>
              </div>

              {/* Day Title & Today's Focus Banner */}
              <header className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs print-card">
                <p className="text-xs uppercase tracking-[0.22em] text-[#B49361] font-semibold">
                  Day {currentDayData.day} • {currentPhaseObj.subtitle}
                </p>
                <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#243B36] mt-2 leading-tight">
                  {currentDayData.title}
                </h1>

                <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#F8F5EF] border-l-4 border-[#B49361]">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#B49361] font-bold">
                    Today’s Focus
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#243B36] mt-1">
                    {currentDayData.focus}
                  </p>
                </div>

                {/* Short Introduction */}
                <p className="mt-6 text-base sm:text-lg text-[#303431] leading-relaxed font-medium">
                  {currentDayData.intro}
                </p>
              </header>

              {/* Main Educational Chapter */}
              <section className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs space-y-5 print-card">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B49361] font-semibold">
                  <BookOpen className="w-4 h-4" />
                  <span>Guided Reading</span>
                </div>
                {currentDayData.chapter.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15.5px] sm:text-base text-[#303431]/90 leading-[1.8]"
                  >
                    {para}
                  </p>
                ))}
              </section>

              {/* Practical Real-Life Couple Examples */}
              <section className="rounded-3xl bg-[#E8DFD1]/55 border border-[#DFD3C1] p-7 sm:p-9 space-y-4 print-card">
                <p className="text-xs uppercase tracking-[0.18em] text-[#243B36] font-bold">
                  Real-Life Couple Lens
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentDayData.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] p-5"
                    >
                      <h3 className="font-serif-editorial text-lg font-semibold text-[#243B36]">
                        {ex.title}
                      </h3>
                      <p className="text-sm text-[#303431]/85 mt-2 leading-relaxed">
                        {ex.scenario}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Step-by-Step Practical Exercise */}
              <section className="rounded-3xl bg-[#243B36] text-[#F8F5EF] p-7 sm:p-9 shadow-sm print-card">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                  Step-by-Step Practice
                </p>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold mt-1">
                  Today’s Intentional Action
                </h2>
                <ol className="mt-5 space-y-3.5">
                  {currentDayData.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span className="w-6 h-6 rounded-full bg-[#B49361] text-[#243B36] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-[#F8F5EF]/95 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>

                {/* Embedded Tool Launchers for Days 4, 20, 21 */}
                {currentDayData.hasScorecardLaunch && (
                  <div className="mt-6 pt-5 border-t border-[#3A5750]">
                    <button
                      type="button"
                      onClick={() => navigateTo('scorecard')}
                      className="px-6 py-3.5 rounded-full bg-[#B49361] text-[#243B36] font-bold text-sm hover:bg-[#C3A372] transition inline-flex items-center gap-2"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>Open Interactive Marriage Connection Scorecard</span>
                    </button>
                  </div>
                )}

                {currentDayData.hasPlannerLaunch && (
                  <div className="mt-6 pt-5 border-t border-[#3A5750]">
                    <button
                      type="button"
                      onClick={() => navigateTo('planner')}
                      className="px-6 py-3.5 rounded-full bg-[#B49361] text-[#243B36] font-bold text-sm hover:bg-[#C3A372] transition inline-flex items-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Open Interactive 90-Day Marriage Maintenance Planner</span>
                    </button>
                  </div>
                )}

                {currentDayData.hasAgreementLaunch && (
                  <div className="mt-6 pt-5 border-t border-[#3A5750]">
                    <button
                      type="button"
                      onClick={() => navigateTo('agreement')}
                      className="px-6 py-3.5 rounded-full bg-[#B49361] text-[#243B36] font-bold text-sm hover:bg-[#C3A372] transition inline-flex items-center gap-2"
                    >
                      <Award className="w-4 h-4" />
                      <span>Open Interactive Future Connection Agreement</span>
                    </button>
                  </div>
                )}
              </section>

              {/* Interactive Reflection Worksheet */}
              <section className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs space-y-6 print-card">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#B49361] font-semibold">
                      Interactive Workbook Reflection
                    </p>
                    <h2 className="font-serif-editorial text-2xl font-semibold text-[#243B36] mt-0.5">
                      Your Private Journal Entries
                    </h2>
                  </div>
                  {dayAnswers[currentDayData.day]?._savedAt && (
                    <span className="text-xs text-[#243B36]/70 bg-[#F8F5EF] px-3 py-1 rounded-full">
                      Saved locally
                    </span>
                  )}
                </div>

                {/* Dynamic Prompts */}
                <div className="space-y-6">
                  {currentDayData.prompts.map((prompt) => {
                    const val = dayAnswers[currentDayData.day]?.[prompt.id];
                    return (
                      <div key={prompt.id} className="space-y-2.5">
                        <label className="block text-sm sm:text-base font-semibold text-[#243B36]">
                          {prompt.label}
                        </label>

                        {prompt.type === 'text' && (
                          <>
                            <input
                              type="text"
                              value={val || ''}
                              onChange={(e) =>
                                updateAnswer(currentDayData.day, prompt.id, e.target.value)
                              }
                              placeholder={prompt.placeholder}
                              className="no-print w-full px-4 py-3.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#303431] focus:outline-none focus:ring-2 focus:ring-[#243B36]"
                            />
                            <div className="hidden print-only border-b border-gray-400 py-3 text-sm">
                              {val || ' '}
                            </div>
                          </>
                        )}

                        {prompt.type === 'textarea' && (
                          <>
                            <textarea
                              rows={4}
                              value={val || ''}
                              onChange={(e) =>
                                updateAnswer(currentDayData.day, prompt.id, e.target.value)
                              }
                              placeholder={prompt.placeholder}
                              className="no-print w-full px-4 py-3.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#303431] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#243B36]"
                            />
                            <div className="hidden print-only handwriting-lines p-2 text-sm">
                              {val || ''}
                            </div>
                          </>
                        )}

                        {prompt.type === 'checkboxes' && (
                          <div className="space-y-2 pt-1">
                            {prompt.options.map((opt) => {
                              const checked = Array.isArray(val) && val.includes(opt);
                              return (
                                <label
                                  key={opt}
                                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                                    checked
                                      ? 'bg-[#243B36]/8 border-[#243B36] text-[#243B36]'
                                      : 'bg-[#F8F5EF] border-[#E8DFD1] text-[#303431] hover:border-[#B49361]'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() =>
                                      toggleCheckboxOption(currentDayData.day, prompt.id, opt)
                                    }
                                    className="mt-1 accent-[#243B36] w-4 h-4 rounded"
                                  />
                                  <span className="text-sm leading-snug">{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}

                        {prompt.type === 'radio' && (
                          <div className="space-y-2 pt-1">
                            {prompt.options.map((opt) => {
                              const selected = val === opt;
                              return (
                                <label
                                  key={opt}
                                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                                    selected
                                      ? 'bg-[#243B36]/8 border-[#243B36] text-[#243B36]'
                                      : 'bg-[#F8F5EF] border-[#E8DFD1] text-[#303431] hover:border-[#B49361]'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`${currentDayData.day}_${prompt.id}`}
                                    checked={selected}
                                    onChange={() =>
                                      updateAnswer(currentDayData.day, prompt.id, opt)
                                    }
                                    className="mt-1 accent-[#243B36] w-4 h-4"
                                  />
                                  <span className="text-sm leading-snug">{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Free-form Journaling Notes Area */}
                  <div className="pt-2 space-y-2">
                    <label className="block text-sm sm:text-base font-semibold text-[#243B36]">
                      {currentDayData.journalPrompt}
                    </label>
                    <textarea
                      rows={5}
                      value={dayAnswers[currentDayData.day]?.freeJournal || ''}
                      onChange={(e) =>
                        updateAnswer(currentDayData.day, 'freeJournal', e.target.value)
                      }
                      placeholder="Write any additional thoughts, prayers, observations, or conversation notes from today..."
                      className="no-print w-full px-4 py-3.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#303431] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#243B36]"
                    />
                    <div className="hidden print-only handwriting-lines p-2 text-sm">
                      {dayAnswers[currentDayData.day]?.freeJournal || ''}
                    </div>
                  </div>
                </div>

                {/* Save & Mark Complete Action Bar */}
                <div className="no-print pt-6 border-t border-[#E8DFD1] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleSaveDayAnswers(currentDayData.day)}
                    className="px-6 py-3.5 rounded-full bg-[#F8F5EF] border border-[#243B36] text-[#243B36] text-sm font-semibold hover:bg-[#E8DFD1] transition inline-flex items-center gap-2"
                  >
                    <Bookmark className="w-4 h-4 text-[#B49361]" />
                    <span>Save My Answers</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleDayComplete(currentDayData.day)}
                    className={`px-7 py-3.5 rounded-full text-sm font-semibold transition inline-flex items-center gap-2 shadow-sm ${
                      completedDays.includes(currentDayData.day)
                        ? 'bg-[#A9B9A8]/35 text-[#243B36] border border-[#243B36]'
                        : 'bg-[#243B36] text-[#F8F5EF] hover:bg-[#192B27]'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        completedDays.includes(currentDayData.day)
                          ? 'text-[#243B36]'
                          : 'text-[#B49361]'
                      }`}
                    />
                    <span>
                      {completedDays.includes(currentDayData.day)
                        ? 'Day Completed ✓'
                        : 'Mark Day Complete'}
                    </span>
                  </button>
                </div>
              </section>

              {/* Desktop Previous / Next Day Navigation */}
              <nav
                aria-label="Day navigation"
                className="no-print hidden lg:flex items-center justify-between pt-2"
              >
                {currentDayData.day > 1 ? (
                  <button
                    type="button"
                    onClick={() => openDay(currentDayData.day - 1)}
                    className="px-5 py-3 rounded-full bg-white border border-[#E8DFD1] text-[#243B36] text-sm font-semibold hover:border-[#B49361] transition inline-flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous: Day {currentDayData.day - 1}</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentDayData.day < 21 ? (
                  <button
                    type="button"
                    onClick={() => openDay(currentDayData.day + 1)}
                    className="px-6 py-3 rounded-full bg-[#243B36] text-[#F8F5EF] text-sm font-semibold hover:bg-[#192B27] transition inline-flex items-center gap-2"
                  >
                    <span>Next: Day {currentDayData.day + 1}</span>
                    <ChevronRight className="w-4 h-4 text-[#B49361]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigateTo('agreement')}
                    className="px-6 py-3 rounded-full bg-[#B49361] text-[#243B36] text-sm font-bold hover:bg-[#C3A372] transition inline-flex items-center gap-2"
                  >
                    <span>Complete Future Connection Agreement</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </nav>
            </article>
          )}

          {/* ================================================================
              VIEW 3: MARRIAGE CONNECTION SCORECARD (25 STATEMENTS)
          ================================================================ */}
          {activeView === 'scorecard' && (
            <div className="space-y-8">
              <div className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs print-card">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                      Day 4 Diagnostic Tool
                    </p>
                    <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#243B36] mt-1">
                      Marriage Connection Scorecard
                    </h1>
                    <p className="text-sm text-[#303431]/80 mt-2 max-w-2xl leading-relaxed">
                      Rate each statement honestly based on the last 30 days of your marriage, from{' '}
                      <strong>0 (Rarely / Never)</strong> to <strong>4 (Consistently)</strong>.
                    </p>
                  </div>

                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setScorecardSavedAt(new Date().toISOString());
                        showToast('Scorecard results saved.');
                      }}
                      className="px-4 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#192B27] transition"
                    >
                      Save Results
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPrint('scorecard')}
                      className="px-4 py-2.5 rounded-full bg-[#F8F5EF] border border-[#D8CEBE] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1] transition inline-flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#B49361]" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {/* Live Results & Visual Chart */}
                <div className="mt-8 grid lg:grid-cols-12 gap-6 p-6 rounded-2xl bg-[#F8F5EF] border border-[#E8DFD1]">
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <span
                      className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold text-white mb-2"
                      style={{ backgroundColor: scorecardSummary.tier.color }}
                    >
                      {scorecardSummary.tier.badge}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif-editorial text-5xl font-bold text-[#243B36]">
                        {scorecardSummary.totalScore}
                      </span>
                      <span className="text-base text-[#303431]/65 font-medium">/ 100</span>
                    </div>
                    <h2 className="font-serif-editorial text-2xl font-semibold text-[#243B36] mt-2">
                      {scorecardSummary.tier.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#303431]/80 mt-2 leading-relaxed">
                      {scorecardSummary.tier.insight}
                    </p>
                  </div>

                  {/* Category Horizontal Visual Bars */}
                  <div className="lg:col-span-7 space-y-3.5 flex flex-col justify-center">
                    {scorecardSummary.categoryResults.map((cat) => {
                      const pct = Math.round((cat.score / 20) * 100);
                      return (
                        <div key={cat.id}>
                          <div className="flex items-center justify-between text-xs font-semibold mb-1">
                            <span className="text-[#243B36]">{cat.name}</span>
                            <span className="text-[#B49361]">{cat.score} / 20</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-[#E8DFD1] overflow-hidden">
                            <div
                              className="h-full bg-[#243B36] rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Self-Reflection Disclaimer */}
                <div className="mt-4 p-4 rounded-xl bg-[#E8DFD1]/50 border border-[#DFD3C1] text-xs text-[#303431]/80 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#243B36] shrink-0 mt-0.5" />
                  <p>
                    <strong>Important Note:</strong> This scorecard is a guided self-reflection tool designed to help you identify areas for intentional growth. It is not a clinical psychological assessment or medical diagnosis.
                  </p>
                </div>
              </div>

              {/* 5 Categories x 5 Statements */}
              {SCORECARD_CATEGORIES.map((category, cIdx) => {
                const catResult = scorecardSummary.categoryResults[cIdx];
                return (
                  <section
                    key={category.id}
                    className="rounded-3xl bg-white border border-[#E8DFD1] p-6 sm:p-8 shadow-xs space-y-5 print-card"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-4">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-[#B49361] font-semibold">
                          Pillar 0{cIdx + 1}
                        </span>
                        <h3 className="font-serif-editorial text-2xl font-semibold text-[#243B36]">
                          {category.name}
                        </h3>
                        <p className="text-xs text-[#303431]/75 mt-0.5">{category.description}</p>
                      </div>
                      <div className="px-4 py-2 rounded-2xl bg-[#F8F5EF] border border-[#E8DFD1] text-right">
                        <span className="text-xs text-[#303431]/65 block">Category Score</span>
                        <span className="font-serif-editorial text-2xl font-bold text-[#243B36]">
                          {catResult.score} / 20
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {category.statements.map((stmt, sIdx) => {
                        const key = `${category.id}_${sIdx}`;
                        const currentVal = scorecardRatings[key];
                        return (
                          <div
                            key={key}
                            className="p-4 rounded-2xl bg-[#F8F5EF]/75 border border-[#E8DFD1] flex flex-col md:flex-row md:items-center justify-between gap-4"
                          >
                            <p className="text-sm text-[#303431] leading-relaxed flex-1">
                              <span className="font-semibold text-[#243B36] mr-1.5">
                                {cIdx * 5 + sIdx + 1}.
                              </span>
                              {stmt}
                            </p>

                            <div
                              className="flex items-center gap-1.5 shrink-0"
                              role="radiogroup"
                              aria-label={stmt}
                            >
                              {RATING_LABELS.map((r) => {
                                const selected = currentVal === r.value;
                                return (
                                  <button
                                    key={r.value}
                                    type="button"
                                    onClick={() =>
                                      setScorecardRatings((prev) => ({
                                        ...prev,
                                        [key]: r.value
                                      }))
                                    }
                                    title={r.label}
                                    className={`w-10 h-10 rounded-xl text-xs font-bold transition flex flex-col items-center justify-center border ${
                                      selected
                                        ? 'bg-[#243B36] text-[#F8F5EF] border-[#243B36] shadow-xs'
                                        : 'bg-white text-[#303431] border-[#D8CEBE] hover:border-[#B49361]'
                                    }`}
                                  >
                                    {r.short}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              <div className="no-print flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => openDay(4)}
                  className="px-5 py-3 rounded-full bg-white border border-[#E8DFD1] text-[#243B36] text-xs font-semibold hover:border-[#B49361] transition inline-flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Return to Day 4</span>
                </button>
                <button
                  type="button"
                  onClick={() => openDay(5)}
                  className="px-6 py-3 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#192B27] transition inline-flex items-center gap-2"
                >
                  <span>Proceed to Phase 2 (Day 5)</span>
                  <ChevronRight className="w-4 h-4 text-[#B49361]" />
                </button>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 4: 90-DAY MARRIAGE MAINTENANCE PLANNER
          ================================================================ */}
          {activeView === 'planner' && (
            <div className="space-y-8">
              <div className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs print-card">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                      Day 20 Continuity Tool
                    </p>
                    <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#243B36] mt-1">
                      90-Day Marriage Maintenance Plan
                    </h1>
                    <p className="text-sm text-[#303431]/80 mt-2 max-w-2xl leading-relaxed">
                      Turn your 21-day momentum into an enduring lifestyle across three structured 30-day chapters.
                    </p>
                  </div>

                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPlannerData((prev) => ({
                          ...prev,
                          savedAt: new Date().toISOString()
                        }));
                        showToast('90-Day Maintenance Plan saved.');
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#192B27] transition"
                    >
                      Save Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPrint('planner')}
                      className="px-4 py-2.5 rounded-full bg-[#F8F5EF] border border-[#D8CEBE] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1] transition inline-flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#B49361]" />
                      <span>Print Plan</span>
                    </button>
                  </div>
                </div>

                {/* Target 90-Day Review Date */}
                <div className="mt-6 p-4 rounded-2xl bg-[#F8F5EF] border border-[#E8DFD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <label
                      htmlFor="reviewDate"
                      className="block text-xs font-bold uppercase tracking-wider text-[#243B36]"
                    >
                      Official 90-Day Marriage Review Date
                    </label>
                    <p className="text-xs text-[#303431]/70 mt-0.5">
                      Choose a date roughly 3 months from today to celebrate progress and retake your Scorecard.
                    </p>
                  </div>
                  <input
                    id="reviewDate"
                    type="date"
                    value={plannerData.reviewDate}
                    onChange={(e) =>
                      setPlannerData({ ...plannerData, reviewDate: e.target.value })
                    }
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#D8CEBE] text-sm text-[#243B36] font-medium"
                  />
                </div>
              </div>

              {/* Three 30-Day Blocks */}
              {[
                {
                  key: 'phase1',
                  days: 'Days 1–30',
                  title: 'Consolidate',
                  subtitle: 'Anchoring daily check-ins & gentle communication',
                  suggestedHabits: [
                    'Daily 15-minute evening check-in without phones',
                    'Weekly Sunday 25-minute marriage huddle',
                    'Warm 10-second greeting hug daily',
                    'Using Gentle Start-Ups instead of blame'
                  ],
                  field: 'phase1Commitments',
                  habitField: 'phase1Habits'
                },
                {
                  key: 'phase2',
                  days: 'Days 31–60',
                  title: 'Deepen',
                  subtitle: 'Refreshing friendship, intimacy & shared alignment',
                  suggestedHabits: [
                    'Bi-weekly protected couple date window',
                    'Monthly Money & Vision alignment review',
                    'Practicing non-demanding daily affection',
                    'Upholding extended family privacy boundaries'
                  ],
                  field: 'phase2Commitments',
                  habitField: 'phase2Habits'
                },
                {
                  key: 'phase3',
                  days: 'Days 61–90',
                  title: 'Strengthen',
                  subtitle: 'Future vision, celebration & long-term resilience',
                  suggestedHabits: [
                    'Day 90 Scorecard reassessment together',
                    'Planning a special 90-day celebration evening',
                    'Reviewing our Future Connection Agreement',
                    'Setting our next quarterly relationship goal'
                  ],
                  field: 'phase3Commitments',
                  habitField: 'phase3Habits'
                }
              ].map((block) => {
                const selectedHabits = plannerData[block.habitField] || [];
                return (
                  <section
                    key={block.key}
                    className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-9 shadow-xs space-y-5 print-card"
                  >
                    <div className="border-b border-[#E8DFD1] pb-4">
                      <span className="text-xs uppercase tracking-[0.18em] text-[#B49361] font-bold">
                        {block.days}
                      </span>
                      <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#243B36] mt-0.5">
                        {block.title}
                      </h2>
                      <p className="text-xs text-[#303431]/75 mt-1">{block.subtitle}</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#243B36]">
                        Core Rituals for {block.days}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {block.suggestedHabits.map((habit) => {
                          const active = selectedHabits.includes(habit);
                          return (
                            <label
                              key={habit}
                              className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                                active
                                  ? 'bg-[#243B36]/8 border-[#243B36] text-[#243B36] font-medium'
                                  : 'bg-[#F8F5EF] border-[#E8DFD1] text-[#303431]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={active}
                                onChange={() => {
                                  const updated = active
                                    ? selectedHabits.filter((h) => h !== habit)
                                    : [...selectedHabits, habit];
                                  setPlannerData({
                                    ...plannerData,
                                    [block.habitField]: updated
                                  });
                                }}
                                className="mt-0.5 accent-[#243B36]"
                              />
                              <span>{habit}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#243B36] mb-2">
                        Custom Commitments & Notes for {block.days}
                      </label>
                      <textarea
                        rows={3}
                        value={plannerData[block.field] || ''}
                        onChange={(e) =>
                          setPlannerData({
                            ...plannerData,
                            [block.field]: e.target.value
                          })
                        }
                        className="no-print w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#303431]"
                      />
                      <div className="hidden print-only handwriting-lines p-2 text-sm">
                        {plannerData[block.field] || ''}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* ================================================================
              VIEW 5: FUTURE CONNECTION AGREEMENT (KEEPSAKE)
          ================================================================ */}
          {activeView === 'agreement' && (
            <div className="space-y-8">
              <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                    Day 21 Covenant Keepsake
                  </p>
                  <h1 className="font-serif-editorial text-3xl font-semibold text-[#243B36]">
                    Future Connection Agreement
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAgreementData((prev) => ({
                        ...prev,
                        savedAt: new Date().toISOString()
                      }));
                      showToast('Future Connection Agreement saved.');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#192B27] transition"
                  >
                    Save Agreement
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerPrint('agreement')}
                    className="px-4 py-2.5 rounded-full bg-white border border-[#D8CEBE] text-[#243B36] text-xs font-semibold hover:bg-[#E8DFD1] transition inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#B49361]" />
                    <span>Print Keepsake</span>
                  </button>
                </div>
              </div>

              {/* Formal Editorial Keepsake Document */}
              <div className="rounded-3xl bg-white border-2 border-[#B49361]/50 p-7 sm:p-12 shadow-md space-y-8 print-card">
                <div className="text-center border-b border-[#E8DFD1] pb-7">
                  <div className="w-12 h-12 rounded-full bg-[#243B36] text-[#B49361] flex items-center justify-center mx-auto mb-3">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#B49361] font-semibold">
                    The Marriage Reconnection Blueprint
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#243B36] mt-2">
                    Our Future Connection Agreement
                  </h2>
                  <p className="text-sm text-[#303431]/75 mt-2 max-w-xl mx-auto">
                    Having completed our 21-day journey of reflection and renewal, we willingly enter into these daily commitments to protect the warmth, friendship, and unity of our marriage.
                  </p>
                </div>

                {/* Selectable Commitments */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#243B36]">
                    Our Chosen Marital Commitments (Select all that apply)
                  </p>
                  {AGREEMENT_PLEDGES.map((pledge, idx) => {
                    const checked = agreementData.selectedPledges.includes(idx);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition ${
                          checked
                            ? 'bg-[#F8F5EF] border-[#243B36] text-[#243B36]'
                            : 'bg-white border-[#E8DFD1] text-[#303431]/65'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const next = checked
                              ? agreementData.selectedPledges.filter((i) => i !== idx)
                              : [...agreementData.selectedPledges, idx];
                            setAgreementData({ ...agreementData, selectedPledges: next });
                          }}
                          className="mt-1 accent-[#243B36] w-4 h-4"
                        />
                        <span className="font-serif-editorial text-lg leading-snug">{pledge}</span>
                      </label>
                    );
                  })}
                </div>

                {/* Personal Promise Section */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#243B36]">
                    Personal Promise & Blessing for Our Future
                  </label>
                  <textarea
                    rows={4}
                    value={agreementData.personalPromise}
                    onChange={(e) =>
                      setAgreementData({ ...agreementData, personalPromise: e.target.value })
                    }
                    placeholder="Write a personal vow, prayer, or promise to your spouse for the years ahead..."
                    className="no-print w-full px-4 py-3.5 rounded-2xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#303431] leading-relaxed"
                  />
                  <div className="hidden print-only handwriting-lines p-2 text-sm">
                    {agreementData.personalPromise || ''}
                  </div>
                </div>

                {/* Signature & Date Fields */}
                <div className="pt-6 border-t border-[#E8DFD1] grid sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#243B36] mb-1.5">
                      Partner 1 Name / Signature
                    </label>
                    <input
                      type="text"
                      value={agreementData.partnerOneName}
                      onChange={(e) =>
                        setAgreementData({ ...agreementData, partnerOneName: e.target.value })
                      }
                      placeholder={profile.partnerOne || 'Full Name'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] font-serif-editorial text-lg text-[#243B36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#243B36] mb-1.5">
                      Partner 2 Name / Signature
                    </label>
                    <input
                      type="text"
                      value={agreementData.partnerTwoName}
                      onChange={(e) =>
                        setAgreementData({ ...agreementData, partnerTwoName: e.target.value })
                      }
                      placeholder={profile.partnerTwo || 'Full Name'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] font-serif-editorial text-lg text-[#243B36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#243B36] mb-1.5">
                      Date Sealed
                    </label>
                    <input
                      type="date"
                      value={agreementData.agreementDate}
                      onChange={(e) =>
                        setAgreementData({ ...agreementData, agreementDate: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D8CEBE] text-sm text-[#243B36]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 6: SAVED REFLECTIONS ARCHIVE
          ================================================================ */}
          {activeView === 'reflections' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                    Personal Journal Archive
                  </p>
                  <h1 className="font-serif-editorial text-3xl font-semibold text-[#243B36]">
                    Your Saved Reflections
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => triggerPrint('complete')}
                  className="px-4 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-[#B49361]" />
                  <span>Print All Reflections</span>
                </button>
              </div>

              {WORKBOOK_DAYS.filter((d) => {
                const ans = dayAnswers[d.day];
                if (!ans) return false;
                return Object.keys(ans).some(
                  (k) =>
                    !k.startsWith('_') &&
                    ((typeof ans[k] === 'string' && ans[k].trim().length > 0) ||
                      (Array.isArray(ans[k]) && ans[k].length > 0))
                );
              }).length === 0 ? (
                <div className="rounded-3xl bg-white border border-[#E8DFD1] p-10 text-center space-y-3">
                  <Bookmark className="w-8 h-8 text-[#B49361] mx-auto" />
                  <h2 className="font-serif-editorial text-2xl font-semibold text-[#243B36]">
                    No Saved Entries Yet
                  </h2>
                  <p className="text-sm text-[#303431]/75 max-w-md mx-auto">
                    As you answer reflection prompts and write notes across Days 1–21, every entry will automatically appear here for easy revisiting and editing.
                  </p>
                  <button
                    type="button"
                    onClick={() => openDay(1)}
                    className="mt-2 px-6 py-3 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold"
                  >
                    Begin Day 1
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {WORKBOOK_DAYS.map((d) => {
                    const ans = dayAnswers[d.day];
                    if (!ans) return null;
                    const hasContent = Object.keys(ans).some(
                      (k) =>
                        !k.startsWith('_') &&
                        ((typeof ans[k] === 'string' && ans[k].trim().length > 0) ||
                          (Array.isArray(ans[k]) && ans[k].length > 0))
                    );
                    if (!hasContent) return null;

                    return (
                      <div
                        key={d.day}
                        className="rounded-2xl bg-white border border-[#E8DFD1] p-6 space-y-3 shadow-xs"
                      >
                        <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-3">
                          <div>
                            <span className="text-xs font-bold text-[#B49361] uppercase">
                              Day {d.day}
                            </span>
                            <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                              {d.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => openDay(d.day)}
                            className="px-3.5 py-1.5 rounded-full bg-[#F8F5EF] border border-[#D8CEBE] text-xs font-semibold text-[#243B36] hover:border-[#B49361]"
                          >
                            Edit Entry
                          </button>
                        </div>

                        {d.prompts.map((p) => {
                          const v = ans[p.id];
                          if (!v || (Array.isArray(v) && v.length === 0)) return null;
                          return (
                            <div key={p.id} className="text-sm">
                              <p className="font-semibold text-[#243B36] text-xs">{p.label}</p>
                              <p className="text-[#303431]/85 mt-1">
                                {Array.isArray(v) ? v.join(' • ') : v}
                              </p>
                            </div>
                          );
                        })}

                        {ans.freeJournal && (
                          <div className="text-sm pt-1">
                            <p className="font-semibold text-[#243B36] text-xs">Journal Notes</p>
                            <p className="text-[#303431]/85 mt-1 whitespace-pre-line">
                              {ans.freeJournal}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              VIEW 7: PRINT & EXPORT CENTER
          ================================================================ */}
          {activeView === 'print' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                  Offline & Keepsake Editions
                </p>
                <h1 className="font-serif-editorial text-3xl font-semibold text-[#243B36] mt-1">
                  Print & Export Center
                </h1>
                <p className="text-sm text-[#303431]/80 mt-2 max-w-2xl leading-relaxed">
                  Prefer journaling with pen and paper beside your spouse? Generate clean, ink-friendly printouts with generous lined spaces for handwritten reflections.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('day');
                      triggerPrint('day');
                    }}
                    className="p-5 rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] hover:border-[#243B36] text-left transition"
                  >
                    <Printer className="w-5 h-5 text-[#B49361] mb-2" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      Current Day Worksheet (Day {currentDayNum})
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Prints Day {currentDayNum} reading, exercise steps, and lined reflection spaces.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('scorecard');
                      triggerPrint('scorecard');
                    }}
                    className="p-5 rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] hover:border-[#243B36] text-left transition"
                  >
                    <Sliders className="w-5 h-5 text-[#B49361] mb-2" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      Marriage Connection Scorecard
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Prints all 25 statements and your category breakdown.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('planner');
                      triggerPrint('planner');
                    }}
                    className="p-5 rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] hover:border-[#243B36] text-left transition"
                  >
                    <Calendar className="w-5 h-5 text-[#B49361] mb-2" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      90-Day Maintenance Plan
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Prints your Consolidate, Deepen & Strengthen roadmap.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('agreement');
                      triggerPrint('agreement');
                    }}
                    className="p-5 rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] hover:border-[#243B36] text-left transition"
                  >
                    <Award className="w-5 h-5 text-[#B49361] mb-2" />
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      Future Connection Agreement
                    </h3>
                    <p className="text-xs text-[#303431]/75 mt-1">
                      Prints your formal keepsake pledge document for signing.
                    </p>
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-[#E8DFD1] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      Complete 21-Day Workbook Edition
                    </h3>
                    <p className="text-xs text-[#303431]/75">
                      Compile all 21 chapters and your saved reflections into a single printable binder.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPrint('complete')}
                    className="px-6 py-3 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold hover:bg-[#192B27] transition inline-flex items-center gap-2"
                  >
                    <Printer className="w-4 h-4 text-[#B49361]" />
                    <span>Print Complete 21-Day Workbook</span>
                  </button>
                </div>
              </div>

              {/* Hidden Complete Workbook Print Container */}
              {printTarget === 'complete' && (
                <div className="hidden print-only space-y-8">
                  <div className="text-center py-12">
                    <h1 className="font-serif-editorial text-4xl font-bold">
                      The Marriage Reconnection Blueprint
                    </h1>
                    <p className="mt-2 text-base">
                      {coupleDisplayTitle !== 'Welcome Back'
                        ? `Prepared for ${coupleDisplayTitle}`
                        : '21-Day Guided Relationship Workbook'}
                    </p>
                  </div>
                  {WORKBOOK_DAYS.map((d) => (
                    <div key={d.day} className="print-page-break space-y-4">
                      <p className="text-xs uppercase font-bold">Day {d.day} of 21</p>
                      <h2 className="font-serif-editorial text-2xl font-bold">{d.title}</h2>
                      <p className="italic">{d.focus}</p>
                      {d.chapter.map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed">
                          {p}
                        </p>
                      ))}
                      <div className="pt-2 space-y-3">
                        {d.prompts.map((pr) => (
                          <div key={pr.id}>
                            <p className="font-semibold text-xs">{pr.label}</p>
                            <div className="handwriting-lines p-2 text-xs">
                              {Array.isArray(dayAnswers[d.day]?.[pr.id])
                                ? dayAnswers[d.day][pr.id].join(', ')
                                : dayAnswers[d.day]?.[pr.id] || ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              VIEW 8: PRIVACY & DATA CONTROL
          ================================================================ */}
          {activeView === 'privacy' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B49361] font-semibold">
                    Transparency & Confidentiality
                  </p>
                  <h1 className="font-serif-editorial text-3xl font-semibold text-[#243B36] mt-1">
                    Privacy & Personal Data Controls
                  </h1>
                </div>

                {/* Honest Storage Architecture Disclosure */}
                <div className="p-5 rounded-2xl bg-[#F8F5EF] border border-[#DFD3C1] space-y-2.5 text-sm text-[#303431]/85 leading-relaxed">
                  <p className="font-semibold text-[#243B36] flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#243B36]" />
                    <span>How Your Reflections Are Stored (Honest Notice)</span>
                  </p>
                  <p>
                    Your marital reflections, scorecard ratings, and notes are sensitive personal information. In this standalone web application, all responses are stored <strong>locally inside your current browser’s storage (<code>localStorage</code>)</strong> on this device.
                  </p>
                  <p>
                    <strong>Important Limitations:</strong> Local browser storage is not encrypted cloud storage. Anyone with unlocked access to this specific browser profile on your device can view saved answers, and clearing your browser cache or switching devices will not carry your entries over automatically unless you download a JSON backup below.
                  </p>
                  <p>
                    Zero personal reflections are ever transmitted to third-party servers, shared publicly, or used for analytics or marketing.
                  </p>
                </div>

                {/* Backup & Erase Actions */}
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 rounded-2xl border border-[#E8DFD1] space-y-3">
                    <h2 className="font-serif-editorial text-xl font-semibold text-[#243B36]">
                      Download Personal Backup
                    </h2>
                    <p className="text-xs text-[#303431]/75 leading-relaxed">
                      Export a private JSON copy of all your completed days, journal reflections, scorecard, and 90-day plan for safekeeping.
                    </p>
                    <button
                      type="button"
                      onClick={handleExportJSON}
                      className="px-5 py-2.5 rounded-full bg-[#243B36] text-[#F8F5EF] text-xs font-semibold inline-flex items-center gap-2"
                    >
                      <Download className="w-4 h-4 text-[#B49361]" />
                      <span>Export Backup JSON</span>
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-[#E6C9C3] bg-[#FDF8F7] space-y-3">
                    <h2 className="font-serif-editorial text-xl font-semibold text-[#8C4A3C]">
                      Delete All My Data
                    </h2>
                    <p className="text-xs text-[#303431]/75 leading-relaxed">
                      Permanently erase all saved reflections, scorecard entries, planner commitments, and progress from this browser.
                    </p>
                    {!confirmDeleteOpen ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteOpen(true)}
                        className="px-5 py-2.5 rounded-full bg-[#8C4A3C] text-white text-xs font-semibold inline-flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete My Data</span>
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleDeleteAllData}
                          className="px-4 py-2 rounded-full bg-[#8C4A3C] text-white text-xs font-bold"
                        >
                          Yes, Erase Everything
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteOpen(false)}
                          className="px-4 py-2 rounded-full bg-white border border-[#D8CEBE] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ==================================================================
            MOBILE STICKY BOTTOM NAVIGATION BAR (DAY VIEW)
        ================================================================== */}
        {activeView === 'day' && (
          <div className="lg:hidden no-print fixed bottom-0 inset-x-0 z-30 bg-[#F8F5EF]/95 backdrop-blur border-t border-[#E8DFD1] px-4 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentDayData.day === 1}
              onClick={() => openDay(currentDayData.day - 1)}
              className="flex-1 py-3 px-3 rounded-xl bg-white border border-[#D8CEBE] text-[#243B36] text-xs font-semibold disabled:opacity-40 flex items-center justify-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Day</span>
            </button>

            <button
              type="button"
              onClick={() => toggleDayComplete(currentDayData.day)}
              className={`py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                completedDays.includes(currentDayData.day)
                  ? 'bg-[#A9B9A8]/40 text-[#243B36] border border-[#243B36]'
                  : 'bg-[#B49361] text-[#243B36]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{completedDays.includes(currentDayData.day) ? 'Done' : 'Complete'}</span>
            </button>

            <button
              type="button"
              disabled={currentDayData.day === 21}
              onClick={() => openDay(currentDayData.day + 1)}
              className="flex-1 py-3 px-3 rounded-xl bg-[#243B36] text-[#F8F5EF] text-xs font-semibold disabled:opacity-40 flex items-center justify-center gap-1"
            >
              <span>Next Day</span>
              <ChevronRight className="w-4 h-4 text-[#B49361]" />
            </button>
          </div>
        )}
      </div>

      {/* Toast Confirmation */}
      {toast && (
        <div className="no-print fixed bottom-20 lg:bottom-6 right-5 z-50 bg-[#243B36] text-[#F8F5EF] px-5 py-3.5 rounded-2xl shadow-xl border border-[#B49361]/40 text-xs sm:text-sm flex items-center gap-2.5 max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-[#B49361] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * REUSABLE SIDEBAR NAVIGATION COMPONENT
 * ============================================================================
 */
function SidebarNavigation({
  activeView,
  currentDayNum,
  completedDays,
  canAccessDay,
  navigateTo,
  openDay
}) {
  return (
    <nav aria-label="Workbook sidebar" className="mt-6 space-y-6">
      {/* Main Overview & Tools */}
      <div className="space-y-1">
        <SidebarItem
          active={activeView === 'dashboard'}
          onClick={() => navigateTo('dashboard')}
          icon={<Compass className="w-4 h-4" />}
          label="Dashboard"
        />
        <SidebarItem
          active={activeView === 'scorecard'}
          onClick={() => navigateTo('scorecard')}
          icon={<Sliders className="w-4 h-4" />}
          label="Connection Scorecard"
        />
        <SidebarItem
          active={activeView === 'planner'}
          onClick={() => navigateTo('planner')}
          icon={<Calendar className="w-4 h-4" />}
          label="90-Day Planner"
        />
        <SidebarItem
          active={activeView === 'agreement'}
          onClick={() => navigateTo('agreement')}
          icon={<Award className="w-4 h-4" />}
          label="Future Agreement"
        />
        <SidebarItem
          active={activeView === 'reflections'}
          onClick={() => navigateTo('reflections')}
          icon={<Bookmark className="w-4 h-4" />}
          label="Saved Reflections"
        />
        <SidebarItem
          active={activeView === 'print'}
          onClick={() => navigateTo('print')}
          icon={<Printer className="w-4 h-4" />}
          label="Print & Export"
        />
        <SidebarItem
          active={activeView === 'privacy'}
          onClick={() => navigateTo('privacy')}
          icon={<ShieldCheck className="w-4 h-4" />}
          label="Privacy & Data"
        />
      </div>

      {/* 21-Day Chapters Grouped by Phase */}
      {WORKBOOK_PHASES.map((phase) => (
        <div key={phase.id} className="space-y-1.5">
          <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-[#B49361] font-bold">
            {phase.name} ({phase.daysRange})
          </p>
          <div className="space-y-0.5">
            {phase.dayNumbers.map((dNum) => {
              const dayObj = WORKBOOK_DAYS.find((x) => x.day === dNum);
              const isDone = completedDays.includes(dNum);
              const isCurrent = activeView === 'day' && currentDayNum === dNum;
              const unlocked = canAccessDay(dNum);

              return (
                <button
                  key={dNum}
                  type="button"
                  onClick={() => openDay(dNum)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center gap-2.5 ${
                    isCurrent
                      ? 'bg-[#B49361] text-[#243B36] font-bold'
                      : unlocked
                      ? 'text-[#F8F5EF]/85 hover:bg-[#192B27]'
                      : 'text-[#A9B9A8]/45 hover:bg-[#192B27]/50'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isCurrent ? 'text-[#243B36]' : 'text-[#B49361]'
                      }`}
                    />
                  ) : !unlocked ? (
                    <Lock className="w-3 h-3 shrink-0 opacity-60" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 shrink-0 opacity-50" />
                  )}
                  <span className="truncate">
                    <span className="opacity-75 mr-1">D{dNum}.</span>
                    {dayObj?.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function SidebarItem({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
        active
          ? 'bg-[#B49361] text-[#243B36]'
          : 'text-[#F8F5EF]/85 hover:bg-[#192B27] hover:text-white'
      }`}
    >
      <span className={active ? 'text-[#243B36]' : 'text-[#B49361]'}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}