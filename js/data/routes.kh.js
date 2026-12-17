// Cambodia transport routes — intercity plus outbound cross-border. Each option
// lists a guidance price range, journey time, frequency, comfort note and how to book.
// Figures change with season and operator, so confirm before travel.
export const ROUTES_KH = [
  {
    "id": "kh-phnompenh-siemreap",
    "from": "Phnom Penh",
    "to": "Siem Reap",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "VIP bus",
        "durationHrs": [
          5.5,
          6.5
        ],
        "price": {
          "low": 17,
          "high": 35,
          "currency": "USD"
        },
        "freq": "several daily, morning, noon and overnight",
        "comfort": "Reclining seats, air-con, Wi-Fi, charging points, onboard snacks and a rest stop; the most reliable operator class on the route.",
        "bookVia": "Giant Ibis direct, or BookMeBus / 12Go",
        "recommended": true,
        "notes": "National Road 6 is fully paved; Giant Ibis and Mekong Express are the safest-driving operators. Sleeper-class overnight services exist but the daytime VIP is the comfortable default."
      },
      {
        "mode": "Standard tourist bus",
        "durationHrs": [
          6,
          7.5
        ],
        "price": {
          "low": 10,
          "high": 16,
          "currency": "USD"
        },
        "freq": "very frequent throughout the day",
        "comfort": "Air-con coaches with more stops; quality varies widely between budget operators.",
        "bookVia": "BookMeBus, 12Go or redBus",
        "recommended": false,
        "notes": "Cheaper local operators may overload seats and stop often. Stick to named brands for predictable timing."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 13,
          "high": 18,
          "currency": "USD"
        },
        "freq": "multiple daily departures",
        "comfort": "Faster than big buses but cramped; drivers can be aggressive. Suited to those prioritising speed over space.",
        "bookVia": "12Go or Bookaway",
        "recommended": false,
        "notes": "There is no scheduled passenger train on this corridor; the choice is road or air."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          0.7,
          1
        ],
        "price": {
          "low": 70,
          "high": 160,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "40-minute hop; total door-to-door time saving is modest once airport transfers are added.",
        "bookVia": "Cambodia Angkor Air / Air Cambodia, AirAsia Cambodia",
        "recommended": false,
        "notes": "Only worth it if you value time over money; the bus is the standard tourist choice."
      }
    ],
    "sources": [
      {
        "org": "Move to Cambodia — Review: Giant Ibis buses, Phnom Penh to Siem Reap",
        "url": "https://movetocambodia.com/transportation/review-giant-ibis-buses-phnom-penh-siem-reap/"
      }
    ]
  },
  {
    "id": "kh-phnompenh-battambang",
    "from": "Phnom Penh",
    "to": "Battambang",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "VIP bus",
        "durationHrs": [
          5,
          6.5
        ],
        "price": {
          "low": 12,
          "high": 22,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "Air-con coach with reclining seats and a mid-route rest stop; comfortable and predictable with Giant Ibis or Mekong Express.",
        "bookVia": "Giant Ibis direct, BookMeBus or 12Go",
        "recommended": true,
        "notes": "Around 290 km via National Roads 5/6. Daytime departures give river-and-rice-field scenery."
      },
      {
        "mode": "Standard bus",
        "durationHrs": [
          5.5,
          8
        ],
        "price": {
          "low": 7,
          "high": 12,
          "currency": "USD"
        },
        "freq": "frequent",
        "comfort": "Budget coaches with frequent stops; basic but adequate.",
        "bookVia": "redBus or CheckMyBus",
        "recommended": false,
        "notes": "Cambolink21 and Airbus run this route alongside the premium brands."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          4.5,
          5.5
        ],
        "price": {
          "low": 9,
          "high": 13,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Quicker with fewer stops but tight legroom; Larryta Express is a common operator.",
        "bookVia": "Bookaway or 12Go",
        "recommended": false,
        "notes": "Best for travellers wanting the fastest road option."
      },
      {
        "mode": "Train",
        "durationHrs": [
          6,
          7
        ],
        "price": {
          "low": 8,
          "high": 8,
          "currency": "USD"
        },
        "freq": "Northern Line, roughly daily, schedule varies",
        "comfort": "Slow but scenic and stable Royal Railway service; a relaxed novelty rather than a fast option.",
        "bookVia": "Royal Railway (royal-railway.com.kh) or at the station",
        "recommended": false,
        "notes": "Confirm the Northern Line timetable locally, as departures are limited and subject to change. Cambodia Train Guide (2026) confirms the Northern Line's 06:40 Phnom Penh departure and 13:00 Battambang arrival (about 6h20), matching this duration band; it does not list current fares."
      }
    ],
    "sources": [
      {
        "org": "Cambodia Train Guide — Timetable",
        "url": "https://www.cambodiatrainguide.com/timetable/"
      }
    ]
  },
  {
    "id": "kh-phnompenh-sihanoukville",
    "from": "Phnom Penh",
    "to": "Sihanoukville",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "VIP bus (expressway)",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 10,
          "high": 25,
          "currency": "USD"
        },
        "freq": "very frequent throughout the day",
        "comfort": "Modern coaches running the Phnom Penh-Sihanoukville Expressway, cutting the trip to roughly three hours; the fastest and smoothest road option.",
        "bookVia": "Giant Ibis, Vireak Buntham or BookMeBus / 12Go",
        "recommended": true,
        "notes": "Confirm the bus actually uses the expressway; older National Road 4 services take longer. Sihanoukville is heavily developed with casinos, so most travellers use it only as a ferry gateway to the islands. VisitKohRong (2026) names Cambodia Post VIP and Bayon VIP at USD 8-10 as the newer, recommended expressway operators; lowered the low end slightly to match."
      },
      {
        "mode": "Standard bus",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 10,
          "high": 15,
          "currency": "USD"
        },
        "freq": "very frequent",
        "comfort": "Air-con coaches on National Road 4 with stops; serviceable budget choice.",
        "bookVia": "redBus or CheckMyBus",
        "recommended": false,
        "notes": "Larryta and VET Air Bus among many operators."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 11,
          "high": 16,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Fast but cramped; door-to-door pickup sometimes offered.",
        "bookVia": "12Go or Bookaway",
        "recommended": false,
        "notes": "Useful if departure timing matters more than space."
      },
      {
        "mode": "Train",
        "durationHrs": [
          5.5,
          6
        ],
        "price": {
          "low": 10,
          "high": 12,
          "currency": "USD"
        },
        "freq": "Southern Line, limited days, check schedule",
        "comfort": "Royal Railway service via Takeo, Kampot and Kep; scenic and stable but much slower than the expressway bus.",
        "bookVia": "Royal Railway or at the station",
        "recommended": false,
        "notes": "Departures are limited; verify the current Southern Line timetable before relying on it. Cambodia Train Guide (2026) confirms the Southern Line's 07:00 Phnom Penh departure and 12:40 Sihanoukville arrival (about 5h40), matching this duration band."
      }
    ],
    "sources": [
      {
        "org": "VisitKohRong — Phnom Penh to Sihanoukville 2026 Travel Guide",
        "url": "https://www.visitkohrong.com/phnom-penh-to-sihanoukville/"
      },
      {
        "org": "Cambodia Train Guide — Timetable",
        "url": "https://www.cambodiatrainguide.com/timetable/"
      }
    ]
  },
  {
    "id": "kh-phnompenh-kampot",
    "from": "Phnom Penh",
    "to": "Kampot",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 8,
          "high": 12,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "The quickest road option with fewer stops; tight but acceptable for the short run.",
        "bookVia": "12Go or Bookaway",
        "recommended": true,
        "notes": "Around 148 km. Kampot is a relaxed riverside town; minivans are the locals' default for this distance."
      },
      {
        "mode": "VIP bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 8,
          "high": 13,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "Giant Ibis and similar offer comfortable air-con coaches; more space than a minivan.",
        "bookVia": "Giant Ibis or BookMeBus",
        "recommended": false,
        "notes": "Slightly slower than the minivan but more comfortable for nervous passengers."
      },
      {
        "mode": "Standard bus",
        "durationHrs": [
          3.5,
          4.5
        ],
        "price": {
          "low": 6,
          "high": 10,
          "currency": "USD"
        },
        "freq": "frequent",
        "comfort": "Budget coach with stops; cheapest way down.",
        "bookVia": "redBus or CheckMyBus",
        "recommended": false,
        "notes": "Some services continue to Kep or Sihanoukville."
      }
    ],
    "sources": [
      {
        "org": "Move to Cambodia — How to get from Phnom Penh to Kampot (and vice-versa)",
        "url": "https://movetocambodia.com/transportation/how-to-get-from-phnom-penh-to-kampot-and-vice-versa/"
      }
    ]
  },
  {
    "id": "kh-phnompenh-kep",
    "from": "Phnom Penh",
    "to": "Kep",
    "country": "kh",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 9,
          "high": 13,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Fastest direct option; many services run Phnom Penh-Kampot-Kep so Kep can be the second stop.",
        "bookVia": "12Go or Bookaway",
        "recommended": true,
        "notes": "Around 170 km. Confirm whether your service is direct to Kep or requires a change in Kampot."
      },
      {
        "mode": "Bus",
        "durationHrs": [
          3.5,
          4.5
        ],
        "price": {
          "low": 8,
          "high": 13,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "Air-con coaches; comfortable but with more stops along National Road 3.",
        "bookVia": "Giant Ibis, BookMeBus or redBus",
        "recommended": false,
        "notes": "Kep is small and quiet, known for its crab market and seafood; many travellers pair it with Kampot."
      }
    ],
    "sources": [
      {
        "org": "Giant Ibis — Phnom Penh to Kep",
        "url": "https://giantibis.com/routes/phnom-penh-to-kep"
      },
      {
        "org": "12Go — Phnom Penh to Kep",
        "url": "https://12go.asia/en/travel/phnom-penh/kep"
      }
    ]
  },
  {
    "id": "kh-kampot-kep",
    "from": "Kampot",
    "to": "Kep",
    "country": "kh",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          0.4,
          0.8
        ],
        "price": {
          "low": 3,
          "high": 6,
          "currency": "USD"
        },
        "freq": "frequent throughout the day",
        "comfort": "Quick 25 km shared hop; basic but fine for the short distance.",
        "bookVia": "Guesthouse desks, 12Go or on the spot",
        "recommended": true,
        "notes": "The cheapest and most frequent link between the two towns."
      },
      {
        "mode": "Tuk-tuk / private car",
        "durationHrs": [
          0.5,
          0.9
        ],
        "price": {
          "low": 10,
          "high": 20,
          "currency": "USD"
        },
        "freq": "on demand",
        "comfort": "Door-to-door and flexible; a remork (large tuk-tuk) is comfortable for two with luggage.",
        "bookVia": "Hail locally or via your guesthouse",
        "recommended": false,
        "notes": "Price is for the whole vehicle and is negotiable; agree the fare before departing."
      }
    ],
    "sources": [
      {
        "org": "12Go — Kampot to Kep",
        "url": "https://12go.asia/en/travel/kampot/kep"
      },
      {
        "org": "Wikivoyage — Kampot (Go next)",
        "url": "https://en.wikivoyage.org/wiki/Kampot#Go_next"
      }
    ]
  },
  {
    "id": "kh-kampot-sihanoukville",
    "from": "Kampot",
    "to": "Sihanoukville",
    "country": "kh",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 8,
          "high": 12,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Most common option for this 100 km run; cramped but direct.",
        "bookVia": "12Go or Bookaway",
        "recommended": true,
        "notes": "Useful as a stepping stone to the Koh Rong ferries. Confirm pickup point, as some services use the bus station outside town."
      },
      {
        "mode": "Bus",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 6,
          "high": 10,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "Air-con coaches; more legroom than a minivan but fewer departures.",
        "bookVia": "BookMeBus or redBus",
        "recommended": false,
        "notes": "VIP buses tend to be quicker than economy services."
      },
      {
        "mode": "Private taxi",
        "durationHrs": [
          1.5,
          2.5
        ],
        "price": {
          "low": 40,
          "high": 50,
          "currency": "USD"
        },
        "freq": "on demand",
        "comfort": "Fastest and most flexible; door-to-door with luggage space.",
        "bookVia": "Guesthouse or local taxi operators",
        "recommended": false,
        "notes": "Worth splitting among a group; agree the price in advance."
      }
    ],
    "sources": [
      {
        "org": "12Go — Kampot to Sihanoukville",
        "url": "https://12go.asia/en/travel/kampot/sihanoukville"
      },
      {
        "org": "Wikivoyage — Kampot (Go next)",
        "url": "https://en.wikivoyage.org/wiki/Kampot#Go_next"
      }
    ]
  },
  {
    "id": "kh-siemreap-battambang",
    "from": "Siem Reap",
    "to": "Battambang",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 6,
          "high": 12,
          "currency": "USD"
        },
        "freq": "several daily including 1-2 night services",
        "comfort": "Air-con coaches on a straightforward paved route; Giant Ibis and Mekong Express are the comfortable choices.",
        "bookVia": "Giant Ibis, BookMeBus or 12Go",
        "recommended": true,
        "notes": "The fast, reliable, year-round option between the two towns."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 6,
          "high": 10,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Direct and quick but cramped.",
        "bookVia": "12Go or Bookaway",
        "recommended": false,
        "notes": "Similar timing to the bus at a slightly lower fare."
      },
      {
        "mode": "Slow boat",
        "durationHrs": [
          6,
          8
        ],
        "price": {
          "low": 22,
          "high": 30,
          "currency": "USD"
        },
        "freq": "wet season only, roughly daily when running",
        "comfort": "Memorable scenic journey through floating villages and waterways, but long, exposed and weather-dependent.",
        "bookVia": "Angkor Express Boat or guesthouse desks",
        "recommended": false,
        "notes": "Service is typically suspended in the dry season (around March to June/July) when water levels drop. Confirm it is running before counting on it; foreigners pay more than locals. Cambodia Kingdom (2026) quotes USD 20-25 for this season (roughly July-March, peaking September-November); widened the low end slightly to match."
      }
    ],
    "sources": [
      {
        "org": "Cambodia Kingdom — Siem Reap to Battambang 2026: Bus, Boat & Taxi Guide",
        "url": "https://cambodiakingdom.com/getting-here/routes/siem-reap-to-battambang"
      }
    ]
  },
  {
    "id": "kh-phnompenh-kampongcham",
    "from": "Phnom Penh",
    "to": "Kampong Cham",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus / minivan",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 5,
          "high": 10,
          "currency": "USD"
        },
        "freq": "About 15 departures daily, roughly 07:30-21:30",
        "comfort": "Sealed highway the whole way (National Road 7), one of the most frequently served domestic routes in the country.",
        "bookVia": "Mekong Express, Ekareach Express, Kampong Cham Express or Giant Ibis, direct or via Camboticket/Bookaway/Bookmebus",
        "recommended": true,
        "notes": "LuxCity (2026): fares from about USD 5, roughly 3 hours; named operators include Mekong Express (08:15, 13:00, 16:35), Ekareach Express (7 departures from 07:30 to 18:00) and Giant Ibis (08:00, 14:45). Kampong Cham's own long bridge over the Mekong makes it a common stop en route further north/east."
      }
    ],
    "sources": [
      {
        "org": "LuxCity — Bus from Phnom Penh to Kampong Cham: The guide from A-Z",
        "url": "https://luxcity.com/blog/bus-from-phnom-penh-to-kampong-cham"
      }
    ]
  },
  {
    "id": "kh-phnompenh-kratie",
    "from": "Phnom Penh",
    "to": "Kratie",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          5,
          6.5
        ],
        "price": {
          "low": 8,
          "high": 15,
          "currency": "USD"
        },
        "freq": "several daily",
        "comfort": "Air-con coaches up National Road 7; the most comfortable way to reach the Irrawaddy-dolphin town.",
        "bookVia": "BookMeBus, redBus or 12Go",
        "recommended": true,
        "notes": "Around 340 km. Operators include Virak Buntham and SRL Transport."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          4.5,
          5.5
        ],
        "price": {
          "low": 10,
          "high": 14,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Faster but cramped; common for onward connections to Stung Treng and Banlung.",
        "bookVia": "Bookaway or 12Go",
        "recommended": false,
        "notes": "Good if you intend to continue north the same day."
      }
    ],
    "sources": [
      {
        "org": "Cambodia Trains — Travel from Phnom Penh to Kratie",
        "url": "https://cambodiatrains.info/travel-from-phnom-penh-to-kratie/"
      }
    ]
  },
  {
    "id": "kh-phnompenh-stungtreng",
    "from": "Phnom Penh",
    "to": "Stung Treng",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          6.75,
          9
        ],
        "price": {
          "low": 14,
          "high": 20,
          "currency": "USD"
        },
        "freq": "4 daily, morning to evening",
        "comfort": "The direct long-haul run up National Road 7 — the same daily Phnom Penh-to-Laos service Wikivoyage says passes through Stung Treng in the afternoon.",
        "bookVia": "12Go, BookMeBus or the bus station in Phnom Penh",
        "recommended": true,
        "notes": "12Go (2026) lists fares from THB 470 (about USD 14) with 4 daily departures over 338 km. Operators: Airbus, Angkor Guide Adventure, Virak Buntham Express. Breaking the trip at Kratie (5-6.5 hours, see the Phnom Penh-Kratie route above) then the Kratie-Stung Treng leg is the more flexible alternative."
      }
    ],
    "sources": [
      {
        "org": "12Go — Phnom Penh to Stung Treng",
        "url": "https://12go.asia/en/travel/phnom-penh/stung-treng"
      },
      {
        "org": "Wikivoyage — Stung Treng",
        "url": "https://en.wikivoyage.org/wiki/Stung_Treng"
      }
    ]
  },
  {
    "id": "kh-kratie-stungtreng",
    "from": "Kratie",
    "to": "Stung Treng",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          1.75,
          2.5
        ],
        "price": {
          "low": 6,
          "high": 8,
          "currency": "USD"
        },
        "freq": "3 daily, morning to early afternoon",
        "comfort": "Sealed National Road 7 the whole way — the stepping stone most travellers use between Kratie and the Laos border or Ratanakiri.",
        "bookVia": "12Go or guesthouse desks in either town",
        "recommended": true,
        "notes": "12Go (2026) lists fares from THB 202 (about USD 6) with 3 daily departures over 96 km, matching the \"about USD 6\" already quoted on the Kratie-Banlung route below. Wikivoyage's older estimate of 4-5 hours predates the road upgrade it itself describes (\"Chinese money has made the roads a joy\"); 12Go's current fastest time is under 2 hours. Operator: Airbus."
      }
    ],
    "sources": [
      {
        "org": "12Go — Kratie to Stung Treng",
        "url": "https://12go.asia/en/travel/kratie/stung-treng"
      },
      {
        "org": "Wikivoyage — Stung Treng",
        "url": "https://en.wikivoyage.org/wiki/Stung_Treng"
      }
    ]
  },
  {
    "id": "kh-kratie-banlung",
    "from": "Kratie",
    "to": "Banlung",
    "country": "kh",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          3.5,
          5
        ],
        "price": {
          "low": 8,
          "high": 12,
          "currency": "USD"
        },
        "freq": "morning departures, limited daily",
        "comfort": "The standard way into Ratanakiri province; basic shared van, often full, frequently routed via Stung Treng.",
        "bookVia": "Guesthouse desks, Bookaway or 12Go",
        "recommended": true,
        "notes": "Around 240 km. Departures cluster in the morning; book the day before. Some travellers split the trip with a change in Stung Treng (Kratie-Stung Treng about USD 6, Stung Treng-Banlung about USD 7)."
      },
      {
        "mode": "Bus",
        "durationHrs": [
          4.5,
          6
        ],
        "price": {
          "low": 8,
          "high": 13,
          "currency": "USD"
        },
        "freq": "limited, often via Stung Treng",
        "comfort": "Larger coaches run on parts of the route but timings into Banlung are sparse; minivans dominate.",
        "bookVia": "BookMeBus or local operators",
        "recommended": false,
        "notes": "Direct big-bus service is irregular; confirm whether a transfer is needed."
      }
    ],
    "sources": [
      {
        "org": "12Go — Kratie to Banlung",
        "url": "https://12go.asia/en/travel/kratie/banlung"
      },
      {
        "org": "Wikivoyage — Banlung (By bus)",
        "url": "https://en.wikivoyage.org/wiki/Banlung#By_bus"
      }
    ]
  },
  {
    "id": "kh-phnompenh-senmonorom",
    "from": "Phnom Penh",
    "to": "Sen Monorom",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Express minivan",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 11,
          "high": 15,
          "currency": "USD"
        },
        "freq": "2 daily (around 7:00 and 13:00)",
        "comfort": "9-15 seat minivans with advance seat reservations; the Mondulkiri highway is paved the whole way.",
        "bookVia": "TCT Mondulkiri Express, Kim Seng Express, or Virak Buntham (12Go or direct)",
        "recommended": true,
        "notes": "movetocambodia.com (2026): three named operators run this corridor — TCT Mondulkiri Express (168E Street 169), Kim Seng Express (1 Street 336, behind Sokimex) and Virak Buntham Mondulkiri Express (Street 199, Olympic Market) — all around $11-15 plus a service charge, 5-6 hours. Later morning departures (8-9am) exist only in peak season; book the 7am or 1pm services to be sure of a seat. Virak Buntham's night-bus safety reputation does not apply to this daytime route."
      }
    ],
    "sources": [
      {
        "org": "Move to Cambodia — Phnom Penh to Mondulkiri",
        "url": "https://movetocambodia.com/mondulkiri/phnom-penh-to-mondulkiri/"
      }
    ]
  },
  {
    "id": "kh-sihanoukville-kohrong",
    "from": "Sihanoukville",
    "to": "Koh Rong",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Speed ferry",
        "durationHrs": [
          0.5,
          1.1
        ],
        "price": {
          "low": 11,
          "high": 25,
          "currency": "USD"
        },
        "freq": "roughly hourly, around 7 daily, approx 08:00-17:00",
        "comfort": "Fast enclosed catamarans (around 30-45 minutes); the standard and most comfortable crossing. Tickets are usually open-return and valid for several days.",
        "bookVia": "Buva Sea or Speed Ferry Cambodia, direct or via 12Go",
        "recommended": true,
        "notes": "Departs from the Serendipity / Ochheuteal pier area. A return ticket is typically only a little more than one-way, so buy the round trip. Specify Koh Rong (Koh Touch) versus Koh Rong Sanloem when booking."
      },
      {
        "mode": "Slow boat",
        "durationHrs": [
          1.5,
          2.5
        ],
        "price": {
          "low": 5,
          "high": 10,
          "currency": "USD"
        },
        "freq": "limited, roughly daily",
        "comfort": "Cheap local wooden boats; slow, exposed and far less frequent, mainly used for cargo and budget travel.",
        "bookVia": "At the pier",
        "recommended": false,
        "notes": "Crossings can be rough in poor weather; the speed ferry is safer and more reliable."
      }
    ],
    "sources": [
      {
        "org": "Backpackers Wanderlust — Sihanoukville to Koh Rong: How To Get To All Beaches",
        "url": "https://www.backpackerswanderlust.com/sihanoukville-to-koh-rong/"
      }
    ]
  },
  {
    "id": "kh-sihanoukville-kohrongsanloem",
    "from": "Sihanoukville",
    "to": "Koh Rong Sanloem",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Speed ferry",
        "durationHrs": [
          0.5,
          1
        ],
        "price": {
          "low": 13,
          "high": 20,
          "currency": "USD"
        },
        "freq": "Several daily, roughly 08:00-15:00",
        "comfort": "Fast enclosed catamarans/speedboats, the same operators and pier used for the Koh Rong crossing, just a different drop point; open-return tickets are usually only a little more than one-way.",
        "bookVia": "Island Speed Ferry, Buva Sea Cambodia, Speed Ferry Cambodia or GTVC Speedboat, direct or via 12Go",
        "recommended": true,
        "notes": "Ferryhopper (2026) lists fares from about EUR 14 (roughly USD 15) one-way from Sihanoukville's Soon Noeng Pier, 30-60 minutes depending on the boat. Specify Koh Rong Sanloem rather than plain Koh Rong when booking - the two islands share operators and nearby piers but are different stops. Fares and the number of daily sailings drop outside the Nov-Apr dry season."
      }
    ],
    "sources": [
      {
        "org": "Ferryhopper — Koh Rong Sanloem ferries",
        "url": "https://www.ferryhopper.com/en/ferries/cambodia/koh-rong-sanloem"
      }
    ]
  },
  {
    "id": "kh-phnompenh-kohkong",
    "from": "Phnom Penh",
    "to": "Koh Kong",
    "country": "kh",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 10,
          "high": 18,
          "currency": "USD"
        },
        "freq": "several daily, first around 06:15, last late evening",
        "comfort": "Air-con coaches via National Road 4 then the coastal highway; the comfortable mainstream option toward the Thai border region and Koh Kong's Cardamom ecotourism.",
        "bookVia": "Virak Buntham, VET Air Bus or BookMeBus / redBus",
        "recommended": true,
        "notes": "Around 270 km. Many travellers used this en route to Thailand, but note the Cham Yeam-Hat Lek land border to Thailand is closed in 2026 (see cross-border routes). LuxCity (2026) lists fares from about USD 10 (Olongpich, 5 hours) to Virak Buntham's roughly 6h45 service; corrected the low end down slightly to match."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          4.5,
          5.5
        ],
        "price": {
          "low": 12,
          "high": 16,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "Faster but cramped; door-to-door pickup sometimes offered.",
        "bookVia": "12Go or Bookaway",
        "recommended": false,
        "notes": "Useful for reaching Koh Kong town and onward to Koh Kong island or Tatai."
      }
    ],
    "sources": [
      {
        "org": "LuxCity — How to travel from Phnom Penh to Koh Kong by Bus",
        "url": "https://luxcity.com/blog/bus-from-phnom-penh-to-koh-kong"
      }
    ]
  },
  {
    "id": "kh-siemreap-bangkok",
    "from": "Siem Reap",
    "to": "Bangkok",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Poipet-Aranyaprathet (CLOSED in 2026)",
    "crossing": "x-th-kh-poipet",
    "visa": {
      "note": "Thailand grants visa-exempt entry to many Western passports (30 days since 15 September 2026); most others need an eVisa. HOWEVER the Poipet-Aranyaprathet land crossing is closed for tourist travel in 2026 due to the Thailand-Cambodia border conflict, so the overland bus is not operating. Arrival is by air; standard Thai entry rules apply at Bangkok airports."
    },
    "scamWarnings": [
      "Even before the closure, Poipet was notorious for fake visa offices and inflated e-Arrival or 'border fee' charges; the Thai eVisa or visa-exemption is free or fixed-price and should only be arranged through official channels.",
      "Beware any agent in Siem Reap selling a 'direct bus to Bangkok' in 2026 despite the border being closed; such tickets may strand you at the frontier or be outright fraudulent."
    ],
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1.1,
          1.4
        ],
        "price": {
          "low": 100,
          "high": 250,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "About 1h15 nonstop; the only practical way to combine Siem Reap and Bangkok while the land border is shut.",
        "bookVia": "Bangkok Airways, Thai AirAsia or Thai Airways via airline sites or aggregators",
        "recommended": true,
        "notes": "As of 2026 the Poipet land border is closed to tourists, so the formerly popular direct bus (Nattakan/Transport Co, about USD 28, roughly 9-12 hours) is suspended. Verify the current border status before any overland attempt."
      },
      {
        "mode": "Direct bus (SUSPENDED)",
        "durationHrs": [
          9,
          13
        ],
        "price": {
          "low": 25,
          "high": 35,
          "currency": "USD"
        },
        "freq": "not operating in 2026",
        "comfort": "Pre-conflict, a single through-bus crossed at Poipet with no minivan transfer; convenient when running.",
        "bookVia": "Previously Nattakan / 12Go (currently unavailable)",
        "recommended": false,
        "notes": "Listed for reference only. This service does not run while the Poipet-Aranyaprathet border is closed; do not book overland Bangkok-Siem Reap travel in 2026 without confirming reopening through official advisories."
      }
    ],
    "sources": [
      {
        "org": "Cambodia Kingdom — Thailand-Cambodia Border Status 2026: Closed, Fly Instead",
        "url": "https://cambodiakingdom.com/getting-here/thailand-cambodia-border"
      }
    ]
  },
  {
    "id": "kh-phnompenh-hochiminhcity",
    "from": "Phnom Penh",
    "to": "Ho Chi Minh City",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Bavet-Moc Bai",
    "visa": {
      "note": "Most travellers need a Vietnam e-visa (around USD 25, single or multiple entry, up to 90 days) arranged online before travel; visa-on-arrival is NOT available at the Moc Bai land border. Select 'Moc Bai landport' as your entry point on the e-visa or you may be refused entry. Some nationalities enjoy short visa-free stays. Cambodia is exited at Bavet with no visa needed to leave."
    },
    "scamWarnings": [
      "At Bavet-Moc Bai some bus staff or fixers ask for a small 'stamp fee' or 'processing fee' to speed your passport through; entry and exit stamps are free, so politely decline.",
      "Do not let anyone keep your passport longer than the actual stamping; collect it back at the window yourself and confirm your e-visa entry port reads Moc Bai before boarding."
    ],
    "options": [
      {
        "mode": "VIP bus",
        "durationHrs": [
          6,
          7
        ],
        "price": {
          "low": 25,
          "high": 35,
          "currency": "USD"
        },
        "freq": "several daily, mainly morning",
        "comfort": "Through coach over roughly 240 km with Wi-Fi, air-con and free Phnom Penh hotel pickup; staff shepherd passengers through both immigration posts.",
        "bookVia": "Giant Ibis direct, or 12Go / Baolau",
        "recommended": true,
        "notes": "Giant Ibis is the most reliable operator; departures around 08:00 and 09:45. The border stop adds roughly 30-45 minutes."
      },
      {
        "mode": "Standard cross-border bus",
        "durationHrs": [
          6.5,
          8
        ],
        "price": {
          "low": 15,
          "high": 25,
          "currency": "USD"
        },
        "freq": "frequent throughout the day",
        "comfort": "Budget operators (Kumho, Khai Nam, Sapaco and others) run the same route more cheaply with more stops and variable comfort.",
        "bookVia": "12Go, Baolau or redBus",
        "recommended": false,
        "notes": "Fine for budget travellers; choose a named operator and keep your passport and e-visa printout handy at the border."
      }
    ],
    "sources": [
      {
        "org": "Giant Ibis Transport — Phnom Penh to Ho Chi Minh route page",
        "url": "https://giantibis.com/routes/phnom-penh-to-ho-chi-minh"
      }
    ]
  },
  {
    "id": "kh-phnompenh-bangkok",
    "from": "Phnom Penh",
    "to": "Bangkok",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Poipet-Aranyaprathet (CLOSED in 2026)",
    "crossing": "x-th-kh-poipet",
    "visa": {
      "note": "Thailand offers visa exemption (30 days since 15 September 2026) to many Western passports and an eVisa for others, with standard rules at Bangkok airports. The land borders with Cambodia, including Poipet-Aranyaprathet, are closed to tourist crossings in 2026 because of the border conflict, so direct buses are suspended and entry is by air."
    },
    "scamWarnings": [
      "Ignore agents who claim to sell a working overland Phnom Penh-Bangkok bus in 2026; the border is closed and such tickets risk leaving you stranded at the frontier.",
      "For flights, book through the airline or a reputable aggregator rather than unverified street agents offering 'discount' international tickets."
    ],
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1,
          1.3
        ],
        "price": {
          "low": 60,
          "high": 200,
          "currency": "USD"
        },
        "freq": "multiple daily",
        "comfort": "About 1h nonstop; the only practical option while the land border is closed.",
        "bookVia": "Thai Vietjet, Cambodia Airways, Air Cambodia, Bangkok Airways or Thai AirAsia",
        "recommended": true,
        "notes": "Budget carriers can be very cheap if booked ahead; June is typically among the cheapest months."
      },
      {
        "mode": "Direct bus via Poipet (SUSPENDED)",
        "durationHrs": [
          12,
          15
        ],
        "price": {
          "low": 30,
          "high": 45,
          "currency": "USD"
        },
        "freq": "not operating in 2026",
        "comfort": "Pre-conflict long-haul coach via Poipet; a long but cheap overland slog.",
        "bookVia": "Previously Giant Ibis / Virak Buntham / 12Go (currently unavailable)",
        "recommended": false,
        "notes": "Reference only. The overland route does not run while the border is closed; the Poipet-Phnom Penh passenger rail link is also suspended. Confirm reopening through official advisories before any overland plan."
      }
    ],
    "sources": [
      {
        "org": "Cambodia Kingdom — Thailand-Cambodia Border Status 2026: Closed, Fly Instead",
        "url": "https://cambodiakingdom.com/getting-here/thailand-cambodia-border"
      }
    ]
  },
  {
    "id": "kh-siemreap-pakse",
    "from": "Siem Reap",
    "to": "Pakse",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Trapeang Kriel-Nong Nok Khiene (Dom Kralor)",
    "visa": {
      "note": "Laos issues a visa-on-arrival at the Trapeang Kriel-Nong Nok Khiene land border (around USD 30-42 depending on nationality); the Lao eVisa does not work here. Carry USD cash and a passport photo. Officials on both sides routinely collect small unofficial 'stamp', 'overtime' or 'health' fees of USD 1-3 that are not official. Exiting Cambodia is free."
    },
    "scamWarnings": [
      "At Trapeang Kriel-Nong Nok Khiene, Lao and Cambodian officials commonly demand small 'processing', 'stamp' or 'overtime' fees beyond the official visa cost; these are unofficial. Have small USD bills ready and accept a modest overcharge is normal here, but you can politely query large requests.",
      "Confirm your through-ticket actually includes onward transport on the Lao side; some agents drop passengers at the border expecting them to find a separate, overpriced van to Pakse."
    ],
    "options": [
      {
        "mode": "Minivan / bus (through ticket)",
        "durationHrs": [
          8,
          11
        ],
        "price": {
          "low": 40,
          "high": 50,
          "currency": "USD"
        },
        "freq": "around 1 daily, typically morning departure",
        "comfort": "Long combined journey, usually with a vehicle change near Stung Treng; cramped and slow but the only single through option. Expect a lunch stop and the border formalities mid-route.",
        "bookVia": "Bookaway, 12Go or guesthouse desks in Siem Reap",
        "recommended": true,
        "notes": "Roughly an 8-10 hour day; departs Siem Reap early and reaches Pakse in the evening. Add-on tickets continue to the 4000 Islands (Don Det/Don Khon) via Nong Nok Khiene and Nakasang. A 2026 rider review of Asia Van Transfer's premium minivan reports a faster ~6.5-hour run for USD 29 with USD 2 immigration service fees at each border; times vary significantly by operator."
      },
      {
        "mode": "Via Stung Treng (self-connect)",
        "durationHrs": [
          9,
          12
        ],
        "price": {
          "low": 30,
          "high": 45,
          "currency": "USD"
        },
        "freq": "daily segments",
        "comfort": "Break the trip in Stung Treng, then take the Stung Treng-Pakse cross-border van; more flexible but requires its own arrangements.",
        "bookVia": "Local operators in Stung Treng, or 12Go",
        "recommended": false,
        "notes": "Stung Treng-Pakse alone runs around USD 22 and 4-5 hours. Good if you want to overnight in Stung Treng or visit Kratie/Banlung en route."
      }
    ],
    "sources": [
      {
        "org": "The BeauTraveler — Review: Bus from Cambodia to Laos, Siem Reap to Pakse with Asia Van Transfer",
        "url": "https://thebeautraveler.com/review-bus-from-cambodia-to-laos-siem-reap-to-pakse-asia-van-transfer/"
      }
    ]
  },
  {
    "id": "kh-stungtreng-fourthousandislands",
    "from": "Stung Treng",
    "to": "Don Det",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Trapeang Kriel-Nong Nok Khiene (Dom Kralor)",
    "visa": {
      "note": "Laos visa-on-arrival is available at Nong Nok Khiene (around USD 30-42 by nationality); the Lao eVisa does not work here. Bring USD cash and a passport photo. Small unofficial border fees (USD 1-3) are routinely collected on both sides. The 4000 Islands (Don Det / Don Khon) are reached by a short ferry from Nakasang after the border."
    },
    "scamWarnings": [
      "Expect unofficial 'stamp' and 'overtime' surcharges of a dollar or two on each side at Trapeang Kriel-Nong Nok Khiene; keep small USD notes ready and do not hand over more than asked.",
      "Boatmen and minivan touts at the Nakasang pier may quote inflated island-ferry prices to those without a combo ticket; confirm the standard local fare before paying."
    ],
    "options": [
      {
        "mode": "Minivan + boat (combo ticket)",
        "durationHrs": [
          3,
          5
        ],
        "price": {
          "low": 18,
          "high": 30,
          "currency": "USD"
        },
        "freq": "around 1 daily, morning",
        "comfort": "Short combined run: van from Stung Treng across the border to Nakasang, then a local ferry to Don Det or Don Khon. The simplest way onto the islands from northeast Cambodia.",
        "bookVia": "Guesthouse desks in Stung Treng, Bookaway or 12Go",
        "recommended": true,
        "notes": "The Lao ferry segment from Nakasang to the islands is cheap (often quoted around LAK 60,000-150,000). Buy the combo so you are not haggling for a boat at the pier. Bookaway (2026) lists named operators Airbus (USD 19-20, 1-2 hrs) and Lana Express (USD 15-16, 2.5-3 hrs) on the Stung Treng-Don Det leg, consistent with this combo-ticket price band."
      },
      {
        "mode": "Private taxi to border + onward",
        "durationHrs": [
          2.5,
          4
        ],
        "price": {
          "low": 35,
          "high": 55,
          "currency": "USD"
        },
        "freq": "on demand",
        "comfort": "Door-to-border car, then arrange Lao-side transport and the ferry yourself; faster and more flexible but more legwork.",
        "bookVia": "Local taxi operators in Stung Treng",
        "recommended": false,
        "notes": "Best for small groups or those wanting to control timing; you still cross on foot and pick up Lao transport at Nong Nok Khiene."
      }
    ],
    "sources": [
      {
        "org": "Bookaway — Stung Treng to Don Det (Laos) route listing",
        "url": "https://www.bookaway.com/routes/laos/stung-treng-to-don-det"
      }
    ]
  },
  {
    "id": "kh-kampot-hatien",
    "from": "Kampot",
    "to": "Ha Tien",
    "country": "kh",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Prek Chak-Xa Xia (Ha Tien)",
    "visa": {
      "note": "A Vietnam e-visa (around USD 25, valid up to 90 days) must be arranged online BEFORE travel; visa-on-arrival is NOT offered at the Prek Chak-Xa Xia land border. Confirm the e-visa lists this land crossing as your entry point. Leaving Cambodia at Prek Chak is free of charge."
    },
    "scamWarnings": [
      "Agents have been known to demand a small 'stamp' or 'border' fee at Prek Chak-Xa Xia; Cambodian exit and Vietnamese entry stamps are free for valid e-visa holders, so decline extra charges.",
      "Do not arrive without a pre-arranged Vietnam e-visa expecting visa-on-arrival; it is unavailable here and you will be turned back. Verify the e-visa entry port matches this crossing."
    ],
    "options": [
      {
        "mode": "Minivan / bus (through ticket)",
        "durationHrs": [
          2,
          3.5
        ],
        "price": {
          "low": 12,
          "high": 20,
          "currency": "USD"
        },
        "freq": "around 1-2 daily",
        "comfort": "Through service or minivan from Kampot (and Kep) to Ha Tien with staff assisting at the border; a manageable half-day trip for the short distance.",
        "bookVia": "Kampot/Kep guesthouse desks, 12Go or Bookaway",
        "recommended": true,
        "notes": "Prek Chak is the southernmost Cambodia-Vietnam crossing. Tickets are widely sold by agencies in Kampot and Kep; many travellers continue from Ha Tien to Phu Quoc by ferry."
      },
      {
        "mode": "Private taxi to border + local transport",
        "durationHrs": [
          1.5,
          3
        ],
        "price": {
          "low": 25,
          "high": 40,
          "currency": "USD"
        },
        "freq": "on demand",
        "comfort": "Car to Prek Chak, cross on foot, then pick up Vietnamese transport to Ha Tien town; faster but more self-managed.",
        "bookVia": "Local taxi operators in Kampot or Kep",
        "recommended": false,
        "notes": "From Kep a moto runs around USD 7 and a tuk-tuk around USD 12 to the border. Good for those who want to control timing or have already crossed independently."
      }
    ],
    "sources": [
      {
        "org": "My Vietnam Visa — How to Get a Visa for the Vietnam-Cambodia Border Crossing",
        "url": "https://www.myvietnamvisa.com/how-to-get-a-visa-for-vietnam-cambodia-border-crossing.html"
      }
    ]
  }
];
