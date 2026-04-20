export const modules = [
  {
    id: 1,
    title: "What is Blockchain?",
    content: "A blockchain is a distributed digital ledger that stores data of any kind. A blockchain can record information about cryptocurrency transactions, NFT ownership, or DeFi smart contracts.",
    quiz: {
      question: "What makes blockchain immutable?",
      options: ["Central server", "Cryptographic hashing", "Passwords", "Firewalls"],
      answer: 1 // index of the correct option
    }
  },
  {
    id: 2,
    title: "Ethereum & Smart Contracts",
    content: "Ethereum is a decentralized blockchain with smart contract functionality. Smart contracts are self-executing contracts with the terms of the agreement directly written into code.",
    quiz: {
      question: "What is a smart contract?",
      options: ["A legal document", "A hardware token", "Self-executing code on blockchain", "A web browser"],
      answer: 2
    }
  },
  {
    id: 3,
    title: "What is Arbitrum?",
    content: "Arbitrum is an Ethereum layer-2 scaling solution. It uses optimistic rollups to dramatically increase speed and decrease costs, while inheriting Ethereum's security.",
    quiz: {
      question: "What technology does Arbitrum use to scale Ethereum?",
      options: ["Optimistic Rollups", "Sidechains", "Sharding", "Plasma"],
      answer: 0
    }
  },
  {
    id: 4,
    title: "Wallets & Keys",
    content: "A crypto wallet stores your public and private keys, allowing you to send and receive crypto. NEVER share your private key or seed phrase with anyone.",
    quiz: {
      question: "Which of these should you NEVER share with anyone?",
      options: ["Public address", "Wallet app name", "Private key / Seed phrase", "Your public balance"],
      answer: 2
    }
  },
  {
    id: 5,
    title: "NFTs & On-Chain Data",
    content: "NFT stands for Non-Fungible Token. It represents ownership of a unique item digitally. NFTs use standards like ERC-721 to manage uniqueness.",
    quiz: {
      question: "What standard is commonly used for NFTs?",
      options: ["ERC-20", "ERC-721", "HTTP", "SMTP"],
      answer: 1
    }
  }
];
