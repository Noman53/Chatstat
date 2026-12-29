// Legal documents as structured data (rendered by
// components/LegalPage.tsx + components/RichText.tsx).
import type { Block } from "../components/RichText";

export interface LegalPageData {
  slug: string;
  title: string;
  heading: string;
  meta: string[];
  sections: { variant: string; blocks: Block[] }[];
}

export const LEGAL_PAGES: LegalPageData[] = [
 {
  "slug": "privacy-policy",
  "title": "Privacy Policy | Chatstat",
  "heading": "Privacy Policy",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section",
    "blocks": [
     {
      "p": [
       "Chatstat Pty Ltd is the data controller for the personal information described in this policy. Where a school, university, or workplace customer engages Chatstat to monitor content on its behalf, that customer is the controller of the monitored data and Chatstat processes it under their instructions and our Data Processing Addendum."
      ]
     },
     {
      "h2": [
       "Summary of key points"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          "We analyze publicly available social media content and, where an organization enables it, content in workplace communication channels that the employer controls. We never access private messages, and we never install software on a monitored person's device."
         ]
        },
        {
         "inline": [
          "We do not sell personal information. We do not share personal information with advertisers or advertising networks, and we do not use it for targeted advertising."
         ]
        },
        {
         "inline": [
          "We deliberately collect the minimum needed. For monitored young people we collect month and year of birth only, never the exact date."
         ]
        },
        {
         "inline": [
          "Raw content belonging to anyone under 18 is never made available to any third-party AI agent, under any configuration. This rule is enforced in our database security layer, not just in policy."
         ]
        },
        {
         "inline": [
          "Automated analysis supports human judgment. Chatstat does not make solely automated decisions that produce legal or similarly significant effects about any person, and it does not diagnose anyone."
         ]
        },
        {
         "inline": [
          "Questions or requests: ",
          {
           "a": {
            "href": "mailto:privacy@chatstat.com",
            "children": [
             "privacy@chatstat.com"
            ]
           }
          }
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "h2": [
       "Who this policy covers"
      ]
     },
     {
      "p": [
       "This policy applies to visitors to our websites, account holders (parents, guardians, and organization administrators), and people whose publicly available content or organization-authorized channel content is monitored through Chatstat (\"monitored subjects\")."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-mid",
    "blocks": [
     {
      "h2": [
       "What we collect"
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Account information."
        ]
       },
       " Name, email address, phone number, time zone, language preference, login credentials, and, where you use social sign-in (Google or Facebook), the profile details those services share with us."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Billing information."
        ]
       },
       " Subscription and transaction records. Card details are collected and stored by our payment processor, Paddle, not on Chatstat systems. Where you subscribe through the Apple App Store or Google Play, billing is handled by Apple or Google under their terms."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Monitored subject information."
        ]
       },
       " The public social media handles you register, a first name or nickname you choose, an age range, and month and year of birth only. We do not collect exact dates of birth by design."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Monitored content."
        ]
       },
       " Publicly available posts, comments, captions, and profile changes from registered public accounts; and, for workplace customers, content from communication channels (such as Teams, Slack, and email) that the employer has authorized and configured. We do not access private messages, private accounts, or encrypted chats."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "AI Guide inputs."
        ]
       },
       " Questions and information you choose to enter into the AI Guide."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Technical information."
        ]
       },
       " Device, browser, IP address, and usage data collected through cookies and similar technologies, described in our ",
       {
        "a": {
         "href": "#/cookie-policy",
         "children": [
          "Cookie Policy"
         ]
        }
       },
       "."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Support communications."
        ]
       },
       " Messages you send us through forms, email, or in-product support."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "What we do not collect or do."
        ]
       },
       " We do not collect exact dates of birth of monitored subjects. We do not access private messages. We do not install monitoring software on anyone's device. We do not sell personal information, and we do not disclose it to advertising networks or data brokers."
      ]
     },
     {
      "h2": [
       "Children and monitored young people"
      ]
     },
     {
      "p": [
       "Chatstat accounts are held by adults. Monitoring of a person under 18 is established and controlled by their parent or legal guardian, or by a school under a contract that requires appropriate authorization."
      ]
     },
     {
      "p": [
       "When a monitored young person approaches adulthood, monitoring ends automatically from the start of the calendar month in which they turn 18 and their profile is closed. Any future monitoring of that person could only occur with their own consent as an adult."
      ]
     },
     {
      "p": [
       "From 18, the person's own privacy rights, including access and erasure rights, are exercisable by them directly. Flagged incident records created before they turned 18 remain subject to the retention period described below."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-mid",
    "blocks": [
     {
      "h2": [
       "How we use personal information"
      ]
     },
     {
      "p": [
       "We use personal information to provide and operate the service, including analyzing registered public content and authorized channels for safety and wellbeing risk signals; to generate alerts, dashboards, reports, and AI Guide responses; to administer accounts, subscriptions, and support; to secure the service, prevent abuse, and maintain audit records; to improve our detection models using de-identified and aggregated data; and to meet our legal obligations."
      ]
     },
     {
      "p": [
       "Legal bases where the GDPR or UK GDPR applies include performance of a contract, our legitimate interests in providing a safety service and securing it, consent where we ask for it, and compliance with legal obligations. In Australia we handle personal information in accordance with the Australian Privacy Principles under the Privacy Act 1988 (Cth)."
      ]
     },
     {
      "h2": [
       "Automated analysis and AI"
      ]
     },
     {
      "p": [
       "Chatstat uses machine learning and large language models to classify content into risk categories, detect pattern shifts, and generate plain-language explanations and engagement guidance. This output is decision-support information for a responsible human. It is not a diagnosis, a finding of fact, or a decision with legal effect. Our ",
       {
        "a": {
         "href": "#/ai-disclaimer",
         "children": [
          "AI and Notification Disclaimer"
         ]
        }
       },
       " explains the capabilities and limits of these systems and forms part of how the service must be understood and used."
      ]
     },
     {
      "h2": [
       "AI integrations and the Chatstat MCP"
      ]
     },
     {
      "p": [
       "Enterprise customers can connect Chatstat to their own AI tools through our API and MCP server. Data leaving Chatstat through these integrations is controlled by a three-tier model:"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          {
           "strong": [
            "Tier 1 (default)."
           ]
          },
          " Structured metadata only: alert identifier, timestamp, risk category, severity band, affected user role, recommended action category, and source platform name. No names, handles, content, quotes, or identifiers."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Tier 2 (opt-in, administrator-gated)."
           ]
          },
          " Tier 1 plus short excerpts of up to 280 characters with personal identifiers redacted server-side before release. Never available for subjects under 18."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Tier 3 (enterprise-only, double-gated)."
           ]
          },
          " Raw flagged content, available only under an enterprise plan with a signed Tier 3 addendum, a verified adult subject, customer-scoped authentication, and a data protection impact assessment on file."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "p": [
       "Raw content of any person under 18 is never exposable to a third-party AI agent under any circumstance, regardless of customer configuration or plan. This restriction is enforced at the database security layer. All integration access is authenticated per customer, logged for 12 months, and covered by contractual commitments that our AI providers do not train their models on Chatstat data."
      ]
     },
     {
      "h2": [
       "Who we disclose personal information to"
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Your organization."
        ]
       },
       " If your monitoring is provided through a school or employer, designated staff at that organization see alerts and reports according to their role and the customer's configuration."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Service providers."
        ]
       },
       " We use a small set of vetted sub-processors for hosting, database, AI processing, analytics, support, and payments. The current list, including locations and safeguards, is published on our ",
       {
        "a": {
         "href": "#/sub-processors",
         "children": [
          "Sub-processor List"
         ]
        }
       },
       " page, together with links to each provider's privacy policy."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Customer-directed recipients."
        ]
       },
       " Where an enterprise customer connects their own AI tools through our API or MCP, the AI provider they choose receives data on that customer's instruction, subject to the tier model above."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Legal requirements."
        ]
       },
       " We may disclose personal information where required by law, regulation, court order, or to protect the safety of any person, and only to the extent required."
      ]
     },
     {
      "p": [
       "We do not disclose personal information to advertisers, advertising networks, or data brokers, and we do not sell it."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-mid",
    "blocks": [
     {
      "h2": [
       "International transfers"
      ]
     },
     {
      "p": [
       "Chatstat operates from Australia and serves customers in Australia and North America. Our primary application infrastructure and database are hosted in Australia (Sydney). Content is transmitted to the United States for AI analysis through Microsoft's Azure OpenAI Service, video content is analyzed through Google's Gemini API on Google's global infrastructure, and some providers on our Sub-processor List operate globally. Where personal information is transferred across borders, we rely on appropriate safeguards, including Standard Contractual Clauses for transfers from the EU and the UK International Data Transfer Addendum for transfers from the United Kingdom, and we take reasonable steps consistent with APP 8. Customers who require regional processing can discuss configuration options with us."
      ]
     },
     {
      "h2": [
       "How long we keep personal information"
      ]
     },
     {
      "table": {
       "head": [
        [
         "Category"
        ],
        [
         "Retention"
        ]
       ],
       "rows": [
        [
         [
          "Account profile and billing records"
         ],
         [
          "Duration of the account plus 7 years"
         ]
        ],
        [
         [
          "Flagged incident records (all customer types)"
         ],
         [
          "7 years from alert creation"
         ]
        ],
        [
         [
          "Unflagged monitored content, individual accounts"
         ],
         [
          "90 days rolling"
         ]
        ],
        [
         [
          "Unflagged school-page content"
         ],
         [
          "90 days by default, configurable up to 365 days by contracted school instruction"
         ]
        ],
        [
         [
          "Unflagged workplace channel content"
         ],
         [
          "90 days rolling"
         ]
        ],
        [
         [
          "AI Guide conversation logs"
         ],
         [
          "30 days from conversation creation"
         ]
        ],
        [
         [
          "AI Guide saved notes"
         ],
         [
          "Until you delete them"
         ]
        ],
        [
         [
          "AI Guide pinned conversations"
         ],
         [
          "30 days per pin, up to 5 active pins"
         ]
        ],
        [
         [
          "Audit and security logs, including integration access logs"
         ],
         [
          "12 months"
         ]
        ],
        [
         [
          "Backups"
         ],
         [
          "35 days rolling"
         ]
        ],
        [
         [
          "De-identified, aggregated data"
         ],
         [
          "Retained without time limit"
         ]
        ]
       ]
      }
     },
     {
      "p": [
       "Flagged incident records are self-contained snapshots created at the time of an alert so that the underlying raw content does not need to be retained. When source content is deleted at the end of its retention period, derivative records refer to it descriptively rather than reproducing it."
      ]
     },
     {
      "h2": [
       "How we protect personal information"
      ]
     },
     {
      "p": [
       "Personal information is encrypted in transit and at rest. Access is role-based and least-privilege. Row-level security rules in our database enforce customer separation and the under-18 protections described above in code. We maintain audit logging, tested backups, and deletion propagation across systems. Chatstat is implementing an ISO/IEC 27001 information security management system, with certification through an accredited body in progress. No system is completely secure, and we cannot guarantee absolute security, but we design for it and we do not make claims we have not implemented."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "h2": [
       "Your rights"
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Australia."
        ]
       },
       " You may request access to and correction of your personal information, and complain to us and then to the Office of the Australian Information Commissioner (",
       {
        "a": {
         "href": "https://www.oaic.gov.au",
         "children": [
          "oaic.gov.au"
         ]
        }
       },
       ") if you are unsatisfied with our response."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "EU and UK."
        ]
       },
       " Where the GDPR or UK GDPR applies, you have rights of access, rectification, erasure, restriction, portability, and objection, and the right to lodge a complaint with your supervisory authority."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "United States."
        ]
       },
       " Residents of California and other states with comprehensive privacy laws have rights to know, access, correct, and delete personal information, and to opt out of sale or sharing. Chatstat does not sell or share personal information for cross-context behavioral advertising, so there is nothing to opt out of, but you may still exercise your other rights."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Monitored subjects."
        ]
       },
       " A monitored subject, or their guardian while they are under 18, may contact us about the data we hold. From 18, these rights are exercisable by the individual directly."
      ]
     },
     {
      "p": [
       "To exercise any right, email ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       ". We verify requests before acting on them and respond within the timeframe required by applicable law."
      ]
     },
     {
      "h2": [
       "Data protection officer and representatives"
      ]
     },
     {
      "p": [
       "Our appointed Data Protection Officer is Nicola Cook of DPO Solutions for Schools, reachable via ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       ". UK and EU privacy inquiries are handled directly by Chatstat at ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       "."
      ]
     },
     {
      "h2": [
       "Cookies"
      ]
     },
     {
      "p": [
       "Our use of cookies and similar technologies, including analytics and session tools, is described in our ",
       {
        "a": {
         "href": "#/cookie-policy",
         "children": [
          "Cookie Policy"
         ]
        }
       },
       "."
      ]
     },
     {
      "h2": [
       "Changes to this policy"
      ]
     },
     {
      "p": [
       "We update this policy when our practices change. Material changes are notified through the service or by email, and the date at the top reflects the current version. We do not publish commitments before the systems behind them exist."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Chatstat Pty Ltd, 16 Nexus Way, Southport QLD 4215, Australia"
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "cookie-policy",
  "title": "Cookie Policy | Chatstat",
  "heading": "Our Cookie Policy",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "p": [
       "This policy explains the cookies and similar technologies used on chatstat.com, the Chatstat parent app (family.chatstat.com), and our dashboards, what they do, and the choices you have. It should be read together with our ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       "."
      ]
     },
     {
      "h2": [
       "What cookies are"
      ]
     },
     {
      "p": [
       "Cookies are small text files placed on your device by a website or application. Similar technologies include local storage, pixels, and software development kits that perform comparable functions. We use them to keep you signed in, keep the Service secure, understand how the Service is used, and improve it."
      ]
     },
     {
      "h2": [
       "Consent"
      ]
     },
     {
      "p": [
       "Where the law requires consent, non-essential cookies are set only after you accept them through our cookie banner, and you can change your choice at any time through the banner's settings link."
      ]
     },
     {
      "h2": [
       "The cookies we use"
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Essential."
        ]
       },
       " Required for the Service to function: authentication and session cookies, security tokens, and load balancing. These cannot be switched off. Set by Chatstat and our hosting providers (Webflow on the marketing site; our application infrastructure on app surfaces). Google reCAPTCHA Enterprise protects sign-in and forms from automated abuse and may set cookies for that purpose. Duration: session to 12 months."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Analytics."
        ]
       },
       " Help us understand usage so we can improve the Service:"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          "Google Tag Manager and Google Analytics 4: page and event analytics across our websites. Data may be processed in the United States."
         ]
        },
        {
         "inline": [
          "Microsoft Clarity: session analytics and heatmaps on the marketing homepage and the family dashboard. On authenticated surfaces Clarity runs with strict masking, so text content such as alert details, names, and handles is not captured in session replays."
         ]
        },
        {
         "inline": [
          "HubSpot: measures interactions with our website and forms and connects them to our customer support and communication records, including data from authenticated product surfaces as described in our ",
          {
           "a": {
            "href": "#/sub-processors",
            "children": [
             "Sub-processor List"
            ]
           }
          },
          "."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "p": [
       "Typical duration: 1 day to 24 months depending on the cookie. The complete and automatically updated list of cookies in use on this site, including names, providers, and durations, is published in the table below."
      ]
     },
     {
      "div": {
       "className": "box-border",
       "blocks": []
      }
     },
     {
      "p": [
       {
        "strong": [
         "Functional."
        ]
       },
       " Remember your preferences, such as language and dismissed notices. Duration: up to 12 months."
      ]
     },
     {
      "p": [
       "We do not use advertising cookies, and we do not permit third parties to set cookies on our surfaces for advertising or cross-site tracking."
      ]
     },
     {
      "h2": [
       "How to control cookies"
      ]
     },
     {
      "p": [
       "You can accept or decline non-essential cookies through our banner, change your choice at any time through its settings, and delete or block cookies in your browser settings. Blocking essential cookies will prevent parts of the Service, including sign-in, from working. Analytics providers also offer their own opt-outs, including the Google Analytics browser opt-out."
      ]
     },
     {
      "h2": [
       "Changes"
      ]
     },
     {
      "p": [
       "We update this page when the cookies we use change, and the date above reflects the current version."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "terms-of-service",
  "title": "Terms of Service | Chatstat",
  "heading": "Terms of Service",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section",
    "blocks": [
     {
      "p": [
       "These terms govern your use of Chatstat's websites, applications, dashboards, notifications, AI Guide, and related services (the \"Service\"). By creating an account or using the Service you agree to these terms, our ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       ", our ",
       {
        "a": {
         "href": "#/acceptable-use",
         "children": [
          "Acceptable Use Policy"
         ]
        }
       },
       ", and our ",
       {
        "a": {
         "href": "#/ai-disclaimer",
         "children": [
          "AI and Notification Disclaimer"
         ]
        }
       },
       ", which together form the agreement between you and Chatstat."
      ]
     },
     {
      "p": [
       "If you use the Service through a school, university, workplace, or government customer, the written agreement between Chatstat and that customer prevails over these terms to the extent of any inconsistency."
      ]
     },
     {
      "h2": [
       "1. Eligibility and accounts"
      ]
     },
     {
      "p": [
       "You must be at least 18 years old to create a Chatstat account. You are responsible for keeping your login credentials secure and for activity under your account. Provide accurate information and keep it current."
      ]
     },
     {
      "h2": [
       "2. What the Service is"
      ]
     },
     {
      "p": [
       "Chatstat analyzes publicly available social media content and, for organizational customers, employer-authorized communication channels, to surface possible safety and wellbeing risks and to support timely human action. The Service provides decision-support information. It is not a clinical, medical, legal, or emergency service, it does not diagnose any person, and it is not a guarantee that risks will be detected. The ",
       {
        "a": {
         "href": "#/ai-disclaimer",
         "children": [
          "AI and Notification Disclaimer"
         ]
        }
       },
       " describes these limits in detail and forms part of these terms."
      ]
     },
     {
      "h2": [
       "3. Your authority to monitor"
      ]
     },
     {
      "p": [
       "You may only register a person for monitoring where you have lawful authority to do so:"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          "as the parent or legal guardian of a person under 18 in your care;"
         ]
        },
        {
         "inline": [
          "as an adult registering your own accounts; or"
         ]
        },
        {
         "inline": [
          "as an authorized representative of an organization acting under its agreement with Chatstat and applicable law."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "p": [
       "You warrant that this authority exists for every subject you register and that you will remove a subject when your authority ends. Monitoring of a young person under guardian authority ends automatically from the start of the calendar month in which they turn 18, and their profile is closed. Any future monitoring of that person could only occur with their own consent as an adult. Using the Service to monitor an adult without lawful authority, including a former partner, is prohibited and grounds for immediate termination."
      ]
     },
     {
      "h2": [
       "4. Organizational customers"
      ]
     },
     {
      "p": [
       "Where the Service is provided to a school, university, workplace, or government body, the customer is responsible for its own legal obligations to the people it monitors, including any required notices to students, families, or workers under applicable law, and for configuring the Service accordingly. A Data Processing Addendum is available for customers that require one. Enterprise API and MCP access is subject to the tier controls described in our ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       " and to the ",
       {
        "a": {
         "href": "#/acceptable-use",
         "children": [
          "Acceptable Use Policy"
         ]
        }
       },
       "."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-mid",
    "blocks": [
     {
      "h2": [
       "5. Subscriptions, billing, and cancellation"
      ]
     },
     {
      "p": [
       "Paid plans are billed in advance on the cycle shown at purchase and renew automatically until cancelled. You can cancel at any time with effect from the end of the current billing period. Trials convert to paid plans unless cancelled before the trial ends. Prices are shown at checkout, and payment is processed by our payment provider, Paddle, whose terms also apply to the transaction. Where you purchase as a consumer in Australia, nothing in these terms limits your rights under the Australian Consumer Law, including your rights to remedies for services that fail to meet consumer guarantees."
      ]
     },
     {
      "h2": [
       "6. Acceptable use"
      ]
     },
     {
      "p": [
       "You must comply with the ",
       {
        "a": {
         "href": "#/acceptable-use",
         "children": [
          "Acceptable Use Policy"
         ]
        }
       },
       ". In short: use the Service only within your lawful authority, do not attempt to access private content or defeat the Service's protections for people under 18, do not misuse the API or MCP, and do not use Chatstat outputs to make automated decisions about people without human review."
      ]
     },
     {
      "p": [
       {
        "strong": [
         "Fair use and service limits."
        ]
       },
       " The Service is designed for monitoring accounts and channels you have authority over, within reasonable personal or organizational use. We apply technical limits to collection, such as fetch frequency, volume, and history depth, and these may change as the Service evolves. We may throttle, flag for review, or suspend usage patterns that indicate abuse, circumvention of limits, or use of the Service as a general-purpose data harvesting tool, acting proportionately and, where practical, with notice."
      ]
     },
     {
      "h2": [
       "7. Intellectual property"
      ]
     },
     {
      "p": [
       "Chatstat and its licensors own the Service, including software, models, designs, and content we provide. We grant you a limited, non-exclusive, non-transferable right to use the Service for its intended purpose during your subscription. You retain rights in the information you submit, and you grant us the license needed to operate the Service, consistent with the Privacy Policy. We may use de-identified, aggregated data to improve the Service."
      ]
     },
     {
      "h2": [
       "8. AI outputs"
      ]
     },
     {
      "p": [
       "Alerts, classifications, severity bands, and AI Guide responses are generated by automated systems and can be incomplete or wrong, including false positives and false negatives. They are indicative information for your judgment, not findings of fact. You are responsible for decisions you make, or decline to make, in reliance on the Service, and for seeking qualified human help where a situation may involve harm. In an emergency, contact local emergency services."
      ]
     },
     {
      "h2": [
       "9. Availability and changes"
      ]
     },
     {
      "p": [
       "We aim for continuous availability but do not guarantee that the Service, or any alert or notification, will be uninterrupted, timely, or error-free. We may improve, modify, or discontinue features, and we will give reasonable notice of material reductions affecting paid plans."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "h2": [
       "10. Liability"
      ]
     },
     {
      "p": [
       "Nothing in these terms excludes, restricts, or modifies rights or remedies that cannot lawfully be excluded, including consumer guarantees under the Australian Consumer Law and liability for death or personal injury caused by negligence, fraud, or willful misconduct."
      ]
     },
     {
      "p": [
       "Subject to that, and to the maximum extent permitted by law: the Service is provided on an \"as is\" and \"as available\" basis; we exclude implied warranties; we are not liable for indirect or consequential loss, loss of data, or loss of profits; and our total aggregate liability arising out of or in connection with the Service is limited to the amounts you paid to Chatstat in the 12 months before the event giving rise to the claim, or, where liability under the Australian Consumer Law cannot be so limited, to resupply of the services or payment of the cost of resupply."
      ]
     },
     {
      "p": [
       "You acknowledge that Chatstat is a decision-support tool and must not be relied upon as the sole safeguard for any person."
      ]
     },
     {
      "h2": [
       "11. Termination"
      ]
     },
     {
      "p": [
       "You may close your account at any time. We may suspend or terminate access for breach of these terms or the Acceptable Use Policy, for unlawful use, or where required by law, and we will act proportionately. Sections that by their nature survive termination, including liability, intellectual property, and dispute terms, survive."
      ]
     },
     {
      "h2": [
       "12. Governing law"
      ]
     },
     {
      "p": [
       "These terms are governed by the laws of Queensland, Australia, and the parties submit to the non-exclusive jurisdiction of its courts. For organizational customers, a signed master services agreement may specify a different governing law, and that agreement prevails."
      ]
     },
     {
      "h2": [
       "13. Changes to these terms"
      ]
     },
     {
      "p": [
       "We may update these terms. Material changes are notified through the Service or by email with reasonable notice, and continued use after the effective date constitutes acceptance. The date at the top reflects the current version."
      ]
     },
     {
      "h2": [
       "14. Contact"
      ]
     },
     {
      "p": [
       {
        "a": {
         "href": "mailto:legal@chatstat.com",
         "children": [
          "legal@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Chatstat Pty Ltd, 16 Nexus Way, Southport QLD 4215, Australia"
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "legal-notice",
  "title": "Legal Notice | Chatstat",
  "heading": "Legal Notice",
  "meta": [
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "h2": [
       "Company"
      ]
     },
     {
      "p": [
       "Chatstat Pty Ltd",
       {
        "br": true
       },
       "ABN 72 651 491 637",
       {
        "br": true
       },
       "ACN 651 491 637",
       {
        "br": true
       },
       "Registered office: Shop 3, 9 Moon Street, Ballina NSW 2478",
       {
        "br": true
       },
       "Principal place of business: 16 Nexus Way, Southport QLD 4215, Australia",
       {
        "br": true
       },
       "Managing Director: Lawrence Kusz"
      ]
     },
     {
      "p": [
       "Chatstat Pty Ltd is the operating entity and sole data controller for the Chatstat service worldwide."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       "General inquiries: via our ",
       {
        "a": {
         "href": "#/learn-more/contact",
         "children": [
          "Contact page"
         ]
        }
       },
       {
        "br": true
       },
       "Privacy and data protection: ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Legal: ",
       {
        "a": {
         "href": "mailto:legal@chatstat.com",
         "children": [
          "legal@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Security reports: ",
       {
        "a": {
         "href": "mailto:security@chatstat.com",
         "children": [
          "security@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Phone: Australia +61 7 3778 2602, USA +1 650 388 9589, UK +44 20 4630 0298"
      ]
     },
     {
      "h2": [
       "Data protection"
      ]
     },
     {
      "p": [
       "Our appointed Data Protection Officer is Nicola Cook of DPO Solutions for Schools, contactable via ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       "."
      ]
     },
     {
      "p": [
       "UK and EU privacy inquiries are handled directly by Chatstat at ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       "."
      ]
     },
     {
      "p": [
       "Privacy complaints in Australia may be directed first to ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       " and, if unresolved, to the Office of the Australian Information Commissioner (",
       {
        "a": {
         "href": "https://www.oaic.gov.au",
         "children": [
          "oaic.gov.au"
         ]
        }
       },
       "). In the UK and EU, you may complain to your local supervisory authority."
      ]
     },
     {
      "h2": [
       "Website and hosting"
      ]
     },
     {
      "p": [
       "The Chatstat marketing website is hosted on Webflow. The Chatstat application is hosted on Amazon Web Services in Sydney, Australia, with data services provided by Supabase and AI processing through Microsoft's Azure OpenAI Service in the United States. Our full list of service providers is published on the ",
       {
        "a": {
         "href": "#/sub-processors",
         "children": [
          "Sub-processor List"
         ]
        }
       },
       " page."
      ]
     },
     {
      "h2": [
       "Disclaimers"
      ]
     },
     {
      "p": [
       "Use of the Chatstat service is governed by our ",
       {
        "a": {
         "href": "#/terms-of-service",
         "children": [
          "Terms of Service"
         ]
        }
       },
       ", ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       ", ",
       {
        "a": {
         "href": "#/cookie-policy",
         "children": [
          "Cookie Policy"
         ]
        }
       },
       ", ",
       {
        "a": {
         "href": "#/acceptable-use",
         "children": [
          "Acceptable Use Policy"
         ]
        }
       },
       ", and ",
       {
        "a": {
         "href": "#/ai-disclaimer",
         "children": [
          "AI and Notification Disclaimer"
         ]
        }
       },
       ". Chatstat is a decision-support tool. It is not a clinical, legal, or emergency service. In an emergency, contact your local emergency services."
      ]
     },
     {
      "h2": [
       "Intellectual property"
      ]
     },
     {
      "p": [
       "Chatstat, the Chatstat logo, and associated marks are the property of Chatstat Pty Ltd. Content on this website may not be reproduced without permission except as permitted by law."
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "sub-processors",
  "title": "Sub-processor List | Chatstat",
  "heading": "Sub-processor List",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section",
    "blocks": [
     {
      "p": [
       "Sub-processors are third-party providers that process personal information on Chatstat's behalf to help us deliver the service. This page lists our current sub-processors, what they do for us, and where they process data. Each name links to the provider's own privacy policy."
      ]
     },
     {
      "p": [
       "This list does not include recipients that a customer directs us to send data to. Where an enterprise customer connects its own AI tools through our API or MCP server, the AI provider the customer chooses (for example, Anthropic where a customer connects Claude) acts on that customer's instruction, subject to the tier controls described in our ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       "."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-mid",
    "blocks": [
     {
      "h2": [
       "Current sub-processors"
      ]
     },
     {
      "table": {
       "head": [
        [
         "Provider"
        ],
        [
         "Purpose"
        ],
        [
         "Data categories"
        ],
        [
         "Location / region"
        ]
       ],
       "rows": [
        [
         [
          {
           "a": {
            "href": "https://aws.amazon.com/privacy/",
            "children": [
             "Amazon Web Services"
            ]
           }
          }
         ],
         [
          "Application hosting and file storage"
         ],
         [
          "All service data"
         ],
         [
          "Australia (Sydney, ap-southeast-2)"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://supabase.com/privacy",
            "children": [
             "Supabase"
            ]
           }
          }
         ],
         [
          "Managed database, authentication, and row-level security enforcement"
         ],
         [
          "All service data"
         ],
         [
          "Australia (Sydney, ap-southeast-2)"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://privacy.microsoft.com/privacystatement",
            "children": [
             "Microsoft Azure OpenAI Service"
            ]
           }
          }
         ],
         [
          "AI content analysis, AI Guide and assistant responses, support knowledge-base answers, summaries, and embeddings. Microsoft's terms provide that customer data is not used to train foundation models"
         ],
         [
          "Content submitted for analysis per the tier controls; AI Guide inputs"
         ],
         [
          "United States (East US 2)"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://policies.google.com/privacy",
            "children": [
             "Google Gemini API"
            ]
           }
          }
         ],
         [
          "AI analysis of video content, including YouTube. Usage is on Google's paid tier (verified against billing records), under which Google's terms provide that prompts and responses are not used to train models"
         ],
         [
          "Video content submitted for analysis"
         ],
         [
          "Global (Google infrastructure)"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://legal.hubspot.com/privacy-policy",
            "children": [
             "HubSpot"
            ]
           }
          }
         ],
         [
          "Customer relationship management, support, and communications, receiving limited account holder fields from the parent app: contact details, sign-up and onboarding status, subscription status, and marketing attribution. No monitored content or child data is synced"
         ],
         [
          "Contact details, support history, account and subscription status, marketing attribution"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://privacy.microsoft.com/privacystatement",
            "children": [
             "Microsoft Clarity"
            ]
           }
          }
         ],
         [
          "Session analytics and heatmaps on the marketing homepage and the family dashboard, with strict masking on authenticated surfaces"
         ],
         [
          "Masked session interaction data, device and usage data"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://policies.google.com/privacy",
            "children": [
             "Google (Tag Manager, Analytics 4)"
            ]
           }
          }
         ],
         [
          "Website analytics"
         ],
         [
          "Device and usage data"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://policies.google.com/privacy",
            "children": [
             "Google reCAPTCHA Enterprise"
            ]
           }
          }
         ],
         [
          "Bot and abuse protection on sign-in and forms"
         ],
         [
          "Device and interaction signals, IP address"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://policies.google.com/privacy",
            "children": [
             "Google Firebase Cloud Messaging"
            ]
           }
          },
          " and ",
          {
           "a": {
            "href": "https://expo.dev/privacy",
            "children": [
             "Expo"
            ]
           }
          }
         ],
         [
          "Delivery of mobile and web push notifications"
         ],
         [
          "Device push tokens, notification payloads"
         ],
         [
          "United States / global"
         ]
        ],
        [
         [
          "Social data access providers (via the ",
          {
           "a": {
            "href": "https://rapidapi.com/privacy",
            "children": [
             "RapidAPI platform"
            ]
           }
          },
          " and ",
          {
           "a": {
            "href": "https://brightdata.com/privacy",
            "children": [
             "Bright Data Scraper APIs"
            ]
           }
          },
          ")"
         ],
         [
          "Retrieval of publicly available social media content for registered public accounts"
         ],
         [
          "Registered public handles, returned public content"
         ],
         [
          "Bright Data Ltd: Israel and global infrastructure; RapidAPI providers: United States and other regions"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://www.paddle.com/legal/privacy",
            "children": [
             "Paddle"
            ]
           }
          }
         ],
         [
          "Payment processing and subscription billing"
         ],
         [
          "Billing details, payment instrument data (held by the processor, not Chatstat)"
         ],
         [
          "United States / United Kingdom"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://www.apple.com/legal/privacy/",
            "children": [
             "Apple App Store"
            ]
           }
          },
          " and ",
          {
           "a": {
            "href": "https://policies.google.com/privacy",
            "children": [
             "Google Play"
            ]
           }
          }
         ],
         [
          "App store subscription billing and receipt validation"
         ],
         [
          "Purchase and subscription records"
         ],
         [
          "United States / global"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://privacy.microsoft.com/privacystatement",
            "children": [
             "Microsoft 365"
            ]
           }
          }
         ],
         [
          "Business email and delivery of system and alert emails, sent from noreply@chatstat.com"
         ],
         [
          "Email address, notification content"
         ],
         [
          "Global (Microsoft network)"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://www.klaviyo.com/legal/privacy/privacy-notice",
            "children": [
             "Klaviyo"
            ]
           }
          }
         ],
         [
          "Customer email and lifecycle messaging"
         ],
         [
          "Contact details, engagement data"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://www.apollo.io/privacy-policy",
            "children": [
             "Apollo"
            ]
           }
          }
         ],
         [
          "Sales and outreach contact management"
         ],
         [
          "Business contact details"
         ],
         [
          "United States"
         ]
        ],
        [
         [
          {
           "a": {
            "href": "https://webflow.com/legal/privacy",
            "children": [
             "Webflow"
            ]
           }
          }
         ],
         [
          "Marketing website hosting and website form submissions"
         ],
         [
          "Website usage data, contact and careers form submissions"
         ],
         [
          "United States"
         ]
        ]
       ]
      }
     }
    ]
   },
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "h2": [
       "International transfers"
      ]
     },
     {
      "p": [
       "Where personal data is transferred outside its region of origin, we rely on appropriate safeguards, including Standard Contractual Clauses for transfers from the EU and the UK International Data Transfer Addendum for transfers from the United Kingdom. Customers who configure Australian or EU hosting can restrict primary processing to those regions, subject to the global nature of certain analytics and billing providers noted above."
      ]
     },
     {
      "h2": [
       "Changes to this list"
      ]
     },
     {
      "p": [
       "We update this page when we add, remove, or materially change a sub-processor. Enterprise customers under a Data Processing Addendum receive advance notice of new sub-processors in line with the notice period in their agreement, and may object on reasonable data-protection grounds."
      ]
     },
     {
      "p": [
       "To subscribe to change notifications, contact ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       " with the subject line \"Sub-processor notifications.\""
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       "Questions about this list: ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       {
        "br": true
       },
       "Chatstat Pty Ltd, Queensland, Australia"
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "ai-disclaimer",
  "title": "AI & Notification Disclaimer | Chatstat",
  "heading": "AI and Notification Disclaimer",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section",
    "blocks": [
     {
      "h2": [
       "Summary"
      ]
     },
     {
      "p": [
       "Chatstat uses automated systems and artificial intelligence to surface possible safety and wellbeing risks. These systems support human judgment. They do not replace it. Chatstat does not provide clinical, medical, legal, or emergency advice, and our alerts are not diagnoses. In an emergency, contact your local emergency services (000 in Australia, 911 in the United States and Canada, 999 in the United Kingdom)."
      ]
     },
     {
      "p": [
       "This disclaimer applies to every Chatstat product surface, including the parent app, the school and organization dashboards, email and workplace notifications, exported reports, the API and MCP integrations, and the AI Guide."
      ]
     },
     {
      "h2": [
       "What Chatstat does"
      ]
     },
     {
      "p": [
       "Chatstat analyzes publicly available social media content and, where a customer enables it, content within configured workplace communication channels. We establish individual and aggregate baselines, analyze sentiment and pattern shifts, and contextualize alerts by risk type with engagement advice."
      ]
     },
     {
      "p": [
       "The purpose is early awareness and timely human intervention. The output is decision-support information for a parent, carer, educator, or designated responder."
      ]
     },
     {
      "h2": [
       "What Chatstat is not"
      ]
     },
     {
      "p": [
       "Chatstat is not a clinical tool. It does not diagnose, and it does not provide mental-health, medical, psychological, legal, or crisis advice."
      ]
     },
     {
      "p": [
       "Chatstat is not a monitoring guarantee. It does not detect every risk, and an absence of alerts does not mean an absence of risk."
      ]
     },
     {
      "p": [
       "Chatstat is not an emergency service. It is not designed for real-time crisis response, and it must not be relied upon as the sole safeguard for any person."
      ]
     }
    ]
   },
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "h2": [
       "Accuracy and limitations of automated analysis"
      ]
     },
     {
      "p": [
       "Automated analysis and AI-generated output can be incomplete, can misclassify content, and can produce both false positives and false negatives. Language, context, sarcasm, coded terms, and rapidly changing online behavior all reduce the reliability of any automated system, including ours."
      ]
     },
     {
      "p": [
       "Risk categories, severity bands, and recommended actions are indicative. They reflect patterns in the data available to us at the time of analysis. They are not findings of fact about any person, and they do not establish that a risk does or does not exist."
      ]
     },
     {
      "p": [
       "You are responsible for exercising your own judgment before acting on, or declining to act on, any Chatstat alert or AI Guide output. Where a situation may involve harm, seek qualified human help."
      ]
     },
     {
      "h2": [
       "The AI Guide"
      ]
     },
     {
      "p": [
       "The AI Guide is a generative feature that produces written responses, summaries, and engagement suggestions for parents, carers, schools, and organizations."
      ]
     },
     {
      "p": [
       "AI Guide output is generated by large language models and may contain errors, omissions, or statements that do not fit your specific circumstances. It is general information only. It is not clinical, medical, legal, or emergency advice."
      ]
     },
     {
      "p": [
       "We include disclaimers within the AI Guide experience. Because generative output is dynamic, a disclaimer may occasionally be absent, abbreviated, or displayed differently across devices and channels. The protections and limitations in this page apply to all AI Guide output regardless of whether an in-product disclaimer was shown, seen, or acknowledged in any particular instance."
      ]
     },
     {
      "p": [
       "Do not enter information into the AI Guide that you do not wish to be processed for the purpose of generating a response. Do not rely on the AI Guide as a substitute for professional advice or emergency assistance."
      ]
     },
     {
      "h2": [
       "Notifications and delivery"
      ]
     },
     {
      "p": [
       "Chatstat delivers alerts and notifications through the app, email, and configured workplace channels. Delivery depends on systems outside our control, including device settings, network availability, email filtering, and third-party platform behavior."
      ]
     },
     {
      "p": [
       "We do not warrant that any notification will be delivered, delivered on time, or seen. You should not configure Chatstat as the only channel through which a safety-relevant message could reach a responsible person."
      ]
     },
     {
      "h2": [
       "Relationship to our terms"
      ]
     },
     {
      "p": [
       "This disclaimer forms part of the Chatstat ",
       {
        "a": {
         "href": "#/terms-of-service",
         "children": [
          "Terms of Service"
         ]
        }
       },
       ". Nothing in it excludes rights that cannot lawfully be excluded, including consumer guarantees under the Australian Consumer Law."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       "Questions about this disclaimer: ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "acceptable-use",
  "title": "Acceptable Use Policy | Chatstat",
  "heading": "Acceptable Use Policy",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "p": [
       "This policy applies to everyone who uses the Chatstat service: individual account holders, organizational customers and their staff, and developers using our API or MCP server. It forms part of our ",
       {
        "a": {
         "href": "#/terms-of-service",
         "children": [
          "Terms of Service"
         ]
        }
       },
       ". Capitalized terms have the meaning given there."
      ]
     },
     {
      "h2": [
       "Use Chatstat only within your lawful authority"
      ]
     },
     {
      "p": [
       "You may register a person for monitoring only where you have lawful authority: as the parent or legal guardian of a person under 18 in your care, for your own accounts as an adult, or as an authorized representative of an organization acting under its agreement with Chatstat and applicable law. Organizations are responsible for any notices to students, families, or workers that local law requires."
      ]
     },
     {
      "h2": [
       "Prohibited uses"
      ]
     },
     {
      "p": [
       "You must not:"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          "monitor any adult without lawful authority, including a current or former partner, family member, or acquaintance;"
         ]
        },
        {
         "inline": [
          "use the service to stalk, harass, intimidate, or threaten any person, or to facilitate any of those things;"
         ]
        },
        {
         "inline": [
          "attempt to access private messages, private accounts, or any content the service is not designed to access;"
         ]
        },
        {
         "inline": [
          "attempt to circumvent, disable, or test the protections applied to people under 18, including the restriction that their raw content is never available to third-party AI agents;"
         ]
        },
        {
         "inline": [
          "misrepresent your identity or your authority over a monitored subject;"
         ]
        },
        {
         "inline": [
          "use outputs to make automated decisions about a person with legal or similarly significant effect without meaningful human review, including employment, discipline, enrollment, or credit decisions;"
         ]
        },
        {
         "inline": [
          "use the service or its outputs to discriminate against any person on an unlawful basis;"
         ]
        },
        {
         "inline": [
          "scrape, harvest, resell, or redistribute service data, or use it to build or train a competing product;"
         ]
        },
        {
         "inline": [
          "register high-volume public accounts you have no monitoring authority over, such as media organizations, brands, or public figures, or otherwise use the service as a general-purpose content harvesting tool;"
         ]
        },
        {
         "inline": [
          "probe, overload, or interfere with the service, bypass rate limits or authentication, or introduce malicious code;"
         ]
        },
        {
         "inline": [
          "for API and MCP use: embed hidden or obfuscated instructions in tool interactions, attempt prompt injection against the service or connected agents, exceed your authenticated scope, or retain data beyond the purpose and period your agreement permits."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "h2": [
       "Enforcement"
      ]
     },
     {
      "p": [
       "We may investigate suspected violations, and we may suspend or terminate access where this policy is breached, acting proportionately to the severity of the breach. Where the law requires it, or where a person's safety is at risk, we may notify relevant authorities. We log integration access for 12 months and use those records in enforcement."
      ]
     },
     {
      "h2": [
       "Reporting misuse"
      ]
     },
     {
      "p": [
       "If you believe the Chatstat service is being misused, contact us at ",
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       },
       ". Reports are reviewed by a human."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       {
        "a": {
         "href": "mailto:privacy@chatstat.com",
         "children": [
          "privacy@chatstat.com"
         ]
        }
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "slug": "security",
  "title": "Security & Compliance | Chatstat",
  "heading": "Security & Compliance",
  "meta": [
   "Chatstat Pty Ltd (ABN 72 651 491 637, ACN 651 491 637)",
   "Last updated: July 15, 2026"
  ],
  "sections": [
   {
    "variant": "legal-section-end",
    "blocks": [
     {
      "p": [
       "Chatstat exists to help protect people, so protecting their data is a design requirement, not an afterthought. This page summarizes how we secure the service. Detailed documentation, including our Data Processing Addendum and completed security questionnaires, is available to enterprise customers under NDA."
      ]
     },
     {
      "h2": [
       "Architecture and enforcement"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          {
           "strong": [
            "Encryption."
           ]
          },
          " Data is encrypted in transit and at rest."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Hosting."
           ]
          },
          " Primary application infrastructure and data storage in Australia (Sydney), with AI processing through Microsoft's Azure OpenAI Service in the United States."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Database-layer enforcement."
           ]
          },
          " Customer separation and child-protection rules are enforced with row-level security in our database, not only in application code. The rule that raw content of any person under 18 is never available to a third-party AI agent is enforced at this layer and cannot be overridden by configuration."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Data minimization."
           ]
          },
          " We collect month and year of birth only for monitored young people, never exact dates, and our integrations default to structured metadata (Tier 1) with no names, handles, or content."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Authentication."
           ]
          },
          " Enterprise API and MCP access uses OAuth 2.0 with customer-scoped tokens. Access is least-privilege and role-based across the company."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Audit logging."
           ]
          },
          " Integration and administrative access is logged and retained for 12 months."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Redaction."
           ]
          },
          " Where redacted excerpts (Tier 2) are enabled, personal identifiers are removed server-side before any data leaves Chatstat."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "No-training commitments."
           ]
          },
          " Our AI providers are contractually restricted from training their models on Chatstat data."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Deletion and retention."
           ]
          },
          " Retention periods are published in our ",
          {
           "a": {
            "href": "#/privacy-policy",
            "children": [
             "Privacy Policy"
            ]
           }
          },
          " and enforced in code, with deletion propagated across systems and backups held on a 35-day rolling cycle."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "Abuse resistance."
           ]
          },
          " Rate limiting, prompt-injection defenses, and region-aware routing are built into our integration layer."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "h2": [
       "Certification program"
      ]
     },
     {
      "ul": {
       "items": [
        {
         "inline": [
          {
           "strong": [
            "ISO/IEC 27001."
           ]
          },
          " Chatstat is implementing an ISO/IEC 27001 information security management system. Certification through an accredited certification body is in progress."
         ]
        },
        {
         "inline": [
          {
           "strong": [
            "SOC 2 Type II."
           ]
          },
          " Scheduled to follow ISO 27001 certification."
         ]
        }
       ],
       "role": "list"
      }
     },
     {
      "p": [
       "We publish certification status accurately and update this page as milestones are reached. We do not claim certifications we do not yet hold."
      ]
     },
     {
      "h2": [
       "Privacy governance"
      ]
     },
     {
      "p": [
       "Chatstat Pty Ltd is the data controller for the service. Our appointed Data Protection Officer is Nicola Cook of DPO Solutions for Schools. Our ",
       {
        "a": {
         "href": "#/privacy-policy",
         "children": [
          "Privacy Policy"
         ]
        }
       },
       ", ",
       {
        "a": {
         "href": "#/sub-processors",
         "children": [
          "Sub-processor List"
         ]
        }
       },
       ", and ",
       {
        "a": {
         "href": "#/ai-disclaimer",
         "children": [
          "AI and Notification Disclaimer"
         ]
        }
       },
       " describe how data is handled, and a Data Processing Addendum is available to customers that require one."
      ]
     },
     {
      "h2": [
       "Reporting a vulnerability"
      ]
     },
     {
      "p": [
       "If you believe you have found a security vulnerability in a Chatstat service, email ",
       {
        "a": {
         "href": "mailto:security@chatstat.com",
         "children": [
          "security@chatstat.com"
         ]
        }
       },
       " with enough detail for us to reproduce the issue. We ask that you give us a reasonable opportunity to remediate before public disclosure, and we will not pursue good-faith research conducted within these guidelines."
      ]
     },
     {
      "h2": [
       "Contact"
      ]
     },
     {
      "p": [
       {
        "a": {
         "href": "mailto:security@chatstat.com",
         "children": [
          "security@chatstat.com"
         ]
        }
       }
      ]
     }
    ]
   }
  ]
 }
];
