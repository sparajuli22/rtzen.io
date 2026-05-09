// Summary: Functions for any http request sent to the server. Uses AJAX XMLHTTP
// https://www.w3schools.com/js/js_ajax_http.asp
//
// httpReq.js is a frond-end file that contains all http requests that the client will make.
// Code here will be called in other files as needed to get data from the server/database.
//
// HTTP Requests that will be used:
// GET - Retreive information from server
// POST - Send data to the server
// PUT - Edit server data
// DELETE - Delete server data
//
// Http requests are made to urls. Urls can have variables passed into them.
// For example, You could send an http to either
// https://localhost:7086/httpreq
// https://localhost:7086/httpreq/1'

// Potential requests we will need
// 1. Get all nfts stored in the rtzen database
// 2. Get all nfts stored in the rtzen databse with filters attatched
// 3. Create user account for first-time sign ins
// 4. Get transactions from a user
// 5. Get user favorites
// 6. Get user bids
// 7. Get each token a user owns (rtzen specific?)
// 8. Get all minted nfts (Rtzen specific?)
// 9. Update user preferences           (Will have defaults)
// 10. Update user profile picture      (Will have defaults)
// 11. Update user background picture   (Will have defaults)
// 12. Get all nft information for a specific NFT (Bids, types, artist, price history, etc)
// 13. Delete user account if they want? Maybe a clear data function like google has?

export default class HTTPREQUEST {
  ////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////
  //Function to test sending/receiving data via Ajax
  testGetHTTPRequest() {
    const Http = new XMLHttpRequest();
    const url = "http://localhost:3000/1";
    Http.open("GET", url);
    Http.send();

    // Once you get a response from the server
    Http.onreadystatechange = () => {
      console.log(Http.responseText);
    };
  }

  ////////////////////////////////////////////////////////////////////////////
  //Get list of all nfts on the rtzen database
  testGetHTTPRequest2(callback) {
    const Http = new XMLHttpRequest();
    const url = "http://localhost:3000/ALLNFTS";
    Http.open("GET", url);
    Http.send();

    // Once you get a response from the server
    // This runs multiple times
    Http.onreadystatechange = () => {
      //Only invoke the callback when the data is ready!
      //Otherwise, it will be called multiple times
      if (Http.readyState === 4) {
        callback(Http.responseText);
      }
    };
  }

  ////////////////////////////////////////////////////////////////////////////
  //Add user to database (first time login)
  //Very vunerable to injection
  HTTPREQUEST_registerUser(walletAddress) {
    const Http = new XMLHttpRequest();
    const url = "http://localhost:3000/RegisterAccount";
    Http.open("POST", url);
    Http.setRequestHeader("Content-Type", "application/json; charset=UTF-8");
    Http.send(JSON.stringify({ walletAddress: walletAddress }));
  }

  ////////////////////////////////////////////////////////////////////////////
  //Sends list of all NFTS from blockchain to server for processing
  //Very vunerable to injection
  HTTPREQUEST_sendNFTS(NFTS) {
    const Http = new XMLHttpRequest();
    const url = "http://localhost:3000/UpdateNFTS";
    Http.open("POST", url);
    Http.setRequestHeader("Content-Type", "application/json; charset=UTF-8");
    Http.send(JSON.stringify(NFTS));
  }

  ////////////////////////////////////////////////////////////////////////////
  //Gets a list of all NFTS on the database that satisfy certain constraints
  //Values is a json object
  HTTPREQUEST_getFilteredNFTS(callback, values) {
    console.log("Sending via HTTP REQ get filtered", JSON.stringify(values));
    const Http = new XMLHttpRequest();
    const url = "http://localhost:3000/ALLNFTSFILTERED";
    Http.open("POST", url);
    Http.setRequestHeader("Content-Type", "application/json; charset=UTF-8");
    Http.send(JSON.stringify(values));
    Http.onreadystatechange = () => {
      //Only invoke the callback when the data is ready!
      //Otherwise, it will be called multiple times
      if (Http.readyState === 4) {
        callback(Http.responseText);
      }
    };
  }
}
