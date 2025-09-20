//https://eth-sepolia.g.alchemy.com/v2/wLflErg68Q-DoMQH-fJh3

// import { solidity } from 'ethereum-waffle'

// import '@nomiclabs/hardhat-waffle'


// export const networks = {
//   sepolia: {
//     url: 'https://eth-sepolia.g.alchemy.com/v2/wLflErg68Q-DoMQH-fJh3',
//     accounts: ['708f6daf16903b88ddfd57f81411ee35728e175d00bf7d292cc84fd9c95848b2']
//   }
// }

require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",
  networks: {
    hardhat: {},
    sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/wLflErg68Q-DoMQH-fJh3",  // 👈 RPC URL (Infura/Alchemy/etc.)
      accounts: ["708f6daf16903b88ddfd57f81411ee35728e175d00bf7d292cc84fd9c95848b2"] // 👈 wallet private key (without 0x if provider needs it)
    }
  }
};