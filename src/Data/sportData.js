// Initial mockup data for the LiveStrike sports dashboard

export const INITIAL_SPORTS = [
  { id: "cricket", name: "Cricket", icon: "Flame" },
  { id: "volleyball", name: "Volleyball", icon: "Volleyball" },
  { id: "kabaddi", name: "Kabaddi", icon: "Swords" },
  { id: "kho-kho", name: "Kho-Kho", icon: "Footprints" },
  { id: "football", name: "Football", icon: "Trophy" },
  { id: "badminton", name: "Badminton", icon: "Zap" },
  { id: "table-tennis", name: "Table-Tennis", icon: "Milestone" },
  { id: "chess", name: "Chess", icon: "Crown" },
  { id: "basketball", name: "Basketball", icon: "Dribbble" }
];

export const INITIAL_NEWS = [
  {
    id: "news-1",
    tag: "News",
    title: "Kohli smashed 50th century, breaking all records.",
    description: "The cricket world bows to the King as he cements his legacy in the world cup semifinals.",
    readMoreUrl: "#"
  },
  {
    id: "news-2",
    tag: "Trending",
    title: "Mbappé scores sensational overhead volley in Madrid Derby.",
    description: "Incredible skill displayed at Bernabéu stamps authority, bringing victory to Real Madrid.",
    readMoreUrl: "#"
  },
  {
    id: "news-3",
    tag: "Championship",
    title: "Carlsen triggers brilliant knight sacrifice against Nakamura.",
    description: "A calculated endgame maneuver leaves viewers and commentators speechless during live broadcast.",
    readMoreUrl: "#"
  }
];

export const INITIAL_MATCHES = [
  {
    id: "match-1",
    sport: "cricket",
    league: "IPL 2026",
    matchNumber: "Match 1",
    status: "live", // live, upcoming, completed
    typeString: "T20",
    teams: {
      team1: {
        name: "Chennai Super Kings",
        short: "CSK",
        logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYwJuA8N9k8OWBU4LlNo_FzCp00ebj-H6uVgO7jODMDhwQCJt9iJSPk2-me7mIuI9q3B-n0bmLNVbKMPGGNoLJlcx7pnFAbANTcQ62qyOtrb9_nR8Fun2p1E0MULWP721xAIM8j-TJw4Fp-1zCKOEp64yHd1fiqfZe0DO3rhV4Zjqt2gF118feacNuJAn-osCK9K16Mi_dNe5CvzTd0AEMXQqYT40vgmeduTOZ-m3GtT-G3RRFTOrXyCzwiu58-C1RJATZxbdjaAcr",
        score: "21/0",
        scoreVal: 21,
        wickets: 0,
        overs: "2.1"
      },
      team2: {
        name: "Mumbai Indians",
        short: "MI",
        logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJK1QBXR8tevJf7PwmpYn1CwAhaaYrrGkw1Z8VC7Jo38W_i6jM8CTOCVGsZj1Nm0a0aoAWxLSkyoiA1C6i8PElUiBb4zJzqVeizBAPq-RVyKfw_IuN5Hoqrm2wxGFCryshqGn8PValCvnH7NE36y8OfVDR2XtqFfh6Yv3jCnoPMfuJroCjYXmjysKS1vX33KzZOpcZXkWpguD1FRT66megVi_qJMJQEdvBJwgNXPDXstXC9kkWa9v9uVRPHKmG-7nP36ViQfg9cjdR",
        score: "193/6",
        scoreVal: 193,
        wickets: 6,
        overs: "20.0"
      }
    },
    note: "Chennai Super Kings need 173 runs to win",
    rr: "6.4",
    crr: "9.7",
    timeline: [
      { id: "t1", over: "2.1", event: "1 Run", desc: "Ruturaj Gaikwad plays it safely to deep mid-wicket.", type: "normal" },
      { id: "t2", over: "1.6", event: "FOUR", desc: "Rachin Ravindra lofts it over covers for a cracking boundary!", type: "boundary" },
      { id: "t3", over: "1.5", event: "SIX", desc: "Rachin Ravindra hits a huge maximum straight over the bowler's head!", type: "boundary" },
      { id: "t4", over: "1.4", event: "0 Runs", desc: "No run, beaten by swing.", type: "normal" }
    ],
    squads: {
      team1: [
        { name: "Ruturaj Gaikwad (C)", role: "Batsman", stats: "10*(6)" },
        { name: "Rachin Ravindra", role: "Batsman", stats: "11*(7)" },
        { name: "Shivam Dube", role: "All-Rounder", stats: "Did not bat" },
        { name: "MS Dhoni (WK)", role: "Wicket-keeper", stats: "Did not bat" },
        { name: "Ravindra Jadeja", role: "All-Rounder", stats: "1/28 (4 overs)" }
      ],
      team2: [
        { name: "Hardik Pandya (C)", role: "All-Rounder", stats: "34(18)" },
        { name: "Rohit Sharma", role: "Batsman", stats: "68(42)" },
        { name: "Suryakumar Yadav", role: "Batsman", stats: "45(24)" },
        { name: "Jasprit Bumrah", role: "Bowler", stats: "0/5 (1 over)" },
        { name: "Gerald Coetzee", role: "Bowler", stats: "0/16 (1.1 overs)" }
      ]
    }
  },
  {
    id: "match-2",
    sport: "football",
    league: "La Liga",
    matchNumber: "Matchday 26",
    status: "completed",
    typeString: "League",
    teams: {
      team1: {
        name: "Real Madrid",
        short: "RMA",
        logo: "",
        score: "3",
        scoreVal: 3,
        wickets: 0,
        overs: ""
      },
      team2: {
        name: "Barcelona",
        short: "FCB",
        logo: "",
        score: "2",
        scoreVal: 2,
        wickets: 0,
        overs: ""
      }
    },
    note: "Real Madrid secure victory 3-2 at home",
    rr: "",
    crr: "",
    timeline: [
      { id: "f1", over: "91'", event: "GOAL", desc: "Kylian Mbappé drills it in from a cross by Bellingham!", type: "boundary" },
      { id: "f2", over: "85'", event: "Substitution", desc: "Modric replaces Kroos.", type: "normal" }
    ],
    squads: {
      team1: [
        { name: "Kylian Mbappé", role: "Forward", stats: "1 Goal" },
        { name: "Jude Bellingham", role: "Midfielder", stats: "1 Assist" },
        { name: "Vinicius Jr", role: "Forward", stats: "1 Goal" }
      ],
      team2: [
        { name: "Lamine Yamal", role: "Winger", stats: "1 Goal" },
        { name: "Robert Lewandowski", role: "Striker", stats: "1 Goal" }
      ]
    }
  },
  {
    id: "match-3",
    sport: "basketball",
    league: "NBA Playoffs",
    matchNumber: "Game 3",
    status: "upcoming",
    typeString: "Playoffs",
    teams: {
      team1: {
        name: "Los Angeles Lakers",
        short: "LAL",
        logo: "",
        score: "0",
        scoreVal: 0,
        wickets: 0,
        overs: ""
      },
      team2: {
        name: "Golden State Warriors",
        short: "GSW",
        logo: "",
        score: "0",
        scoreVal: 0,
        wickets: 0,
        overs: ""
      }
    },
    note: "Match starts in 2 hours at Crypto.com Arena",
    rr: "",
    crr: "",
    timeline: [],
    squads: {
      team1: [
        { name: "LeBron James", role: "Forward", stats: "Active" },
        { name: "Anthony Davis", role: "Center", stats: "Active" }
      ],
      team2: [
        { name: "Stephen Curry", role: "Guard", stats: "Active" },
        { name: "Draymond Green", role: "Forward", stats: "Active" }
      ]
    }
  },
  {
    id: "match-4",
    sport: "volleyball",
    league: "Nations League",
    matchNumber: "Pool B",
    status: "live",
    typeString: "Match",
    teams: {
      team1: {
        name: "United States",
        short: "USA",
        logo: "",
        score: "2 (25, 23, 15)",
        scoreVal: 2,
        wickets: 0,
        overs: "Set 3"
      },
      team2: {
        name: "Brazil",
        short: "BRA",
        logo: "",
        score: "1 (21, 25, 10)",
        scoreVal: 1,
        wickets: 0,
        overs: "Set 3"
      }
    },
    note: "USA leads 15-10 in the third set",
    rr: "",
    crr: "",
    timeline: [
      { id: "v1", over: "Set 3", event: "Spike Point", desc: "TJ DeFalco smashes down the line!", type: "boundary" },
      { id: "v2", over: "Set 3", event: "Block Point", desc: "Maxwell Holt blocks the Brazilian quick attack.", type: "normal" }
    ],
    squads: {
      team1: [
        { name: "Micah Christenson (C)", role: "Setter", stats: "28 Assists" },
        { name: "TJ DeFalco", role: "Outside Hitter", stats: "14 Points" }
      ],
      team2: [
        { name: "Bruno Rezende (C)", role: "Setter", stats: "22 Assists" },
        { name: "Yoandy Leal", role: "Outside Hitter", stats: "12 Points" }
      ]
    }
  },
  {
    id: "match-5",
    sport: "chess",
    league: "Candidates Tournament",
    matchNumber: "Round 14",
    status: "live",
    typeString: "Classical",
    teams: {
      team1: {
        name: "Magnus Carlsen",
        short: "MC",
        logo: "",
        score: "0.5",
        scoreVal: 0.5,
        wickets: 0,
        overs: "38 moves"
      },
      team2: {
        name: "Hikaru Nakamura",
        short: "HN",
        logo: "",
        score: "0.5",
        scoreVal: 0.5,
        wickets: 0,
        overs: "38 moves"
      }
    },
    note: "Equal endgame position, draw expected",
    rr: "",
    crr: "",
    timeline: [
      { id: "c1", over: "Move 38", event: "Rook Check", desc: "Nakamura checks Carlsen's king on g2.", type: "normal" },
      { id: "c2", over: "Move 35", event: "Pawn Exchange", desc: "Carlsen trade pawns on the h-file to simplify the position.", type: "normal" }
    ],
    squads: {
      team1: [
        { name: "Magnus Carlsen", role: "Grandmaster", stats: "Rating: 2830" }
      ],
      team2: [
        { name: "Hikaru Nakamura", role: "Grandmaster", stats: "Rating: 2795" }
      ]
    }
  }
];
