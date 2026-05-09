import { Moralis } from "Moralis";

export default class SmartContractConnection {
  /////////////////////////////////////////////////
  //Get all rtzen tokens
  async getNFTDataFromChain() {
    console.log("getNFTDATAFROMCHAIN");
    await Moralis.enableWeb3();
    let options = {
      contractAddress: "0xee7210f044a4bc259Ec20FBfBb54afB16b7743f2",
      functionName: "getAllTokens",
      abi: [
        {
          inputs: [],
          name: "getAllTokens",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "tokenId",
                  type: "uint256",
                },
                {
                  internalType: "string",
                  name: "tokenName",
                  type: "string",
                },
                {
                  internalType: "string",
                  name: "uri",
                  type: "string",
                },
                {
                  internalType: "address",
                  name: "owner",
                  type: "address",
                },
              ],
              internalType: "struct mint.rtzenToken[]",
              name: "",
              type: "tuple[]",
            },
          ],
          stateMutability: "view",
          type: "function",
        },
      ],
      params: {},
    };
    var ret = Moralis.executeFunction(options);
    return ret;
  }

  /////////////////////////////////////////////////
  //Mint test
  async MINT(Name, Uri) {
    console.log("Mint");
    await Moralis.enableWeb3();
    let options = {
      contractAddress: "0xee7210f044a4bc259Ec20FBfBb54afB16b7743f2",
      functionName: "mintToken",
      abi: [
        {
          inputs: [
            {
              internalType: "string",
              name: "_tokenName",
              type: "string",
            },
            {
              internalType: "string",
              name: "_uri",
              type: "string",
            },
          ],
          name: "mintToken",
          outputs: [],
          stateMutability: "payable",
          type: "function",
        },
      ],
      params: { _tokenName: Name, _uri: Uri },
    };
    console.log("Trying to run mint function...");
    var ret = Moralis.executeFunction(options);
    return ret;
  }
}
