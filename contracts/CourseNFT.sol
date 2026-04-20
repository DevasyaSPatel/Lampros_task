// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract CourseNFT is ERC721URIStorage, Ownable, ReentrancyGuard {
    uint256 private _tokenIdCounter;

    string public courseName;

    mapping(address => bool) public hasMinted;
    mapping(address => bool) public courseCompleted;

    event CertificateMinted(address indexed student, uint256 tokenId, string tokenURI);

    constructor(string memory _courseName) ERC721("Course Completion NFT", "CCNFT") Ownable(msg.sender) {
        courseName = _courseName;
    }

    function markCompleted(address student) external onlyOwner {
        courseCompleted[student] = true;
    }

    function mintCertificate(string memory tokenURI) external nonReentrant {
        require(courseCompleted[msg.sender], "Course not completed");
        require(!hasMinted[msg.sender], "Already minted certificate");

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter += 1;

        hasMinted[msg.sender] = true;

        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, tokenURI);

        emit CertificateMinted(msg.sender, tokenId, tokenURI);
    }

    function isEligibleToMint(address student) external view returns (bool) {
        return courseCompleted[student] && !hasMinted[student];
    }
}
