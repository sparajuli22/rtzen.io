// SPDX-License-Identifier: MIT

pragma solidity >= 0.7.0 < 0.9.0;
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

//MY CONCERN WITH THIS CONTRACT IS IT I REALLY GAS INEFFIENT, (I THINK) THESE TOKENS END UP
//BEING STORED ON BLOCKCHAINB 
//This contract controls minting of a rtzen NFT
contract mint is ERC721 {
    //this variable is so we know who owns it
    address public owner;
    //this is incremented with each new minting of a token
    uint256 tokenId = 1;

    //creating a structure to hold information of an rtzen token
    struct rtzenToken{
        uint tokenId; //SAME NAEM!??
        string tokenName;
        string uri; 
        address owner;
    }
    //data structure to store all the different rtzen tokens
    rtzenToken[] public allTokens;

    //this creates a mapping to show the tokens owned by one address
    mapping(address=> rtzenToken[]) public tokenAddress;
    //this is so we can check if a token already exists 
    mapping(string=>bool) public tokenExists;

    constructor() ERC721("rtZen Token" , "RTZ"){
        owner = msg.sender;
    }
    
    //function to return all the rtzen tokens 
    function getAllTokens() public view returns (rtzenToken[] memory) {
        return allTokens;
    }

     //function to return all the rtzen tokens of a 
    function getMyTokens() public view returns (rtzenToken[] memory) {
        //uses our mapping (line 24) to get all the tokens that one specfic address owns 
        return tokenAddress[msg.sender];
    }

    function mintToken(string calldata _tokenName, string calldata _uri) public payable  {
        require(!tokenExists[_tokenName], "Minting failed, token already exists");

        //this function comes from the openzepplin's ERC721
        _safeMint(msg.sender, tokenId);
        //here we add the newly minted token to our data structure that stores the rtzenTokens
        allTokens.push(rtzenToken(tokenId, _tokenName, _uri, msg.sender));
        //next, we also need to add the token to the owner's list of tokens
        tokenAddress[msg.sender].push(rtzenToken(tokenId, _tokenName, _uri, msg.sender));
        //then, we also have to mark the token as existing so we can't make duplocates (the require will fail)
        tokenExists[_tokenName] = true; 

        tokenId++;     
    }
}