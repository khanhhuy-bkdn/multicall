import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

const config: HardhatUserConfig = {
  networks: {
    hederaTestnet: {
      chainId: 296,
      url: `https://testnet.hashio.io/api`,
      accounts: [`0x${process.env.PRIVATE_KEY!}`]
    },
    hederaMainet: {
      chainId: 295,
      url: `https://mainnet.hashio.io/api`,
      accounts: [`0x${process.env.PRIVATE_KEY!}`]
    },
    humanityArbitrum: {
      url: "https://humanity-testnet.g.alchemy.com/public",
      chainId: 7080969,
      accounts: [`0x${process.env.PRIVATE_KEY!}`],
    },
  },
  solidity: { compilers: [{ version: "0.8.28" }, { version: "0.8.12" }] },
  sourcify: {
    enabled: false,
  },
};

export default config;
