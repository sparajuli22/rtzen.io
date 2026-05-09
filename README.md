# RTZEN - What is it, and how to run it.

## Description
>Rtzen is a nft marketplace whose focal point is to pair real, physical assets with non-fungible tokens. (NFTS)  
On rtzen, NFTS are referred to as either binding tokens or non-binding tokens.  
Binding tokens are legal contracts that ensure the NFT cannot be sold without rtzen approval.  
Non-binding tokens are similar to any other NFT, and can be sold on other platforms.  
Tokens are generated through a bid-auction mechanism, where users have a one-month window to bid on a binding token after it is posted.  
All bids on the binding-token are turned into non-binding tokens if they are not the winning bid.   
The winning bid is the binding token.  
In the auction, the bid price increases by 1.5x for each bid.  
Rtzen operates on the ____ block chain.  
Rtzen takes a 5% cut of each transaction on a binding token.  
The artist of the physical piece takes a 5% cut of each transaction on a binding token.  
Only rtzen can mint the NFTS through the auction process.  
Content creators must submit the physical art to a rtzen storage facility before any NFT can be minted or sold.  
When binding tokens transfer ownership, the resulting physical asset can either be delivered to the recipient, or kept at a rtzen storage facility.  
Rtzen uses smart contracts to handle NFT transactions.  

## How to make development changes
> yarn install --ignore-engines (If you reclone the repo locally)  
> Make changes in the files  
> Go to chrome://serviceworker-internals/, find localhost:3000, and unregister it  
> yarn run build  
> node server.js  

## User requirements/assumptions
> The users have some sort of chrome wallet extension like coinbase.  
> The artists have a google account (for forms).  

## Project Dependencies
> Moralis  
> NPM     
> Postgres  
> Pgadmin  
>"@ant-design/icons": "^4.7.0",  
>"@testing-library/jest-dom": "^5.11.4",  
>"@testing-library/react": "^11.1.0",  
>"@testing-library/user-event": "^12.1.10",  
>"@walletconnect/web3-provider": "^1.6.6",  
>"antd": "^4.16.13",  
>"assert": "^2.0.0",   
>"crypto-browserify": "^3.12.0",  
>"https-browserify": "^1.0.0",  
>"magic-sdk": "7.0.0",  
>"moralis": "^1.2.3",  
>"os-browserify": "^0.3.0",  
>"react": "^17.0.2",  
>"react-app-rewired": "^2.2.1",  
>"react-blockies": "^1.4.1",    
>"react-dom": "^17.0.2",  
>"react-moralis": "^1.2.1",  
>"react-router": "^5.2.1",  
>"react-router-dom": "^5.3.0",  
>"react-scripts": "^5.0.0",  
>"stream-browserify": "^3.0.0",  
>"stream-http": "^3.2.0",  
>"url": "^0.11.0",  
>"web-vitals": "^1.0.1",  
>"yarn": "^1.22.17"  

## How to install and run from scratch on windows 10
> 1. Install git
> 2. Clone the repository.
> 3. Install npm/yarn  
> 4. Install postgres sql  
> 5. Put postgres on PATH environment variable  
> 6. Create superuser, password, and database on postgres  
> 7. Run command: psql -U 'username' -d 'dbname' < db/rtZen_backup.sql to set your current db to the dump file in the repo
> 8. Run the server with command: dotnet run (must be in root/rtzenServer)
> 9. ??? Need to test on computer that is not my own

## Download links/commands:
> https://www.enterprisedb.com/downloads/postgres-postgresql-downloads  
> psql -U 'username' -d 'dbname' < db/rtZen_backup.sql   

# RTZEN - High level parts
## Database
![alt text](DBDiagram.png "Title")

## Front end
> Front end uses react.js.  

## Back end
> Back end written as an express.js server.  
> Connects to database hosted on digitalocean.  
> Hosted on x, or can be put on a localhost server.  

## Moralis server
> Polygon blockchain
> Connects to smart contract  

## Smart contracts
> This project has one smart contract.
> It does the following: Buy, sell, ..., ...
