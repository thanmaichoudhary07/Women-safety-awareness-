import {
  SafetyTip,
  Helpline,
  LegalRight,
  SelfDefenseTechnique,
  MythFact,
  StatisticItem,
  ResourceItem,
  FAQItem
} from './types';

export const safetyTipsData: SafetyTip[] = [
  {
    id: 'personal',
    title: 'Personal Safety',
    description: 'Practical daily practices to keep yourself secure in various environments.',
    tips: [
      'Stay alert and aware of your surroundings at all times. Avoid distraction by phones or headphones, especially in secluded or unfamiliar areas.',
      'Trust your instincts. If a situation or person feels unsafe or uncomfortable, remove yourself immediately without worrying about being polite.',
      'Keep your hands free when walking (avoid carrying too many items) so you can react quickly if needed.',
      'Walk with confidence. Keep your head up, maintain a steady pace, and make brief eye contact with people to show you are aware of them.',
      'Carry a personal safety alarm, whistle, or pepper spray (where legally permitted) in an easily accessible pocket—not buried in your bag.'
    ]
  },
  {
    id: 'travel',
    title: 'Travel & Commute Safety',
    description: 'Staying safe while navigating public transit, rideshares, and driving.',
    tips: [
      'When using rideshares, always verify the license plate, car make/model, and the driver’s photo. Confirm "Who are you picking up?" before entering.',
      'Share your real-time rideshare or transit trip status with a trusted friend or family member using built-in app features.',
      'On public transit, sit near the driver, conductor, or in populated carriages, especially during late-night hours.',
      'If driving, keep your doors locked at all times. Park in well-lit areas near security cameras or main entrances if possible.',
      'Have your keys ready in your hand before reaching your car or front door so you do not stand searching in the dark.'
    ]
  },
  {
    id: 'online',
    title: 'Online Safety & Cybersecurity',
    description: 'Protecting your digital footprint, personal data, and privacy online.',
    tips: [
      'Enable Multi-Factor Authentication (MFA) on all active email, social media, and financial accounts.',
      'Avoid sharing real-time location details (like "checking in" to a cafe or posting photos of your exact current location) on public social feeds.',
      'Regularly audit your privacy settings on social media to control who can see your personal posts, friend list, and contact details.',
      'Be cautious of phishing attempts and avoid clicking links from unknown numbers or emails demanding immediate action.',
      'Store private files, documents, and photos in secure, encrypted cloud vaults rather than directly on local device drives.'
    ]
  },
  {
    id: 'workplace',
    title: 'Workplace & Campus Safety',
    description: 'Creating a secure professional and academic environment for yourself.',
    tips: [
      'Familiarize yourself with your organization or university’s Title IX, HR policies, and dedicated anti-harassment reporting channels.',
      'Identify safety escorts or campus security services offered for late hours, and save their direct telephone numbers in your contacts.',
      'Keep your workplace space organized and locate multiple exit routes in your building in case of emergencies.',
      'Document any inappropriate behavior, messages, or comments immediately with timestamps, screenshots, and exact details.',
      'Build a network of trusted colleagues or peers who can walk with you or check in on you during late-night shifts.'
    ]
  },
  {
    id: 'emergency',
    title: 'Emergency Preparedness',
    description: 'Being prepared for critical situations with pre-planned strategies.',
    tips: [
      'Set up medical ID and Emergency SOS short-key shortcuts on your smartphone (e.g., clicking power button 5 times to call services).',
      'Designate a "safe word" or phrase with trusted family members that secretly communicates you need immediate assistance without alerting others.',
      'Maintain an emergency kit at home and keep your phone’s backup power banks charged and ready.',
      'Learn basic physical escape methods to break holds, and memorize at least two primary emergency contact phone numbers.',
      'Know the locations of local hospitals, police stations, and 24-hour safe spaces in your neighborhood.'
    ]
  }
];

export const helplinesData: Helpline[] = [
  {
    id: 'us-domestic',
    name: 'National Domestic Violence Hotline',
    number: '1-800-799-7233',
    description: '24/7 free, confidential support for anyone experiencing domestic violence or seeking resources.',
    category: 'national',
    country: 'United States'
  },
  {
    id: 'us-assault',
    name: 'RAINN (Sexual Assault Hotline)',
    number: '1-800-656-4673',
    description: 'The nation’s largest anti-sexual violence organization. Confidential support and guidance.',
    category: 'national',
    country: 'United States'
  },
  {
    id: 'in-national',
    name: 'Women Helpline (National)',
    number: '1091',
    description: '24/7 emergency toll-free service for women in distress or facing harassment across India.',
    category: 'national',
    country: 'India'
  },
  {
    id: 'in-domestic',
    name: 'Domestic Abuse Helpline (India)',
    number: '181',
    description: 'National helpline for women facing domestic violence, abuse, or psychological distress.',
    category: 'national',
    country: 'India'
  },
  {
    id: 'uk-national',
    name: 'National Domestic Abuse Helpline',
    number: '0808 2000 247',
    description: 'Free, confidential helpline run by Refuge for women experiencing domestic abuse in the UK.',
    category: 'national',
    country: 'United Kingdom'
  },
  {
    id: 'cyber-report',
    name: 'Cyber Crime Reporting Portal',
    number: '1930',
    description: 'Immediate reporting of online financial fraud, cyberstalking, harassment, and digital abuse.',
    category: 'cyber',
    country: 'Global / Multi-National'
  },
  {
    id: 'mental-crisis',
    name: 'Crisis Text Line',
    number: 'Text HOME to 741741',
    description: 'Free, 24/7 text-based crisis intervention service for immediate psychological support.',
    category: 'mental',
    country: 'International'
  }
];

export const legalRightsData: LegalRight[] = [
  {
    id: 'harassment',
    title: 'Protection Against Sexual Harassment',
    actName: 'Workplace & Education Laws (e.g., Title IX, POSH Act)',
    description: 'Laws that mandate employers and educational institutions to provide a safe environment, free from sexual advances, hostile behaviors, and quid pro quo harassment.',
    keyPoints: [
      'Employers must establish an internal complaints committee to address sexual harassment issues.',
      'Victims have the right to file formal written complaints and expect confidential, timely, and unbiased investigations.',
      'Retaliation against individuals reporting harassment is strictly illegal and subject to heavy penalities.'
    ]
  },
  {
    id: 'domestic',
    title: 'Protection from Domestic Violence',
    actName: 'Domestic Abuse Protective Orders & Restraining Laws',
    description: 'Legal mechanisms designed to shield individuals from physical, emotional, sexual, and financial abuse committed by spouses, partners, or live-in family members.',
    keyPoints: [
      'Right to obtain immediate emergency protection orders (restraining orders) directing the abuser to stay away.',
      'Right to safe shelter, financial maintenance, and medical aid provided or assisted by state agencies.',
      'Right to reside in the shared household regardless of legal ownership status.'
    ]
  },
  {
    id: 'stalking',
    title: 'Anti-Stalking & Cyberstalking Protections',
    actName: 'Privacy and Anti-Harassment Penal Codes',
    description: 'Protective laws making it a criminal offense to repeatedly follow, monitor, harass, or make threats that cause reasonable fear for safety, whether offline or online.',
    keyPoints: [
      'Includes physical trailing, unwanted package deliveries, constant phone calls, and tracking of locations.',
      'Encompasses online tracking, monitoring social accounts, and spamming messages.',
      'Violations can carry severe prison sentences and permanent restrictive court orders.'
    ]
  },
  {
    id: 'cybercrime',
    title: 'Cyber Crimes & Digital Rights',
    actName: 'Information Technology and Privacy Acts',
    description: 'Specific cyber laws protecting women against digital defamation, non-consensual sharing of intimate images (image-based abuse), identity theft, and online impersonation.',
    keyPoints: [
      'Non-consensual sharing or publishing of private pictures/videos is a heavily prosecuted criminal offense.',
      'Right to demand search engines and social platforms immediately remove defamatory or explicit materials under "Right to be Forgotten" mandates.',
      'Anonymity of the victim is protected during cybercrime proceedings.'
    ]
  }
];

export const selfDefenseData: SelfDefenseTechnique[] = [
  {
    id: 'stance',
    title: 'De-escalation & Defensive Stance',
    description: 'Setting clear boundaries and adopting a physical posture that projects confidence and ready defense.',
    steps: [
      'Keep feet shoulder-width apart, with one foot slightly back to build a solid, balanced foundation.',
      'Raise your hands in front of your chest, palms facing outward. This is a non-threatening, defensive shield that allows you to block attacks.',
      'Use a strong, authoritative, and loud voice. Command "STOP!" or "BACK OFF!"—this draws public attention and can deter attackers.'
    ],
    visualTip: 'A balanced stance prevents being easily pushed over and prepares your hands for immediate blocking.'
  },
  {
    id: 'vulnerable-targets',
    title: 'Targeting Vulnerable Areas',
    description: 'In an unavoidable physical threat, direct energy to high-impact vulnerable points of an attacker.',
    steps: [
      'Eyes: A swift strike or push toward the eyes can temporarily blind an attacker, providing vital escape seconds.',
      'Nose: An upward open-palm strike to the base of the nose is highly painful and causes disorientation.',
      'Groin: A swift kick or knee strike is highly effective at disabling an attacker of any size.'
    ],
    visualTip: 'Focus on speed and escape. Your goal is to disable the threat long enough to run to safety.'
  },
  {
    id: 'wrist-escape',
    title: 'Wrist Grab Escape',
    description: 'Leveraging physics and the weakest point of the attacker\'s hand—the thumb gap.',
    steps: [
      'Do not pull straight backward. This works against the strength of their entire hand grip.',
      'Rotate your wrist so your arm aligns with the gap between the attacker’s thumb and fingers.',
      'Pull or jerk your arm sharply toward that gap while stepping back to break the grip instantly.'
    ],
    visualTip: 'Always pull toward the thumb gap; it is the structurally weakest point of any grip.'
  },
  {
    id: 'situational',
    title: 'The Voice and Boundary Scan',
    description: 'Using situational awareness to scan for exits and voice control to de-escalate situations.',
    steps: [
      'Maintain an "A-Type" boundary. Do not let strangers enter your personal space buffer (approximately 4-5 feet).',
      'Scan your surroundings for public exits, light sources, groups of people, or safety call boxes.',
      'If followed, cross the street, enter a public establishment (like a grocery store or restaurant), and state loudly to staff that you need help.'
    ],
    visualTip: 'Mental preparedness and rapid evaluation of your surroundings are your primary line of defense.'
  }
];

export const mythFactsData: MythFact[] = [
  {
    id: 'myth1',
    myth: 'Women are only at risk of assault from strangers in dark, isolated locations.',
    fact: 'Statistics consistently show that the majority of physical and sexual assaults are committed by individuals known to the victim.',
    explanation: 'While street safety is incredibly important, raising awareness about safety in familiar personal, academic, and workplace circles is equally crucial.'
  },
  {
    id: 'myth2',
    myth: 'Wearing conservative clothing protects women from harassment and violence.',
    fact: 'Harassment and assault are actions driven by power, control, and intent of the perpetrator, unrelated to what a victim wears.',
    explanation: 'Studies across various global cultures prove that clothing style has no correlation with assault rates. Blaming clothing shifts responsibility away from perpetrators.'
  },
  {
    id: 'myth3',
    myth: 'Calling the police is always the only and best immediate response to a safety threat.',
    fact: 'While law enforcement is critical, immediate de-escalation, self-defense tactics, personal safety alarms, and seeking safety in public crowds are often faster life-saving measures.',
    explanation: 'Knowing how to secure your immediate surroundings and escape a physical hold gives you the necessary time to contact authorities safely.'
  },
  {
    id: 'myth4',
    myth: 'Online safety is just about passwords; online harassment does not pose physical risks.',
    fact: 'Digital harassment, cyberstalking, and doxxing frequently escalate into physical safety threats.',
    explanation: 'Keeping private information, home locations, and schedules secure online is a vital pillar of comprehensive physical safety.'
  }
];

export const statisticsData: StatisticItem[] = [
  {
    id: 'stat-harassment',
    label: 'Experience Harassment',
    value: 81,
    suffix: '%',
    citation: 'NPR / Stop Street Harassment Survey',
    description: 'Percentage of women who report experiencing some form of sexual harassment in public spaces during their lifetime.'
  },
  {
    id: 'stat-online',
    label: 'Online Abuse Survivors',
    value: 52,
    suffix: '%',
    citation: 'World Wide Web Foundation',
    description: 'Percentage of young women and girls who have experienced online abuse, including cyberstalking or non-consensual image sharing.'
  },
  {
    id: 'stat-awareness',
    label: 'Safety Education Impact',
    value: 94,
    suffix: '%',
    citation: 'Global Empowerment Initiative Study',
    description: 'Percentage of women who reported feeling significantly more confident and secure after taking situational awareness or self-defense classes.'
  },
  {
    id: 'stat-reporting',
    label: 'Unreported Incidents',
    value: 70,
    suffix: '%',
    citation: 'United Nations Women Data',
    description: 'Estimated proportion of harassment and abuse incidents that go unreported to official authorities due to social stigma or fear.'
  }
];

export const resourcesData: ResourceItem[] = [
  {
    id: 'res-app1',
    title: 'Noonlight',
    type: 'app',
    authorOrProvider: 'Noonlight Inc.',
    link: 'https://www.noonlight.com/',
    description: 'A personal safety app that connects to emergency dispatchers with a silent trigger, sharing live GPS coordinates.'
  },
  {
    id: 'res-app2',
    title: 'bSafe',
    type: 'app',
    authorOrProvider: 'Mobile Technologies AS',
    link: 'https://getbsafe.com/',
    description: 'Features voice-activated SOS triggers, live tracking, sound/video recording, and simulated fake incoming calls.'
  },
  {
    id: 'res-org1',
    title: 'RAINN (Rape, Abuse & Incest National Network)',
    type: 'organization',
    authorOrProvider: 'RAINN',
    link: 'https://www.rainn.org/',
    description: 'The largest anti-sexual violence organization in the US, offering support, education, and advocacy services.'
  },
  {
    id: 'res-org2',
    title: 'UN Women',
    type: 'organization',
    authorOrProvider: 'United Nations',
    link: 'https://www.unwomen.org/en/what-we-do/ending-violence-against-women',
    description: 'Global champions for gender equality, providing detailed data, educational reports, and safety initiatives.'
  },
  {
    id: 'res-book1',
    title: 'The Gift of Fear',
    type: 'book',
    authorOrProvider: 'Gavin de Becker',
    link: 'https://www.gavindebecker.com/books',
    description: 'A landmark book explaining how to read subtle intuition cues to predict, avoid, and protect against violent situations.'
  },
  {
    id: 'res-video1',
    title: 'Self-Defense Basics for Women',
    type: 'video',
    authorOrProvider: 'Krav Maga Worldwide',
    link: 'https://www.youtube.com/results?search_query=women+self+defense+basics+krav+maga',
    description: 'Free instructional videos introducing the fundamentals of situational awareness, blocks, and basic strike positions.'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What should I do immediately if I feel I am being followed?',
    answer: 'Stay in well-lit, populated areas. Do not go home, as this reveals your address. Cross the street, change your pace, and head directly toward a public place like a busy store, restaurant, or hotel lobby. Call an emergency line or a trusted friend immediately, keeping your phone visible to signal that you are connected to someone. If safe, turn around and project authority by making firm eye contact.'
  },
  {
    id: 'faq2',
    question: 'How do I set up my phone for emergency SOS shortcuts?',
    answer: 'On iOS, go to Settings > Emergency SOS. You can enable "Call with 5 Presses" or "Call with Hold and Release". On Android, search for "Safety & Emergency" or "Emergency SOS" in your Settings menu. This allows you to press your power button rapidly (usually 5 times) to sound an alarm, share your live GPS location, and dial emergency services silently.'
  },
  {
    id: 'faq3',
    question: 'What is the most effective self-defense tool that is legal to carry?',
    answer: 'Personal safety alarms (which emit a high-pitched 130dB siren and strobe light) are universally legal, highly effective at attracting public help, and cannot be turned against you. Whistles are also very effective. Pepper spray or gel is highly effective but has legal restrictions in some states, cities, or countries. Always research local regulations before purchasing.'
  },
  {
    id: 'faq4',
    question: 'How can I support a friend who has experienced harassment or abuse?',
    answer: 'Listen without judgment or questioning their actions. Believe their story fully. Reassure them that it was not their fault. Ask how you can support them (e.g., helping them find resources, accompanying them to a reporting office, or just being there). Avoid making decisions on their behalf; instead, empower them to choose their own next steps and offer to help them look up legal and psychological resources.'
  },
  {
    id: 'faq5',
    question: 'Are employers legally required to address workplace harassment?',
    answer: 'Yes. In most jurisdictions (such as under EEOC laws in the US or POSH guidelines in India), employers are legally obligated to provide a safe working environment, have clear anti-harassment policies, investigate reported incidents promptly and confidentially, and prevent retaliation against whistleblowers.'
  }
];
