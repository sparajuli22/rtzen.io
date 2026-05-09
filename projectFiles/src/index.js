//////////////////////////////////////////////////////////////////////////////////
//Javascript entry point to the web application
//Checks moralis server connection
//Creates the react container
//////////////////////////////////////////////////////////////////////////////////
import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import { MoralisProvider } from "react-moralis";
import "./index.css";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";
//////////////////////////////////////////////////////////////////////////////////
//Get node.js environment variables set in .env file
const APP_ID = process.env.REACT_APP_MORALIS_APPLICATION_ID;
const SERVER_URL = process.env.REACT_APP_MORALIS_SERVER_URL;

const Application = () => {
  //Boolean for if moralis server info has been declared
  const isServerInfo = APP_ID && SERVER_URL ? true : false;

  //If server urls have not been given, throw an error
  if (!APP_ID || !SERVER_URL)
    throw new Error("Set your .env file file URL and moralis ID.");
  //If the server info has been specified, do something
  if (isServerInfo)
    return (
      <MoralisProvider appId={APP_ID} serverUrl={SERVER_URL}>
        <App isServerInfo />
      </MoralisProvider>
    );
};

//Create react container for the app (Only called once in entire application)
ReactDOM.render(<Application />, document.getElementById("root"));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://cra.link/PWA
serviceWorkerRegistration.register();
