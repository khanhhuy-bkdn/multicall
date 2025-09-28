
import { ethers } from 'hardhat';
import { Multicall__factory, Multicall } from "../typechain-types";

const main = async () => {
    const MulticallFactory: Multicall__factory = await ethers.getContractFactory("Multicall");
    const contract = await MulticallFactory.deploy() as Multicall;
    console.log("MulticallFactory:", await contract.getAddress())
};

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
