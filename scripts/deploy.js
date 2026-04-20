import hre from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const courseName = "Introduction to Web3";

  console.log(`Deploying CourseNFT for course: ${courseName}...`);

  const CourseNFT = await hre.ethers.getContractFactory("CourseNFT");
  const courseNFT = await CourseNFT.deploy(courseName);

  await courseNFT.waitForDeployment();

  const address = await courseNFT.getAddress();
  console.log(`CourseNFT deployed to: ${address}`);

  // Create constants file for frontend
  const constantsDir = path.join(__dirname, "../src/constants");
  if (!fs.existsSync(constantsDir)) {
    fs.mkdirSync(constantsDir, { recursive: true });
  }

  // Save the address
  fs.writeFileSync(
    path.join(constantsDir, "contractAddress.json"),
    JSON.stringify({ address }, null, 2)
  );

  console.log("Saved deployed contract address to frontend constants");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
