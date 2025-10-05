const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EIP1271 Signature Verification", function () {
  let SignerContract, signerContract;

  beforeEach(async function () {
    SignerContract = await ethers.getContractFactory("EIP1271Mock"); // mock contract untuk testing
    signerContract = await SignerContract.deploy();
    await signerContract.deployed();
  });

  it("should validate a correct signature", async function () {
    const messageHash = ethers.utils.id("Test message");
    const signature = await signerContract.signMessage(messageHash); // contoh mock
    const isValid = await signerContract.isValidSignature(messageHash, signature);
    expect(isValid).to.equal(true);
  });
});
