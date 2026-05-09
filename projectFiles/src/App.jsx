import { useEffect } from "react";
import { useMoralis } from "react-moralis";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";

//Custom react components
import Tutorials from "components/Tutorials/tutorials.js";
import Home from "components/home.jsx";
import CreatorForm from "components/CreatorForm.jsx";
import TestMint from "components/TestMint.jsx";
import Browse from "components/Browse.jsx";

// Boilerplate react components
import Account from "components/Account/Account";
import Chains from "components/Chains";
import TokenPrice from "components/TokenPrice";
import NFTBalance from "components/NFTBalance";
import Wallet from "components/Wallet";
import { Layout } from "antd";
import "antd/dist/antd.css";
import NativeBalance from "components/NativeBalance";
import "./style.css";
//import Text from "antd/lib/typography/Text";
import MenuItems from "./components/MenuItems";
const { Header } = Layout;

//////////////////////////////////////////////////////////////////////
//Predefined styles to prevent css being copied in multiple places
const styles = {
  content: {
    display: "flex",
    justifyContent: "center",
    fontFamily: "Roboto, sans-serif",
    color: "#041836",
    marginTop: "130px",
    padding: "10px",
  },
  header: {
    position: "fixed",
    zIndex: 1,
    width: "100%",
    background: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "Roboto, sans-serif",
    borderBottom: "2px solid rgba(0, 0, 0, 0.06)",
    padding: "0 10px",
    boxShadow: "0 1px 10px rgb(151 164 175 / 10%)",
  },
  headerRight: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
    fontSize: "15px",
    fontWeight: "600",
  },
};

//////////////////////////////////////////////////////////////////////
//???
const App = () => {
  const { isWeb3Enabled, enableWeb3, isAuthenticated, isWeb3EnableLoading } =
    useMoralis();

  //??
  useEffect(() => {
    const connectorId = window.localStorage.getItem("connectorId");
    if (isAuthenticated && !isWeb3Enabled && !isWeb3EnableLoading)
      enableWeb3({ provider: connectorId });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isWeb3Enabled]);

  //React render
  return (
    <Layout style={{ height: "100vh", overflow: "auto" }}>
      <Router>
        {/* ---------------------------------------------------------------- */}
        <Header style={styles.header}>
          <Logo /> {/* Rtzen logo picture goes here */}
          <MenuItems /> {/* Tabs that span across the top of the page*/}
          <div style={styles.headerRight}>
            <Chains />
            {/* Profile picture? */}
            <TokenPrice
              address="0x1f9840a85d5af5bf1d1762f925bdaddc4201f984"
              chain="eth"
              image="https://cloudflare-ipfs.com/ipfs/QmXttGpZrECX5qCyXbBQiqgQNytVGeZW5Anewvh2jc4psg/"
              size="40px"
            />
            <NativeBalance />
            <Account />
          </div>
        </Header>
        {/* ---------------------------------------------------------------- */}
        {/* This routes urls to react components */}
        <div style={styles.content}>
          <Switch>
            {/*Given a key specified in menuitems.jsx, will route to ??? */}
            <Route path="/wallet">
              <Wallet />
            </Route>
            <Route path="/tutorials">
              <Tutorials />
            </Route>
            <Route path="/TestMint">
              <TestMint />
            </Route>
            <Route path="/Home">
              <Home />
            </Route>
            <Route path="/Browse">
              <Browse />
            </Route>
            <Route path="/CreatorForm">
              <CreatorForm />
            </Route>
            <Route path="/nftBalance">
              <NFTBalance />
            </Route>
            <Route path="/nftMarket">
              <NFTBalance />
            </Route>
            <Route path="transactions">
              <NFTBalance />
            </Route>
            <Route path="/nonauthenticated">
              <>Please login using the "Authenticate" button</>
            </Route>
            <Route exact path="/">
              <Redirect to="/home" />
            </Route>
          </Switch>
        </div>
        {/* ---------------------------------------------------------------- */}
      </Router>
    </Layout>
  );
};

////////////////////////////////////////////////////////////////////////////////
//The rtzen logo will go here
export const Logo = () => (
  <div style={{ display: "flex" }}>
    {" "}
    <img src=".png" width="50" height="50"></img>{" "}
  </div>
);

export default App;
