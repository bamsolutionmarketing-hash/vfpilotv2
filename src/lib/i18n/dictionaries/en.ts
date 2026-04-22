import { Dictionary } from './vi'

export const en: Dictionary = {
  nav: {
    about: "About",
    login: "Login",
    register: "Get Started",
    home: "Home",
  },
  hero: {
    badge: "Leading Journal & Game Platform for Traders",
    title_1: "Trading Journal",
    title_2: "& Arcade.",
    subtitle: "A trading platform featuring Intelligent Journaling and Arcade – over 30 practice games, price forecasting, and an AI Coach for behavioral analysis.",
    cta: "Start for Free",
    social: "Join 1,000+ Professional Traders",
  },
  dual_board: {
    journal: {
      title: "Journal Board",
      badge: "Active Session",
      psychology: "Psychology Check",
      risk: "Risk Parameters",
      context: "Market Context",
      focused: "Focused",
      within_limits: "Within Limits",
      high_volatility: "High Volatility",
      r_multiple: "R-Multiple",
    },
    arcade: {
      title: "Trade Arcade",
      badge: "Level",
      top_players: "Leaderboard",
      achievement: "Achievement",
      pattern_master: "Pattern Master",
    },
    ai_coach: {
      title: "AI Coach Insight",
      insight: "You tend to hold losses longer than winners. Please review your exit rules.",
    }
  },
  features: {
    tagline: "VFPilot Ecosystem",
    title: "Everything you need to scale.",
    subtitle: "Designed by professional traders to optimize your trading performance.",
    journal: {
      title: "Journal Board",
      desc: "Analyze emotions and habits through structured Pre/Post-trade analysis.",
      items: ["Execution Intelligence", "Emotion Mapping", "R-Multiple Tracking"],
    },
    ai: {
      title: "Intelligent AI Coach",
      desc: "Real-time feedback on trading behavior and repeating psychological patterns.",
    },
    arcade: {
      title: "Arcade Training",
      desc: "Over 30 practice games for Chart Reading and trading mindset.",
    },
    risk: {
      title: "Risk Management",
      desc: "Track risk and drawdown with 100% automated calculations.",
    }
  },
  comparison: {
    title: "The VFPilot Difference.",
    subtitle: "Why professional traders are leaving Excel and Notion behind.",
    feature: "Feature",
    vfpilot: "VFPilot",
    others: "Excel / Notion",
    rows: [
      { name: "Deep AI Psychology Analysis", v: true, o: false },
      { name: "Trade Arcade Practice Games", v: true, o: false },
      { name: "12-Level Habit Tracking", v: true, o: false },
      { name: "Level Up & Achievement System", v: true, o: false },
      { name: "Auto Risk & R-Multiple Calculation", v: true, o: "Manual" },
    ]
  },
  pricing: {
    title: "Choose Your Plan.",
    subtitle: "Optimize your trading journey starting today.",
    free: {
      badge: "Basic Plan",
      name: "Alpha Core",
      price: "$0",
      period: "/forever",
      features: [
        "Basic Journal Board Access",
        "3 Tactical Academy Articles",
        "Basic Performance Analytics",
        "Global Community Access"
      ],
      cta: "Initialize Now",
    },
    pro: {
      badge: "Professional Plan",
      name: "Pro Protocol",
      price: "$29",
      period: "/month",
      features: [
        "Deep AI Coach Analysis",
        "30+ Premium Arcade Games",
        "Operational Risk System",
        "Private Alpha Community",
        "Unlimited Academy Access"
      ],
      cta: "Upgrade to Pro",
    }
  },
  cta: {
    title: "Ready to scale your",
    title_accent: "Trading Discipline?",
    subtitle: "Join the community of 1,000+ pro traders and start building your muscle memory today.",
    button: "Get Started Now",
    no_card: "No credit card required",
  },
  footer: {
    desc: "Building discipline and skills for traders through systematic reflection and interactive practice.",
    platform: "Platform",
    ops: "Operations",
    terms: "Terms",
    settings: "Settings",
    disclaimer: "Trading involves risk. Discipline is paramount.",
  }
}
