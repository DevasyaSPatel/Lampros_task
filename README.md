# Course Completion NFT System

Build a full-stack dApp where users complete course modules and quizzes, and upon 100% completion, can mint a Course Completion NFT on-chain.

## Why NFT Certificates?
Traditional PDF certificates can be forged or lost. By minting an NFT upon course completion, students gain a permanent, verifiable credential that lives on the blockchain. This NFT stores the course name, completion date, and skills learned.

## Architecture

* **Smart Contract (Arbitrum Sepolia):** Stores the metadata and ownership record. Emits events when someone mints a certificate.
* **IPFS Metadata (Pinata):** Immutable JSON representing the certificate's details and image link.
* **React + Vite Frontend:** Connects to user's wallet via Wagmi/RainbowKit, tracks learning module progress in LocalStorage, and interacts with the smart contract.

## Local Setup Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables. Copy `.env.example` to `.env` and fill the values.
   ```bash
   PRIVATE_KEY=your_deployer_wallet_private_key
   ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
   PINATA_API_KEY=your_pinata_key
   PINATA_SECRET_KEY=your_pinata_secret
   VITE_CONTRACT_ADDRESS=deployed_contract_address
   VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_id
   ```

3. Run smart contract tests:
   ```bash
   npx hardhat test
   ```

4. Deploy the smart contract to Arbitrum Sepolia:
   ```bash
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network arbitrumSepolia
   ```

5. Run the frontend:
   ```bash
   npm run dev
   ```

## Contract Information
- The contract address will be automatically populated in `src/constants/contractAddress.json` after running the deploy script.
- Ensure the deployer account has enough Sepolia ETH to cover gas.
