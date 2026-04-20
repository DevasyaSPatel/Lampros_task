const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
require('dotenv').config();

const pinataApiKey = process.env.PINATA_API_KEY;
const pinataSecretApiKey = process.env.PINATA_SECRET_KEY;

async function pinFileToIPFS(filePath) {
    const data = new FormData();
    data.append('file', fs.createReadStream(filePath));

    const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", data, {
        maxBodyLength: "Infinity",
        headers: {
            'Content-Type': `multipart/form-data; boundary=${data._boundary}`,
            pinata_api_key: pinataApiKey,
            pinata_secret_api_key: pinataSecretApiKey,
        }
    });
    return res.data.IpfsHash;
}

async function pinJSONToIPFS(body) {
    const res = await axios.post("https://api.pinata.cloud/pinning/pinJSONToIPFS", body, {
        headers: {
            pinata_api_key: pinataApiKey,
            pinata_secret_api_key: pinataSecretApiKey,
        }
    });
    return res.data.IpfsHash;
}

async function uploadMetadataForStudent(studentAddress, completionDate) {
    console.log("Uploading generic certificate image...");
    // Create a mock image file for uploading or use an existing one if provided
    let imageCID = "QmTestMockCIDForCertificateImage123";
    
    // In a real scenario, we'd have a local image file and upload it
    // const imageFilePath = './certificate.png';
    // if (fs.existsSync(imageFilePath)) {
    //     imageCID = await pinFileToIPFS(imageFilePath);
    //     console.log(`Image uploaded to IPFS: ${imageCID}`);
    // }

    const metadata = {
        name: "Course Completion Certificate — Introduction to Web3",
        description: "This NFT certifies that the holder has successfully completed the course.",
        image: `ipfs://${imageCID}`,
        attributes: [
            { trait_type: "Course Name", value: "Introduction to Web3" },
            { trait_type: "Completion Date", value: completionDate },
            { trait_type: "Skills Learned", value: "Blockchain, Solidity, Smart Contracts" },
            { trait_type: "Issuer", value: "Arbitrum Builder Pods" },
            { trait_type: "Grade", value: "Pass" }
        ]
    };

    console.log("Uploading metadata JSON...");
    let metadataCID = "QmTestMockCIDForCertificateMetadata456";
    
    if (pinataApiKey && pinataSecretApiKey) {
        metadataCID = await pinJSONToIPFS(metadata);
        console.log(`Metadata uploaded to IPFS: ${metadataCID}`);
    } else {
        console.log("Pinata API keys not found, using mock CID");
    }

    return `ipfs://${metadataCID}`;
}

// Example usage to test the script manually
if (require.main === module) {
    uploadMetadataForStudent("0x...", new Date().toISOString().split('T')[0])
        .then(uri => console.log(`Token URI created: ${uri}`))
        .catch(err => console.error(err));
}

module.exports = { uploadMetadataForStudent };
