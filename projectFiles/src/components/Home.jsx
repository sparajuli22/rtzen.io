///////////////////////////////////////////////////////////////
//React component that renders when the 'home' component is called externally
// The component consists of:
//  List of every NFT that is stored in the database
//  If you click on NFTS, ... happens
///////////////////////////////////////////////////////////////
import HTTPREQUEST from "../httpReq.js";
import React, { Component } from "react";
import SmartContractConnection from "../callSmartContract.js";

///////////////////////////////////////////////////////////////
//CSS styling for the various sub components that are called in render()
const styles = {
  NFTDiv: {
    padding: "15px",
    maxWidth: "1030px",
    width: "100%",
    border: "solid",
  },
};

///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
//Subclass of react.Component
class Home extends Component {
  //////////////////////////////////////////////////
  //When react object is created for the first time
  constructor() {
    super();
    this.state = { NFTS: [] };

    //Smart contract
    var contract = new SmartContractConnection();
    contract.getNFTDataFromChain().then(function (result) {
      var test = new HTTPREQUEST();
      test.HTTPREQUEST_sendNFTS(result);
    });

    //Fill state data with info from the server/database
    var test = new HTTPREQUEST();
    test.testGetHTTPRequest2(this.setNFTData);
    this.setNFTData = this.setNFTData.bind(this);
  }

  //////////////////////////////////////////////////
  //Sets this.state to json returned by the server (INFO for all NFTS)
  //Used as a callback function once the http request returns data
  setNFTData = (result) => {
    result = JSON.parse(result);
    this.setState({ NFTS: result });
    console.log(this.state);
  };

  //////////////////////////////////////////////////
  //React render component
  render() {
    return (
      <div>
        {this.state.NFTS.map((x, i) => {
          //Make array of html divs out of the data from this.state
          return (
            //Return entire div
            <div
              key={i} //Unique identifier
              style={styles.NFTDiv}
              onClick={() => console.log("Mouse click on", x.artType)} //When the DIV is clicked
            >
              {" "}
              <img //Image for the NFT
                src={x.PictureURL}
                alt="???"
                width="150"
                height="100"
              ></img>
              <p> Name: {x.NFTName}</p>
              <p> Top Bid: {x.price} MATIC </p>
              <p> Type: {x.artType} </p>
              <p> Created: {x.dateCreated} </p>
              <p> Owner: {x.ownerAddress} </p>
            </div>
          );
        })}
        <h1> {this.state.testStr} </h1>
      </div>
    );
  }
}
export default Home;
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
