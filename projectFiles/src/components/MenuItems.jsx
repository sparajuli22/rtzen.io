////////////////////////////////////////////////////////////////////////////////////////////
// Contains tabular buttons that appear on the top of each page.
// Key can technically be anything you want
// NavLink is the url a click will take the client to
////////////////////////////////////////////////////////////////////////////////////////////

import { useLocation } from "react-router";
import { Menu } from "antd";
import { NavLink } from "react-router-dom";

function MenuItems() {
  const { pathname } = useLocation();

  return (
    <Menu
      theme="light"
      mode="horizontal"
      style={{
        display: "flex",
        fontSize: "17px",
        fontWeight: "500",
        width: "100%",
        justifyContent: "center",
      }}
      defaultSelectedKeys={[pathname]}
    >
      <Menu.Item key="/home">
        <NavLink to="/home">Home</NavLink>
      </Menu.Item>
      <Menu.Item key="/Browse">
        <NavLink to="/Browse">Browse</NavLink>
      </Menu.Item>
      <Menu.Item key="/CreatorForm">
        <NavLink to="/CreatorForm">Create</NavLink>
      </Menu.Item>
      <Menu.Item key="/nftBalance">
        <NavLink to="/nftBalance">Your NFTs</NavLink>
      </Menu.Item>
      <Menu.Item key="/transactions">
        <NavLink to="/transactions">Transactions </NavLink>
      </Menu.Item>
      <Menu.Item key="/tutorials">
        <NavLink to="/tutorials">Tutorials</NavLink>
      </Menu.Item>
      <Menu.Item key="/TestMint">
        <NavLink to="/TestMint">TestMint</NavLink>
      </Menu.Item>
    </Menu>
  );
}

export default MenuItems;
