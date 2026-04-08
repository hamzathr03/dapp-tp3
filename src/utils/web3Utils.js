import Web3 from "web3";

export const initWeb3 = async () => {
  const web3 = new Web3("http://127.0.0.1:7545");
  return web3;
};

export const loadContract = async (web3, abi, address) => {
  return new web3.eth.Contract(abi, address);
};
