// Thailand transport routes — intercity plus outbound cross-border. Each option
// lists a guidance price range, journey time, frequency, comfort note and how to book.
// Figures change with season and operator, so confirm before travel.
export const ROUTES_TH = [
  {
    "id": "th-bangkok-chiangmai",
    "from": "Bangkok",
    "to": "Chiang Mai",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Sleeper train",
        "durationHrs": [
          11,
          14
        ],
        "price": {
          "low": 750,
          "high": 2450,
          "currency": "THB"
        },
        "freq": "Several daily, best departures early evening",
        "comfort": "Modern Special Express No. 9/13 carriages with air-conditioned second-class berths and private first-class cabins; the most relaxed overnight option.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Book several weeks ahead as sleeper berths sell out; advance booking is now capped at 90 days. Lower berths cost more but are roomier. Backpackers Wanderlust (2026) lists 2nd class sleeper at 768-1,291 THB and 1st class at 1,446-1,903 THB depending on station vs online booking; widened the band to cover 1st class, which the previous range omitted."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          9,
          11
        ],
        "price": {
          "low": 650,
          "high": 1100,
          "currency": "THB"
        },
        "freq": "Frequent evening departures from Mo Chit (Northern Terminal)",
        "comfort": "VIP 24-seat coaches recline deeply with air-conditioning, onboard toilet, blanket and a meal stop; faster than the train but less restful.",
        "bookVia": "Sombat Tour, Nakhonchai Air, or 12Go",
        "recommended": false,
        "notes": "Often slightly cheaper and quicker than the train. Choose reputable operators departing Mo Chit rather than Khao San tout buses."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          1.2,
          1.5
        ],
        "price": {
          "low": 900,
          "high": 2500,
          "currency": "THB"
        },
        "freq": "Many daily from both BKK and DMK",
        "comfort": "Quickest option by far; add roughly one hour each end for airport transfers and check-in.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Thai Lion Air, Nok Air",
        "recommended": false,
        "notes": "Book early for sub-1000 THB fares. DMK (Don Muang) hosts most budget carriers; factor baggage fees."
      }
    ],
    "sources": [
      {
        "org": "Backpackers Wanderlust — Sleeper Train Bangkok to Chiang Mai: BEST Tips 2026",
        "url": "https://www.backpackerswanderlust.com/bangkok-to-chiang-mai-overnight-sleeper-train/"
      }
    ]
  },
  {
    "id": "th-bangkok-chiangrai",
    "from": "Bangkok",
    "to": "Chiang Rai",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          10,
          12
        ],
        "price": {
          "low": 650,
          "high": 1200,
          "currency": "THB"
        },
        "freq": "Multiple evening departures from Mo Chit",
        "comfort": "VIP coaches recline with air-conditioning, toilet, blanket and a supper stop; budget services (Cherdchai) are tighter than premium Sombat Tour.",
        "bookVia": "Sombat Tour, Greenbus, or 12Go",
        "recommended": false,
        "notes": "No rail line reaches Chiang Rai, so overnight bus is the main surface route. Departs evening, arrives at dawn."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          1.3,
          1.5
        ],
        "price": {
          "low": 900,
          "high": 3000,
          "currency": "THB"
        },
        "freq": "Several daily to Chiang Rai (CEI)",
        "comfort": "Fastest option; spares an overnight journey and a hotel night is not consumed in transit.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Nok Air",
        "recommended": true,
        "notes": "Given there is no train and the bus is a full overnight haul, flying is the most efficient choice; advance fares can match a VIP bus seat."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Chiang Rai",
        "url": "https://12go.asia/en/travel/bangkok/chiang-rai"
      }
    ]
  },
  {
    "id": "th-bangkok-ayutthaya",
    "from": "Bangkok",
    "to": "Ayutthaya",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Train",
        "durationHrs": [
          1.5,
          2.5
        ],
        "price": {
          "low": 15,
          "high": 350,
          "currency": "THB"
        },
        "freq": "Very frequent throughout the day",
        "comfort": "Ranges from cheap fan-cooled third class to air-conditioned express; the classic scenic and authentic way to reach the old capital.",
        "bookVia": "State Railway of Thailand at the station or dticket.railway.co.th",
        "recommended": true,
        "notes": "Departs Krung Thep Aphiwat Central Terminal. Cheap ordinary trains can be bought on the day; the historic park is a short tuk-tuk from the station."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          1,
          2
        ],
        "price": {
          "low": 70,
          "high": 100,
          "currency": "THB"
        },
        "freq": "Throughout the day from Mo Chit",
        "comfort": "Air-conditioned shared vans are quick but cramped; can be faster than the train outside rush hour.",
        "bookVia": "Mo Chit van counters or 12Go",
        "recommended": false,
        "notes": "Vans depart when full. Good for a day trip if the train timetable does not suit."
      }
    ],
    "sources": [
      {
        "org": "ThailandTrain.org — Bangkok to Ayutthaya Train: Times, Fares & Stations",
        "url": "https://thailandtrain.org/guide/bangkok-ayutthaya-train"
      }
    ]
  },
  {
    "id": "th-bangkok-phitsanulok",
    "from": "Bangkok",
    "to": "Phitsanulok",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Express/Special Express train",
        "durationHrs": [
          4.3,
          5
        ],
        "price": {
          "low": 471,
          "high": 1450,
          "currency": "THB"
        },
        "freq": "Several daily from Krung Thep Aphiwat (Bang Sue Grand Station); Train 7 (07:30) is the fastest",
        "comfort": "Phitsanulok is a major junction on the Bangkok-Chiang Mai northern line, so this is the same service northbound travellers already ride partway; air-conditioned seats and sleepers available.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Thailandtrains.com (2026): Train 7 departs 07:30, arrives about 4h18m later, the fastest of 7 daily services. busonlineticket.co.th (2026) prices 2nd class AC seat at 471 THB, 2nd class AC sleeper at 987 THB, 1st class AC sleeper at 1,450 THB; a Rapid/fan-class seat runs as low as about 200-300 THB but takes closer to 6-6.5 hours."
      },
      {
        "mode": "Fan/Rapid train (budget)",
        "durationHrs": [
          6,
          6.5
        ],
        "price": {
          "low": 206,
          "high": 299,
          "currency": "THB"
        },
        "freq": "Several daily, including early-morning departures",
        "comfort": "Older non-express rolling stock, 2nd/3rd class fan-cooled seats only; the slowest but cheapest fixed-schedule option.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": false,
        "notes": "busonlineticket.co.th (2026): 2nd class fan seat 292-299 THB, 3rd class fan seat 206-209 THB, 6-6.5 hours."
      }
    ],
    "sources": [
      {
        "org": "Thailandtrains.com — Bangkok to Phitsanulok",
        "url": "https://www.thailandtrains.com/trains-from-bangkok-to-phitsanulok/"
      },
      {
        "org": "busonlineticket.co.th — Bangkok to Phitsanulok train tickets",
        "url": "https://www.busonlineticket.co.th/booking/bangkok-to-phitsanulok-train-tickets"
      }
    ]
  },
  {
    "id": "th-bangkok-sukhothai",
    "from": "Bangkok",
    "to": "Sukhothai",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          6.5,
          8
        ],
        "price": {
          "low": 360,
          "high": 550,
          "currency": "THB"
        },
        "freq": "Roughly 20+ daily connections, day and overnight",
        "comfort": "Win Tour runs direct air-conditioned coaches straight to New Sukhothai; reclining seats with a rest stop, the simplest single-leg option.",
        "bookVia": "Win Tour (Sukhothai Thani) or 12Go",
        "recommended": true,
        "notes": "There is no train to Sukhothai itself. Direct Win Tour coaches from Mo Chit are the most comfortable surface route."
      },
      {
        "mode": "Train + bus via Phitsanulok",
        "durationHrs": [
          7,
          9
        ],
        "price": {
          "low": 300,
          "high": 900,
          "currency": "THB"
        },
        "freq": "Several northern-line trains daily, then frequent local buses",
        "comfort": "Take a northern train to Phitsanulok then a one-hour bus; more comfortable rail seating but requires a transfer.",
        "bookVia": "State Railway of Thailand plus local bus at Phitsanulok",
        "recommended": false,
        "notes": "Useful if combining with other northern-line stops. The Phitsanulok-Sukhothai bus runs roughly hourly."
      },
      {
        "mode": "Flight + transfer",
        "durationHrs": [
          1.5,
          2.5
        ],
        "price": {
          "low": 1500,
          "high": 3500,
          "currency": "THB"
        },
        "freq": "Limited daily Bangkok Airways service to Sukhothai (THS)",
        "comfort": "Bangkok Airways serves its own small Sukhothai airport; quick but the priciest option and schedules are limited.",
        "bookVia": "Bangkok Airways",
        "recommended": false,
        "notes": "Sukhothai airport is privately operated by Bangkok Airways, so fares run higher than typical domestic routes."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Sukhothai",
        "url": "https://12go.asia/en/travel/bangkok/sukhothai"
      }
    ]
  },
  {
    "id": "th-bangkok-kanchanaburi",
    "from": "Bangkok",
    "to": "Kanchanaburi",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Train",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 100,
          "high": 100,
          "currency": "THB"
        },
        "freq": "Two departures daily on the Death Railway line",
        "comfort": "Historic third-class line crossing the River Kwai bridge; basic fan carriages but the scenery and heritage are the draw, foreigner fare fixed at 100 THB.",
        "bookVia": "State Railway of Thailand at the station",
        "recommended": false,
        "notes": "Departs from Thonburi (Bangkok Noi), not the central terminal. Only two trains a day, so check the timetable carefully."
      },
      {
        "mode": "Bus",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 130,
          "high": 200,
          "currency": "THB"
        },
        "freq": "Roughly every 1-2 hours",
        "comfort": "Air-conditioned coaches from Sai Tai Mai (Southern Terminal) are faster and more frequent than the train.",
        "bookVia": "Sai Tai Mai terminal or 12Go",
        "recommended": true,
        "notes": "The most flexible option for reaching Kanchanaburi town; ride the heritage train as a day excursion once there."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 150,
          "high": 250,
          "currency": "THB"
        },
        "freq": "Frequent through the day",
        "comfort": "Air-conditioned shared vans are quick but cramped on the two-hour run.",
        "bookVia": "Sai Tai Mai or Mo Chit van counters",
        "recommended": false,
        "notes": "Vans drop near the bus terminal; confirm whether the town centre or guesthouse area is included."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Kanchanaburi",
        "url": "https://12go.asia/en/travel/bangkok/kanchanaburi"
      }
    ]
  },
  {
    "id": "th-bangkok-huahin",
    "from": "Bangkok",
    "to": "Hua Hin",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 200,
          "high": 450,
          "currency": "THB"
        },
        "freq": "Frequent through the day from Sai Tai Mai",
        "comfort": "Air-conditioned coaches and VIP services with reclining seats; the most comfortable surface option for the short southern run.",
        "bookVia": "Roong Reuang Coach, or 12Go",
        "recommended": true,
        "notes": "Roong Reuang runs convenient services from Suvarnabhumi and Don Muang airports straight to Hua Hin, handy for arrivals."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 180,
          "high": 250,
          "currency": "THB"
        },
        "freq": "Throughout the day",
        "comfort": "Shared air-conditioned vans are cheap and quick but tight on legroom.",
        "bookVia": "Sai Tai Mai van counters or 12Go",
        "recommended": false,
        "notes": "Good budget choice; vans leave when full and drop in central Hua Hin."
      },
      {
        "mode": "Train",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 100,
          "high": 500,
          "currency": "THB"
        },
        "freq": "Several southern-line trains daily",
        "comfort": "Scenic southern line into Hua Hin's pretty heritage station; slower than the bus but characterful.",
        "bookVia": "State Railway of Thailand or dticket.railway.co.th",
        "recommended": false,
        "notes": "Departs Krung Thep Aphiwat Central Terminal. Choose for the experience rather than speed."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Hua Hin",
        "url": "https://12go.asia/en/travel/bangkok/hua-hin"
      }
    ]
  },
  {
    "id": "th-bangkok-pattaya",
    "from": "Bangkok",
    "to": "Pattaya",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 130,
          "high": 300,
          "currency": "THB"
        },
        "freq": "Roughly every 30-60 minutes from Ekkamai",
        "comfort": "Air-conditioned coaches from Ekkamai (Eastern Terminal) are the cheapest and most frequent way to the coast.",
        "bookVia": "Ekkamai terminal, Roong Reuang Coach (airport route), or 12Go",
        "recommended": true,
        "notes": "Roong Reuang also runs direct buses from Suvarnabhumi airport to Pattaya, convenient for fly-and-beach arrivals."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 180,
          "high": 300,
          "currency": "THB"
        },
        "freq": "Frequent through the day",
        "comfort": "Shared vans are quick door-to-area but cramped; some offer hotel drop-offs.",
        "bookVia": "Mo Chit or Ekkamai van counters, or 12Go",
        "recommended": false,
        "notes": "Confirm drop-off point (Central Pattaya vs Jomtien) before booking."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Pattaya",
        "url": "https://12go.asia/en/travel/bangkok/pattaya"
      }
    ]
  },
  {
    "id": "th-bangkok-phuket",
    "from": "Bangkok",
    "to": "Phuket",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1.3,
          1.6
        ],
        "price": {
          "low": 1000,
          "high": 3500,
          "currency": "THB"
        },
        "freq": "Very frequent from both BKK and DMK",
        "comfort": "Far quicker than the 12+ hour bus; one of Thailand's busiest and most competitive domestic routes.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Thai Lion Air, Nok Air, Bangkok Airways",
        "recommended": true,
        "notes": "With buses taking 12+ hours over roughly 850 km, flying is overwhelmingly the sensible choice; advance fares are often near bus prices."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          11,
          13
        ],
        "price": {
          "low": 700,
          "high": 1200,
          "currency": "THB"
        },
        "freq": "Several evening departures from Sai Tai Mai",
        "comfort": "VIP coaches with 1-2 seating, deep recline, blanket, water and a meal stop; an overnight haul of around 12 hours.",
        "bookVia": "Phuket Travel, Bus Express, or 12Go",
        "recommended": false,
        "notes": "Overnight buses depart late afternoon/evening. Pick a VIP single seat for sleeping; budget choice for those avoiding flights."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Phuket",
        "url": "https://12go.asia/en/travel/bangkok/phuket"
      }
    ]
  },
  {
    "id": "th-bangkok-krabi",
    "from": "Bangkok",
    "to": "Krabi",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1.3,
          1.6
        ],
        "price": {
          "low": 1100,
          "high": 4000,
          "currency": "THB"
        },
        "freq": "Multiple daily from BKK and DMK",
        "comfort": "Lands you near the Andaman beaches by midday; vastly quicker than the long overnight bus.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Thai Lion Air, Bangkok Airways",
        "recommended": true,
        "notes": "Krabi airport (KBV) connects easily to Ao Nang and the piers; book ahead for the lowest fares."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          11,
          14
        ],
        "price": {
          "low": 800,
          "high": 1300,
          "currency": "THB"
        },
        "freq": "Evening departures from Sai Tai Mai",
        "comfort": "VIP coaches recline deeply with toilet, blanket and a meal stop; a long overnight haul to the south.",
        "bookVia": "Lignite Tour, Krabi-bound operators, or 12Go",
        "recommended": false,
        "notes": "Journey runs 11-14 hours depending on traffic and stops. Suited to budget travellers avoiding flights."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Krabi",
        "url": "https://12go.asia/en/travel/bangkok/krabi"
      }
    ]
  },
  {
    "id": "th-bangkok-suratthani",
    "from": "Bangkok",
    "to": "Surat Thani",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Sleeper train",
        "durationHrs": [
          11,
          13
        ],
        "price": {
          "low": 600,
          "high": 1800,
          "currency": "THB"
        },
        "freq": "Several southern-line trains daily, best are evening sleepers",
        "comfort": "Express No. 85 and similar overnight sleepers have air-conditioned second-class berths and first-class cabins, well-timed for morning ferries to Koh Samui, Koh Phangan and Koh Tao.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Combined train+bus+ferry tickets exist, but seat61 advises buying train and ferry separately to avoid poorly timed packages from resellers."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          9,
          11
        ],
        "price": {
          "low": 600,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Frequent evening departures from Sai Tai Mai",
        "comfort": "VIP coaches recline with air-conditioning and a meal stop; faster than the train but less restful for sleeping.",
        "bookVia": "Sai Tai Mai operators or 12Go",
        "recommended": false,
        "notes": "Surat Thani is the gateway to the Samui archipelago; aim to arrive in time for the morning Donsak/Lomprayah ferries."
      },
      {
        "mode": "Flight + transfer",
        "durationHrs": [
          1.3,
          2
        ],
        "price": {
          "low": 900,
          "high": 2500,
          "currency": "THB"
        },
        "freq": "Several daily to Surat Thani (URT)",
        "comfort": "Quick if you then take a bus-and-ferry combo from the airport; cheaper than flying direct to Koh Samui airport.",
        "bookVia": "Thai AirAsia, Thai Lion Air, Nok Air",
        "recommended": false,
        "notes": "Flying into Surat Thani then ferrying out is often cheaper than the premium Koh Samui (USM) airport served by Bangkok Airways."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Surat Thani",
        "url": "https://12go.asia/en/travel/bangkok/surat-thani"
      }
    ]
  },
  {
    "id": "th-bangkok-nakhonratchasima",
    "from": "Bangkok",
    "to": "Nakhon Ratchasima",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Train",
        "durationHrs": [
          4,
          4.75
        ],
        "price": {
          "low": 154,
          "high": 1350,
          "currency": "THB"
        },
        "freq": "About 5 direct trains daily from Krung Thep Aphiwat (Bang Sue Grand Station)",
        "comfort": "Thailand's gateway to Isaan; Special Express trains (SP21, SP23) carry sleeper berths for the overnight services, Rapid/Express trains (EX71, RP135/139/141) are seats-only.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "busonlineticket.co.th (2026) lists fares from about 154 THB; north-vietnam.com (2026) names six direct services (EX71 10:35-14:27, SP21 06:10-10:01, RP135 07:10-12:12, RP139/RP141/SP23 overnight) with 2nd/3rd class seats up to 1st/2nd class sleeper berths, roughly 4-4.75 hours."
      },
      {
        "mode": "Bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 203,
          "high": 650,
          "currency": "THB"
        },
        "freq": "Very frequent, roughly every 15-30 minutes, 04:00-22:00",
        "comfort": "One of the busiest domestic corridors in the country; VIP and Express classes from the same operators serving the rest of Isaan.",
        "bookVia": "Nakhonchai Air, Cherdchai Tour or Budsarakham Tour, from Mo Chit (Northern Terminal) or the Nakhonchai Air Bus Station",
        "recommended": false,
        "notes": "north-vietnam.com (2026): fares from about 203-650 THB (USD 6-20) depending on operator and class, 3-4 hours door to door - often faster than the train for this short a hop."
      }
    ],
    "sources": [
      {
        "org": "busonlineticket.co.th — Bangkok to Nakhon Ratchasima train tickets",
        "url": "https://www.busonlineticket.co.th/booking/bangkok-to-nakhon-ratchasima-train-tickets"
      },
      {
        "org": "North Vietnam Travel — Bangkok to Nakhon Ratchasima transport guide",
        "url": "https://north-vietnam.com/bangkok-to-nakhon-ratchasima/"
      }
    ]
  },
  {
    "id": "th-bangkok-khonkaen",
    "from": "Bangkok",
    "to": "Khon Kaen",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "VIP bus (Nakhonchai Air)",
        "durationHrs": [
          6.75,
          7
        ],
        "price": {
          "low": 494,
          "high": 494,
          "currency": "THB"
        },
        "freq": "98 daily departures from the Nakhonchai Air Bus Station",
        "comfort": "By far the dominant operator on this corridor; frequent enough to treat as turn-up-and-go.",
        "bookVia": "Nakhonchai Air (nakhonchaiair.com) or 12Go",
        "recommended": true,
        "notes": "busonlineticket.co.th (2026): Nakhonchai Air 494 THB, about 7 hours, 98 trips a day. Seven other named operators also serve the route from 400-605 THB (Cherdchai Tour, Air Muang Loei, Phu Kradueng Tour, Jirattakarn Khemarat, Chan Tour, Transport Co. Ltd/999, Sun Bus) with 1-10 daily departures each."
      },
      {
        "mode": "Train",
        "durationHrs": [
          7.5,
          9
        ],
        "price": {
          "low": 257,
          "high": 1428,
          "currency": "THB"
        },
        "freq": "3 direct trains daily",
        "comfort": "Slower than the bus on this corridor; sleeper berths make sense only for the overnight service (train 26).",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": false,
        "notes": "busonlineticket.co.th (2026): trains 76 (09:12) and 78 (20:19) run 2nd class AC seat 429 THB or 3rd class fan seat 257 THB; the overnight train 26 (21:38) carries 1st class AC sleeper at 1,428 THB or 2nd class at 939 THB. About 450 km, 7.5-9 hours depending on service."
      }
    ],
    "sources": [
      {
        "org": "busonlineticket.co.th — Bangkok to Khon Kaen bus tickets",
        "url": "https://www.busonlineticket.co.th/booking/bangkok-to-khon-kaen-bus-tickets"
      },
      {
        "org": "busonlineticket.co.th — Khon Kaen to Bangkok train tickets",
        "url": "https://www.busonlineticket.co.th/booking/khon-kaen-to-bangkok-train-tickets"
      }
    ]
  },
  {
    "id": "th-bangkok-udonthani",
    "from": "Bangkok",
    "to": "Udon Thani",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Sleeper train",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 500,
          "high": 1500,
          "currency": "THB"
        },
        "freq": "Three daily including premium overnight service",
        "comfort": "Northeastern-line sleepers with air-conditioned berths; the premium overnight service continues toward Nong Khai for the Laos border.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Many travellers ride through to Nong Khai for the Friendship Bridge to Vientiane; book sleeper berths ahead."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          7,
          9
        ],
        "price": {
          "low": 500,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Many daily, day and overnight, from Mo Chit",
        "comfort": "VIP and VIP24 coaches recline with air-conditioning, toilet and meal stop; quicker than the train.",
        "bookVia": "Nakhonchai Air, Tara Tour, or 12Go",
        "recommended": false,
        "notes": "Nakhonchai Air runs frequent premium coaches on the Isan corridor. Onward local buses reach Nong Khai in about an hour."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          1,
          1.3
        ],
        "price": {
          "low": 800,
          "high": 2500,
          "currency": "THB"
        },
        "freq": "Frequent daily to Udon Thani (UTH)",
        "comfort": "Quickest option; popular with travellers heading onward to Laos via Nong Khai.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Thai Lion Air, Nok Air",
        "recommended": false,
        "notes": "From Udon Thani airport, frequent shuttles and buses reach Nong Khai and the Friendship Bridge."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Udon Thani",
        "url": "https://12go.asia/en/travel/bangkok/udon-thani"
      }
    ]
  },
  {
    "id": "th-bangkok-nongkhai",
    "from": "Bangkok",
    "to": "Nong Khai",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Sleeper train (Special Express 25)",
        "durationHrs": [
          10.5,
          11
        ],
        "price": {
          "low": 1028,
          "high": 1587,
          "currency": "THB"
        },
        "freq": "1 nightly departure from Krung Thep Aphiwat (Bang Sue Grand Station)",
        "comfort": "Air-conditioned sleeper carriages, the classic overnight route to the Thai-Lao border; this is the historic terminus station the Friendship Bridge crossing is named after, one stop past Udon Thani.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "busonlineticket.co.th (2026): Train 25 departs 20:00, arrives 06:45 (about 10h45m); 1,028 THB for a 2nd class AC sleeper berth, 1,587 THB for 1st class. Daytime Express trains 75/77 cover the same run in about 9h25m-9h35m for 283 THB (3rd class fan) to 528 THB (2nd class AC seat), no sleeper."
      },
      {
        "mode": "VIP bus (Nakhonchai Air)",
        "durationHrs": [
          9,
          9.5
        ],
        "price": {
          "low": 651,
          "high": 851,
          "currency": "THB"
        },
        "freq": "3 daily (Gold Class 10:15 & 20:30, First Class 19:50)",
        "comfort": "Gold Class: 2+2 seating, air-con, onboard toilet, meal included. First Class: 2+1 layout, extra legroom, personal TV, power outlets.",
        "bookVia": "Nakhonchai Air (nakhonchaiair.com) or 12Go, from the Nakhonchai Air Bus Station or Mo Chit (Northern Terminal, 15 min later)",
        "recommended": false,
        "notes": "siamtickets.com (2026): Gold Class 651 THB (9h15m), First Class 851 THB (9h35m) — faster point-to-point than the train and drops directly in Nong Khai town rather than requiring a local transfer."
      }
    ],
    "sources": [
      {
        "org": "busonlineticket.co.th — Bangkok to Nong Khai train tickets",
        "url": "https://www.busonlineticket.co.th/booking/bangkok-to-nong-khai-train-tickets"
      },
      {
        "org": "siamtickets.com — Nakhonchai Air Bangkok to Nong Khai",
        "url": "https://siamtickets.com/nakhonchai-air-bangkok-to-nong-khai/"
      }
    ]
  },
  {
    "id": "th-udonthani-vientiane",
    "from": "Udon Thani",
    "to": "Vientiane",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Thai-Lao Friendship Bridge 1 (Nong Khai, Thailand - Thanaleng/Vientiane, Laos)",
    "visa": {
      "note": "Laos visa on arrival or a pre-arranged Lao eVisa both work at this crossing for most nationalities — but only if you cross by road (bus, van or car). The eVisa does not work for the shuttle TRAIN across the bridge: several independent reports agree the train-side immigration desk cannot process it, so train travellers need a visa on arrival instead. Thailand entry is visa-exempt for most Western nationalities for a short stay."
    },
    "options": [
      {
        "mode": "Direct minivan / shared taxi",
        "durationHrs": [
          1.5,
          2.5
        ],
        "price": {
          "low": 161,
          "high": 700,
          "currency": "THB"
        },
        "freq": "39 departures a day across all operators",
        "comfort": "Handles the Friendship Bridge formalities for you; you still disembark in person to clear immigration on both sides. One of the busiest, best-served border crossings in the region.",
        "bookVia": "12Go or a Udon Thani/Vientiane bus and travel agency",
        "recommended": true,
        "notes": "12Go (2026) lists fares from 161 THB with 39 departures daily; a door-to-door private transfer runs up toward 700 THB (≈ USD 20). Laos Travel Hub (2026) times the private car/minivan crossing at about 90 minutes and the shared local bus at 2-2.5 hours, both via the bridge. Operators on 12Go: Adisorn Thai Laos Transfer, Easyride Services, Glassflower, Naluang, RG Adventure."
      },
      {
        "mode": "Shuttle train via Nong Khai",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 220,
          "high": 320,
          "currency": "THB"
        },
        "freq": "2 local trains a day, each way",
        "comfort": "A Thai train or the Udon Thani airport minivan to Nong Khai (56 km, about 200 THB, 1 hour), then the short shuttle train across the bridge to Thanaleng — the cheapest crossing, but see the eVisa note above.",
        "bookVia": "State Railway of Thailand for the Thai leg; the cross-bridge shuttle (around 20 THB) is paid locally",
        "recommended": false,
        "notes": "Fits onto the existing Bangkok-Udon Thani sleeper, which already continues travellers to Nong Khai. The 20 THB shuttle-train fare itself is the same one documented on the Vientiane-Bangkok route; this option's price range adds the Udon Thani-Nong Khai transfer on top for someone starting in Udon Thani city rather than already at Nong Khai."
      }
    ],
    "sources": [
      {
        "org": "12Go — Udon Thani to Vientiane",
        "url": "https://12go.asia/en/travel/udon-thani/vientiane"
      },
      {
        "org": "Laos Travel Hub — How to Travel from Vientiane to Udon Thani or Nong Khai",
        "url": "https://laostravelhub.com/events-activities/how-to-travel-from-vientiane-to-udon-thani-or-nong-khai/"
      },
      {
        "org": "Department of Immigration, Lao PDR — Friendship Bridge 1 checkpoint",
        "url": "https://immigration.gov.la/en/checkpoints/detail/friendship-bridge-1"
      }
    ]
  },
  {
    "id": "th-bangkok-ubonratchathani",
    "from": "Bangkok",
    "to": "Ubon Ratchathani",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Sleeper train",
        "durationHrs": [
          9,
          11
        ],
        "price": {
          "low": 500,
          "high": 1500,
          "currency": "THB"
        },
        "freq": "Several daily including overnight sleepers",
        "comfort": "Eastern-line overnight trains with air-conditioned second-class berths (around 1000 THB) and first-class cabins (around 1500 THB); a comfortable Isan run.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Ubon is a common springboard for the Chong Mek border to Pakse, Laos. Book overnight berths in advance."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 450,
          "high": 900,
          "currency": "THB"
        },
        "freq": "Frequent day and overnight from Mo Chit",
        "comfort": "Express, VIP and VIP24 coaches with recline, air-conditioning and a meal stop.",
        "bookVia": "Nakhonchai Air or 12Go",
        "recommended": false,
        "notes": "Reliable overnight option; Nakhonchai Air is the dominant premium operator on Isan routes."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          1,
          1.3
        ],
        "price": {
          "low": 800,
          "high": 2500,
          "currency": "THB"
        },
        "freq": "Several daily to Ubon Ratchathani (UBP)",
        "comfort": "Fastest option, saving an overnight journey.",
        "bookVia": "Thai AirAsia, Thai Vietjet, Thai Lion Air, Nok Air",
        "recommended": false,
        "notes": "Useful if continuing to southern Laos; arrange onward transport to the Chong Mek border from Ubon."
      }
    ],
    "sources": [
      {
        "org": "12Go — Bangkok to Ubon Ratchathani",
        "url": "https://12go.asia/en/travel/bangkok/ubon-ratchathani"
      }
    ]
  },
  {
    "id": "th-chiangmai-pai",
    "from": "Chiang Mai",
    "to": "Pai",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 150,
          "high": 360,
          "currency": "THB"
        },
        "freq": "Roughly hourly from Arcade Bus Station, around 06:30 to 17:30",
        "comfort": "Air-conditioned shared vans on Route 1095 with its famous 762 curves; quick but the winding road causes motion sickness for many.",
        "bookVia": "Aya Service or 12Go",
        "recommended": true,
        "notes": "Aya Service is the dominant operator and books out in high season. Sit at the front and bring motion-sickness tablets for the bends. DestinationThailand.io (2026) quotes 150-250 THB at the counter rising to 260-360 THB booked online with hotel pickup; widened the high end to cover the pickup price."
      },
      {
        "mode": "Private car / transfer",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 1800,
          "high": 3000,
          "currency": "THB"
        },
        "freq": "On demand",
        "comfort": "A private car lets you stop at viewpoints and waterfalls and is gentler on the winding road than a packed van.",
        "bookVia": "Local agencies or 12Go private transfer",
        "recommended": false,
        "notes": "Worth it for groups or anyone prone to car sickness. Price is per vehicle, so split among passengers."
      }
    ],
    "sources": [
      {
        "org": "DestinationThailand.io — Chiang Mai to Pai 2026: Minivan, Car or Scooter, Costed",
        "url": "https://destinationthailand.io/chiang-mai-to-pai/"
      }
    ]
  },
  {
    "id": "th-pai-maehongson",
    "from": "Pai",
    "to": "Mae Hong Son",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 150,
          "high": 780,
          "currency": "THB"
        },
        "freq": "Several daily from Pai Bus Station",
        "comfort": "Continues Route 1095 past Pai towards Mae Hong Son — shorter than the Chiang Mai–Pai leg and less sharply curved, but still a mountain road.",
        "bookVia": "Pai Bus Station counter (cash only) or 12Go",
        "recommended": true,
        "notes": "Wikivoyage (2026) quotes 150 THB paid in cash at the Pai Bus Station counter, about 3 hours — the ticket is not sold by card or QR code there. 12Go's aggregated online listings for the same minivan start around 780 THB, the same counter-vs-platform gap already seen on the Chiang Mai–Pai leg. Operators named on 12Go: Aya Service, Pai Friendly Tour, Prem Pracha."
      },
      {
        "mode": "Private car / transfer",
        "durationHrs": [
          2,
          2.5
        ],
        "price": {
          "low": 1725,
          "high": 3300,
          "currency": "THB"
        },
        "freq": "On demand",
        "comfort": "Faster and gentler on the bends than the shared minivan; worth it for groups or anyone prone to car sickness.",
        "bookVia": "12Go private transfer or a Pai travel agency",
        "recommended": false,
        "notes": "12Go (2026) lists taxi transfers from 1,725 THB. Price is per vehicle, so split among passengers."
      }
    ],
    "sources": [
      {
        "org": "Wikivoyage — Mae Hong Son",
        "url": "https://en.wikivoyage.org/wiki/Mae_Hong_Son"
      },
      {
        "org": "12Go — Pai to Mae Hong Son",
        "url": "https://12go.asia/en/travel/pai/mae-hong-son"
      }
    ]
  },
  {
    "id": "th-pai-soppong",
    "from": "Pai",
    "to": "Soppong",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Private minibus",
        "durationHrs": [
          0.75,
          1.25
        ],
        "price": {
          "low": 100,
          "high": 150,
          "currency": "THB"
        },
        "freq": "Every 1-2 hours from the small station next to Pai's walking street",
        "comfort": "The same Pai-Mae Hong Son minivan line (Aya Service, Pai Friendly Tour, Prem Pracha), getting off partway at Soppong - the gateway to Tham Lod cave.",
        "bookVia": "Pai bus/minivan station counter",
        "recommended": true,
        "notes": "Wikivoyage (2026): private minibuses cost 100 THB (some operators ask 150 THB); a cheaper public bus/van from the same stop runs about 60 THB. About an hour either way."
      }
    ],
    "sources": [
      {
        "org": "Wikivoyage — Pangmapha (Soppong)",
        "url": "https://en.wikivoyage.org/wiki/Pangmapha"
      }
    ]
  },
  {
    "id": "th-soppong-maehongson",
    "from": "Soppong",
    "to": "Mae Hong Son",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Shared minivan",
        "durationHrs": [
          1.5,
          2
        ],
        "price": {
          "low": 150,
          "high": 150,
          "currency": "THB"
        },
        "freq": "Roughly every 4 hours",
        "comfort": "Continues Route 1095 the rest of the way into Mae Hong Son - the same minivan line Pai travellers ride, Soppong is roughly the midpoint.",
        "bookVia": "Boarded at Soppong, or Aya Service / Pai Friendly Tour / Prem Pracha direct",
        "recommended": true,
        "notes": "Rome2Rio (2026): shared minivan about 150 THB, 2 hours. A private taxi transfer (Aya Service/Aya Tour, ayaservice.com) covers the same 65 km in about 1h05 for 800-1,000 THB, useful off the minivan's roughly 4-hourly schedule."
      }
    ],
    "sources": [
      {
        "org": "Wikivoyage — Pangmapha (Soppong)",
        "url": "https://en.wikivoyage.org/wiki/Pangmapha"
      },
      {
        "org": "Rome2Rio — Soppong to Mae Hong Son",
        "url": "https://www.rome2rio.com/s/Soppong/Mae-Hong-Son"
      }
    ]
  },
  {
    "id": "th-maehongson-maesariang",
    "from": "Mae Hong Son",
    "to": "Mae Sariang",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          3.5,
          4.5
        ],
        "price": {
          "low": 150,
          "high": 150,
          "currency": "THB"
        },
        "freq": "Daily on Route 108",
        "comfort": "The same southern road Mae Sariang travellers continue on to or from Chiang Mai — sealed and less curvy than the Pai road, but still a mountain route through Khun Yuam.",
        "bookVia": "Mae Hong Son or Mae Sariang bus station counter",
        "recommended": true,
        "notes": "Wikivoyage (2026): \"Public buses also run from Mae Hong Son to Mae Sariang on Rte 108 (4 hr, 150 baht).\" This is a segment of the through Chiang Mai–Hot–Mae Sariang–Khun Yuam–Mae Hong Son line Prempracha Company's own route page (2026) names as its southern corridor, not a ticket sold on its own — 12Go lists zero direct trips for this specific city pair, so board the Chiang Mai-bound bus and pay the shorter fare at the counter. A 2015 Tourism Authority of Thailand transport sheet put the full Chiang Mai–Mae Sariang–Mae Hong Son run at about 8 hours, consistent with this leg's 4 hours added to the Mae Sariang–Chiang Mai leg's own 3.5."
      }
    ],
    "sources": [
      {
        "org": "Wikivoyage — Mae Sariang",
        "url": "https://en.wikivoyage.org/wiki/Mae_Sariang"
      },
      {
        "org": "Prempracha Transport — Chiang Mai–Mae Hong Son route",
        "url": "https://premprachatransports.com/en/routes/chiang-mai-mae-hong-son/"
      }
    ]
  },
  {
    "id": "th-maesariang-chiangmai",
    "from": "Mae Sariang",
    "to": "Chiang Mai",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 200,
          "high": 380,
          "currency": "THB"
        },
        "freq": "Several daily — Wikivoyage lists 5 Chiang Mai departures at 09:00, 10:00, 12:00, 14:00 and 17:00; the same vans run the return leg",
        "comfort": "Sealed Route 108 through Hot, flatter and less winding than Route 1095 via Pai.",
        "bookVia": "Prempracha's own site, the bus station counter (cash), or 12Go",
        "recommended": true,
        "notes": "Wikivoyage (2026) quotes 200 THB for the Prempracha Company minivan, about 3.5 hours; tickets can only be reserved up to 3 days ahead, and online bookings are still paid in cash at the station an hour before departure. 12Go's aggregated listings for the same corridor start around 380 THB with a 171 km road distance and 25 departures a day across all operators, the usual counter-vs-platform gap."
      }
    ],
    "sources": [
      {
        "org": "Wikivoyage — Mae Sariang",
        "url": "https://en.wikivoyage.org/wiki/Mae_Sariang"
      },
      {
        "org": "12Go — Chiang Mai to Mae Sariang",
        "url": "https://12go.asia/en/travel/chiang-mai/mae-sariang"
      }
    ]
  },
  {
    "id": "th-chiangmai-chiangrai",
    "from": "Chiang Mai",
    "to": "Chiang Rai",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 170,
          "high": 350,
          "currency": "THB"
        },
        "freq": "Roughly hourly from Arcade Bus Station",
        "comfort": "Greenbus runs comfortable air-conditioned coaches, including X-class and V-class with extra legroom; the easiest direct link.",
        "bookVia": "Greenbus (greenbusthailand.com) or 12Go",
        "recommended": true,
        "notes": "Greenbus is the go-to operator; the express V-class is fastest at around 3 hours. Book ahead in peak season."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          3,
          3.5
        ],
        "price": {
          "low": 200,
          "high": 300,
          "currency": "THB"
        },
        "freq": "Frequent through the day",
        "comfort": "Shared vans are quick but cramped; fine for the short hop if buses do not suit your timing.",
        "bookVia": "Arcade Bus Station van counters or 12Go",
        "recommended": false,
        "notes": "Comparable price to the bus but tighter seating; the bus is usually the more comfortable pick."
      }
    ],
    "sources": [
      {
        "org": "12Go — Chiang Mai to Chiang Rai",
        "url": "https://12go.asia/en/travel/chiang-mai/chiang-rai"
      }
    ]
  },
  {
    "id": "th-chiangmai-sukhothai",
    "from": "Chiang Mai",
    "to": "Sukhothai",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 230,
          "high": 400,
          "currency": "THB"
        },
        "freq": "Several daily from Arcade Bus Station",
        "comfort": "Win Tour runs direct air-conditioned coaches to New Sukhothai with reclining seats and a rest stop; the simplest single-leg link.",
        "bookVia": "Win Tour (Sukhothai Thani) or 12Go",
        "recommended": true,
        "notes": "Direct coaches avoid a transfer at Phitsanulok. Confirm whether the bus terminates at New Sukhothai or the historical park side."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          4.5,
          6
        ],
        "price": {
          "low": 230,
          "high": 400,
          "currency": "THB"
        },
        "freq": "A few daily",
        "comfort": "Shared vans with hotel pick-up and drop-off; slightly faster but cramped over five hours.",
        "bookVia": "Local agencies or 12Go",
        "recommended": false,
        "notes": "Good if you want door-to-door service, but legroom is limited on the long run."
      }
    ],
    "sources": [
      {
        "org": "12Go — Chiang Mai to Sukhothai",
        "url": "https://12go.asia/en/travel/chiang-mai/sukhothai"
      }
    ]
  },
  {
    "id": "th-krabi-kohlanta",
    "from": "Krabi",
    "to": "Koh Lanta",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          2,
          4
        ],
        "price": {
          "low": 350,
          "high": 450,
          "currency": "THB"
        },
        "freq": "Multiple daily, year round",
        "comfort": "Air-conditioned shared vans run year round, including the short vehicle ferry from Koh Klang across to Koh Lanta Noi; the only reliable wet-season option.",
        "bookVia": "Local agencies, smartenplus, or 12Go",
        "recommended": true,
        "notes": "Fare includes the car-ferry crossing. New bridges are progressively replacing some ferries, occasionally changing routing and timing."
      },
      {
        "mode": "Ferry",
        "durationHrs": [
          2,
          2.5
        ],
        "price": {
          "low": 400,
          "high": 500,
          "currency": "THB"
        },
        "freq": "1-2 daily, high season only (roughly Oct-Apr)",
        "comfort": "Passenger ferry from Krabi's Klong Jilad pier, often stopping at Koh Jum en route to Saladan; scenic but seasonal.",
        "bookVia": "Krabi pier operators, aonangtravel, or ferryscanner",
        "recommended": false,
        "notes": "Runs only in the dry high season; off-season you must take the minivan. Departures are limited so plan around them."
      }
    ],
    "sources": [
      {
        "org": "Smarten Plus — Krabi to Koh Lanta: ferry, van or private transfer",
        "url": "https://www.smartenplus.co.th/blog/krabi-to-koh-lanta-the-best-ways-to-travel-by-ferry-van-or-private-transfer"
      }
    ]
  },
  {
    "id": "th-phuket-krabi",
    "from": "Phuket",
    "to": "Krabi",
    "country": "th",
    "verified": "2026-06",
    "options": [
      {
        "mode": "Bus",
        "durationHrs": [
          2.5,
          3.5
        ],
        "price": {
          "low": 150,
          "high": 300,
          "currency": "THB"
        },
        "freq": "Several daily",
        "comfort": "Air-conditioned coaches run overland via the Sarasin bridge; cheap and reliable year round.",
        "bookVia": "Phuket Bus Terminal 2 or 12Go",
        "recommended": true,
        "notes": "Overland is faster and cheaper than the seasonal ferry and runs all year. Confirm Krabi town versus Ao Nang drop-off."
      },
      {
        "mode": "Minivan",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 200,
          "high": 400,
          "currency": "THB"
        },
        "freq": "Frequent through the day",
        "comfort": "Shared vans with hotel pick-up are convenient door-to-door but cramped.",
        "bookVia": "Local agencies or 12Go",
        "recommended": false,
        "notes": "Slightly quicker than the big bus; handy for hotel-to-hotel transfers."
      },
      {
        "mode": "Ferry",
        "durationHrs": [
          2,
          3.5
        ],
        "price": {
          "low": 600,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Seasonal high-season departures, often via Koh Yao",
        "comfort": "High-season speedboats and ferries cross the bay, sometimes stopping at the Koh Yao islands; scenic but weather-dependent.",
        "bookVia": "Phuket pier operators or 12Go",
        "recommended": false,
        "notes": "Runs mainly in the dry season and costs more than the bus; choose for the islands and scenery, not for budget."
      }
    ],
    "sources": [
      {
        "org": "12Go — Phuket to Krabi",
        "url": "https://12go.asia/en/travel/phuket/krabi"
      }
    ]
  },
  {
    "id": "th-bangkok-siemreap",
    "from": "Bangkok",
    "to": "Siem Reap",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Aranyaprathet (Thailand) / Poipet (Cambodia)",
    "crossing": "x-th-kh-poipet",
    "visa": {
      "note": "Land border closed in 2026 (see notes). When open, Cambodia offers visa on arrival (about USD 30, bring crisp US dollars and a passport photo) or an official e-visa via evisa.gov.kh. Most nationalities receive 30 days."
    },
    "scamWarnings": [
      "As of 2026 the Thailand-Cambodia land border is closed following the 2025 conflict and a fragile ceasefire; the Aranyaprathet-Poipet crossing is not open to tourists, so flying is currently the only way. Verify the latest status before planning any overland trip.",
      "When the border is open, Poipet is notorious for scams: touts push fake 'visa offices' before official immigration and overcharge in baht. The Cambodian e-visa/visa-on-arrival is a fixed fee paid only at the official counter in US dollars.",
      "Avoid cheap Khao San 'direct' buses that engineer delays and commission-paying guesthouse drop-offs; use a reputable operator that escorts you through immigration."
    ],
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1.2,
          1.5
        ],
        "price": {
          "low": 60,
          "high": 200,
          "currency": "USD"
        },
        "freq": "Several daily",
        "comfort": "With land borders closed in 2026, flying is the only viable option and the simplest under any conditions; lands at Siem Reap-Angkor (SAI).",
        "bookVia": "AirAsia, Cambodia Angkor Air, Bangkok Airways, Vietjet",
        "recommended": true,
        "notes": "Currently the sole option given the border closure. Even in normal times it avoids the lengthy Poipet overland ordeal."
      },
      {
        "mode": "Direct cross-border bus",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 25,
          "high": 40,
          "currency": "USD"
        },
        "freq": "Historically daily (suspended while border is closed)",
        "comfort": "When running, Giant Ibis and Nattakan operate direct air-conditioned coaches that escort passengers through immigration; the most hassle-free overland route.",
        "bookVia": "Giant Ibis or Nattakan / Transport Co.",
        "recommended": false,
        "notes": "Suspended during the 2026 border closure. When reopened, Giant Ibis assists with paperwork at Poipet for a small fee; book direct, not via touts."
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
    "id": "th-bangkok-phnompenh",
    "from": "Bangkok",
    "to": "Phnom Penh",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Aranyaprathet (Thailand) / Poipet (Cambodia)",
    "crossing": "x-th-kh-poipet",
    "visa": {
      "note": "Land border closed in 2026 (see notes). When open, Cambodia grants visa on arrival (about USD 30, bring US dollars and a passport photo) or an official e-visa via evisa.gov.kh, valid 30 days for most nationalities."
    },
    "scamWarnings": [
      "As of 2026 the Thailand-Cambodia land border remains closed after the 2025 conflict, so the overland route via Poipet is suspended and flying is the only option; check current status before booking.",
      "When open, ignore anyone collecting 'extra' fees at Poipet; Cambodian visa fees are fixed and paid only at the official immigration window in US dollars.",
      "Some budget operators force a vehicle change at the border to fill commission-paying onward buses; book a single reputable through-service."
    ],
    "options": [
      {
        "mode": "Flight",
        "durationHrs": [
          1.2,
          1.5
        ],
        "price": {
          "low": 70,
          "high": 220,
          "currency": "USD"
        },
        "freq": "Multiple daily",
        "comfort": "With borders closed in 2026, flying is the only practical option and lands directly at Phnom Penh (PNH); far quicker than the 12+ hour overland alternative.",
        "bookVia": "AirAsia, Cambodia Angkor Air, Bangkok Airways, Vietjet",
        "recommended": true,
        "notes": "Currently the sole viable route. Phnom Penh is well served from Bangkok by full-service and budget carriers."
      },
      {
        "mode": "Direct cross-border bus",
        "durationHrs": [
          12,
          15
        ],
        "price": {
          "low": 30,
          "high": 50,
          "currency": "USD"
        },
        "freq": "Historically daily (suspended while border is closed)",
        "comfort": "When operating, Giant Ibis runs a through-coach via Poipet; a very long day but the most comfortable overland option with attendant assistance.",
        "bookVia": "Giant Ibis or Virak Buntham",
        "recommended": false,
        "notes": "Suspended during the 2026 closure. Even normally this is a 12+ hour journey, so most travellers fly; book direct with the operator."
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
    "id": "th-bangkok-vientiane",
    "from": "Bangkok",
    "to": "Vientiane",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Nong Khai (Thailand) / Thanaleng via the First Thai-Lao Friendship Bridge",
    "visa": {
      "note": "Laos offers a 30-day visa on arrival at the Friendship Bridge — seat61.com (2026) quotes USD 40 cash (USD, baht or kip accepted, notes must be clean and undamaged) plus a passport photo; some other guides cite a lower ~USD 35, so bring at least USD 40 to be safe — or use a pre-arranged e-visa via laoevisa.gov.la. Bridge crossing point operates roughly 06:00-22:00."
    },
    "scamWarnings": [
      "At the bridge, decline 'express' or 'stamp service' touts who add fees to the fixed visa-on-arrival cost; pay only at the official Lao counter.",
      "Paying the visa fee in baht rather than US dollars usually costs more due to a poor fixed exchange rate; carry crisp US dollars."
    ],
    "options": [
      {
        "mode": "Sleeper train + shuttle",
        "durationHrs": [
          11,
          14
        ],
        "price": {
          "low": 600,
          "high": 1500,
          "currency": "THB"
        },
        "freq": "Overnight train to Nong Khai daily, plus cross-bridge trains/shuttles",
        "comfort": "Overnight sleeper to Nong Khai then a short cross-border train or shuttle bus over the bridge to Vientiane; the most restful way north.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) for the sleeper; shuttle bus or cross-border train at the bridge",
        "recommended": true,
        "notes": "A through cross-border train runs Nong Khai to Khamsavath/Vientiane; otherwise the shuttle bus over the bridge costs around 30-40 THB."
      },
      {
        "mode": "VIP / overnight bus",
        "durationHrs": [
          10,
          12
        ],
        "price": {
          "low": 600,
          "high": 1100,
          "currency": "THB"
        },
        "freq": "Daily direct cross-border coaches plus frequent buses to Nong Khai",
        "comfort": "Direct international coaches from Mo Chit handle the bridge formalities; reclining VIP seats with air-conditioning.",
        "bookVia": "Cross-border operators at Mo Chit or 12Go",
        "recommended": false,
        "notes": "Alternatively bus to Udon Thani/Nong Khai then the 20-minute shuttle bus across the bridge to Vientiane. seat61.com puts the Nong Khai-side shuttle fare around 30 baht."
      },
      {
        "mode": "Flight",
        "durationHrs": [
          1.2,
          1.5
        ],
        "price": {
          "low": 2500,
          "high": 6000,
          "currency": "THB"
        },
        "freq": "Several daily to Vientiane (VTE)",
        "comfort": "Fastest option, avoiding the overland border process; lands at Wattay airport.",
        "bookVia": "Thai Airways, Lao Airlines, AirAsia",
        "recommended": false,
        "notes": "International fares run higher than domestic equivalents; you still complete Lao immigration on arrival at the airport."
      }
    ],
    "sources": [
      {
        "org": "The Man in Seat 61 — Laos: Bangkok to Vientiane, Luang Prabang & Kunming by train",
        "url": "https://www.seat61.com/Laos.htm"
      }
    ]
  },
  {
    "id": "th-chiangkhong-luangprabang",
    "from": "Chiang Khong",
    "to": "Luang Prabang",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Chiang Khong (Thailand) / Huay Xai (Laos) via the Fourth Thai-Lao Friendship Bridge",
    "visa": {
      "note": "Cross by land at the Fourth Friendship Bridge, then board the slow boat in Huay Xai. Laos visa on arrival is about USD 40 (payable in USD, THB, kip or euro, cash); an ATM is available near the border. E-visa is also accepted at this crossing."
    },
    "scamWarnings": [
      "You can no longer cross the river by boat; you must use the Friendship Bridge by shuttle, so ignore anyone offering a 'direct river crossing'.",
      "Buy the slow-boat ticket at the official Huay Xai pier rather than from Thai-side agents who add commission; confirm whether your ticket covers Pakbeng-only or all the way to Luang Prabang."
    ],
    "options": [
      {
        "mode": "Slow boat (2 days)",
        "durationHrs": [
          14,
          18
        ],
        "price": {
          "low": 23,
          "high": 45,
          "currency": "USD"
        },
        "freq": "Daily departure from Huay Xai, usually late morning",
        "comfort": "Two relaxed days down the Mekong with an overnight stop in Pakbeng; wooden long-boats with simple bench/airline-style seating, the classic scenic route.",
        "bookVia": "Official Huay Xai slow-boat pier ticket office",
        "recommended": true,
        "notes": "Price excludes meals and the Pakbeng guesthouse (dorms from about USD 10). Bring snacks, water and a cushion for comfort. Backpackers Wanderlust (2026) quotes about USD 23 / 500,000 LAK bought directly at the pier, rising toward the high end of this range if booked through an agent or guesthouse."
      },
      {
        "mode": "Speedboat",
        "durationHrs": [
          6,
          7
        ],
        "price": {
          "low": 40,
          "high": 60,
          "currency": "USD"
        },
        "freq": "Daily in season, departs Huay Xai morning",
        "comfort": "Small high-powered boats reach Luang Prabang in a single day but are loud, cramped and have a poor safety reputation; helmets/life jackets advised.",
        "bookVia": "Huay Xai speedboat pier",
        "recommended": false,
        "notes": "Much faster but uncomfortable and considered risky; most travellers prefer the slow boat unless very time-pressed."
      },
      {
        "mode": "Bus / minivan",
        "durationHrs": [
          12,
          15
        ],
        "price": {
          "low": 25,
          "high": 40,
          "currency": "USD"
        },
        "freq": "Daily, often overnight",
        "comfort": "Overland buses and vans from Huay Xai wind through mountainous roads; cheaper and weather-independent but tiring and curvy.",
        "bookVia": "Huay Xai bus station or local agencies",
        "recommended": false,
        "notes": "An all-weather alternative to the boat; the mountain road is very winding, so bring motion-sickness remedies."
      }
    ],
    "sources": [
      {
        "org": "Backpackers Wanderlust — Slow Boat Laos Guide (2026): Public vs Premium + Costs",
        "url": "https://www.backpackerswanderlust.com/slow-boat-laos/"
      }
    ]
  },
  {
    "id": "th-ubonratchathani-pakse",
    "from": "Ubon Ratchathani",
    "to": "Pakse",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Chong Mek (Thailand) / Vang Tao (Laos)",
    "visa": {
      "note": "Laos visa on arrival is issued at Chong Mek-Vang Tao (about USD 30-40 plus a small overtime/weekend fee, bring a passport photo). Important: this crossing does NOT accept the Lao e-visa, so obtain the visa on arrival here."
    },
    "scamWarnings": [
      "Officials at Chong Mek sometimes add small unofficial 'stamp' or weekend surcharges; keep small US dollar notes and ask for a receipt.",
      "Do not rely on a pre-purchased Lao e-visa at this border as it is not accepted here; travellers have been turned back or forced to buy a second visa."
    ],
    "options": [
      {
        "mode": "Direct cross-border bus",
        "durationHrs": [
          3,
          4
        ],
        "price": {
          "low": 200,
          "high": 350,
          "currency": "THB"
        },
        "freq": "A few daily",
        "comfort": "Direct international buses from Ubon to Pakse handle the Chong Mek formalities and continue to the Lao side; the simplest single-ticket option.",
        "bookVia": "Ubon Ratchathani bus terminal or local agencies",
        "recommended": true,
        "notes": "Saves arranging separate transport on each side of the border; you still disembark to clear immigration in person."
      },
      {
        "mode": "Local bus / minivan via border",
        "durationHrs": [
          3.5,
          5
        ],
        "price": {
          "low": 150,
          "high": 300,
          "currency": "THB"
        },
        "freq": "Frequent to Chong Mek, then onward Lao transport",
        "comfort": "Local bus or van to Chong Mek (1-1.5 hours), cross on foot, then a Lao songthaew or van to Pakse; cheapest but involves piecing together legs.",
        "bookVia": "Ubon bus terminal, then transport on the Lao side at Vang Tao",
        "recommended": false,
        "notes": "Flexible and cheap but you arrange the Lao-side leg yourself; agree fares before boarding to avoid overcharging."
      }
    ],
    "sources": [
      {
        "org": "Discover Laos — Essentials for Southern Laos",
        "url": "https://discoverlaos.today/post/essentials-for-southern-laos"
      }
    ]
  },
  {
    "id": "th-bangkok-hatyai",
    "from": "Bangkok",
    "to": "Hat Yai",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Sleeper train (Special Express)",
        "durationHrs": [
          14,
          16
        ],
        "price": {
          "low": 338,
          "high": 1794,
          "currency": "THB"
        },
        "freq": "3 Special Express/Rapid departures nightly (trains 37/45, 31) from Krung Thep Aphiwat (Bang Sue Grand Station)",
        "comfort": "Modern air-conditioned sleeper carriages on the Special Express services; covers the 945 km south in one overnight run.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": true,
        "notes": "Train36.com (2026) lists fares from 338 THB (train SP37) up to 1,794 THB for a 1st class sleeping berth; train SP45 runs 903 THB and SP31 runs 1,103 THB for the same overnight trip. Depart 16:10-16:50, arrive 06:35-07:05. Advance booking opens 90 days out."
      },
      {
        "mode": "Rapid train (budget)",
        "durationHrs": [
          15,
          18
        ],
        "price": {
          "low": 258,
          "high": 500,
          "currency": "THB"
        },
        "freq": "2 daily (trains 169, 171)",
        "comfort": "Older non-express rolling stock with a 3rd class seat option; slower and less comfortable than the Special Express sleepers but the cheapest fixed-schedule option.",
        "bookVia": "State Railway of Thailand (dticket.railway.co.th) or 12Go",
        "recommended": false,
        "notes": "Train36.com (2026): 258-259 THB for a 3rd class seat on trains RP169/RP171 (depart 15:10 or 17:30, arrive 05:50 or 09:18 the next day); 2nd class sleeper berths cost more on the same trains."
      },
      {
        "mode": "VIP / Express bus",
        "durationHrs": [
          12.5,
          14
        ],
        "price": {
          "low": 698,
          "high": 1150,
          "currency": "THB"
        },
        "freq": "Several daily from Sai Tai Mai (Bangkok Southern Bus Terminal)",
        "comfort": "VIP32/VIP24 coaches (3 seats per row) are the most comfortable; standard Express/P1 coaches are cheaper with 4 seats per row.",
        "bookVia": "12Go, busonlineticket.co.th, or directly at Sai Tai Mai",
        "recommended": false,
        "notes": "Named operators on this route: Piya Rungrueng Tour, Siam Dernrod and the state operator Transport Co. Ltd (999/บขส), fares clustering around 698-821 THB for standard/VIP32 and up to about 1,150 THB for the premium VIP24 service. Faster point-to-point than the train but an overnight highway drive."
      }
    ],
    "sources": [
      {
        "org": "Train36.com — Sleeper Train from Bangkok to Hat Yai (times and prices)",
        "url": "https://www.train36.com/train-from-bangkok-to-hat-yai.html"
      },
      {
        "org": "Thailand Travel Routes — Bus times from Bangkok to Hat Yai",
        "url": "https://thailandtravelroutes.com/bus-times-from-bangkok-to-hat-yai/"
      },
      {
        "org": "busonlineticket.co.th — Bangkok to Hat Yai bus tickets and operators",
        "url": "https://www.busonlineticket.co.th/booking/bangkok-to-hat-yai-bus-tickets"
      }
    ]
  },
  {
    "id": "th-hatyai-kualalumpur",
    "from": "Hat Yai",
    "to": "Kuala Lumpur",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Padang Besar (Thailand/Malaysia rail border) or Sadao-Bukit Kayu Hitam (road border)",
    "visa": {
      "note": "Malaysia grants most Western and ASEAN nationalities visa-free entry (commonly 30-90 days). Complete the Malaysia Digital Arrival Card (MDAC) online within three days before crossing. Thai entry/exit stamps are handled at Padang Besar."
    },
    "scamWarnings": [
      "On road crossings, some minibus operators imply a fee is needed to 'process' your passport; immigration stamps are free, so handle your own documents.",
      "Confirm whether a bus ticket is truly direct or requires a change at the border, as some budget services drop you to transfer onto a commission-paying onward bus."
    ],
    "options": [
      {
        "mode": "Train via Padang Besar",
        "durationHrs": [
          9,
          12
        ],
        "price": {
          "low": 20,
          "high": 60,
          "currency": "USD"
        },
        "freq": "Daily; KTM also runs seasonal direct KL-Hat Yai charters",
        "comfort": "Cross at Padang Besar (clear both immigrations in the station), then ride KTM's modern air-conditioned ETS electric trains south to KL Sentral; smooth and scenic.",
        "bookVia": "KTMB (ktmb.com.my) for the Malaysian leg; State Railway of Thailand for the Hat Yai-Padang Besar hop",
        "recommended": true,
        "notes": "KTM launched a seasonal direct KL Sentral-Hat Yai overnight service (around 11 hours, from about RM95). Otherwise change at Padang Besar onto a frequent ETS: train36.com and thailandtrains.com (2026) price the combined trip at about 50 THB for the Hat Yai-Padang Besar shuttle plus 76 MYR (ETS Gold) to 102 MYR (ETS Platinum) on to KL Sentral, roughly USD 20-25 all in; corrected down from an earlier overstated estimate."
      },
      {
        "mode": "Cross-border bus",
        "durationHrs": [
          9,
          12
        ],
        "price": {
          "low": 25,
          "high": 45,
          "currency": "USD"
        },
        "freq": "Several daily",
        "comfort": "Direct coaches via the Sadao-Bukit Kayu Hitam road border run day and overnight; reclining seats but immigration stops add time.",
        "bookVia": "12Go or Hat Yai bus operators",
        "recommended": false,
        "notes": "Door-to-door to KL without a train transfer, but the road border can be slow at peak times. Have your MDAC ready."
      }
    ],
    "sources": [
      {
        "org": "Thailand Trains — Hat Yai to Kuala Lumpur train times and tickets",
        "url": "https://www.thailandtrains.com/train-times-tickets-hat-yai-to-kuala-lumpur/"
      },
      {
        "org": "Train36.com — Train from Hat Yai to Kuala Lumpur (fares and schedule)",
        "url": "https://www.train36.com/train-from-hat-yai-to-kuala-lumpur.html"
      }
    ]
  },
  {
    "id": "th-hatyai-penang",
    "from": "Hat Yai",
    "to": "Penang",
    "country": "th",
    "verified": "2026-10",
    "crossBorder": true,
    "border": "Sadao-Bukit Kayu Hitam (road) or Padang Besar (rail)",
    "visa": {
      "note": "Malaysia is visa-free for most nationalities (commonly 30-90 days). Fill in the Malaysia Digital Arrival Card (MDAC) online before crossing. Penang (George Town) is a short run south of the border."
    },
    "scamWarnings": [
      "Shared minivans to Penang are convenient but drivers occasionally demand a 'border fee'; passport stamping is free.",
      "Agree the exact drop-off point in George Town before departure, as some vans terminate at the Sungai Nibong terminal rather than the centre."
    ],
    "options": [
      {
        "mode": "Minivan",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 15,
          "high": 25,
          "currency": "USD"
        },
        "freq": "Several daily",
        "comfort": "Shared air-conditioned vans are the most popular and direct option, crossing at Sadao and dropping in George Town; quick but cramped.",
        "bookVia": "Hat Yai travel agencies or 12Go",
        "recommended": true,
        "notes": "The fastest and most common way; vans wait while passengers clear both immigrations at the road border."
      },
      {
        "mode": "Train + transfer via Padang Besar / Butterworth",
        "durationHrs": [
          4.5,
          6
        ],
        "price": {
          "low": 15,
          "high": 40,
          "currency": "USD"
        },
        "freq": "A few connections daily",
        "comfort": "Train to Padang Besar then a KTM ETS to Butterworth, where the ferry crosses to George Town; comfortable but requires transfers.",
        "bookVia": "State Railway of Thailand and KTMB, then the Penang ferry",
        "recommended": false,
        "notes": "Scenic and relaxed but slower than the direct van due to changes at Padang Besar and Butterworth."
      }
    ],
    "sources": [
      {
        "org": "Travel Penang Malaysia — Hat Yai to Penang: minivan / bus, train, flight",
        "url": "https://www.travel-penang-malaysia.com/hat-yai-to-penang.html"
      }
    ]
  },
  {
    "id": "th-bangkok-kohchang",
    "from": "Bangkok",
    "to": "Koh Chang",
    "country": "th",
    "verified": "2026-09",
    "summary": "One car ferry company, Ferry Koh Chang, serves the island: Ao Thammachat pier on the mainland to Ao Sapparot on Koh Chang, 06:30–18:30. The Centrepoint (Trat) Ferry stopped in mid-2024 and has not restarted, whatever older guides say. Songthaews wait at Ao Sapparot for the west-coast beaches.",
    "options": [
      {
        "mode": "Bus or minivan + car ferry",
        "tag": "cheapest",
        "durationHrs": [
          6,
          7.5
        ],
        "price": {
          "low": 350,
          "high": 420,
          "currency": "THB"
        },
        "freq": "Buses and minivans every morning; ferries 06:30–18:30",
        "comfort": "Coach or minivan to the ferry pier, then the car ferry as a foot passenger (90 THB).",
        "operators": [
          "bus999",
          "thanatavee",
          "cherdchai",
          "ferrykohchang"
        ],
        "legs": [
          "999 government bus: Ekkamai 07:45, calling at Suvarnabhumi Airport’s Transportation Centre about 08:20, arriving at Ao Thammachat pier about 13:30. One guide also lists an 08:45 or 09:00 departure; another lists only the 07:45. Fare 261–329 THB (three sources differ).",
          "Kohchang Bangkok Transport minivan: Ekkamai or Mo Chit, departures from 05:00 to 12:00 for Koh Chang, 290 THB including the transfer to Ao Thammachat pier. About 5 hours.",
          "Cherdchai Tour: Ekkamai 11:30, 15:30, 17:30, 19:30, 23:30 and Mo Chit 09:30, 19:45 to Trat town (about 315–324 THB). Ask to be let off at Saen Tung junction for a songthaew to the pier (about 60–80 THB).",
          "Ferry Koh Chang, Ao Thammachat → Ao Sapparot: 90 THB, 25–40 min."
        ],
        "recommended": true,
        "notes": "Back to Bangkok: the 999 bus leaves Ao Thammachat at 14:30 (one guide also lists 13:30), so be on a ferry by 13:00. Buy the return at the bus — an agent at the pier has been charging 350 THB for it."
      },
      {
        "mode": "Airport microbus from Suvarnabhumi (ferry and hotel drop included)",
        "tag": "simplest",
        "durationHrs": [
          6,
          7
        ],
        "price": {
          "low": 700,
          "high": 800,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Suvarnabhumi Burapa microbus from Level 1, Door 8, at 07:00 and 11:00. The fare includes the ferry and a drop at your resort as far as Kai Bae; +50 THB for Lonely Beach or Bailan, +100 THB for Bang Bao.",
        "operators": [
          "swb"
        ],
        "legs": [
          "Back from Koh Chang at 10:00, and 13:00 outside the low season; resort pickups start around 08:30.",
          "An older guide lists 07:00 and 10:00 at 650 THB; the June 2026 figures above are the newer ones."
        ],
        "recommended": false,
        "notes": "Seats are non-refundable if your flight is late, so leave a margin before the 11:00."
      },
      {
        "mode": "Shared minibus from Khao San or your Bangkok hotel (ferry included)",
        "durationHrs": [
          5.5,
          7
        ],
        "price": {
          "low": 800,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Morning departures daily",
        "comfort": "Boonsiri runs a bus from Khao San Road at 08:00, reaching Ao Thammachat about 13:00, for 900 THB including the ferry. Other agents sell hotel-pickup minibuses for 800–1,000 THB.",
        "operators": [
          "boonsiri"
        ],
        "legs": [
          "Boonsiri back from Koh Chang at 10:00 or 14:00 (pickups at Klong Goi bridge 07:00/11:00, Lonely Beach 07:30/11:30)."
        ],
        "recommended": false
      },
      {
        "mode": "Flight to Trat + shared minibus",
        "tag": "fastest",
        "durationHrs": [
          3,
          4.5
        ],
        "price": {
          "low": 1850,
          "high": 5000,
          "currency": "THB"
        },
        "freq": "3 flights a day from Suvarnabhumi",
        "comfort": "Bangkok Airways is the only airline to Trat, from Suvarnabhumi only. Websaver fares start around 2,850 THB before tax; one guide saw 1,200 THB including tax in low season, and peak dates go above 4,000 THB. At Trat Airport, shared minibuses to Koh Chang cost 650 THB (Koh Chang Transport, booked online only) or 800 THB (Krungthep Limousine, at the airport counter), ferry and resort drop included.",
        "operators": [
          "bangkokair"
        ],
        "legs": [
          "Summer schedule (to 24 Oct 2026): PG301 08:15 → 09:15, PG305 11:40 → 12:40, PG307 16:15 → 17:15.",
          "Winter schedule (25 Oct 2026 – 27 Mar 2027): PG301 08:10 → 09:10, PG305 12:45 → 13:45, PG307 16:15 → 17:15.",
          "All three flights connect with a ferry. Trat Airport → Ao Thammachat pier is 20–30 minutes.",
          "Back to Bangkok: PG302 09:45, PG306 13:10, PG308 17:50 (winter 09:40, 14:15, 17:45)."
        ],
        "recommended": false
      },
      {
        "mode": "From Don Mueang Airport",
        "durationHrs": [
          7,
          8.5
        ],
        "price": {
          "low": 410,
          "high": 450,
          "currency": "THB"
        },
        "freq": "Minivans from 05:00 to 12:00",
        "comfort": "A1 airport bus to Mo Chit, then a minivan to the pier and the ferry. There is no direct bus or shared minibus from Don Mueang.",
        "operators": [
          "thanatavee",
          "ferrykohchang"
        ],
        "legs": [
          "Don Mueang has no bus to Trat. Take the A1 airport bus to Mo Chit bus station (30 THB, every 15 minutes), then a Kohchang Bangkok Transport minivan or the Cherdchai bus from there.",
          "Kohchang Bangkok Transport minivan from Mo Chit, 290 THB including the transfer to Ao Thammachat pier.",
          "Ferry Koh Chang, 90 THB."
        ],
        "recommended": false,
        "notes": "Landing after about 10:00 means missing the last minivan that connects with the ferry; a private car (below) is the fallback."
      },
      {
        "mode": "Private car or minibus to your resort",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 4600,
          "high": 5900,
          "currency": "THB"
        },
        "freq": "Any time, booked ahead",
        "comfort": "Door to door with the ferry included, per vehicle: 4,600 THB SUV or 5,700 THB minibus from central Bangkok or Suvarnabhumi; 4,800 THB or 5,900 THB from Don Mueang; 2,400 THB or 2,800 THB from Trat Airport. +200 THB for Bang Bao.",
        "operators": [
          "ekctransfer"
        ],
        "legs": [
          "Leave Suvarnabhumi by 14:00 to make the last ferry at 18:30."
        ],
        "recommended": false,
        "notes": "Child seats 200 THB each — ask when booking. A surcharge applies from 25 Dec to 5 Jan and over Thai holidays."
      }
    ],
    "kids": [
      "Ferry Koh Chang: two current sources disagree. Explore Koh Chang (May 2026) says under 110 cm free and 110–150 cm 40 THB; Koh Chang Ferries (Sep 2026) lists children at the adult 90 THB. Budget the adult fare for anyone over 110 cm.",
      "Suvarnabhumi Burapa microbus: babies on a lap free; children under 100 cm half price; over 100 cm full fare.",
      "Boonsiri’s Khao San bus: ages 2–4 pay 450 THB; 5 and over full fare.",
      "Krungthep Limousine (Trat Airport): under 2 free on a lap; ages 2–4 half price; over 4 full fare.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, and each needs an accompanying adult aged 16 or over.",
      "999 bus, Cherdchai and the minivans publish no child fare. A child who takes a seat needs a ticket — confirm at the counter.",
      "Private transfers: child seats 200 THB each, requested when you book."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Koh Chang ferries (updated 25 May 2026)",
        "url": "https://explorekohchang.com/koh-chang/how-to-get-to-koh-chang/koh-chang-ferries/"
      },
      {
        "org": "Koh Chang Ferries — Ferry Koh Chang (updated Sep 2026)",
        "url": "https://kohchangferries.com/ferry-koh-chang/"
      },
      {
        "org": "Koh Chang Ferries — Trat (Centrepoint) Ferry closed",
        "url": "https://kohchangferries.com/trat-ferry-timetable/"
      },
      {
        "org": "Explore Koh Chang — minibus and bus to Koh Chang",
        "url": "https://explorekohchang.com/koh-chang/how-to-get-to-koh-chang/minibus-bus/"
      },
      {
        "org": "Explore Koh Chang — Suvarnabhumi to Koh Chang (updated Jun 2026)",
        "url": "https://explorekohchang.com/features/travel/suvarnabhumi-airport-to-koh-chang/"
      },
      {
        "org": "I Am Koh Chang — 999 bus from Bangkok",
        "url": "https://iamkohchang.com/getting-here/999-bus-bangkok-kohchang.html"
      },
      {
        "org": "I Am Koh Chang — bus, boat & plane (updated 21 Sep 2026)",
        "url": "https://iamkohchang.com/getting-here/bus-boat-timetables.html"
      },
      {
        "org": "I Am Koh Chang — shared minibus to Koh Chang",
        "url": "https://iamkohchang.com/getting-here/shared-minibus-to-koh-chang.html"
      },
      {
        "org": "Kohchang Bangkok Transport (operator site)",
        "url": "https://minibustrat.com/"
      },
      {
        "org": "Cherdchai Tour — timetables",
        "url": "https://www.cherdchaitour.com/en-us/timetables"
      },
      {
        "org": "Explore Koh Chang — Trat Airport guide (updated 26 May 2026)",
        "url": "https://explorekohchang.com/features/trat/trat-airport-guide/"
      },
      {
        "org": "Trat Airport Guide (updated 29 Nov 2025)",
        "url": "https://tratairportguide.com/"
      },
      {
        "org": "Explore Koh Chang — private transfers to Koh Chang (updated Jun 2026)",
        "url": "https://explorekohchang.com/koh-chang/how-to-get-to-koh-chang/private-transfers-prices-booking/"
      },
      {
        "org": "Bangkok Post — Don Mueang airport transport guide",
        "url": "https://www.bangkokpost.com/thailand/special-reports/3190143/don-mueang-airport-your-transport-guide"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      }
    ]
  },
  {
    "id": "th-bangkok-kohmak",
    "from": "Bangkok",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "summary": "No train serves Trat. Every way in ends on a boat from one of two mainland piers: Krom Luang Chumphon pier at Laem Ngop (about 20 min from Trat town) for the speedboats, or Laem Sok pier (40–45 min from Trat) for the catamarans. Boats land at Ao Nid, Koh Mak Resort (Ao Suan Yai) or Makathanee; resorts meet their guests, otherwise a songthaew is 50 THB per drop-off (minimum 100 THB, 100 THB after 22:00).",
    "options": [
      {
        "mode": "Bus + songthaew + speedboat",
        "tag": "cheapest",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 890,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Buses all day; boats late morning–afternoon",
        "comfort": "Air-conditioned coach to Trat, a shared songthaew to the pier, then a 50–60 min speedboat. Three separate tickets.",
        "operators": [
          "bus999",
          "thanatavee",
          "cherdchai",
          "panan",
          "kohmakferry",
          "leelawadee"
        ],
        "legs": [
          "999 government bus: Ekkamai 07:45, calling at Suvarnabhumi Airport’s Transportation Centre about 08:20, to Ao Thammachat pier about 13:30; 261–329 THB (sources differ). A songthaew on to Laem Ngop pier is about 50 THB per person (300 THB to charter).",
          "Or Cherdchai Tour from Ekkamai 11:30, 15:30, 17:30, 19:30, 23:30 and from Mo Chit 09:30, 19:45 (about 315–324 THB), or a Kohchang Bangkok Transport minivan from Ekkamai or Mo Chit (290 THB, from 05:00). Get off at Saen Tung junction.",
          "Songthaew from Saen Tung junction to Krom Luang Chumphon pier (Laem Ngop): about 80 THB.",
          "Speedboat Laem Ngop → Koh Mak, 550 THB, 50–60 min."
        ],
        "timetable": [
          "Laem Ngop → Koh Mak: the two Koh Mak sources disagree. Koh Mak News (17 Sep 2026): Koh Mak Ferry 12:30, Panan 15:00. Explore Koh Chang (19 Aug 2026): Koh Mak Ferry 11:30, Panan 16:00, plus Panan 12:30 from 1 Oct. Ring the boat the day before, and be at the pier by 11:30 to be safe.",
          "Koh Mak → Laem Ngop (both sources agree): Koh Mak Ferry 08:30, Panan 10:00; Panan also 13:30 from 1 Oct.",
          "Leelawadee: its own site lists 14:00 from Laem Ngop and 11:30 back all year (one boat on weekdays, two at weekends, mid-June to late October), landing at Makathanee in high season and Ao Nid in low season. Both guides say it has been suspended with no confirmed restart — call 090 506 0020 before relying on it."
        ],
        "recommended": false,
        "notes": "Take a morning bus: the last speedboat leaves Laem Ngop at 16:00, and missing it means a night in Trat. The 999 bus only reaches the pier area at about 13:30, which suits the 16:00 boat."
      },
      {
        "mode": "Combined bus + boat ticket",
        "tag": "simplest",
        "durationHrs": [
          7,
          8
        ],
        "price": {
          "low": 1000,
          "high": 1350,
          "currency": "THB"
        },
        "freq": "Early-morning departures daily",
        "comfort": "One ticket: a coach from Khao San, Rama 9 or the airports to Laem Sok pier, timed to meet the boat. Arrives on Koh Mak around midday.",
        "operators": [
          "boonsiri",
          "kohkutexpress",
          "cherdchai"
        ],
        "legs": [
          "Boonsiri: 05:00 from its office on Tani Road beside Khao San Road (05:20 at Bangchak, Rama 9), year-round, for the 10:30 boat — on Koh Mak about 11:15. A second bus runs at 08:00; one page says it moves to 09:00 from 1 Oct 2026, so confirm. 1,100 THB; about 1,350 THB with pickup at Suvarnabhumi (09:00) or Don Mueang (08:00). VIP seat +100 THB.",
          "Koh Kut Express: 05:00 from Khao San (06:00 at Suvarnabhumi) for its 11:45 boat, which calls at Koh Mak; about 1,000–1,100 THB. Speedboat season runs from mid-October to April.",
          "Cherdchai Tour runs Ekkamai → Trat → Laem Sok at 05:00 and 07:00; the fare is not published online — ask the call centre."
        ],
        "recommended": true,
        "notes": "Be at the office 30 minutes before departure. The boat may call at Koh Kood before Koh Mak, which adds time.",
        "timetable": [
          "Laem Sok → Koh Mak: Boonsiri 10:30 and 15:30 (11:00 only, Jun–Sep); Koh Kut Express 11:45 and 16:00 (mid-Oct to Apr); Chonratee 14:00 from its Ban Laem Son pier (its own site; Explore Koh Chang lists 10:00), Oct–May.",
          "Koh Mak → Laem Sok: Boonsiri 09:00 and 14:00 (one boat Jun–Sep — 10:00 per Explore Koh Chang, 09:30 per Koh Mak News); Koh Kut Express 09:30 and 14:30; Chonratee 11:00 (Explore Koh Chang lists 12:00).",
          "Seudamgo has dropped its Koh Mak stop for the 2026–27 season. Older timetables also list M Marine and The Mak; neither appears in the September 2026 listings."
        ]
      },
      {
        "mode": "Flight to Trat + transfer + speedboat",
        "tag": "fastest",
        "durationHrs": [
          3,
          4.5
        ],
        "price": {
          "low": 2000,
          "high": 6000,
          "currency": "THB"
        },
        "freq": "Bangkok Airways, 3 flights daily from Suvarnabhumi",
        "comfort": "Bangkok Airways is the only airline to Trat, from Suvarnabhumi only. Websaver fares start around 2,850 THB before tax; one guide saw 1,200 THB including tax in low season, and peak dates go above 4,000 THB. Add the 550 THB boat and the ride to the pier.",
        "operators": [
          "bangkokair",
          "panan",
          "kohmakferry"
        ],
        "legs": [
          "Summer schedule (to 24 Oct 2026): PG301 08:15 → 09:15, PG305 11:40 → 12:40, PG307 16:15 → 17:15.",
          "Winter schedule (25 Oct 2026 – 27 Mar 2027): PG301 08:10 → 09:10, PG305 12:45 → 13:45, PG307 16:15 → 17:15.",
          "PG301 connects with the late-morning Laem Ngop boats. PG305 connects with Panan’s afternoon boat (15:00 or 16:00 — see the timetable) or Boonsiri’s 15:30 from Laem Sok. PG307 lands after the last boat — plan a night in Trat.",
          "Trat Airport → Laem Ngop pier (about 25 min): shared songthaew about 250 THB per person; private SUV 975 THB, minibus 1,400–1,500 THB. → Laem Sok pier: private 1,500–1,800 THB.",
          "Back to Bangkok: PG302 09:45, PG306 13:10, PG308 17:50 (winter 09:40, 14:15, 17:45)."
        ],
        "recommended": false,
        "notes": "Flights to Trat leave from Suvarnabhumi (BKK) only, not Don Mueang."
      },
      {
        "mode": "Private car to the pier + speedboat",
        "durationHrs": [
          5.5,
          6.5
        ],
        "price": {
          "low": 4200,
          "high": 5200,
          "currency": "THB"
        },
        "freq": "Any time, booked ahead",
        "comfort": "Door-to-pier from a Bangkok hotel, Suvarnabhumi, Don Mueang or Pattaya in 4.5–5 hours. The price is per vehicle: 4,200 THB for an SUV, 5,200 THB for a 10-seat minibus. Boat fares are extra. From Trat Airport to Laem Ngop it is 975 THB (SUV).",
        "operators": [
          "ekctransfer"
        ],
        "recommended": false,
        "notes": "Child seats can be added for 200 THB each — ask when booking. Worth it for a family or group, and when the timing has to meet a boat."
      },
      {
        "mode": "From Don Mueang Airport",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 920,
          "high": 1400,
          "currency": "THB"
        },
        "freq": "Morning departures",
        "comfort": "No bus runs from Don Mueang to Trat. Either pay extra for Boonsiri’s airport pickup, or take the A1 bus to Mo Chit and a minivan to Trat.",
        "operators": [
          "boonsiri",
          "thanatavee"
        ],
        "legs": [
          "Boonsiri picks up at Don Mueang at 08:00 for its Laem Sok boats: about 1,350 THB including the boat (or 1,100 THB + 200 THB, depending on the source).",
          "Don Mueang has no bus to Trat. Take the A1 airport bus to Mo Chit bus station (30 THB, every 15 minutes), then a Kohchang Bangkok Transport minivan or the Cherdchai bus from there.",
          "From Saen Tung junction a songthaew to Laem Ngop pier is about 80 THB, then the 550 THB speedboat."
        ],
        "recommended": false
      },
      {
        "mode": "Getting back: Koh Mak → Bangkok",
        "durationHrs": [
          7,
          10
        ],
        "price": {
          "low": 890,
          "high": 1350,
          "currency": "THB"
        },
        "freq": "Morning boats; buses until the evening",
        "comfort": "The last boats leave Koh Mak in the early afternoon, so the return is a morning start. Resorts drop you at the right pier.",
        "operators": [
          "kohmakferry",
          "panan",
          "boonsiri",
          "kohkutexpress",
          "bus999",
          "thanatavee",
          "cherdchai",
          "bangkokair"
        ],
        "legs": [
          "Morning boat to Laem Ngop (Koh Mak Ferry 08:30, Panan 10:00) or Laem Sok (Boonsiri 09:00–10:00, Koh Kut Express 09:30).",
          "From Laem Ngop pier, minibuses to Bangkok leave about 10:30, 11:30 and 13:00, 400–500 THB (Explore Koh Chang).",
          "The 999 bus leaves Ao Thammachat car-ferry pier, about 10 km from Laem Ngop, at 14:30 for Suvarnabhumi and Ekkamai (arriving about 19:30).",
          "From Trat town: Kohchang Bangkok Transport minivans every hour until 18:30 (Ekkamai) or 18:00 (Mo Chit), 290 THB; Cherdchai to Ekkamai 08:00, 10:00, 12:00, 22:30 and to Mo Chit 09:00, 17:30.",
          "Combined boat + bus: Boonsiri back from Koh Mak about 09:00 or 14:00, reaching Bangkok around 17:30 or 20:30, via Suvarnabhumi (16:30 or 20:45); 1,100 THB.",
          "Flights: PG306 and PG308 leave Trat at 13:10 and 17:50 (winter 14:15 and 17:45) — the morning boats connect with both."
        ],
        "recommended": false,
        "notes": "Songthaew from Laem Ngop pier to Trat town about 80 THB per person; to Trat Airport about 250 THB per person or 975 THB private."
      }
    ],
    "kids": [
      "Laem Ngop speedboats (Panan, Koh Mak Ferry, Leelawadee): under 100 cm free on a lap; 100–130 cm child fare (350 THB per Explore Koh Chang; Leelawadee’s own site says 300 THB); taller pays adult.",
      "Laem Sok boats (Boonsiri, Koh Kut Express, Chonratee): age-based, not height — Koh Kut Express carries only under-4s free, on a lap; Boonsiri charges full fare from age 5. Ask Boonsiri about a 4-year-old before you travel.",
      "Combined bus + boat tickets: Boonsiri charges 500 THB for ages 4 and under, full fare from 5 (Explore Koh Chang). Its own booking site lists adult (12+), child (5–11), toddler (2–4) and infant (under 2) and checks ages, so ask for the child price. Koh Kut Express: 3 and under 500 THB on the bus, free on the boat.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, and each needs an accompanying adult aged 16 or over. From age 2 a child needs their own seat.",
      "Buses: neither Cherdchai nor the 999 bus publishes a child-fare rule. A child who takes a seat needs a ticket — confirm the price at the counter before you board.",
      "Private transfers: child seats cost 200 THB each and must be requested when you book."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — How to get to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/"
      },
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Koh Mak News — boat timetables (updated 17 Sep 2026)",
        "url": "https://kohmaknews.com/boats-timetable-from-and-to-koh-mak/"
      },
      {
        "org": "I Am Koh Chang — bus, boat & plane (updated 21 Sep 2026)",
        "url": "https://iamkohchang.com/getting-here/bus-boat-timetables.html"
      },
      {
        "org": "Cherdchai Tour — timetables",
        "url": "https://www.cherdchaitour.com/en-us/timetables"
      },
      {
        "org": "Boonsiri — How to get to Koh Mak",
        "url": "https://boonsiriferry.com/en/island-detail/How%20to%20get%20to%20Koh%20Mak%20(Complete%20version)"
      },
      {
        "org": "Leelawadee Speedboat (operator site)",
        "url": "https://www.kohmakboat.com/"
      },
      {
        "org": "Ko Kut Express (operator site)",
        "url": "https://www.kokutexpress.in.th/"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      },
      {
        "org": "Boonsiri — Bus + ferry Bangkok to Koh Kood",
        "url": "https://boonsiriferry.com/en/news/koh-kood"
      },
      {
        "org": "Explore Koh Chang — Koh Kood bus and minibus (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/minibus-bus/"
      },
      {
        "org": "Explore Koh Chang — Trat Airport for Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/trat-airport-flights-transfer/"
      },
      {
        "org": "Trat Airport Guide (updated 29 Nov 2025)",
        "url": "https://tratairportguide.com/"
      },
      {
        "org": "Koh Kood Chonratee Speed Boat — timetable",
        "url": "https://kohkoodchonratee.com/en-us/timetables"
      },
      {
        "org": "Kohchang Bangkok Transport (operator site)",
        "url": "https://minibustrat.com/"
      },
      {
        "org": "Bangkok Post — Don Mueang airport transport guide",
        "url": "https://www.bangkokpost.com/thailand/special-reports/3190143/don-mueang-airport-your-transport-guide"
      },
      {
        "org": "Explore Koh Chang — bus and minibus to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/minibus-bus/"
      },
      {
        "org": "Koh Kood Ferries — boats to Koh Mak (2025–26 season)",
        "url": "https://kohkoodferries.com/boats-to-koh-mak/"
      }
    ]
  },
  {
    "id": "th-kohchang-kohmak",
    "from": "Koh Chang",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "summary": "Island-hopping boats run mainly November to May. Some call at Koh Wai on the way.",
    "options": [
      {
        "mode": "Catamaran (Boonsiri)",
        "durationHrs": [
          1,
          1
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Twice daily, once daily Jun–Sep",
        "comfort": "Bang Bao pier → Ao Nid pier. A catamaran, steadier than a speedboat, with a free resort shuttle on both islands (Koh Chang pickup around 07:30).",
        "operators": [
          "boonsiri"
        ],
        "timetable": [
          "From Koh Chang 09:00 and 13:00 (13:00 only, 1 Jun–30 Sep 2026); arrives 10:00 and 14:00.",
          "From Koh Mak 11:30 and 15:00."
        ],
        "recommended": true,
        "notes": "The only year-round service on this crossing."
      },
      {
        "mode": "Wooden boat (Bang Bao Boat)",
        "durationHrs": [
          2,
          2
        ],
        "price": {
          "low": 500,
          "high": 500,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Slow wooden boat from Bang Bao pier at 09:00, calling at Koh Wai, on Koh Mak about 11:00. The cheapest crossing when it runs.",
        "operators": [
          "kohchangexpress"
        ],
        "timetable": [
          "From Koh Chang 09:00; arrives about 11:00.",
          "Not running outside 1 Nov–30 Apr."
        ],
        "recommended": false,
        "notes": "Listed by Koh Chang Ferries (22 Sep 2026) and I Am Koh Chang, not by Explore Koh Chang. Ask your resort whether it is running.",
        "tag": "cheapest"
      },
      {
        "mode": "Speedboat (Koh Chang Express)",
        "durationHrs": [
          0.5,
          0.75
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Twice daily, Oct–May",
        "comfort": "Bang Bao → Ao Nid, calling at Koh Wai (10:15, 13:15). Free shuttle to Koh Chang resorts.",
        "operators": [
          "kohchangexpress"
        ],
        "timetable": [
          "From Koh Chang 10:00 and 13:00; arrives 10:30 and 13:30.",
          "From Koh Mak 12:00 and 15:00.",
          "Suspended 1 Jun–30 Sep 2026."
        ],
        "recommended": false,
        "notes": "Explore Koh Chang gives 600 THB; Koh Chang Ferries lists a 12:00 speedboat at 900 THB. Confirm the fare when booking."
      },
      {
        "mode": "Speedboat (Kai Bae Hut)",
        "tag": "fastest",
        "durationHrs": [
          1,
          1
        ],
        "price": {
          "low": 800,
          "high": 800,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Kai Bae beach → Makathanee Resort pier, calling at Koh Wai (09:30).",
        "operators": [
          "kaibaehut"
        ],
        "timetable": [
          "From Koh Chang 09:00; arrives 10:00.",
          "Suspended 1 May–31 Oct 2026."
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Boonsiri: under-4s free; two guides differ on whether a 4-year-old pays (Explore Koh Chang: full fare from 5; Koh Chang Ferries: from 4). Ask when booking.",
      "Bang Bao Boat and Kai Bae Hut: under 3 free, ages 4–6 half price, over 6 full fare (Koh Chang Ferries, Sep 2026)."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "koh-mak.com — boat timetables",
        "url": "https://www.koh-mak.com/boat-timetables/"
      },
      {
        "org": "Koh Chang Ferries — boats to Koh Mak & Koh Kood (updated 22 Sep 2026)",
        "url": "https://kohchangferries.com/boats-koh-mak-koh-kood/"
      },
      {
        "org": "Koh Mak News — boat timetables (updated 17 Sep 2026)",
        "url": "https://kohmaknews.com/boats-timetable-from-and-to-koh-mak/"
      }
    ]
  },
  {
    "id": "th-kohmak-kohkood",
    "from": "Koh Mak",
    "to": "Koh Kood",
    "country": "th",
    "verified": "2026-09",
    "summary": "A short hop of about 30 minutes. Only Boonsiri runs through the rainy season.",
    "options": [
      {
        "mode": "Catamaran (Boonsiri)",
        "tag": "cheapest",
        "durationHrs": [
          0.5,
          0.75
        ],
        "price": {
          "low": 400,
          "high": 400,
          "currency": "THB"
        },
        "freq": "Twice daily, reduced Jun–Sep",
        "comfort": "Ao Nid pier → Ao Salad pier, Koh Kood, with a free shuttle to resorts.",
        "operators": [
          "boonsiri"
        ],
        "timetable": [
          "From Koh Mak 10:00 and 14:00; from Koh Kood 11:00 and 14:45 (Explore Koh Chang).",
          "Koh Mak News (17 Sep 2026) lists Koh Mak → Koh Kood at 11:45 and 14:00, and Koh Kood → Koh Mak at 09:00 and 11:00. Confirm the day before.",
          "1 Jun–30 Sep 2026: one boat a day each way."
        ],
        "recommended": true,
        "notes": "The only service that runs year-round."
      },
      {
        "mode": "Speedboat (Koh Kut Express / Koh Chang Express / Chonratee)",
        "durationHrs": [
          0.5,
          0.5
        ],
        "price": {
          "low": 500,
          "high": 500,
          "currency": "THB"
        },
        "freq": "Twice daily each, Oct–May",
        "comfort": "Ao Nid pier → Klong Mad pier, Koh Kood, with a free shuttle to resorts.",
        "operators": [
          "kohkutexpress",
          "kohchangexpress",
          "chonratee"
        ],
        "timetable": [
          "Koh Chang Express from Koh Mak 10:30 and 13:30.",
          "Koh Kut Express from Koh Kood 09:00 and 14:00 (arrives Koh Mak 09:30 and 14:30).",
          "Chonratee from Koh Kood (Sea Far Resort) 11:00, arriving Koh Mak 11:30.",
          "All suspended 1 Jun–30 Sep 2026."
        ],
        "recommended": false
      },
      {
        "mode": "Speedboat (Kai Bae Hut)",
        "durationHrs": [
          0.75,
          1
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Makathanee Resort pier → Siam Beach Resort, Koh Kood. No shuttle at the Koh Kood end.",
        "operators": [
          "kaibaehut"
        ],
        "timetable": [
          "Suspended 1 May–31 Oct 2026."
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Koh Kut Express: only under-4s ride free, and only on a parent’s lap. Boonsiri charges full fare from age 5.",
      "Koh Chang Express and Kai Bae Hut: under 3 free, ages 4–6 half price, over 6 full fare (Koh Chang Ferries). Chonratee publishes no child fare."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Ko Kut Express (operator site)",
        "url": "https://www.kokutexpress.in.th/"
      },
      {
        "org": "Explore Koh Chang — Koh Kood boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/koh-kood-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Koh Kood Chonratee Speed Boat — timetable",
        "url": "https://kohkoodchonratee.com/en-us/timetables"
      },
      {
        "org": "Koh Chang Ferries — boats to Koh Mak & Koh Kood (updated 22 Sep 2026)",
        "url": "https://kohchangferries.com/boats-koh-mak-koh-kood/"
      },
      {
        "org": "Koh Mak News — boat timetables (updated 17 Sep 2026)",
        "url": "https://kohmaknews.com/boats-timetable-from-and-to-koh-mak/"
      }
    ]
  },
  {
    "id": "th-bangkok-kohkood",
    "from": "Bangkok",
    "to": "Koh Kood",
    "country": "th",
    "verified": "2026-09",
    "summary": "Every boat to Koh Kood leaves from the Laem Sok pier area, about 30 km south of Trat town. Five companies sail; the catamarans run all year, the speedboats only from October to May. Most boats land at Ao Salad on the east coast, with free resort shuttles.",
    "options": [
      {
        "mode": "Bus or minivan to Trat + songthaew + boat",
        "tag": "cheapest",
        "durationHrs": [
          8,
          10
        ],
        "price": {
          "low": 980,
          "high": 1200,
          "currency": "THB"
        },
        "freq": "Buses all morning; boats late morning to afternoon",
        "comfort": "Three separate tickets: a coach or minivan to Trat, a shared songthaew to Laem Sok (45–60 min), then the boat.",
        "operators": [
          "cherdchai",
          "thanatavee",
          "boonsiri",
          "seudamgo",
          "kohkutexpress"
        ],
        "legs": [
          "Cherdchai Tour from Ekkamai (11:30, 15:30, 17:30, 19:30, 23:30) or Mo Chit (09:30, 19:45) to Trat, about 315–324 THB; or a Kohchang Bangkok Transport minivan from Ekkamai or Mo Chit, 290 THB, from 05:00.",
          "Songthaew from Trat to Laem Sok pier: about 90 THB per person when full — expect to pay more when it is not.",
          "Boat Laem Sok → Koh Kood: 600 THB, 1–1¼ hours."
        ],
        "recommended": false,
        "notes": "Leave Bangkok by about 07:00 to make the last boats at 15:00–16:00.",
        "timetable": [
          "Laem Sok → Koh Kood: Boonsiri 10:45, 13:15, 15:00; Seudamgo 10:40 (from 1 Oct), 12:00, 15:20; Koh Kut Express express boat 14:00 all year, speedboats 10:00, 11:45, 16:00 (mid-Oct to Apr); Chonratee 14:00 from Ban Laem Son pier (Oct–May).",
          "Koh Kood → Laem Sok: Boonsiri 09:00, 11:45, 13:00; Seudamgo 08:40, 12:30, 13:50; Koh Kut Express 11:00 (express boat), 09:00, 13:00, 14:00 (speedboats); Chonratee 11:00.",
          "1 Jun–30 Sep: speedboats stop and the catamarans run fewer boats. Koh Kood Princess had not confirmed its 2026–27 season."
        ]
      },
      {
        "mode": "Combined bus + boat ticket",
        "tag": "simplest",
        "durationHrs": [
          7,
          8.5
        ],
        "price": {
          "low": 1100,
          "high": 1350,
          "currency": "THB"
        },
        "freq": "Early-morning departures daily",
        "comfort": "One ticket from Khao San Road, Rama 9 or Suvarnabhumi to Koh Kood, with the resort shuttle on the island.",
        "operators": [
          "boonsiri",
          "seudamgo",
          "kohkutexpress",
          "cherdchai"
        ],
        "legs": [
          "Boonsiri: 05:00 from Khao San (05:20 at Bangchak, Rama 9) for the 10:45 boat, on Koh Kood about 11:45; a second bus at 08:00 (09:00 from 1 Oct 2026, per one page) for the 15:00 boat. 1,100 THB; about 1,350 THB from Suvarnabhumi (09:00) or Don Mueang (08:00). VIP seat +100 THB.",
          "Seudamgo: 05:00 from Khao San, 05:30 Rama 9, 06:00 Suvarnabhumi, for the 12:00 boat; and 07:00 for the 15:20 boat (15:00 Jun–Sep). 1,100–1,150 THB. The Suvarnabhumi pickup did not run 1 Jun–30 Sep 2026.",
          "Koh Kut Express: 05:00 from Khao San (06:00 Suvarnabhumi) for the 11:45 boat, or 07:30 (08:30 Suvarnabhumi) for the 14:00 express boat, arriving 15:15. 1,100 THB.",
          "Cherdchai Tour: Ekkamai → Trat → Laem Sok at 05:00 and 07:00; back from Laem Sok 10:00 and 13:50. Fare not published — ask the call centre."
        ],
        "recommended": true,
        "notes": "Be at the office 30 minutes early. Returns reach Bangkok between 17:30 and 20:30."
      },
      {
        "mode": "Flight to Trat + transfer + boat",
        "tag": "fastest",
        "durationHrs": [
          3.5,
          5
        ],
        "price": {
          "low": 2200,
          "high": 6400,
          "currency": "THB"
        },
        "freq": "3 flights a day from Suvarnabhumi",
        "comfort": "Bangkok Airways is the only airline to Trat, from Suvarnabhumi only. Websaver fares start around 2,850 THB before tax; one guide saw 1,200 THB including tax in low season, and peak dates go above 4,000 THB. Trat Airport to Laem Sok is 45–60 minutes.",
        "operators": [
          "bangkokair",
          "kohkutexpress"
        ],
        "legs": [
          "Summer schedule (to 24 Oct 2026): PG301 08:15 → 09:15, PG305 11:40 → 12:40, PG307 16:15 → 17:15.",
          "Winter schedule (25 Oct 2026 – 27 Mar 2027): PG301 08:10 → 09:10, PG305 12:45 → 13:45, PG307 16:15 → 17:15.",
          "Koh Kut Express runs a shuttle and boat from Trat Airport at 13:00 (1,000 THB, on Koh Kood 15:30), high season only. In the summer schedule PG305 connects with it; in the winter schedule PG305 lands at 13:45, too late, so take PG301.",
          "Otherwise a private car from Trat Airport to Laem Sok costs 1,500–1,800 THB, plus the 600 THB boat.",
          "Back to Bangkok: PG302 09:45, PG306 13:10, PG308 17:50 (winter 09:40, 14:15, 17:45)."
        ],
        "recommended": false,
        "notes": "PG307 lands at 17:15, after the last boat — plan a night in Trat."
      },
      {
        "mode": "Private car to Laem Sok + boat",
        "durationHrs": [
          5.5,
          6.5
        ],
        "price": {
          "low": 4200,
          "high": 5200,
          "currency": "THB"
        },
        "freq": "Any time, booked ahead",
        "comfort": "Door-to-pier from a Bangkok hotel, Suvarnabhumi or Don Mueang in 4.5–5 hours: 4,200 THB for an SUV, 5,200 THB for a minibus, per vehicle. Boat fares extra.",
        "operators": [
          "ekctransfer"
        ],
        "legs": [
          "Leave Bangkok by 08:00–08:30 to make a 15:00 boat."
        ],
        "recommended": false,
        "notes": "Child seats 200 THB each — ask when booking."
      }
    ],
    "kids": [
      "Boonsiri and Seudamgo boats: 4 and under free, 5 and over adult fare. Koh Kut Express: only under-4s free, on a parent’s lap.",
      "Combined bus tickets: Boonsiri 500 THB for ages 4 and under; Koh Kut Express 500 THB for 3 and under on the bus, free on the boat; Seudamgo 4 and under free if sharing a seat (another source says 500 THB). Full fare from 5 on all three.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, and each needs an accompanying adult aged 16 or over.",
      "Buses and minivans publish no child fare — a child who takes a seat needs a ticket.",
      "Private transfers: child seats 200 THB each."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Getting to Koh Kood (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/"
      },
      {
        "org": "Explore Koh Chang — Koh Kood boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/koh-kood-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Explore Koh Chang — Koh Kood bus and minibus (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/minibus-bus/"
      },
      {
        "org": "Ko Kut Express (operator site)",
        "url": "https://www.kokutexpress.in.th/"
      },
      {
        "org": "Boonsiri — Bus + ferry Bangkok to Koh Kood",
        "url": "https://boonsiriferry.com/en/news/koh-kood"
      },
      {
        "org": "Koh Kood Chonratee Speed Boat — timetable",
        "url": "https://kohkoodchonratee.com/en-us/timetables"
      },
      {
        "org": "Koh Kood Ferries — timetables (updated Sep 2026)",
        "url": "https://kohkoodferries.com/"
      },
      {
        "org": "Cherdchai Tour — timetables",
        "url": "https://www.cherdchaitour.com/en-us/timetables"
      },
      {
        "org": "Kohchang Bangkok Transport (operator site)",
        "url": "https://minibustrat.com/"
      },
      {
        "org": "Explore Koh Chang — Trat Airport for Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/trat-airport-flights-transfer/"
      },
      {
        "org": "Trat Airport Guide (updated 29 Nov 2025)",
        "url": "https://tratairportguide.com/"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      }
    ]
  },
  {
    "id": "th-kohchang-kohkood",
    "from": "Koh Chang",
    "to": "Koh Kood",
    "country": "th",
    "verified": "2026-09",
    "summary": "All boats leave from the south of Koh Chang (Bang Bao or Kai Bae) in the morning and call at Koh Mak, sometimes Koh Wai, on the way. Only Boonsiri runs from June to September.",
    "options": [
      {
        "mode": "Catamaran (Boonsiri)",
        "durationHrs": [
          1.5,
          1.75
        ],
        "price": {
          "low": 900,
          "high": 900,
          "currency": "THB"
        },
        "freq": "Twice daily, once daily Jun–Sep",
        "comfort": "Bang Bao pier → Ao Salad, Koh Kood, via Koh Mak, with free resort shuttles at both ends.",
        "operators": [
          "boonsiri"
        ],
        "timetable": [
          "From Koh Chang 09:00 and 12:30–13:00; about 1½ hours.",
          "From Koh Kood 11:00 and 14:45.",
          "1 Jun–30 Sep 2026: one boat a day each way."
        ],
        "recommended": true,
        "notes": "The only service all year."
      },
      {
        "mode": "Wooden boat (Bang Bao Boat)",
        "tag": "cheapest",
        "durationHrs": [
          3,
          3
        ],
        "price": {
          "low": 700,
          "high": 700,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Slow boat from Bang Bao at 09:00 via Koh Wai and Koh Mak, on Koh Kood about 12:00. Back from Koh Kood 13:00.",
        "operators": [
          "kohchangexpress"
        ],
        "recommended": false,
        "notes": "Listed by Koh Chang Ferries and I Am Koh Chang, not by Explore Koh Chang. Ask whether it is running."
      },
      {
        "mode": "Speedboat (Koh Chang Express)",
        "tag": "fastest",
        "durationHrs": [
          1,
          1
        ],
        "price": {
          "low": 1000,
          "high": 1200,
          "currency": "THB"
        },
        "freq": "Twice daily, Oct–May",
        "comfort": "Bang Bao → Koh Kood, calling at Koh Wai and Koh Mak.",
        "operators": [
          "kohchangexpress"
        ],
        "timetable": [
          "From Koh Chang 10:00 and 13:00 (Explore Koh Chang); Koh Chang Ferries lists 12:00.",
          "Suspended 1 Jun–30 Sep 2026."
        ],
        "recommended": false,
        "notes": "Explore Koh Chang gives 1,000 THB, Koh Chang Ferries 1,200 THB."
      },
      {
        "mode": "Speedboat (Kai Bae Hut)",
        "durationHrs": [
          1.75,
          2
        ],
        "price": {
          "low": 1000,
          "high": 1200,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Kai Bae beach 09:00, via Koh Wai and Koh Mak, to Siam Beach Resort, Koh Kood. No shuttle on Koh Kood. Back 11:00.",
        "operators": [
          "kaibaehut"
        ],
        "timetable": [
          "Suspended 1 May–31 Oct 2026."
        ],
        "recommended": false,
        "notes": "Explore Koh Chang gives 1,000 THB; Koh Chang Ferries and I Am Koh Chang 1,200 THB."
      }
    ],
    "kids": [
      "Boonsiri: under-4s free; guides differ on whether a 4-year-old pays. Ask when booking.",
      "Bang Bao Boat and Kai Bae Hut: under 3 free, ages 4–6 half price, over 6 full fare (Koh Chang Ferries, Sep 2026)."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Koh Kood boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/koh-kood-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Koh Chang Ferries — boats to Koh Mak & Koh Kood (updated 22 Sep 2026)",
        "url": "https://kohchangferries.com/boats-koh-mak-koh-kood/"
      },
      {
        "org": "I Am Koh Chang — bus, boat & plane (updated 21 Sep 2026)",
        "url": "https://iamkohchang.com/getting-here/bus-boat-timetables.html"
      }
    ]
  },
  {
    "id": "th-kohchang-kohwai",
    "from": "Koh Chang",
    "to": "Koh Wai",
    "country": "th",
    "verified": "2026-09",
    "summary": "A small island with a couple of resorts and no roads, reached only in the dry season, by boats heading to Koh Mak. Tell the boat you want Koh Wai when you book, because some stop there only on request.",
    "options": [
      {
        "mode": "Wooden boat (Bang Bao Boat)",
        "tag": "cheapest",
        "durationHrs": [
          1,
          1
        ],
        "price": {
          "low": 400,
          "high": 400,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Bang Bao pier 09:00, on Koh Wai about 10:00. Back from Koh Wai at 15:00.",
        "operators": [
          "kohchangexpress"
        ],
        "recommended": true
      },
      {
        "mode": "Speedboat (Kai Bae Hut)",
        "tag": "fastest",
        "durationHrs": [
          0.5,
          0.5
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "Kai Bae beach 09:00, on Koh Wai 09:30. Back from Koh Wai at 12:30.",
        "operators": [
          "kaibaehut"
        ],
        "recommended": false
      },
      {
        "mode": "Speedboat (Koh Chang Express)",
        "durationHrs": [
          0.25,
          0.5
        ],
        "price": {
          "low": null,
          "high": null,
          "currency": "THB"
        },
        "freq": "Twice daily, Oct–May",
        "comfort": "Bang Bao 10:00 and 13:00, calling at Koh Wai about 10:15 and 13:15 on the way to Koh Mak. Back from Koh Wai 10:30 and 13:30.",
        "operators": [
          "kohchangexpress"
        ],
        "timetable": [
          "Suspended 1 Jun–30 Sep 2026."
        ],
        "recommended": false,
        "notes": "No Koh Wai fare published — ask when booking."
      }
    ],
    "kids": [
      "Bang Bao Boat and Kai Bae Hut: under 3 free, ages 4–6 half price, over 6 full fare (Koh Chang Ferries, Sep 2026)."
    ],
    "sources": [
      {
        "org": "Koh Chang Ferries — boats to Koh Mak & Koh Kood (updated 22 Sep 2026)",
        "url": "https://kohchangferries.com/boats-koh-mak-koh-kood/"
      },
      {
        "org": "I Am Koh Chang — Koh Wai guide (updated Sep 2026)",
        "url": "https://iamkohchang.com/guide/koh-wai-travel-guide.html"
      },
      {
        "org": "Explore Koh Chang — Koh Kood boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/koh-kood-ferry-speedboat-island-hopping/"
      }
    ]
  },
  {
    "id": "th-bangkok-trat",
    "from": "Bangkok",
    "to": "Trat",
    "country": "th",
    "verified": "2026-09",
    "summary": "Trat town is the gateway to all the Trat islands. There is no train; coaches and minivans leave Ekkamai and Mo Chit all day, and Bangkok Airways flies to Trat Airport, about 30 minutes from town.",
    "options": [
      {
        "mode": "Minivan (Kohchang Bangkok Transport)",
        "tag": "cheapest",
        "durationHrs": [
          4.5,
          5.5
        ],
        "price": {
          "low": 290,
          "high": 290,
          "currency": "THB"
        },
        "freq": "About hourly, 05:00–19:00",
        "comfort": "Air-conditioned minivan from Ekkamai or Mo Chit. Back from Trat about hourly from 04:30 (to Ekkamai) or 04:00 (to Mo Chit) until 18:00–18:30.",
        "operators": [
          "thanatavee"
        ],
        "recommended": true
      },
      {
        "mode": "Coach (Cherdchai Tour)",
        "durationHrs": [
          5,
          6
        ],
        "price": {
          "low": 315,
          "high": 324,
          "currency": "THB"
        },
        "freq": "Several a day",
        "comfort": "First-class coach. Ekkamai → Trat 11:30, 15:30, 17:30, 19:30, 23:30; Mo Chit → Trat 09:30, 19:45. Back to Ekkamai 08:00, 10:00, 12:00, 22:30; to Mo Chit 09:00, 17:30.",
        "operators": [
          "cherdchai"
        ],
        "legs": [
          "Buy tickets at Mo Chit on the 3rd floor, counters 23, 24 and 52."
        ],
        "recommended": false,
        "notes": "Fares: about 315 THB from Ekkamai and 324 THB from Mo Chit (Explore Koh Chang); Cherdchai does not publish them."
      },
      {
        "mode": "Flight to Trat Airport",
        "tag": "fastest",
        "durationHrs": [
          2,
          3
        ],
        "price": {
          "low": 1200,
          "high": 4000,
          "currency": "THB"
        },
        "freq": "3 flights a day from Suvarnabhumi",
        "comfort": "Bangkok Airways, about an hour in the air, from Suvarnabhumi only. Websaver fares start around 2,850 THB before tax; low-season fares of about 1,200 THB including tax have been seen, and peak dates go above 4,000 THB.",
        "operators": [
          "bangkokair"
        ],
        "legs": [
          "Summer schedule (to 24 Oct 2026): PG301 08:15, PG305 11:40, PG307 16:15.",
          "Winter schedule (25 Oct 2026 – 27 Mar 2027): PG301 08:10, PG305 12:45, PG307 16:15."
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Buses and minivans publish no child fare — a child who takes a seat needs a ticket.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, and each needs an accompanying adult aged 16 or over."
    ],
    "sources": [
      {
        "org": "Kohchang Bangkok Transport (operator site)",
        "url": "https://minibustrat.com/"
      },
      {
        "org": "Cherdchai Tour — timetables",
        "url": "https://www.cherdchaitour.com/en-us/timetables"
      },
      {
        "org": "Explore Koh Chang — Koh Kood bus and minibus (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/minibus-bus/"
      },
      {
        "org": "Explore Koh Chang — Trat Airport for Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/trat-airport-flights-transfer/"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      }
    ]
  },
  {
    "id": "th-trat-kohmak",
    "from": "Trat",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "summary": "From Trat town, songthaews run to both piers: Laem Ngop for the speedboats (about 20 min) and Laem Sok for the catamarans (45–60 min). Ask your guesthouse to book a seat, or charter one near the covered market.",
    "options": [
      {
        "mode": "Songthaew to Laem Ngop + speedboat",
        "tag": "cheapest",
        "durationHrs": [
          1.25,
          1.75
        ],
        "price": {
          "low": 630,
          "high": 630,
          "currency": "THB"
        },
        "freq": "Boats late morning and afternoon",
        "comfort": "Shared songthaew about 80 THB per person, then the 550 THB speedboat (50–60 min).",
        "operators": [
          "panan",
          "kohmakferry",
          "leelawadee"
        ],
        "timetable": [
          "Laem Ngop → Koh Mak: the two Koh Mak sources disagree. Koh Mak News (17 Sep 2026): Koh Mak Ferry 12:30, Panan 15:00. Explore Koh Chang (19 Aug 2026): Koh Mak Ferry 11:30, Panan 16:00, plus Panan 12:30 from 1 Oct. Ring the boat the day before, and be at the pier by 11:30 to be safe.",
          "Koh Mak → Laem Ngop (both sources agree): Koh Mak Ferry 08:30, Panan 10:00; Panan also 13:30 from 1 Oct.",
          "Leelawadee: its own site lists 14:00 from Laem Ngop and 11:30 back all year (one boat on weekdays, two at weekends, mid-June to late October), landing at Makathanee in high season and Ao Nid in low season. Both guides say it has been suspended with no confirmed restart — call 090 506 0020 before relying on it."
        ],
        "recommended": true
      },
      {
        "mode": "Songthaew to Laem Sok + catamaran or speedboat",
        "durationHrs": [
          1.25,
          2
        ],
        "price": {
          "low": 590,
          "high": 700,
          "currency": "THB"
        },
        "freq": "Boats late morning and afternoon",
        "comfort": "Shared songthaew about 90 THB per person when full (more when it is not), then 500–550 THB by boat (30–45 min). Koh Kut Express runs its own shuttle from downtown Trat for 80–140 THB.",
        "operators": [
          "boonsiri",
          "kohkutexpress",
          "chonratee"
        ],
        "timetable": [
          "Laem Sok → Koh Mak: Boonsiri 10:30 and 15:30 (11:00 only, Jun–Sep); Koh Kut Express 11:45 and 16:00 (mid-Oct to Apr); Chonratee 14:00 from its Ban Laem Son pier (its own site; Explore Koh Chang lists 10:00), Oct–May.",
          "Koh Mak → Laem Sok: Boonsiri 09:00 and 14:00 (one boat Jun–Sep — 10:00 per Explore Koh Chang, 09:30 per Koh Mak News); Koh Kut Express 09:30 and 14:30; Chonratee 11:00 (Explore Koh Chang lists 12:00).",
          "Seudamgo has dropped its Koh Mak stop for the 2026–27 season. Older timetables also list M Marine and The Mak; neither appears in the September 2026 listings."
        ],
        "recommended": false,
        "notes": "From Cambodia: Boonsiri used to run Hat Lek → Koh Kood → Koh Mak at 13:00 (Nov–May). The Thailand–Cambodia land border was closed after the 2025 conflict and Koh Mak News lists the route with no times, so do not plan on it without confirming both the border and the boat."
      }
    ],
    "kids": [
      "Laem Ngop speedboats: under 100 cm free on a lap; under 130 cm 350 THB (Leelawadee: 300 THB).",
      "Laem Sok boats: Boonsiri full fare from 5; Koh Kut Express only under-4s free, on a lap.",
      "Songthaews charge per seat; a small child on a lap usually rides free — agree before you set off."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — bus and minibus to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/minibus-bus/"
      },
      {
        "org": "Koh Mak News — boat timetables (updated 17 Sep 2026)",
        "url": "https://kohmaknews.com/boats-timetable-from-and-to-koh-mak/"
      },
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Leelawadee Speedboat (operator site)",
        "url": "https://www.kohmakboat.com/"
      },
      {
        "org": "Ko Kut Express (operator site)",
        "url": "https://www.kokutexpress.in.th/"
      },
      {
        "org": "Explore Koh Chang — Koh Kood bus and minibus (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-kood/how-to-get-to-koh-kood/minibus-bus/"
      }
    ]
  },
  {
    "id": "th-pattaya-kohmak",
    "from": "Pattaya",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "summary": "About 4–5 hours by road to the Trat piers, then the boat. Boonsiri sells one ticket all the way; otherwise take a bus to Trat.",
    "options": [
      {
        "mode": "Bus to Trat + songthaew + speedboat",
        "tag": "cheapest",
        "durationHrs": [
          6,
          8
        ],
        "price": {
          "low": 900,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Buses through the day",
        "comfort": "Transport Co. bus from Pattaya bus terminal to Trat, a songthaew to Laem Ngop (about 80 THB) and the 550 THB speedboat.",
        "operators": [
          "panan",
          "kohmakferry"
        ],
        "legs": [
          "Pattaya → Trat: 06:30, 09:45, 14:00, 17:40, 19:00 (Thailandee; fare not listed — about 270 THB on the one bus that shows one). Take the 06:30 or 09:45 to reach an afternoon boat."
        ],
        "recommended": false,
        "notes": "The bus times come from one booking site, undated — check at the terminal."
      },
      {
        "mode": "Combined bus + boat (Boonsiri)",
        "tag": "simplest",
        "durationHrs": [
          7,
          8
        ],
        "price": {
          "low": 1100,
          "high": 1100,
          "currency": "THB"
        },
        "freq": "Once daily",
        "comfort": "Boonsiri bus from Pattaya at 08:30 for its 15:00 boat from Laem Sok, with the island shuttle.",
        "operators": [
          "boonsiri"
        ],
        "recommended": true,
        "notes": "Explore Koh Chang lists this; Boonsiri changed some bus times on 1 Oct 2026, so confirm when booking."
      },
      {
        "mode": "Suvarnabhumi Burapa minibus",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Once daily",
        "comfort": "Minibus from South Pattaya at 08:00, 600 THB (Explore Koh Chang). Confirm that it drops at Laem Ngop pier; the boat is extra.",
        "operators": [
          "swb"
        ],
        "recommended": false
      },
      {
        "mode": "Private car to the pier",
        "tag": "fastest",
        "durationHrs": [
          3.5,
          4.5
        ],
        "price": {
          "low": null,
          "high": null,
          "currency": "THB"
        },
        "freq": "Any time, booked ahead",
        "comfort": "Explore Koh Chang arranges private cars from Pattaya and U-Tapao Airport to Laem Ngop; it quotes on request. Child seats 200 THB.",
        "operators": [
          "ekctransfer"
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Boonsiri’s bus: 4 and under 500 THB, 5 and over full fare.",
      "Laem Ngop speedboats: under 100 cm free on a lap; under 130 cm 350 THB.",
      "Buses publish no child fare."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — bus and minibus to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/minibus-bus/"
      },
      {
        "org": "Thailandee — buses from Pattaya to Trat",
        "url": "https://www.thailandee.com/en/transportation-thailand/bus/buses-from-pattaya-to-trat"
      },
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Explore Koh Chang — How to get to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/"
      }
    ]
  },
  {
    "id": "th-banphe-kohmak",
    "from": "Ban Phe (Koh Samet)",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "planner": false,
    "summary": "For travellers coming from Koh Samet: take the boat to Ban Phe pier, then a shared minibus east.",
    "options": [
      {
        "mode": "Shared minibus + songthaew + speedboat",
        "tag": "cheapest",
        "durationHrs": [
          5,
          6.5
        ],
        "price": {
          "low": 1000,
          "high": 1100,
          "currency": "THB"
        },
        "freq": "Morning minibuses",
        "comfort": "Shared minibus from Ban Phe to Ao Thammachat pier, 400–500 THB; songthaew on to Laem Ngop about 50 THB; speedboat 550 THB.",
        "operators": [
          "panan",
          "kohmakferry"
        ],
        "recommended": true,
        "notes": "Only one guide (Explore Koh Chang) lists the Ban Phe minibus; book through a Samet or Ban Phe travel desk the day before."
      }
    ],
    "kids": [
      "Laem Ngop speedboats: under 100 cm free on a lap; under 130 cm 350 THB."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — bus and minibus to Koh Mak (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/minibus-bus/"
      },
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      }
    ]
  },
  {
    "id": "th-kohwai-kohmak",
    "from": "Koh Wai",
    "to": "Koh Mak",
    "country": "th",
    "verified": "2026-09",
    "summary": "Koh Wai sits between Koh Chang and Koh Mak; the Koh Chang boats call there on the way. Tell the boat in advance that you are joining at Koh Wai.",
    "options": [
      {
        "mode": "Speedboat (Kai Bae Hut)",
        "tag": "cheapest",
        "durationHrs": [
          0.5,
          0.5
        ],
        "price": {
          "low": 500,
          "high": 500,
          "currency": "THB"
        },
        "freq": "Once daily, Nov–Apr",
        "comfort": "From Koh Wai about 09:30, landing at Makathanee Resort pier on Koh Mak about 10:00.",
        "operators": [
          "kaibaehut"
        ],
        "timetable": [
          "Suspended 1 May–31 Oct 2026."
        ],
        "recommended": true
      },
      {
        "mode": "Speedboat (Koh Chang Express)",
        "tag": "fastest",
        "durationHrs": [
          0.25,
          0.5
        ],
        "price": {
          "low": 600,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Twice daily, Oct–May",
        "comfort": "From Koh Wai about 10:15 and 13:15, to Ao Nid. Back from Koh Mak 12:00 and 15:00, calling at Koh Wai about 12:15 and 15:15.",
        "operators": [
          "kohchangexpress"
        ],
        "timetable": [
          "Suspended 1 Jun–30 Sep 2026."
        ],
        "recommended": false
      },
      {
        "mode": "Speedboat (Koh Mak Ferry)",
        "durationHrs": [
          0.5,
          0.5
        ],
        "price": {
          "low": 550,
          "high": 550,
          "currency": "THB"
        },
        "freq": "Daily (per Koh Mak News)",
        "comfort": "Koh Mak News (17 Sep 2026) lists Koh Wai → Koh Mak at 12:00 and Koh Mak → Koh Wai at 08:30. No other source lists this — confirm with the operator.",
        "operators": [
          "kohmakferry"
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Kai Bae Hut and Koh Chang Express (Bang Bao Boat): under 3 free, ages 4–6 half price, over 6 full fare (Koh Chang Ferries).",
      "Koh Mak Ferry: under 100 cm free on a lap; under 130 cm 350 THB."
    ],
    "sources": [
      {
        "org": "Explore Koh Chang — Koh Mak boats (updated 19 Aug 2026)",
        "url": "https://explorekohchang.com/koh-mak/how-to-get-to-koh-mak/koh-mak-ferry-speedboat-island-hopping/"
      },
      {
        "org": "Koh Mak News — boat timetables (updated 17 Sep 2026)",
        "url": "https://kohmaknews.com/boats-timetable-from-and-to-koh-mak/"
      },
      {
        "org": "Koh Chang Ferries — boats to Koh Mak & Koh Kood (updated 22 Sep 2026)",
        "url": "https://kohchangferries.com/boats-koh-mak-koh-kood/"
      }
    ]
  },
  {
    "id": "th-kohmak-kohkham",
    "from": "Koh Mak",
    "to": "Koh Kham",
    "country": "th",
    "verified": "2026-09",
    "summary": "A tiny private island off Koh Mak’s north coast, visited as a day trip.",
    "options": [
      {
        "mode": "Longtail boat",
        "tag": "cheapest",
        "durationHrs": [
          0.17,
          0.25
        ],
        "price": {
          "low": 300,
          "high": 300,
          "currency": "THB"
        },
        "freq": "On demand, about 09:00–16:00",
        "comfort": "Longtail from Ao Suan Yai beach (in front of Koh Mak Resort), about 10 minutes; 300 THB per person return. The island charges a 200 THB landing fee, which includes a drink.",
        "recommended": true,
        "notes": "Or rent a kayak on Ao Suan Yai for 300 THB and paddle across (about 20–30 minutes) in calm weather."
      }
    ],
    "kids": [
      "No published child price — agree the longtail fare before you go."
    ],
    "sources": [
      {
        "org": "Thailand Magazine — Koh Kham",
        "url": "https://thailandmagazine.com/koh-mak/see-do/koh-kham/"
      }
    ]
  },
  {
    "id": "th-bangkok-kohsamui",
    "from": "Bangkok",
    "to": "Koh Samui",
    "country": "th",
    "verified": "2026-09",
    "summary": "Fly direct, or go overland by bus or train to the coast and take a boat. Overland, Lomprayah sells one ticket from Bangkok all the way to the island.",
    "options": [
      {
        "mode": "Overnight bus + ferry via Koh Tao",
        "tag": "cheapest",
        "durationHrs": [
          13.75,
          14.25
        ],
        "price": {
          "low": 1250,
          "high": 1400,
          "currency": "THB"
        },
        "freq": "Nightly",
        "comfort": "Lomprayah bus to Chumphon, then a ferry that changes onto a catamaran at Koh Tao and lands at Bangrak pier.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 21:30 → Bangrak 11:15, 1,250 THB (12:15 and 1,400 THB with drop-off at your hotel).",
          "Pinklao 21:00 → Bangrak 11:15, same fares."
        ],
        "recommended": false,
        "notes": "The longest way, but the cheapest through ticket. The change at Koh Tao is part of the ticket."
      },
      {
        "mode": "Bus + catamaran (one ticket)",
        "tag": "simplest",
        "durationHrs": [
          11.5,
          13.5
        ],
        "price": {
          "low": 1450,
          "high": 1900,
          "currency": "THB"
        },
        "freq": "Morning and overnight, daily",
        "comfort": "Lomprayah coach to Chumphon, then its catamaran to Pralarn pier on Koh Samui. VIP coach seats recline further.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 06:00 → Pralarn 17:30; Khao San 22:00 → Pralarn 11:30. Bus 1,450 THB, VIP bus 1,750 THB.",
          "Pinklao 21:30 → Pralarn 11:30, same fares.",
          "Drop-off at your hotel adds an hour and costs 1,600 (bus) or 1,900 THB (VIP)."
        ],
        "recommended": true,
        "notes": "Tickets are non-refundable; one free date change if asked at least 2 days before."
      },
      {
        "mode": "Sleeper train + ferry",
        "durationHrs": null,
        "price": {
          "low": 810,
          "high": 2010,
          "currency": "THB"
        },
        "freq": "Evening sleepers daily",
        "comfort": "Overnight train to Surat Thani (Phun Phin station), then to Donsak pier and a Raja car ferry (210 THB) or Lomprayah catamaran (450 THB). The train fare is the 600–1,800 THB range on the Bangkok → Surat Thani card, checked June 2026.",
        "operators": [
          "srt",
          "rajaferry",
          "lomprayah"
        ],
        "recommended": false,
        "notes": "Raja ferries leave Donsak every hour from 05:00 to 19:00, so any morning train connects."
      },
      {
        "mode": "Flight",
        "tag": "fastest",
        "durationHrs": [
          1,
          1.5
        ],
        "price": {
          "low": 68,
          "high": null,
          "currency": "USD"
        },
        "freq": "Several daily from Suvarnabhumi",
        "comfort": "Bangkok Airways flies direct to Koh Samui airport. Fares vary widely; the lowest one-way listed in September 2026 was about US$68.",
        "operators": [
          "bangkokair"
        ],
        "recommended": false,
        "notes": "Flying to Surat Thani and taking the ferry is usually cheaper — see the Bangkok → Surat Thani card."
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Trains: under 100 cm and aged 0–3 free, sharing the adult’s seat or berth; aged 4–11 and under 150 cm reduced fare; 12 and over, or over 150 cm, full fare.",
      "Raja Ferry: its online fare table does not list a child rule for the Koh Samui or Koh Phangan crossings — ask at the ticket window.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, with an accompanying adult aged 16 or over. From age 2 a child needs their own seat."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Raja Ferry Port — sailing schedule",
        "url": "https://www.rajaferryport.com/sailing-schedule"
      },
      {
        "org": "Raja Ferry Port — fares",
        "url": "https://www.rajaferryport.com/"
      },
      {
        "org": "Seat61 — Train travel in Thailand (updated 8 Jul 2026)",
        "url": "https://www.seat61.com/Thailand.htm"
      },
      {
        "org": "Skyscanner — Bangkok to Koh Samui (Sep 2026)",
        "url": "https://www.skyscanner.com/routes/bkk/usm/bangkok-suvarnabhumi-to-samui-international.html"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      }
    ]
  },
  {
    "id": "th-bangkok-kohphangan",
    "from": "Bangkok",
    "to": "Koh Phangan",
    "country": "th",
    "verified": "2026-09",
    "summary": "No airport on Koh Phangan. Go overland on a through ticket, or fly to Koh Samui and cross by boat.",
    "options": [
      {
        "mode": "Overnight bus + ferry via Koh Tao",
        "tag": "cheapest",
        "durationHrs": [
          13,
          13.5
        ],
        "price": {
          "low": 1150,
          "high": 1350,
          "currency": "THB"
        },
        "freq": "Nightly",
        "comfort": "Lomprayah bus to Chumphon, ferry to Koh Tao, then a catamaran to Thong Sala pier.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 21:30 → Thong Sala 10:30, 1,150 THB (11:30 and 1,350 THB with hotel drop-off).",
          "Pinklao 21:00 → Thong Sala 10:30, same fares."
        ],
        "recommended": false
      },
      {
        "mode": "Bus + catamaran (one ticket)",
        "tag": "simplest",
        "durationHrs": [
          10.75,
          12.5
        ],
        "price": {
          "low": 1350,
          "high": 1850,
          "currency": "THB"
        },
        "freq": "Morning and overnight, daily",
        "comfort": "Lomprayah coach to Chumphon, then its catamaran direct to Thong Sala.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 06:00 → Thong Sala 16:45; Khao San 22:00 → Thong Sala 10:30. Bus 1,350 THB, VIP bus 1,650 THB.",
          "Pinklao 21:30 → Thong Sala 10:30, same fares.",
          "Hotel drop-off adds an hour: 1,550 (bus) or 1,850 THB (VIP)."
        ],
        "recommended": true,
        "notes": "Tickets are non-refundable; one free date change if asked at least 2 days before."
      },
      {
        "mode": "Sleeper train + boat",
        "durationHrs": null,
        "price": {
          "low": 880,
          "high": 2350,
          "currency": "THB"
        },
        "freq": "Evening sleepers daily",
        "comfort": "Train to Chumphon then Lomprayah from the station (1,250 THB), or train to Surat Thani then Raja from Donsak (280 THB, 2 h 30 min) or Lomprayah (550 THB). Train fare: see the Bangkok → Surat Thani card.",
        "operators": [
          "srt",
          "lomprayah",
          "rajaferry"
        ],
        "legs": [
          "Chumphon station → Thong Sala with Lomprayah: 06:00 → 10:30 or 12:00 → 16:45, 1,250 THB.",
          "Donsak → Thong Sala with Lomprayah: 11:00 → 12:45 or 15:00 → 16:30, 550 THB."
        ],
        "recommended": false
      },
      {
        "mode": "Flight to Koh Samui + boat",
        "tag": "fastest",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 68,
          "high": null,
          "currency": "USD"
        },
        "freq": "Several flights daily",
        "comfort": "Bangkok Airways to Koh Samui (from about US$68 one way), then Lomprayah from Samui to Thong Sala: 500 THB with hotel pickup on Samui.",
        "operators": [
          "bangkokair",
          "lomprayah"
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Trains: under 100 cm and aged 0–3 free, sharing the adult’s seat or berth; aged 4–11 and under 150 cm reduced fare; 12 and over, or over 150 cm, full fare.",
      "Raja Ferry: its online fare table does not list a child rule for the Koh Samui or Koh Phangan crossings — ask at the ticket window.",
      "Bangkok Airways: babies from 7 days to 24 months fly on an adult’s lap, with an accompanying adult aged 16 or over. From age 2 a child needs their own seat."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Raja Ferry Port — sailing schedule",
        "url": "https://www.rajaferryport.com/sailing-schedule"
      },
      {
        "org": "Raja Ferry Port — fares",
        "url": "https://www.rajaferryport.com/"
      },
      {
        "org": "Seat61 — Train travel in Thailand (updated 8 Jul 2026)",
        "url": "https://www.seat61.com/Thailand.htm"
      },
      {
        "org": "Skyscanner — Bangkok to Koh Samui (Sep 2026)",
        "url": "https://www.skyscanner.com/routes/bkk/usm/bangkok-suvarnabhumi-to-samui-international.html"
      },
      {
        "org": "Bangkok Airways — travelling with infants",
        "url": "https://www.bangkokair.com/young-travelers/travel-with-infant"
      }
    ]
  },
  {
    "id": "th-bangkok-kohtao",
    "from": "Bangkok",
    "to": "Koh Tao",
    "country": "th",
    "verified": "2026-09",
    "summary": "Koh Tao is closest to Chumphon, so every overland route goes through it. No airport on the island.",
    "options": [
      {
        "mode": "Overnight bus + ferry",
        "tag": "cheapest",
        "durationHrs": [
          10.75,
          11.25
        ],
        "price": {
          "low": 850,
          "high": 850,
          "currency": "THB"
        },
        "freq": "Nightly",
        "comfort": "Lomprayah bus to Chumphon and the early slow ferry to Mae Haad pier.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 21:30 → Mae Haad 08:15.",
          "Pinklao 21:00 → Mae Haad 08:15."
        ],
        "recommended": false
      },
      {
        "mode": "Bus + catamaran (one ticket)",
        "tag": "simplest",
        "durationHrs": [
          9,
          11
        ],
        "price": {
          "low": 1250,
          "high": 1550,
          "currency": "THB"
        },
        "freq": "Morning and overnight, daily",
        "comfort": "Lomprayah coach to Chumphon, then its catamaran. VIP coach 1,550 THB.",
        "operators": [
          "lomprayah"
        ],
        "timetable": [
          "Khao San 06:00 → Mae Haad 15:00; Khao San 22:00 → Mae Haad 08:45.",
          "Pinklao 21:30 → Mae Haad 08:30."
        ],
        "recommended": true
      },
      {
        "mode": "Sleeper train + catamaran",
        "durationHrs": null,
        "price": {
          "low": 900,
          "high": 900,
          "currency": "THB"
        },
        "freq": "Evening sleepers daily",
        "comfort": "Overnight train to Chumphon, then Lomprayah’s bus from the station to the pier and the catamaran (900 THB for both). The train fare is extra — ask State Railway or check dticket.railway.co.th.",
        "operators": [
          "srt",
          "lomprayah"
        ],
        "legs": [
          "Chumphon station → Mae Haad: 06:00 → 08:30 or 12:00 → 15:00, 900 THB including the transfer."
        ],
        "recommended": false,
        "notes": "The price shown is the boat and transfer only."
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Trains: under 100 cm and aged 0–3 free, sharing the adult’s seat or berth; aged 4–11 and under 150 cm reduced fare; 12 and over, or over 150 cm, full fare."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Seat61 — Train travel in Thailand (updated 8 Jul 2026)",
        "url": "https://www.seat61.com/Thailand.htm"
      }
    ]
  },
  {
    "id": "th-chumphon-kohtao",
    "planner": false,
    "from": "Chumphon",
    "to": "Koh Tao",
    "country": "th",
    "verified": "2026-09",
    "summary": "Lomprayah sails from Thung Makham Noi pier, south of Chumphon town.",
    "options": [
      {
        "mode": "Slow ferry",
        "tag": "cheapest",
        "durationHrs": [
          2.5,
          2.5
        ],
        "price": {
          "low": 450,
          "high": 450,
          "currency": "THB"
        },
        "freq": "Once daily",
        "comfort": "05:45 from the pier, arriving Mae Haad 08:15.",
        "operators": [
          "lomprayah"
        ],
        "recommended": false
      },
      {
        "mode": "Catamaran",
        "tag": "fastest",
        "durationHrs": [
          1.75,
          1.75
        ],
        "price": {
          "low": 750,
          "high": 750,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "07:00 → 08:45 and 13:15 → 15:00.",
        "operators": [
          "lomprayah"
        ],
        "recommended": true
      },
      {
        "mode": "Bus from town or station + catamaran",
        "durationHrs": [
          2.5,
          6
        ],
        "price": {
          "low": 900,
          "high": 1000,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Lomprayah picks up from Chumphon hotels (05:45, 11:45) or the train station (06:00, 12:00) for 900 THB, or from Chumphon airport at 09:00 for 1,000 THB.",
        "operators": [
          "lomprayah"
        ],
        "recommended": false,
        "notes": "A transfer alone costs 150 THB between pier and station, 250–300 THB between pier and airport."
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      }
    ]
  },
  {
    "id": "th-suratthani-kohsamui",
    "from": "Surat Thani",
    "to": "Koh Samui",
    "country": "th",
    "verified": "2026-09",
    "summary": "Boats leave from Donsak, about an hour east of Surat Thani town. Raja’s car ferry runs every hour; Lomprayah is faster but twice a day.",
    "options": [
      {
        "mode": "Raja car ferry",
        "tag": "cheapest",
        "durationHrs": [
          1.5,
          1.5
        ],
        "price": {
          "low": 210,
          "high": 210,
          "currency": "THB"
        },
        "freq": "Hourly, 05:00–19:00, both ways",
        "comfort": "Donsak → Lipa Noi pier on Koh Samui. Large and steady; you can take a car or motorbike.",
        "operators": [
          "rajaferry"
        ],
        "legs": [
          "From Surat Thani airport to Lipa Noi on Raja’s bus and ferry ticket: 540 THB."
        ],
        "recommended": true,
        "notes": "05:00–06:00 and 12:00–16:00 are the busiest; Raja adds boats when one fills."
      },
      {
        "mode": "Lomprayah catamaran",
        "tag": "fastest",
        "durationHrs": [
          0.75,
          0.75
        ],
        "price": {
          "low": 450,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Donsak → Nathon pier 11:00 → 11:45 and 15:00 → 15:45, 450 THB (600 THB with hotel drop-off on Samui).",
        "operators": [
          "lomprayah"
        ],
        "legs": [
          "From Tapee pier in Surat Thani town, bus and catamaran: 10:00 → 11:45 or 13:00 → 15:45, 600 THB."
        ],
        "recommended": false
      }
    ],
    "kids": [
      "Raja Ferry: its online fare table does not list a child rule for the Koh Samui or Koh Phangan crossings — ask at the ticket window.",
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s."
    ],
    "sources": [
      {
        "org": "Raja Ferry Port — sailing schedule",
        "url": "https://www.rajaferryport.com/sailing-schedule"
      },
      {
        "org": "Raja Ferry Port — fares",
        "url": "https://www.rajaferryport.com/"
      },
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      }
    ]
  },
  {
    "id": "th-suratthani-kohphangan",
    "from": "Surat Thani",
    "to": "Koh Phangan",
    "country": "th",
    "verified": "2026-09",
    "summary": "Direct boats from Donsak to Thong Sala, or bus-and-boat tickets from Surat Thani town.",
    "options": [
      {
        "mode": "Raja car ferry",
        "tag": "cheapest",
        "durationHrs": [
          2.5,
          2.5
        ],
        "price": {
          "low": 280,
          "high": 280,
          "currency": "THB"
        },
        "freq": "Several daily",
        "comfort": "Donsak → Thong Sala. Raja’s Koh Phangan timetable is not published as text on its site — call or check at the pier.",
        "operators": [
          "rajaferry"
        ],
        "legs": [
          "From Surat Thani airport on Raja’s bus and ferry ticket: 590 THB."
        ],
        "recommended": false
      },
      {
        "mode": "Lomprayah catamaran",
        "tag": "fastest",
        "durationHrs": [
          1.5,
          1.75
        ],
        "price": {
          "low": 550,
          "high": 750,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Donsak → Thong Sala 11:00 → 12:45 and 15:00 → 16:30, 550 THB (750 THB with hotel drop-off).",
        "operators": [
          "lomprayah"
        ],
        "legs": [
          "From Tapee pier in town: catamaran 10:00 or 13:00 (700 THB), speedboat 12:00 → 14:50 (800 THB)."
        ],
        "recommended": true
      }
    ],
    "kids": [
      "Raja Ferry: its online fare table does not list a child rule for the Koh Samui or Koh Phangan crossings — ask at the ticket window.",
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s."
    ],
    "sources": [
      {
        "org": "Raja Ferry Port — sailing schedule",
        "url": "https://www.rajaferryport.com/sailing-schedule"
      },
      {
        "org": "Raja Ferry Port — fares",
        "url": "https://www.rajaferryport.com/"
      },
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      }
    ]
  },
  {
    "id": "th-suratthani-khaosok",
    "from": "Surat Thani",
    "to": "Khao Sok",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Shared minivan",
        "durationHrs": [
          1.75,
          2.5
        ],
        "price": {
          "low": 250,
          "high": 300,
          "currency": "THB"
        },
        "freq": "3 express departures daily (06:40, 09:40, 14:00), plus more frequent shared vans",
        "comfort": "Door-to-door shared minivans picking up from the airport, train station or town; terminate at the Khao Sok Minivan Station, a short walk or tuk-tuk from most park-area guesthouses.",
        "bookVia": "Hotel reception, 12Go, or Phantip Travel and other Surat Thani agencies",
        "recommended": true,
        "notes": "Thailand Travel Routes (2026): 250-300 THB per person, 1h45m-2h30m depending on the exact Surat Thani pickup point (airport, train station or town). Duration varies with how many other stops the shared van makes along the way."
      }
    ],
    "sources": [
      {
        "org": "Thailand Travel Routes — Bus times from Surat Thani to Khao Sok",
        "url": "https://thailandtravelroutes.com/bus-times-from-surat-thani-to-khao-sok/"
      }
    ]
  },
  {
    "id": "th-kohsamui-kohphangan",
    "from": "Koh Samui",
    "to": "Koh Phangan",
    "country": "th",
    "verified": "2026-09",
    "summary": "A short crossing with many boats. Lomprayah fares include a pickup from your Samui hotel.",
    "options": [
      {
        "mode": "Lomprayah ferry",
        "tag": "cheapest",
        "durationHrs": [
          2.25,
          2.25
        ],
        "price": {
          "low": 400,
          "high": 600,
          "currency": "THB"
        },
        "freq": "Once daily",
        "comfort": "Hotel pickup 09:15, arriving Thong Sala 11:30, 400 THB (600 THB with drop-off at your Phangan hotel).",
        "operators": [
          "lomprayah"
        ],
        "recommended": false
      },
      {
        "mode": "Lomprayah catamaran",
        "tag": "fastest",
        "durationHrs": [
          2,
          2.5
        ],
        "price": {
          "low": 500,
          "high": 700,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Hotel pickup 06:30 → Thong Sala 08:30, and 10:30 → 13:00; 500 THB, or 700 THB with drop-off.",
        "operators": [
          "lomprayah"
        ],
        "recommended": true,
        "notes": "Coming back from Phangan the fare is 550 THB (700 with drop-off), with departures through the day to Nathon, Bangrak and Pralarn piers."
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Seatran Discovery and Raja also cross; neither publishes a child fare online — ask when booking."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Seatran Discovery (operator site)",
        "url": "https://www.seatrandiscovery.com/"
      }
    ]
  },
  {
    "id": "th-kohsamui-kohtao",
    "from": "Koh Samui",
    "to": "Koh Tao",
    "country": "th",
    "verified": "2026-09",
    "summary": "Lomprayah boats call at Koh Phangan on the way. Fares include a pickup from your Samui hotel.",
    "options": [
      {
        "mode": "Lomprayah ferry",
        "tag": "cheapest",
        "durationHrs": [
          4.25,
          4.25
        ],
        "price": {
          "low": 700,
          "high": 700,
          "currency": "THB"
        },
        "freq": "Once daily",
        "comfort": "Hotel pickup 09:15, arriving Mae Haad 13:30.",
        "operators": [
          "lomprayah"
        ],
        "recommended": false
      },
      {
        "mode": "Lomprayah catamaran",
        "tag": "fastest",
        "durationHrs": [
          3,
          3.75
        ],
        "price": {
          "low": 850,
          "high": 850,
          "currency": "THB"
        },
        "freq": "Twice daily",
        "comfort": "Hotel pickup 06:30 → Mae Haad 09:30, and 10:30 → 14:15.",
        "operators": [
          "lomprayah"
        ],
        "recommended": true
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Seatran Discovery also runs this route; it does not publish a child fare online — ask when booking."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Seatran Discovery (operator site)",
        "url": "https://www.seatrandiscovery.com/"
      }
    ]
  },
  {
    "id": "th-kohphangan-kohtao",
    "from": "Koh Phangan",
    "to": "Koh Tao",
    "country": "th",
    "verified": "2026-09",
    "summary": "The shortest island hop in the group. Lomprayah fares include a pickup from your Phangan hotel (not Thong Nai Pan).",
    "options": [
      {
        "mode": "Lomprayah catamaran or speedboat",
        "tag": "simplest",
        "durationHrs": [
          2,
          2.35
        ],
        "price": {
          "low": 800,
          "high": 800,
          "currency": "THB"
        },
        "freq": "Five a day",
        "comfort": "Hotel pickup 07:30 → Mae Haad 09:30 (catamaran), 07:45 → 10:05 (speedboat), 12:00 → 14:15, 12:05 → 14:05 (direct) and 15:45 → 17:45.",
        "operators": [
          "lomprayah"
        ],
        "recommended": true
      }
    ],
    "kids": [
      "Lomprayah: under 2 free on the boat (a seat on its bus or van is charged); ages 2–11 half price; 11 and over pay the adult fare. Book the child ticket with the adult’s.",
      "Seatran Discovery also runs this route; it does not publish a child fare online — ask when booking."
    ],
    "sources": [
      {
        "org": "Lomprayah — Timetable 2026",
        "url": "https://lomprayah.com/time-table"
      },
      {
        "org": "Lomprayah — Terms of service (child fares)",
        "url": "https://lomprayah.com/terms"
      },
      {
        "org": "Seatran Discovery (operator site)",
        "url": "https://www.seatrandiscovery.com/"
      }
    ]
  },
  {
    "id": "th-bangkok-kohsamet",
    "from": "Bangkok",
    "to": "Koh Samet",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Ekkamai bus + slow boat (via Ban Phe)",
        "durationHrs": [
          4,
          5
        ],
        "price": {
          "low": 225,
          "high": 245,
          "currency": "THB"
        },
        "freq": "bus half-hourly 05:00-19:00; boats 07:00-18:00",
        "comfort": "Air-conditioned public bus from Ekkamai station to Ban Phe pier, then a wooden slow boat on to the island; cheapest way in but the least flexible if you arrive outside boat hours.",
        "bookVia": "Ekkamai bus station counter; boat tickets at Ban Phe pier",
        "recommended": true,
        "notes": "Bus is 175 THB, 3.5h; the slow boat from Ban Phe is 50-70 THB, about 40 minutes. Ekkamai is directly opposite the BTS Ekkamai station."
      },
      {
        "mode": "Ekkamai bus + speedboat (via Ban Phe)",
        "durationHrs": [
          3.75,
          4.5
        ],
        "price": {
          "low": 325,
          "high": 475,
          "currency": "THB"
        },
        "freq": "bus half-hourly 05:00-19:00; speedboats roughly hourly 08:00-16:00",
        "comfort": "Same bus, but a speedboat for the water crossing instead of the slow boat - a few minutes instead of forty, and can drop closer to some beaches.",
        "bookVia": "Ekkamai bus station counter; speedboat operators (White Shark and others) at Ban Phe pier",
        "recommended": false,
        "notes": "Speedboats run 150-300 THB depending on operator and exact beach drop-off. Private door-to-door minivan+boat combo tickets from Khao San-area agents also exist, from about 500 THB for the van alone, plus the boat."
      }
    ],
    "sources": [
      {
        "org": "Koh Samet Ferries — Transport to Ban Phe pier",
        "url": "https://kohsametferries.com/transport-to-ban-phe/"
      },
      {
        "org": "Bookaway — Ban Phe to Koh Samet route listing",
        "url": "https://www.bookaway.com/routes/thailand/ban-phe-to-koh-samet"
      }
    ]
  },
  {
    "id": "th-pattaya-kohsichang",
    "from": "Pattaya",
    "to": "Koh Si Chang",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Songthaew + boat (via Si Racha)",
        "durationHrs": [
          1.25,
          1.75
        ],
        "price": {
          "low": 80,
          "high": 110,
          "currency": "THB"
        },
        "freq": "songthaews frequent; boats roughly hourly 08:00-18:00 (more on weekends)",
        "comfort": "White songthaew from Naklua to Si Racha Old Town, then a wooden passenger boat from Koh Loi pier; simple but needs a short walk or tuk-tuk between the songthaew drop-off and the pier.",
        "bookVia": "Naklua songthaew stand; boat tickets at Koh Loi pier, Si Racha",
        "recommended": true,
        "notes": "Songthaew is about 30 THB; the boat is 50 THB and about 40-45 minutes. The Sukhumvit Line 998 train or a taxi (both roughly 20-30 minutes) are faster alternatives into Si Racha if the songthaew is inconvenient."
      }
    ],
    "sources": [
      {
        "org": "Thailandee — Boats from Si Racha to Koh Sichang",
        "url": "https://www.thailandee.com/en/transportation-thailand/boat/boats-from-si-racha-to-koh-sichang"
      },
      {
        "org": "Pattaya Pages — How to get to Si Racha from Pattaya by public transport",
        "url": "https://pattaya-pages.com/how-to-get-to-si-racha-from-pattaya-by-public-transport/"
      }
    ]
  },
  {
    "id": "th-pattaya-kohlarn",
    "from": "Pattaya",
    "to": "Koh Larn",
    "country": "th",
    "verified": "2026-10",
    "options": [
      {
        "mode": "Public ferry (Bali Hai Pier)",
        "durationHrs": [
          0.7,
          0.8
        ],
        "price": {
          "low": 30,
          "high": 30,
          "currency": "THB"
        },
        "freq": "7 weekday departures 07:00-18:30; more on weekends",
        "comfort": "Plain passenger ferry to Na Ban pier; cheap and frequent enough to plan around, but the schedule is fixed, not on-demand.",
        "bookVia": "Ticket booth at Bali Hai Pier (cash only, no online booking)",
        "recommended": true,
        "notes": "Last public ferry back is around 18:00; after that only the speedboat runs. Weather can cancel individual sailings May-October - check the Koh Larn Municipality page the morning of."
      },
      {
        "mode": "Speedboat (Bali Hai Pier)",
        "durationHrs": [
          0.25,
          0.33
        ],
        "price": {
          "low": 250,
          "high": 400,
          "currency": "THB"
        },
        "freq": "every 15-30 min, 08:00-17:00",
        "comfort": "Shared speedboat, much faster than the ferry; can also run after the last public ferry of the day.",
        "bookVia": "Speedboat operators at Bali Hai Pier",
        "recommended": false,
        "notes": "Groups of 8 or more typically get a better per-person rate."
      }
    ],
    "sources": [
      {
        "org": "Pattaya Knowledge — Koh Larn Ferry Schedule 2026",
        "url": "https://pattayaknowledge.com/koh-larn-ferry-schedule"
      }
    ]
  }
];
