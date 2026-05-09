//////////////////////////////////////////////////////////////////////////////
// This file is the backend for this project.
// In essence, this file is an express.js server
// Current functionality:
//      Serve front end files:
//      Query the database
//      Send data to the client
//////////////////////////////////////////////////////////////////////////////
//Launch server on localhost:3000
var express = require("express");
var app = express();
var path = require("path");
var Web3 = require('web3');
app.listen(3000);
app.use(express.static(path.join(__dirname, "../projectFiles/build")));

const bodyParser = require('body-parser')
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
      extended: true
}));

//////////////////////////////////////////////////////////////////////////////
//Connect to the database
const fs = require("fs");
var pg = require("pg");
const { Pool } = require("pg");
const pool = new Pool({
  user: "doadmin",
  host: "db-postgresql-sfo2-11497-do-user-1586662-0.b.db.ondigitalocean.com",
  database: "defaultdb",
  password: "msLvFTcOz61iIFdI",
  port: 25060,
  ssl: { ca: fs.readFileSync(__dirname + "/ca-certificate.crt") },
});

//////////////////////////////////////////////////////////////////////////////
//Async function that returns the results of a query
//(No error handling yet)
async function runQuery(queryString) {
  console.log("Running query: ", queryString);
  const result = await pool.query(queryString);
  //console.log("Returning:", result.rows);
  return result.rows;
}

//////////////////////////////////////////////////////////////////////////////
//ARGS: Resource URL, query
//Creates a HTTP GET Request handler for the specific url. Get request will return query as json.
function CreateDBHTTPGETRequest(path, query) {
  app.get(path, async function (req, res) {
    console.log("Getting request for ", path);
    let qResult = await runQuery(query);
    console.log("Sending result:", qResult.json);
    res.send(qResult).json;
  });
}

//////////////////////////////////////////////////////////////////////////////
app.post("/ALLNFTSFILTERED", async function (req, res) {
    console.log("Filtered", req.body);
    let query = 'SELECT * FROM "NFT" WHERE "price" >= '+ req.body.lowerPrice +' and "price" <= '+ req.body.upperPrice +' AND "Binding" = '+ req.body.binding +' AND "inBidStage" = '+ req.body.CurrentlyBidding +' AND "artType" = \'?\' AND "dateCreated" > current_date - interval \''+ req.body.date +' days\'';
    let qResult = await runQuery(query);
    console.log("Sending result:", qResult.json);
    res.send(qResult).json;
});

//////////////////////////////////////////////////////////////////////////////
//Given a user wallet, check if user exists, if not, add to users table
app.post("/RegisterAccount", async function (req, res) {
  walletID = req.body.walletAddress;
  if(walletID == null || walletID == "null") {}
  else
  {
    console.log("Getting post request for /RegisterAccount with", walletID);
    let query = 'Select * From "userAccounts" WHERE "walletAddress"=\'' + walletID + "'";
    result = await runQuery(query);

    //If wallet id isnt in the database, add it
    if(result.length == 0){runQuery('Insert into "userAccounts" ("walletAddress", "dateCreated") VALUES (\''+ walletID +'\',CURRENT_DATE)');}
    else{console.log("Wallet has been added to the database already");}
  }
  res.sendStatus(200);
});

//////////////////////////////////////////////////////////////////////////////
app.post("/UpdateNFTS", async function(req, res){

    //Check if each NFT is in the database, if not, add it
    var NFTS = req.body
    for(var i = 0; i < NFTS.length; i++)
    {
        //Get hex ID
        var nftAddress = NFTS[i][0].hex;
        var NFTName = NFTS[i][1];
        var OwnerID = NFTS[i][3];

        //Edge cases for sql string (Single quote)
        NFTName = NFTName.replace(/'/g, "''");

        //If the nft is not in the database, add it
        let query = 'Select * From "NFT" WHERE "nftAddress"=\'' + nftAddress + "'";
        result = await runQuery(query);
        if(result.length == 0)
        {
            console.log("NFT", nftAddress, "is not present in the database, adding...")
            runQuery('Insert into "NFT" ("nftAddress", "ownerAddress", "dateCreated", "price", "artType", "Binding", "inBidStage", "NFTName", "PictureURL") VALUES (\''+ nftAddress +'\', \''+ OwnerID +'\', CURRENT_DATE, 0, \'?\', True, False, \''+ NFTName +'\', \'https://assets.entrepreneur.com/content/3x2/2000/1647397792-nft-art2.jpg\')');
        }
    }
    res.sendStatus(200);
});

//////////////////////////////////////////////////////////////////////////////
//Get info of all NFTS
CreateDBHTTPGETRequest("/ALLNFTS", 'SELECT * FROM "NFT"');