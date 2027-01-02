export type Project = {
  name: string;
  url: string;
  role: string;
  status: "LIVE" | "BETA";
  tagline: string;
  description: string;
  stack: string[];
  image: string;
};

export const projects: Project[] = [
  {
    name: "Oku",
    url: "https://www.okuwellness.com",
    role: "Founder / builder",
    status: "BETA",
    tagline: "Your mind deserves a gentle space",
    description:
      "A mental health companion for mood, medication, focus, journaling, community, and a private AI listener. Launching in the UK on iOS and Android.",
    stack: ["Next.js", "TypeScript", "AI", "iOS", "Android"],
    image: "/projects/oku.jpg",
  },
  {
    name: "Blood Against Blackout",
    url: "https://www.bloodagainstblackout.com",
    role: "Founder / builder",
    status: "LIVE",
    tagline: "Seek the meeting. Starve the machine.",
    description:
      "A recovery meeting finder — help someone get to a room instead of a blackout.",
    stack: ["Next.js", "TypeScript"],
    image: "/projects/blood-against-blackout.jpg",
  },
  {
    name: "Quantum Vault",
    url: "https://vault.daniel.london",
    role: "Founder / builder",
    status: "BETA",
    tagline: "SOL that a quantum computer cannot take",
    description:
      "A post-quantum SOL vault on Solana. Funds move only with a hash-based Winternitz one-time signature, verified on-chain in about 35,000 compute units. Live on devnet.",
    stack: ["Rust", "Solana", "Pinocchio", "WASM", "Next.js"],
    image: "/projects/quantum-vault.jpg",
  },
];
