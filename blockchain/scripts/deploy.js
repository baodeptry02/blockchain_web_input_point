const { ethers } = require("hardhat");

async function main() {
  const GradeStorage = await ethers.getContractFactory("GradeStorage");
  const contract = await GradeStorage.deploy();

  await contract.deployed();

  console.log("GradeStorage deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
