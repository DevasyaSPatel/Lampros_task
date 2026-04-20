import { expect } from "chai";
import hre from "hardhat";

describe("CourseNFT", function () {
  let CourseNFT, courseNFT, owner, student1, student2;
  const courseName = "Introduction to Web3";

  beforeEach(async function () {
    [owner, student1, student2] = await hre.ethers.getSigners();
    CourseNFT = await hre.ethers.getContractFactory("CourseNFT");
    courseNFT = await CourseNFT.deploy(courseName);
  });

  it("Should set the right owner and course name", async function () {
    expect(await courseNFT.owner()).to.equal(owner.address);
    expect(await courseNFT.courseName()).to.equal(courseName);
  });

  it("Should allow owner to mark student as completed", async function () {
    await courseNFT.connect(owner).markCompleted(student1.address);
    expect(await courseNFT.courseCompleted(student1.address)).to.equal(true);
  });

  it("Should prevent non-owner from marking student as completed", async function () {
    await expect(
      courseNFT.connect(student1).markCompleted(student2.address)
    ).to.be.revertedWithCustomError(courseNFT, "OwnableUnauthorizedAccount");
  });

  it("Should allow student to mint after completion", async function () {
    await courseNFT.connect(owner).markCompleted(student1.address);
    
    const uri = "ipfs://testURI";
    await expect(courseNFT.connect(student1).mintCertificate(uri))
      .to.emit(courseNFT, "CertificateMinted")
      .withArgs(student1.address, 0, uri);
      
    expect(await courseNFT.hasMinted(student1.address)).to.equal(true);
    expect(await courseNFT.tokenURI(0)).to.equal(uri);
  });

  it("Should prevent student from minting twice", async function () {
    await courseNFT.connect(owner).markCompleted(student1.address);
    
    await courseNFT.connect(student1).mintCertificate("ipfs://uri1");
    await expect(
      courseNFT.connect(student1).mintCertificate("ipfs://uri2")
    ).to.be.revertedWith("Already minted certificate");
  });

  it("Should prevent minting if course is not completed", async function () {
    await expect(
      courseNFT.connect(student1).mintCertificate("ipfs://uri")
    ).to.be.revertedWith("Course not completed");
  });

  it("Should return true for eligibility if completed and not minted", async function () {
    await courseNFT.connect(owner).markCompleted(student1.address);
    expect(await courseNFT.isEligibleToMint(student1.address)).to.equal(true);
  });

  it("Should return false for eligibility if not completed", async function () {
    expect(await courseNFT.isEligibleToMint(student1.address)).to.equal(false);
  });

  it("Should return false for eligibility if already minted", async function () {
    await courseNFT.connect(owner).markCompleted(student1.address);
    await courseNFT.connect(student1).mintCertificate("ipfs://uri");
    expect(await courseNFT.isEligibleToMint(student1.address)).to.equal(false);
  });
});
