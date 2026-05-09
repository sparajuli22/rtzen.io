///////////////////////////////////////////////////////////////
// ...
///////////////////////////////////////////////////////////////
import HTTPREQUEST from "../httpReq.js";
import React, { Component } from "react";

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
class Browse extends Component {
  //////////////////////////////////////////////////
  //When react object is created for the first time
  constructor() {
    super();
    this.state = { NFTS: [] };
    this.updateState = this.updateState.bind(this);
  }

  ////////////////////////////////////////////////////////////////////
  //Sets this.state to json returned by the server (INFO for all NFTS)
  //Used as a callback function once the http request returns data
  setNFTData = (result) => {
    result = JSON.parse(result);
    this.setState({ NFTS: result });
  };

  ///////////////////////////////////////////////////////////////////////////////////////
  //Will take data from html fields and use them to get relevant NFT info from the server
  //From there, will update page with appropriate NFTS
  updateState() {
    //Get raw data from HTML
    var date = document.getElementById("Date").value;
    var artType = document.getElementById("ArtType").value;
    var priceRange = document.getElementById("Price").value;
    var lowerPrice = 0;
    var upperPrice = 0;
    if (priceRange == "a") {
      lowerPrice = 0;
      upperPrice = 1;
    }
    if (priceRange == "b") {
      lowerPrice = 1;
      upperPrice = 5;
    }
    if (priceRange == "c") {
      lowerPrice = 5;
      upperPrice = 999999;
    }
    var binding = document.getElementById("Binding").checked;
    var CurrentlyBidding = document.getElementById("CurrentlyBidding").checked;

    //Json object of all data
    var values = {
      date: date,
      artType: artType,
      lowerPrice: lowerPrice,
      upperPrice: upperPrice,
      binding: binding,
      CurrentlyBidding: CurrentlyBidding,
    };

    //Fill state data with info from the server/database
    var test = new HTTPREQUEST();
    test.HTTPREQUEST_getFilteredNFTS(this.setNFTData, values);
    this.setNFTData = this.setNFTData.bind(this);
  }

  ////////////////////////////////////////////////////////////////////
  render() {
    return (
      <div>
        <select name="Date" id="Date">
          <option value="1">Last day</option>
          <option value="7">Last week</option>
          <option value="30">Last month</option>
          <option value="999999">All time</option>
        </select>
        <select name="ArtType" id="ArtType">
          <option value="P">Painting</option>
          <option value="S">Sculpture</option>
          <option value="D">Drawing</option>
        </select>
        <select name="Price" id="Price">
          <option value="a"> Price: 0-1 </option>
          <option value="b"> Price: 1-5 </option>
          <option value="c"> Price: 5-inf </option>
        </select>
        <br></br>
        <label htmlFor="Binding">Binding</label>
        <input type="checkbox" id="Binding" name="?" value="?"></input>
        <br></br>
        <label htmlFor="CurrentlyBidding">Is currently in bid stage</label>
        <input type="checkbox" id="CurrentlyBidding" name="?" value="?"></input>
        <button onClick={this.updateState}> Search </button>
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
      </div>
    );
  }
}
export default Browse;
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
