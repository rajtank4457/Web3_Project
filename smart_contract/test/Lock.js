const { expect } = require("chai");
const { ethers } = require("hardhat");


describe("Lock", function () {
  it("Should deploy and check unlockTime", async function () {
    const ONE_YEAR_IN_SECS = 365 * 24 * 60 * 60;
    const ONE_GWEI = 1_000_000_000;

    const lockedAmount = ONE_GWEI;
    const unlockTime = (await ethers.provider.getBlock("latest")).timestamp + ONE_YEAR_IN_SECS;

    const Lock = await ethers.getContractFactory("Lock");
    const lock = await Lock.deploy(unlockTime, { value: lockedAmount });
    await lock.deployed();

    expect(await lock.unlockTime()).to.equal(unlockTime);
  });
});
