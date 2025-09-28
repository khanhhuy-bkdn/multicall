
import { ethers } from 'hardhat';
import { Multicall3__factory, Multicall3 } from "../typechain-types";

const main = async () => {
    const MulticallFactory: Multicall3__factory = await ethers.getContractFactory("Multicall3");
    const contract = await MulticallFactory.deploy() as Multicall3;
    console.log("MulticallFactory:", await contract.getAddress())
};

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
