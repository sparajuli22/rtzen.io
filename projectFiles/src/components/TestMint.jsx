///////////////////////////////////////////////////////////////
// Test react component for calling a mint smart contract
// Input text fields and a button
///////////////////////////////////////////////////////////////
//import HTTPREQUEST from "../httpReq.js";
import React, { Component } from "react";
import SmartContractConnection from "../callSmartContract.js";

class TestMint extends Component {
  constructor() {
    super();
  }

  //When button is clicked, mint the nft via smart contract
  callSmartContract() {
    //Mint NFT
    let name = document.getElementById("NFTName").value;
    let uri = document.getElementById("NFTURI").value;
    console.log("Call Smart contract!", name, uri);
    var contract = new SmartContractConnection();
    contract.MINT(name, uri);
  }

  render() {
    return (
      <div>
        <label htmlFor="NFTName"> Name: </label>{" "}
        <input type="text" id="NFTName"></input>{" "}
        <label htmlFor="NFTURI"> URI: </label>{" "}
        <input type="text" id="NFTURI"></input>{" "}
        <label htmlFor="Price"> Starting Price (MATIC): </label>{" "}
        <input type="text" id="Price"></input>{" "}
        <label htmlFor="ArtType"> Art type: </label>{" "}
        <input type="text" id="ArtType"></input>{" "}
        <button onClick={this.callSmartContract}>
          {" "}
          Click me to mint (should have fields filled){" "}
        </button>
      </div>
    );
  }
}
export default TestMint;
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
