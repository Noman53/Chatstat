// FAQ tabs/items as structured data (rendered by pages/Faq.tsx +
// components/FaqItem.tsx).
import type { Block, InlineNode } from "../components/RichText";

export interface FaqItemData {
  title: InlineNode[];
  boxes: { blocks?: Block[]; bare?: Block }[];
  after?: Block[];
  wrapperAttrs: Record<string, string>;
  dropdownAttrs: Record<string, string>;
}

export interface FaqTab {
  containerClass: string;
  id: string;
  active: boolean;
  heading: string;
  headingAttrs: Record<string, string>;
  items: FaqItemData[];
}

export const FAQ_TABS: FaqTab[] = [
 {
  "containerClass": "w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]",
  "id": "Tab 1",
  "active": true,
  "heading": "Getting Started",
  "headingAttrs": {
   "data-anim": "slideInBottom",
   "data-anim-delay": "120",
   "data-anim-media": "main",
   "data-anim-offset": "0",
   "data-w-id": "fef242ae-878b-aa47-e234-e18c888d4476"
  },
  "items": [
   {
    "title": [
     "Create Your Account"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Who it’s for: "
          ]
         },
         {
          "br": true
         },
         "For parents and guardians setting up their first family space."
        ]
       },
       {
        "p": [
         {
          "br": true
         },
         {
          "strong": [
           "What you’ll need:"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "A parent email address and mobile number"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Your time zone and preferred language"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Your child’s public social media handle(s) if you have them."
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Steps:"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Sign up"
               ]
              },
              " with your email and set a strong password (12+ characters — a passphrase works well))."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Verify your email."
               ]
              }
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Create a Child Profile: "
               ]
              },
              "a nickname (only you see it), age range, and any known public handles."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Choose your plan."
               ]
              }
             ]
            }
           ]
          }
         ],
         "className": "number box-border gap-x-[8px] flex flex-col flex-nowrap text-[18px] leading-[26px] list-decimal mb-[0] mt-[10px] pl-[30px] gap-y-[8px] max-[767px]:pl-[25px] max-[479px]:pl-[20px]",
         "role": "list"
        }
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "FAQs:"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "em": [
                "Does Chatstat read private messages?"
               ]
              },
              " No—",
              {
               "strong": [
                "public content only."
               ]
              }
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "em": [
                "Will my child know? "
               ]
              },
              "That's your call; we encourage an open, age-appropriate chat. Nothing is installed on their phone."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "em": [
                "Not sure of their username?"
               ]
              },
              " Use the built-in guide to find a public handle without needing their device."
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "main",
     "data-anim-offset": "0",
     "data-w-id": "6d1d93a7-ac5e-d5ca-ff98-5c7c4e406720"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false",
     "data-w-id": "03fadecd-75a8-3ffe-b096-72d7923acce0"
    }
   },
   {
    "title": [
     "Link a Social Profile"
    ],
    "boxes": [
     {
      "bare": {
       "p": [
        "Chatstat monitors publicly visible content only."
       ]
      }
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "How to Add an Account:"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "1. Go to ",
         {
          "strong": [
           "Home"
          ]
         },
         " and select your child. Tap the ",
         {
          "strong": [
           "Edit"
          ]
         },
         " button on the child’s profile.",
         {
          "br": true
         },
         "2. Tap the",
         {
          "strong": [
           " "
          ]
         },
         {
          "strong": [
           "+"
          ]
         },
         {
          "strong": [
           " icon"
          ]
         },
         " next to the platform you want to add.",
         {
          "br": true
         },
         "3. Enter your child’s public social media username.",
         {
          "br": true
         },
         "4. Tap",
         {
          "strong": [
           " Verify & Add."
          ]
         },
         {
          "br": true
         },
         "‍",
         {
          "br": true
         },
         "Monitoring starts automatically, and a badge shows whether the account is publicly visible or protected. Availability depends on whether the account is public.",
         {
          "br": true
         },
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "img": {
         "src": "assets/6a69a11e2f2e2064871dd086-frame-5259-1-.webp",
         "alt": "",
         "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
        }
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Supported platforms:"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "TikTok, Instagram, YouTube, Facebook, X (Twitter) and Snapchat"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You’ll see a badge confirming the account is:",
         {
          "br": true
         },
         "✅ ",
         {
          "strong": [
           "Protected",
           {
            "br": true
           },
           "🌍 Publicly visible"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Need Help Finding a Username?"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Not sure of their username? Use the built-in guide to find a public handle without needing their device."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "main",
     "data-anim-offset": "0",
     "data-w-id": "2a625444-f3ab-a8ec-9d56-940dbee234a6"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "How Monitoring Works"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "What Chatstat does:"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Chatstat continuously reviews public posts and comments from linked accounts — captions, comments and visible text — and sorts them into clear categories with plain-language explanations."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "What Chatstat does "
          ]
         },
         {
          "strong": [
           "not"
          ]
         },
         {
          "strong": [
           " do:"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Chatstat does ",
         {
          "strong": [
           "not"
          ]
         },
         " read private messages, install anything on your child's phone, block or restrict accounts, or assign risk \"scores.\" It's built to inform and support, not control."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "main",
     "data-anim-offset": "0",
     "data-w-id": "0d4cb51c-6860-0ec5-d9fa-551740316d93"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Supported Platforms and Apps"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Chatstat focuses on ",
         {
          "strong": [
           "publicly posted content"
          ]
         },
         " across major platforms. It does ",
         {
          "strong": [
           "not"
          ]
         },
         " access private messages or encrypted chats. Here’s what it covers:"
        ]
       },
       {
        "img": {
         "src": "assets/6a69605c6125cf4a712e70f2-frame-5253-1-.webp",
         "alt": "",
         "className": "faq-platform-table-image [border:0px_none_currentcolor] box-border inline-block mt-[32px] max-w-[100%] align-middle"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "main",
     "data-anim-offset": "0",
     "data-w-id": "cffdc367-cec0-3d02-0343-a800cb37eb41"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   }
  ]
 },
 {
  "containerClass": "main-container gap-87px overflow-visible box-border ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]",
  "id": "Tab 2",
  "active": false,
  "heading": "Using Chatstat",
  "headingAttrs": {
   "data-anim": "slideInBottom",
   "data-anim-delay": "120",
   "data-anim-media": "all",
   "data-anim-offset": "0",
   "data-reveal": "1",
   "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db3ef"
  },
  "items": [
   {
    "title": [
     "How Alerts Work"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Chatstat doesn't give risk \"scores\" or sensitivity levels. It reads public posts and comments and flags anything that falls into a clear category: mental wellness, cyberbullying, toxic content, explicit content, violence & threats, substance abuse, or online predators."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "When content is flagged, you’ll see:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- The ",
         {
          "strong": [
           "platform and date"
          ]
         }
        ]
       },
       {
        "p": [
         "- Whether it was ",
         {
          "strong": [
           "posted by your child"
          ]
         },
         " or ",
         {
          "strong": [
           "received as a comment"
          ]
         }
        ]
       },
       {
        "p": [
         "- One or more ",
         {
          "strong": [
           "content categories"
          ]
         }
        ]
       },
       {
        "p": [
         "- A ",
         {
          "strong": [
           "plain-language explanation"
          ]
         },
         " of ",
         {
          "strong": [
           "why"
          ]
         },
         " it was flagged"
        ]
       },
       {
        "p": [
         "- A link to ",
         {
          "strong": [
           "View"
          ]
         },
         " ",
         {
          "strong": [
           "Original"
          ]
         },
         " content for context"
        ]
       },
       {
        "img": {
         "src": "assets/6a6988a151b4f8f186a6a71e-frame-5255.webp",
         "alt": "",
         "className": "faq-platform-table-image [border:0px_none_currentcolor] box-border inline-block mt-[32px] max-w-[100%] align-middle"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db3f4"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     {
      "strong": [
       "Choosing Your Alert Level"
      ]
     }
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "You set this per child, and can change it anytime under ",
         {
          "strong": [
           "Edit Child → Advanced Options"
          ]
         },
         "."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Receive all alerts"
          ]
         },
         " — you're notified about everything flagged. Best when starting out or for younger children; no setup needed. ",
         {
          "br": true
         },
         {
          "br": true
         },
         {
          "strong": [
           "Only higher-risk alerts "
          ]
         },
         "— you're notified only about more serious content; lower-concern posts still appear in your inbox but don't trigger a notification. Best for older teens or to cut notification fatigue."
        ]
       },
       {
        "div": {
         "className": "faq-screenshot-row box-border gap-x-[12px] grid auto-cols-[1fr] [grid-template-areas:\"Area-2_Area\"] grid-cols-[1fr_1fr] mt-[32px] gap-y-[12px]",
         "blocks": [
          {
           "img": {
            "src": "assets/6a6839cb55cef7dd6355f3ad-frame-5251.webp",
            "alt": "",
            "className": "[border:0px_none_currentcolor] box-border inline-block [grid-area:span_1/span_1/span_1/span_1] max-w-[100%] align-middle"
           }
          },
          {
           "img": {
            "src": "assets/6a683a6e07a3038b09c43db2-screenshot-20260728-130120-chatstat.webp",
            "alt": "",
            "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
           }
          }
         ]
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db426"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     {
      "strong": [
       "Custom Alerts & Keywords"
      ]
     }
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Chatstat lets you control how much you’re notified, without complicated settings. In addition to automatic detection, you can create custom alerts.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "What You Can Customize"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Enable or disable specific categories:"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Cyberbullying"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Online Predators"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Mental Wellness"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Explicit Content"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Violence & Threats"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Substance Abuse"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Toxic Content"
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Add custom keywords or phrases",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         {
          "strong": [
           "Examples of Useful Keywords"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "A school name"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "A friend’s name"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Slang or hashtags"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Words related to self-harm or substances",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "When Chatstat detects these terms in public content, it flags them and ",
         {
          "strong": [
           "shows exactly where they appeared. "
          ]
         },
         "Keywords do not block content, they only trigger alerts and explanations.",
         {
          "strong": [
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "div": {
         "className": "faq-screenshot-row box-border gap-x-[12px] grid auto-cols-[1fr] [grid-template-areas:\"Area-2_Area\"] grid-cols-[1fr_1fr] mt-[32px] gap-y-[12px]",
         "blocks": [
          {
           "img": {
            "src": "assets/6a68467a377180aefcf59b7e-screenshot-20260728-135543-chatstat.webp",
            "alt": "",
            "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
           }
          },
          {
           "img": {
            "src": "assets/6a6846a7c817dcef839c9762-screenshot-20260728-135353-chatstat.webp",
            "alt": "",
            "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
           }
          }
         ]
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db461"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     {
      "strong": [
       "Understanding Why Something was Flagged"
      ]
     }
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Every alert includes a ",
         {
          "strong": [
           "Reason"
          ]
         },
         " section that describes the content neutrally, explains why it was categorised (for example: sarcasm, explicit language, references to substances), and says clearly when nothing needs action. ",
         {
          "br": true
         },
         {
          "br": true
         },
         "e.g., ",
         {
          "em": [
           "\"The content is humorous and does not encourage harm or dangerous behaviour.\""
          ]
         },
         " It's there to help you read context fast and avoid overreacting."
        ]
       },
       {
        "img": {
         "src": "assets/6a698fa80b76860d04607f35-frame-5256-1-.webp",
         "alt": "",
         "className": "faq-platform-table-image [border:0px_none_currentcolor] box-border inline-block mt-[32px] max-w-[100%] align-middle"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db508"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Insights & Trends"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "The Insights tab helps you understand patterns over time."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You can:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- Filter by child, account, and date range"
        ]
       },
       {
        "p": [
         "- View summaries of flagged content by category"
        ]
       },
       {
        "p": [
         "- Compare ",
         {
          "strong": [
           "posts vs. comments"
          ]
         }
        ]
       },
       {
        "p": [
         "- Export your alert history for your records or for a conversation"
        ]
       }
      ]
     }
    ],
    "after": [
     {
      "div": {
       "className": "faq-screenshot-3columns box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[\"Area_Area-2_Area-3\"] mt-[32px] gap-y-[16px]",
       "blocks": [
        {
         "img": {
          "src": "assets/6a68497c561969af09a2628d-screenshot-20260728-140948-chatstat-1-.webp",
          "alt": "",
          "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
         }
        },
        {
         "img": {
          "src": "assets/6a6849c7c98017724687cf41-screenshot-20260728-140824-chatstat.webp",
          "alt": "",
          "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
         }
        },
        {
         "img": {
          "src": "assets/6a6849e28eb884166ac38692-screenshot-20260728-140924-chatstat.webp",
          "alt": "",
          "className": "[border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle"
         }
        }
       ]
      }
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db52c"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Managing Children & Accounts"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "From the ",
         {
          "strong": [
           "Home"
          ]
         },
         " tab, you can:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Add multiple children"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "See which accounts are currently protected"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Edit child profiles at any time (Use Edit Child page to manage your child’s public social media accounts across TikTok, Instagram, YouTube, Facebook, Snapchat, and X.)",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Chatstat only monitors ",
         {
          "strong": [
           "publicly visible content"
          ]
         },
         ", no private messages, no device access."
        ]
       },
       {
        "img": {
         "src": "assets/6a6984861995a64c2de2fed8-frame-5254-1-.webp",
         "alt": "",
         "className": "faq-platform-table-image [border:0px_none_currentcolor] box-border inline-block mt-[32px] max-w-[100%] align-middle"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7dd1316a-1c55-14f4-821f-d2cdd87db54a"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "What is AI Guide?"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "AI Guide is your AI-powered parenting assistant built into Chatstat. It helps you understand your child’s online activity by explaining alerts, summarizing trends, and answering questions about digital safety. ",
         {
          "br": true
         },
         {
          "br": true
         },
         "Rather than simply showing data, AI Guide provides context and practical guidance so you can better understand what’s happening and feel more confident in deciding how to respond."
        ]
       },
       {
        "img": {
         "src": "assets/6a6fe1baf7fdfc347006a916-screenshot-20260803-082457-chatstat.webp",
         "alt": "",
         "className": "faq-platform-table-image [border:0px_none_currentcolor] box-border inline-block mt-[32px] max-w-[100%] align-middle"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "e51ebe09-1633-fba9-fdae-eda1aea30178"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     {
      "strong": [
       "What can AI Guide help me with"
      ]
     },
     "?"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "AI Guide can explain why an alert was triggered, summarize your child’s recent online activity, identify potential patterns or concerns, and answer questions about online behaviour, social media, gaming, and digital wellbeing. ",
         {
          "br": true
         },
         {
          "br": true
         },
         "It also offers practical, supportive suggestions for starting conversations with your child, helping you respond with understanding instead of uncertainty."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "b2ad1b37-616d-56de-8011-d85bbc71e786"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     {
      "strong": [
       "Can I rely on AI Guide’s advice?"
      ]
     }
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "AI Guide is designed to provide helpful insights and recommendations based on the information available, but it should be used as a support tool rather than a replacement for your own judgment. ",
         {
          "br": true
         },
         {
          "br": true
         },
         "While it strives to provide accurate and relevant guidance, AI can occasionally make mistakes or lack important context. For serious concerns involving your child’s health, safety, or wellbeing, we recommend consulting an appropriate professional."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7c789962-57df-d28e-1d02-5406e1a29500"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   }
  ]
 },
 {
  "containerClass": "main-container gap-87px overflow-visible box-border ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]",
  "id": "Tab 3",
  "active": false,
  "heading": "Parenting Support",
  "headingAttrs": {
   "data-anim": "slideInBottom",
   "data-anim-delay": "120",
   "data-anim-media": "all",
   "data-anim-offset": "0",
   "data-reveal": "1",
   "data-w-id": "d7a3b71d-39b7-28cb-2c6c-9dd649dbd4e2"
  },
  "items": [
   {
    "title": [
     "What to Do When You Get an Alert"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Getting an alert from Chatstat doesn’t mean something is “wrong” — it means there’s an opportunity to ",
         {
          "strong": [
           "pause, understand context, and respond thoughtfully"
          ]
         },
         "."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Step 1: Read the Alert Carefully"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Start by reviewing:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- The ",
         {
          "strong": [
           "platform"
          ]
         },
         " (TikTok, Instagram, YouTube, etc.)"
        ]
       },
       {
        "p": [
         "- Whether the content was ",
         {
          "strong": [
           "posted by your child"
          ]
         },
         " or ",
         {
          "strong": [
           "received as a comment"
          ]
         }
        ]
       },
       {
        "p": [
         "- The ",
         {
          "strong": [
           "content category"
          ]
         },
         " (e.g. Mental Wellness, Toxic Content)"
        ]
       },
       {
        "p": [
         "- The ",
         {
          "strong": [
           "Reason"
          ]
         },
         " explanation"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Chatstat provides a plain-language explanation to help you understand *why* the content was flagged and whether it may require attention."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Step 2: View the Original Content"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "If needed, tap ",
         {
          "strong": [
           "View Original"
          ]
         },
         " to see the post or comment in full context."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Many alerts involve:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- Humor or sarcasm"
        ]
       },
       {
        "p": [
         "- Quotes from shows or pop culture"
        ]
       },
       {
        "p": [
         "- Trends or slang that sound concerning out of context"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Seeing the original content helps you decide whether action is necessary."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Step 3: Decide If Action Is Needed"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Not every alert requires intervention."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You may ",
         {
          "strong": [
           "not need to act"
          ]
         },
         " if:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- The explanation indicates no encouragement of harm"
        ]
       },
       {
        "p": [
         "- The content is clearly satirical or light-hearted"
        ]
       },
       {
        "p": [
         "- The alert is informational rather than concerning"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You may want to ",
         {
          "strong": [
           "check in"
          ]
         },
         " if:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- The alert relates to mental wellness"
        ]
       },
       {
        "p": [
         "- The content repeats over time"
        ]
       },
       {
        "p": [
         "- The tone feels emotionally heavy or withdrawn"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Step 4: Start a Conversation (If Needed)"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "If you choose to follow up, aim for ",
         {
          "strong": [
           "curiosity, not control"
          ]
         },
         "."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Instead of:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "“Why did you post this?”"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Try:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         " “I saw something that made me wonder how you’re doing.”"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Chatstat is meant to support ",
         {
          "strong": [
           "connection"
          ]
         },
         ", not punishment."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Step 5: Adjust Alerts If Needed"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "If alerts feel overwhelming or too frequent:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- Switch to ",
         {
          "strong": [
           "Only Higher-Risk Alerts"
          ]
         }
        ]
       },
       {
        "p": [
         "- Add or remove ",
         {
          "strong": [
           "custom keywords"
          ]
         }
        ]
       },
       {
        "p": [
         "- Update category preferences"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You’re always in control."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "d7a3b71d-39b7-28cb-2c6c-9dd649dbd4e7"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Conversations to Have With Your Child"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Alerts are most effective when they lead to ",
         {
          "strong": [
           "open, respectful conversations"
          ]
         },
         "."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Start With Curiosity"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Begin conversations with openness:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- “Can you tell me more about this?”"
        ]
       },
       {
        "p": [
         "- “What made this funny or interesting to you?”"
        ]
       },
       {
        "p": [
         "- “How did this show up on your feed?”"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Avoid leading with assumptions or conclusions."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Normalize Online Expression"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Young people often:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- Joke using exaggerated language"
        ]
       },
       {
        "p": [
         "- Share content without deep intent"
        ]
       },
       {
        "p": [
         "- Participate in trends they didn’t create"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Let your child explain ",
         {
          "em": [
           "their"
          ]
         },
         " perspective before responding."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Use Alerts as Context, Not Evidence"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "An alert is a ",
         {
          "strong": [
           "signal"
          ]
         },
         ", not a verdict."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "You can say:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "“I saw something flagged and wanted to check in — not because you’re in trouble.”"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "This reinforces trust and honesty."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "---"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "When Conversations Should Go Deeper"
          ]
         }
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "Consider deeper discussion if:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- Mental wellness alerts appear repeatedly"
        ]
       },
       {
        "p": [
         "- Content suggests distress, isolation, or hopelessness"
        ]
       },
       {
        "p": [
         "- Your child withdraws or becomes defensive"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "If needed, seek support from:"
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- A school counselor"
        ]
       },
       {
        "p": [
         "- A mental health professional"
        ]
       },
       {
        "p": [
         "- A trusted adult your child feels safe with"
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "d7a3b71d-39b7-28cb-2c6c-9dd649dbd56a"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Digital Safety Tips by Age Group"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Every age group experiences the internet differently. These tips help tailor your approach.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "Ages 8–11: Early Digital Exploration",
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "p": [
         "Focus on:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "What is public vs. private"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Kindness in comments"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Asking before sharing",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Tips:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Sit together when reviewing content"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Keep conversations short and frequent"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Emphasize that asking for help is always okay",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         {
          "strong": [
           "Ages 12–15: Social Identity & Peer Pressure",
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "p": [
         "Focus on:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Online tone and permanence"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Peer validation"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Emotional wellbeing",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Tips:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Ask how content makes them feel, not just what it says"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Watch for repeated mental wellness alerts"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Encourage offline balance",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         {
          "strong": [
           "Ages 16–18: Independence & Expression",
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "p": [
         "Focus on:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Digital reputation"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Boundaries"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Handling conflict and criticism",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Tips:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Involve teens in alert settings"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Discuss consequences, not rules"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Treat alerts as shared information, not surveillance"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "d7a3b71d-39b7-28cb-2c6c-9dd649dbd5ca"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Understanding Online Trends and Slang"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Online language evolves quickly, and some words can sound alarming without context.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "Why Trends Trigger Alerts",
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "p": [
         "Chatstat flags:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Certain phrases associated with risk categories"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Slang linked to explicit or harmful themes"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Terms commonly used in concerning contexts",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "This doesn’t mean the content is dangerous — only that it deserves contextual review.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "Common Reasons for Confusion"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Sarcasm or parody"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Quotes from TV shows or comedians"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Trend-based exaggeration"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Inside jokes between friends",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "The Reason section helps clarify when content is light-hearted versus concerning.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "How to Stay Informed Without Overreacting"
          ]
         }
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Ask your child what a phrase means to them"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Use alerts as learning opportunities"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Avoid googling slang in isolation — context matters",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Chatstat helps surface trends, but conversation provides clarity.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "Final Reminder for Parents.",
           {
            "br": true
           },
           "‍"
          ]
         }
        ]
       },
       {
        "p": [
         "Chatstat is not designed to:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Police behavior"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Replace trust"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Monitor private conversations",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "It is designed to:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "Increase awareness"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Surface patterns"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Support early, caring conversations",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "You know your child best. Chatstat simply helps you stay informed."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "d7a3b71d-39b7-28cb-2c6c-9dd649dbd627"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   }
  ]
 },
 {
  "containerClass": "main-container gap-87px overflow-visible box-border ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]",
  "id": "Tab 4",
  "active": false,
  "heading": "Privacy & Security",
  "headingAttrs": {
   "data-anim": "slideInBottom",
   "data-anim-delay": "120",
   "data-anim-media": "all",
   "data-anim-offset": "0",
   "data-reveal": "1",
   "data-w-id": "46d674f4-4dec-3814-21d9-d696252428ca"
  },
  "items": [
   {
    "title": [
     "Is Chatstat Safe?"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         {
          "strong": [
           "Yes – Chatstat is designed with privacy and safety at its core."
          ]
         },
         " We know the idea of monitoring can raise privacy questions, so we’ve built Chatstat in a way that protects your family’s data and adheres to strict privacy standards:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Public Content Only"
               ]
              },
              ": As mentioned earlier, Chatstat never accesses private messages, DMs, or any locked-down content. We only monitor what’s publicly available. This greatly reduces privacy intrusion because we’re not “spying” on personal conversations – we’re looking at the same things any stranger could see online. Our philosophy is to give parents awareness of public red flags without violating the child’s personal boundaries any more than necessary.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "No Eavesdropping or Location Tracking: "
               ]
              },
              "Chatstat does not track your child’s device location, microphone, camera, or anything like that. We focus purely on online content risks. So you can be assured this isn’t a covert surveillance tool beyond social media analysis.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Data Protection Compliance: "
               ]
              },
              "We comply with major data protection regulations worldwide, like GDPR (Europe), CCPA (California), PIPEDA (Canada), and the Australian Privacy Act. This means we follow strict guidelines on how we collect, process, and store data, and you have rights (like accessing or deleting data) that we honor.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Independent Security Testing:"
               ]
              },
              " Our systems are regularly tested by security experts. We invest in third-party audits and penetration tests to ensure our defenses are solid. Your data is stored on secure servers with robust firewall and network protections.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "No Selling of Data"
               ]
              },
              ": We never sell or share your personal data or your child’s data with advertisers or unrelated third parties. The information Chatstat gathers is solely for your eyes (and ours, to provide the service). We might use aggregated, anonymized data to improve our AI (e.g., overall statistics of alert types, trends in slang usage), but nothing that can identify your child leaves our system.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Parental Control, Not Stalking:"
               ]
              },
              " We encourage you to use Chatstat as a safety tool, not a punitive one. Part of being “safe” is the relationship aspect – kids should feel safe that their rights are considered too. We provide lots of content (like this help center and blog posts) about how to use monitoring ethically. In short: Chatstat is as safe as the user’s intentions. If used as intended (for guidance and protection), it fosters a safer environment for the whole family.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "In conclusion, you can feel confident that Chatstat is safe and privacy-conscious. We built it because we’re parents and educators too, who wanted a better way to protect kids online without resorting to invasive surveillance. And if at any point you have concerns or questions about safety, our support team is here to help (see #still-need-help)."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "46d674f4-4dec-3814-21d9-d696252428cf"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Data Encryption and Storage"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Chatstat takes multiple measures to ensure your data is securely encrypted and properly stored:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Encryption in Transit: "
               ]
              },
              "Whenever data is sent between your device (or browser) and our servers, it’s encrypted using HTTPS (TLS encryption). This is the same security padlock you’d expect with banking or other sensitive services. It means that if someone were eavesdropping on your Wi-Fi, all they’d see is gibberish – the actual content is scrambled during transmission.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Encryption at Rest:"
               ]
              },
              " All sensitive data in our databases is encrypted at rest as well. That includes things like account credentials and any stored content snippets from alerts. So even if someone somehow got a hold of the database, they’d still need encryption keys to make sense of it.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Secure Cloud Infrastructure: "
               ]
              },
              "We use reputable cloud service providers with strong physical security and compliance certifications (such as ISO 27001, SOC 2, etc.). Your data is stored in data centers that have 24/7 security, surveillance, biometric access controls, etc. On top of that, within those servers, data is segmented so that each user’s info is isolated and protected.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Data Retention Policy: "
               ]
              },
              "By default, Chatstat retains the activity data and alerts for a limited time (we balance between giving you enough history and not holding data indefinitely). Typically, detailed logs are kept for a number of days or months (for example, 90 days of detailed logs and a year of summary stats – exact length can depend on your plan or settings). After that, data is automatically deleted from our systems, unless you’ve exported it or saved it in a report. We never keep data longer than necessary, and you have control in settings to shorten retention if you want.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Backups and Deletion: "
               ]
              },
              "We do periodic secure backups of our database (encrypted as well) to ensure reliability. If you delete something (like remove a linked account or delete an alert), our systems purge it from the active database. It might remain in encrypted backups for a short period (until those backups cycle out), but our backup storage is equally secure. And in the unlikely event of restoring from a backup, any deleted accounts or data are marked to be purged again.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Access Controls: "
               ]
              },
              "Internally, only authorized Chatstat personnel can access user data, and even then, only for purposes of support or maintenance, on a need-to-know basis. Every access is logged. Our staff undergo background checks and training on privacy. We treat your data like we’d treat our own family’s data.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Data Centers Region Selection: "
               ]
              },
              "We try to store data in the region where our customers are located (e.g., users in Europe have data stored in EU data centers) to comply with local data protection laws and reduce latency. We can provide details if needed, especially for enterprise or school clients who might have specific requirements.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Encryption Keys Management: "
               ]
              },
              "The encryption keys that protect data are stored separately from the data itself. We rotate keys periodically and have safeguards to prevent unauthorized use (like multi-party authorization to access master keys). If this sounds very techy – the takeaway is that we double-lock the data: one lock is encryption, another lock is who holds the keys.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "No Third-Party Snooping: "
               ]
              },
              "We do integrate some third-party services for things like email notifications or analytics, but we carefully vet them and ensure they also use encryption and strong security. We minimize any sharing – for example, the content of alerts is not sent through unsafe channels. An email alert might just say “You have a high-risk alert, log in to see details” rather than including sensitive content in the email.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "In summary, we use state-of-the-art encryption and security practices to guard your information at all times. We know you entrust us with delicate data about your child’s well-being, and we guard it with the utmost care. If you want more technical details, feel free to reach out to support for our security whitepaper."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "46d674f4-4dec-3814-21d9-d696252428f5"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Managing Permissions"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Chatstat is built to be straightforward, so “permissions” in the context of the family app are minimal. However, this can refer to a couple of things:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "1. Social Media Permissions / Access:"
          ]
         },
         " Since Chatstat doesn’t connect to private APIs of social networks (we’re looking at public data), we actually do not require you to grant permissions like “Allow Chatstat to read my Facebook data” in the way some apps do. You simply provide the profile handle and we go from there. So, there’s no OAuth permission process for personal use. The benefit is simplicity and safety – your child’s login credentials aren’t needed, and you’re not giving a third-party special access to their accounts.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "However, if a social platform changes and requires some developer permission for even public data, we’ll guide you through that in the linking process. As of now, in most cases, no extra permission from the social network side is needed.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "2. Permissions within Chatstat (for Parents/Guardians):"
          ]
         },
         " In a family setting, you might have multiple caregivers who want access. Chatstat currently allows one primary account (the one you signed up with). If you want, you can share those login credentials with your spouse or a co-guardian so both can log in and receive alerts. We recommend enabling two-factor authentication on your Chatstat account if you share credentials, and only share with people you fully trust. We’re working on a feature to have multiple linked parent accounts for the same child, but until that’s available, shared login is a workaround."
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              "If you do share the account, be aware that any changes one person makes (like adjusting settings or deleting an alert) affects everyone."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              "Communication is key: ensure both parents are on the same page about how to respond to alerts to avoid double conversations with the child or contradictory approaches.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         {
          "strong": [
           "3. Child’s Awareness and Consent:"
          ]
         },
         " While not a software “permission,” ethically it’s important. We always advocate for telling your child that you will be using Chatstat. Gauge this based on their age and temperament. Younger kids may not fully get it, but you can explain in simple terms (“an app that lets me know if something dangerous pops up”). Teens might object to the idea of being monitored; it’s a tough conversation but emphasize you’re not reading everything, just getting notifications for serious issues (like an SOS system). Invite them to be part of setting it up if possible, so it doesn’t feel sneaky. Some families even agree on certain ground rules, like “I won’t bring up stuff I see unless it’s truly concerning” – this can help the teen feel respected.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "4. App Permissions on Your Device:"
          ]
         },
         " If you install the Chatstat parent app on your phone, it will request the usual permissions like the ability to send you notifications (so you get alerts promptly). Granting notification permission is important for realtime alerts. It may also ask for permission to access files if you want to download a report or export something, but other than that, the app is mostly a portal and doesn’t need things like your location or contacts.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "5. School or Work Settings:"
          ]
         },
         " (This might not apply to you if you’re using Chatstat just at home, but for completeness:) If your child’s school or another organization provided Chatstat, they might have their own permission forms. For example, a school would send a consent form to parents to allow student monitoring. In such cases, you’d likely have a portal to give your okay, and the school’s admin would manage the actual Chatstat system.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         {
          "strong": [
           "6. Revoking Permissions / Access:"
          ]
         },
         " If at any point you’re not comfortable or you want to pause monitoring, you have control. You can unlink a social account from Chatstat (which stops monitoring that platform for your child). Or simply turn off notifications if you want a break (though the system will still log alerts unless fully unlinked or account deleted). Remember to also discuss with your child if you plan to stop or pause monitoring – that can be a positive conversation of gradually giving them more online responsibility as trust builds.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "So, in summary, “managing permissions” with Chatstat is mostly about who has access to the monitoring info and being transparent with your kids. The app tries to minimize how many technical hoops you need to jump through. Nonetheless, always be mindful about sharing access and make sure you’re comfortable with how your child’s data is being used – which, with Chatstat, is solely to protect them."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "46d674f4-4dec-3814-21d9-d69625242924"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Deleting Data or Your Account"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "You have full control over your Chatstat data. Whether you want to remove a specific item or delete your account entirely, the process is straightforward (and final, in the case of full deletion). Here’s how it works:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Deleting a Specific Alert or Log Entry:"
               ]
              },
              " Maybe you saw an alert, addressed it, and now you don’t want it lingering in the dashboard (especially if it was a misinterpretation or something resolved). In the Chatstat dashboard, each alert or log entry usually has a delete or “dismiss” option (often a trash can icon or swipe action). Clicking that will remove it from your view. Keep in mind, if the same issue happens again, a new alert could be generated, but the specific instance will be gone. Deleting an alert on one device (or account) will remove it across all (since it’s tied to the central account).",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Unlinking a Social Account: "
               ]
              },
              "If your child stops using a platform or you no longer want to monitor a particular account, you can unlink it. Go to your child’s profile settings in Chatstat, find the list of linked social accounts, and hit “Remove” or “Unlink” next to the one you want to delete. After confirming, Chatstat will stop monitoring that account immediately and will purge historical data from that platform in your dashboard. (Any exported reports you have from earlier won’t magically erase, of course – you’d have to delete those manually if needed.)",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Deleting Your Chatstat Account (Family use): "
               ]
              },
              "If you decide to stop using Chatstat altogether, you can delete your account. This will remove all data associated with your account – including all children profiles, linked accounts, alerts, logs, and your login itself. To do this, go to Account Settings (often found under your name or in a menu), and look for a “Delete Account” option. We might ask you to type your password again and confirm explicitly (we’ll likely show a warning like “This will permanently erase your data and cannot be undone. Are you sure?”). Once confirmed, the deletion process starts.",
              {
               "br": true
              },
              "‍"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "We typically process deletions promptly. Your account will be logged out and inaccessible. On the server side, data goes into a deletion queue. Most of it is purged immediately; some data (like in backups) will be overwritten within a short period per our data retention policy.",
                   {
                    "br": true
                   },
                   "‍"
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "If you have any trouble with self-service deletion (for example, if you can’t log in because you forgot your password – in which case reset your password first, then delete), you can always contact support to request deletion. For security, we may verify your identity before deleting if done via support request."
                  ]
                 }
                ]
               }
              ],
              "className": "box-border text-[16px] leading-[26px] mb-[10px] mt-[0] pl-[40px]",
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "School or Corporate Accounts: "
               ]
              },
              "If your account is part of a school or workplace deployment of Chatstat, the deletion might work a bit differently. You might not see a delete button, because typically the organization admin manages that. In such cases, you’d request the admin or support to remove your data. For instance, if a student leaves a school, the school’s Chatstat admin would delete or anonymize that student’s data."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Data After Deletion: "
               ]
              },
              "We ensure that after deletion, any personal data is unrecoverable. However, we may retain some very basic info for record-keeping – for example, an entry that “Account ID X was deleted on Y date” (without content) for audit logs, or if you contacted support, those emails might remain in our support system. These minimal traces are common and are solely for legal/operational purposes, not active monitoring data.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Can Data be Retrieved?"
               ]
              },
              " Once you delete your account, it’s gone. If you change your mind later, you’d have to create a new account from scratch. We cannot retrieve old alerts or settings post-deletion. So make sure you’ve exported anything you might want before deleting. Some parents, for instance, download a final report of alert history just as a keepsake/reference, then delete the account.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Deleting the App vs. Deleting Account: "
               ]
              },
              "Remember, deleting the Chatstat app from your phone does not delete your account or stop the service – it just removes the app interface. If you intend to fully stop monitoring, you should delete/unlink through the account as described, not just uninstall the app.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "We respect your right to be forgotten. Our goal is to make you feel in control at all times. If you have any hesitation or need help in the deletion process, reach out to our support team. We’d also love to know if there was a particular reason you chose to leave Chatstat (though that’s optional to share) – feedback helps us improve for others."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "46d674f4-4dec-3814-21d9-d6962524294c"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   }
  ]
 },
 {
  "containerClass": "main-container gap-87px overflow-visible box-border ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]",
  "id": "Tab 5",
  "active": false,
  "heading": "Troubleshooting & FAQs",
  "headingAttrs": {
   "data-anim": "slideInBottom",
   "data-anim-delay": "120",
   "data-anim-media": "all",
   "data-anim-offset": "0",
   "data-reveal": "1",
   "data-w-id": "7fba4bd3-b7ec-209e-4271-2fe27c13b574"
  },
  "items": [
   {
    "title": [
     "Why Can’t I See My Child’s Activity?"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "If your Chatstat dashboard seems empty or you suspect you’re not seeing everything your child is doing, here are some possible reasons and solutions:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Private Accounts: "
          ]
         },
         "The most frequent reason is that your child’s social media profile is set to private. Since Chatstat monitors public content only, a private profile means we can’t see any posts at all (except the bio or profile pic, which usually isn't useful for monitoring). *Solution:* Encourage your child to keep at least certain posts public or consider the trade-off – maybe they’re okay making one platform public for your monitoring (like TikTok), while keeping another private for personal friends. Alternatively, for a private account, Chatstat can’t help – you’d have to rely on them sharing directly with you or use a different approach.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "No Recent Activity:"
          ]
         },
         " It could simply be that your child hasn’t posted anything (publicly) since you set up Chatstat. If they’re more of a lurker (they scroll but don’t post/comment), or if it’s a busy week with school and they’re offline, you might not see new logs. *Solution:* Do a quick check by visiting their profile manually (the old fashioned way) to see when their last post was. Chatstat will catch it if it’s there publicly. Patience is fine here; not every day will have activity.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Incorrect Profile Handle:"
          ]
         },
         " When linking the profile, a small typo can throw things off. For example, if their Instagram is `@cool_kid_123` but you entered `@coolkid123` (without an underscore), that’s a different account. *Solution:* Double-check the spelling of the usernames/URLs you added. If you realize there was a mistake, remove the wrong one and add the correct profile.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Platform Limitations or Outages:"
          ]
         },
         " Occasionally, a social platform might change something or have an outage that disrupts Chatstat’s ability to fetch data. For instance, if Twitter (X) has an API change or rate limit, Chatstat might miss some tweets temporarily. *Solution:* These situations usually resolve on their own once we adjust on our end. You can check our #whats-new or support announcements if there’s a known issue. If it’s urgent, contact support.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Content Type Not Monitored:"
          ]
         },
         " Chatstat focuses on posts (text, captions, comments) and has some capability with images/videos (like scanning descriptions or certain AI vision scanning in images). However, if your child is mostly active in ways that aren’t easily monitored via public scraping – for example, live streaming, or ephemeral stories that are friends-only – Chatstat might not capture much. *Solution:* Ensure they know the limitations too. Maybe they think you’ll see their 24-hour story, but you won’t if it’s not public. Encourage them to let you know if something happened in those channels.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Was Content Deleted Quickly:"
          ]
         },
         " If your child (or someone else) posted something and then deleted it, Chatstat might have caught it (we do catch many deleted-post scenarios if it was public even briefly), but it depends on timing. If you heard from your child “Oh I posted this but took it down,” and you don’t see it in Chatstat, it could be the timing or maybe the content didn’t trigger an alert category. *Solution:* No action needed, but good to be aware. Also, praise them if they decided on their own to remove something inappropriate – that shows good judgment."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "- ",
         {
          "strong": [
           "Account Not Fully Set Up:"
          ]
         },
         " Ensure that the profile shows as “Active” or connected in your Chatstat dashboard. If it’s in a pending or error state (maybe the system couldn’t verify the profile), you might need to re-add it.",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "p": [
         "- ",
         {
          "strong": [
           "Multiple Profiles with Similar Names:"
          ]
         },
         " Rare, but if another person has a similar username and you accidentally monitored them, you’d see “activity” but it wouldn’t match your child’s actual doings. This is more likely if your child has a common name. *Solution:* Confirm by some known posts. If you’re seeing things that your child definitely didn’t post, double-check you have the right account linked."
        ]
       }
      ]
     },
     {
      "blocks": [
       {
        "p": [
         "In summary, if you’re not seeing activity, it’s often a privacy setting or simply no activity to show. Chatstat can’t override platform privacy, by design. Open a conversation with your child about it – maybe they’ll agree to post publicly now and then so you can stay in the loop, or maybe they’ll just tell you what they’ve been up to online the old way (talking!). And of course, if you think something’s wrong with Chatstat itself, don’t hesitate to #still-need-help."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7fba4bd3-b7ec-209e-4271-2fe27c13b579"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Troubleshooting App Connection Issues"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "If you’re encountering problems with the Chatstat app or connecting your accounts, try the following solutions:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Can’t Log In to the App:"
               ]
              },
              " Double-check that you’re using the correct email and password. If you recently changed your password via the website, make sure you use the new one on the app. If you forgot your password, use the “Forgot Password” link to reset it (see #how-to-reset-your-password).",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "App Not Updating / No Alerts Showing:"
               ]
              },
              " If the app opens but doesn’t show new information, pull-to-refresh (if available) or try closing and reopening the app. Ensure your internet connection is stable. If you’re on Wi-Fi behind a firewall (say at work or school), see if the content loads on cellular data – sometimes firewalls block things. Also, check if a new version of the app is available in the App Store/Play Store; an outdated app might have syncing issues.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Error Linking a Social Account:"
               ]
              },
              " If you get an error message while adding a child’s profile (like “profile not found” or “unable to connect”), a few things could be wrong:"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "The username/URL might be incorrect (see the tip under the previous FAQ about typos)."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "The social platform might be experiencing issues or blocking automated scraping temporarily (some platforms throw up CAPTCHAs if they suspect a bot; Chatstat handles most of these, but occasional friction can occur)."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "If it’s a platform that requires the profile to be public, ensure it is public first."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Try linking at a different time, or contact support if it consistently fails.",
                   {
                    "br": true
                   },
                   "‍"
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Delayed Notifications:"
               ]
              },
              " If alerts are reaching your app or email late (or not at all):"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Check your notification settings in Chatstat (see #managing-notifications). Perhaps you set them to daily summary by accident."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "On your phone, ensure Chatstat app notifications are allowed (in iOS Settings or Android App Settings). Sometimes notifications get silenced if you opted out initially."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "It’s also possible that a rare incident caused a delay on our servers. We strive for real-time, but there could be a slight lag if our system is under heavy load. If you suspect this is happening consistently, please inform support.",
                   {
                    "br": true
                   },
                   "‍"
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "App Freezes or Crashes (Mobile): "
               ]
              },
              "See #chatstat-app-crashing-or-freezing below for specific advice. Often a reinstall or update fixes it.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Web Dashboard Issues: "
               ]
              },
              "If you’re using Chatstat via a web browser and something isn’t working (like a button not responding or page not loading):"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Try logging out and back in."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Use a modern browser (Chrome, Firefox, Safari, Edge – and ensure it’s updated). Clear cache/cookies for Chatstat if things are behaving oddly."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Disable any heavy-duty ad blockers or script blockers for our site; while our site should work normally, aggressive extensions might interfere with our dashboard’s functionality.",
                   {
                    "br": true
                   },
                   "‍"
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Haven’t Received Verification Email: "
               ]
              },
              "If you signed up but didn’t get the email to verify your account, check your spam/junk folder. The email comes from a @chatstat.com address. If not found, request a new verification email via the site. Make sure you entered your email correctly when signing up (typos in email addresses are common!). If all else fails, contact support; we can manually verify you after some ID check.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Multiple Devices Sync:"
               ]
              },
              " If you use Chatstat on multiple devices (say phone and laptop), generally everything should sync. If you’re seeing different data on each, most likely one view is not refreshed. Refresh or log out/in. The data on the server is the master copy.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Stuck on “Connecting” or “Refreshing”: "
               ]
              },
              "If the app shows a forever spinner, it might be having trouble reaching our servers:"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Ensure the internet is working (open a web page to test)."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "It could be our service is undergoing maintenance (we try to schedule downtime off-peak and notify users). Check if our status page (if we have one) indicates any outage."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "As a last resort, try reinstalling the app or using the web version until resolved.",
                   {
                    "br": true
                   },
                   "‍"
                  ]
                 }
                ]
               }
              ],
              "className": "box-border text-[16px] leading-[26px] mb-[10px] mt-[0] pl-[40px]",
              "role": "list"
             }
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "If none of these steps solve your connection issues, please reach out through #contact-support. We’re here to help, and your feedback might also alert us to a new bug we can fix to improve Chatstat for everyone."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7fba4bd3-b7ec-209e-4271-2fe27c13b59f"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "How to Reset Your Password"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "Forgot your password or just want to change it for security? Here’s how you can reset your Chatstat account password:",
         {
          "br": true
         },
         "‍"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "From the Login Screen (Forgot Password): "
               ]
              },
              "On the Chatstat login page (either in the app or on the web), click the “Forgot Password?” link. You’ll be prompted to enter the email address associated with your account. After submitting, if that email exists in our system, we’ll send you a password reset email."
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   {
                    "strong": [
                     "Check Your Email: "
                    ]
                   },
                   "The message should arrive within a few minutes (usually it’s almost instant). If you don’t see it, check spam/junk folders. The email will contain a special link to reset your password. This link is typically time-limited (for security, maybe it expires in 1 hour)."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   {
                    "strong": [
                     "Click the Reset Link:"
                    ]
                   },
                   " Tapping the link will open a secure page where you can enter a new password. We’ll usually have some password requirements (like minimum 8 characters, etc.) which will be listed on that page. Choose a strong password that you haven’t used before – ideally a mix of letters (upper and lower case), numbers, and a symbol or two."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   {
                    "strong": [
                     "Confirmation: "
                    ]
                   },
                   "Submit the new password. You should see a confirmation that it’s been changed. Now you can log in with the new password."
                  ]
                 }
                ]
               }
              ],
              "className": "box-border text-[16px] leading-[26px] mb-[10px] mt-[0] pl-[40px]",
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "From Inside the App (Change Password):"
               ]
              },
              " If you remember your current password and are logged in, but just want to change it proactively:"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Go to Account Settings or Profile within the Chatstat dashboard. There is usually an option for Security or Password."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Select Change Password. You’ll likely need to input your current password once, then the new password twice for confirmation."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Save the changes. The next time you log in (or if prompted immediately), use the new password."
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "No Access to Email: "
               ]
              },
              "If for some reason you can’t access the email account you signed up with (e.g., you lost access to that email or it was a typo originally), this gets tricky. The password reset will go to that email by default for security. You would need to contact our support for help. We may ask for some account verification (like last 4 digits of a credit card on file if you have a subscription, or other identifying questions) to ensure we’re talking to the rightful account owner. Then we can assist in updating the email on file or verifying you and resetting the password."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Didn’t Receive Reset Email: "
               ]
              },
              "If you clicked “Forgot Password” and no email came:"
             ]
            },
            {
             "ul": {
              "items": [
               {
                "blocks": [
                 {
                  "p": [
                   "Double-check you entered the exact email you used for Chatstat. If you have multiple emails, try others that it might be under."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "Check spam folder, as mentioned. Also, some email providers might delay or block automated emails – give it a little time and try again."
                  ]
                 }
                ]
               },
               {
                "blocks": [
                 {
                  "p": [
                   "If still nothing, contact support. We can see if the reset emails are bouncing or going to a different address."
                  ]
                 }
                ]
               }
              ],
              "role": "list"
             }
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Password Reset Link Issues:"
               ]
              },
              " If the link says it’s invalid or expired, you might have waited too long or perhaps clicked an old email after already resetting. Use the “Forgot Password” again to get a fresh link, and use it promptly."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "After Resetting: "
               ]
              },
              "Once you successfully reset, any devices where you were logged in might ask you to log in again with the new password (for security, we invalidate sessions when a password changes). So if your phone app was logged in, it might log out – just log back in with the new password. This ensures if someone else had your old password, they can’t silently stay logged in."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Two-Factor Authentication (if enabled): "
               ]
              },
              "If you had 2FA turned on for Chatstat, resetting your password does not disable it. After resetting and logging in, you’ll still need your 2FA code. If you lost access to your 2FA device, that’s another issue – you’d need to go through account recovery with support.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "Regularly updating passwords is a good security practice. We encourage you to use a unique password for Chatstat (and all services) – that way a breach elsewhere won’t affect your Chatstat account. If you need any help during this process, our support team is ready to assist."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7fba4bd3-b7ec-209e-4271-2fe27c13b5f7"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   },
   {
    "title": [
     "Chatstat App Crashing or Freezing"
    ],
    "boxes": [
     {
      "blocks": [
       {
        "p": [
         "If the Chatstat app (on your iOS or Android device) is crashing, freezing, or otherwise misbehaving, try these troubleshooting steps:"
        ]
       },
       {
        "ul": {
         "items": [
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Update the App:"
               ]
              },
              " First, check if you have the latest version of the app from the App Store or Google Play Store. Many times, issues are fixed in updates. If an update is available, install it and see if the problem persists (the July 2025 update, for example, improved stability a lot)."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Restart the App:"
               ]
              },
              " Fully close the app (swipe it away from recent apps) and reopen it. On some devices, simply backing out might not close it completely, so make sure it’s not running in the background before you relaunch."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Restart Your Device: "
               ]
              },
              "A good old reboot of your phone or tablet can clear out any hung processes or memory issues that might cause apps to crash."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Clear Cache (Android): "
               ]
              },
              "If you’re on Android, you can go to system Settings > Apps > Chatstat > Storage and hit “Clear cache.” This won’t delete your login or any data on our server; it just removes temporary files. Try launching after this."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Reinstall the App: "
               ]
              },
              "If the above didn’t help, uninstall the Chatstat app entirely, then reinstall it from the store. After reinstalling, you’ll need to log in again, but this can often cure weird crashes by ensuring you have a fresh, clean instance of the app."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Check Device Compatibility: "
               ]
              },
              "Make sure your device meets the minimum requirements (we require a reasonably recent OS version, e.g., Android 8.0+ or iOS 13+). If you’re on an older OS, consider updating your device OS if possible. If you’re on an ancient device that can’t update and the app is incompatible, you might use the web dashboard via the device’s browser as a workaround."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Low Storage or Memory:"
               ]
              },
              " If your device is critically low on storage, apps can misbehave. Ensure you have some free space. Similarly, if a lot of apps are open, your device might be low on RAM. Closing other apps can free memory."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Specific Actions Causing Crash: "
               ]
              },
              "Notice if the crash happens when you do something specific, like tapping a certain notification or opening a particular page (maybe the “What’s New” section). This info can help. If it’s reproducible (crashes every time you do X), definitely report that to us so we can fix it. Meanwhile, avoid that action if possible or use the web interface for that particular feature."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Device Logs: "
               ]
              },
              "Power users: if you know how, grabbing a crash log from your device (via Android Logcat or iOS Xcode console) and sharing it with us can speed up identifying the glitch. But that’s optional and more for the tech-savvy."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Contact Support: "
               ]
              },
              "If you’ve tried everything and it’s still crashing frequently, reach out to #contact-support. Provide details: your device model, OS version, app version, and what you were doing when it crashes. We take crash reports seriously and will work to resolve the issue. In some cases, we might already have a fix in the works or can offer a beta version with a patch."
             ]
            }
           ]
          },
          {
           "blocks": [
            {
             "p": [
              {
               "strong": [
                "Interim Solution: "
               ]
              },
              "While waiting for a fix, remember you can always use our service via a web browser (on mobile or desktop). The web dashboard has nearly all the same functionality, and it might be more stable if the issue is isolated to the app.",
              {
               "br": true
              },
              "‍"
             ]
            }
           ]
          }
         ],
         "role": "list"
        }
       },
       {
        "p": [
         "We strive to make the app experience smooth, but a variety of devices and OS versions means bugs can slip through. Thank you for your patience and for reporting any persistent issues – it helps us improve Chatstat for everyone."
        ]
       }
      ]
     }
    ],
    "wrapperAttrs": {
     "data-anim": "slideInBottom",
     "data-anim-delay": "150",
     "data-anim-media": "all",
     "data-anim-offset": "0",
     "data-reveal": "1",
     "data-w-id": "7fba4bd3-b7ec-209e-4271-2fe27c13b63c"
    },
    "dropdownAttrs": {
     "data-delay": "0",
     "data-hover": "false"
    }
   }
  ]
 }
];
