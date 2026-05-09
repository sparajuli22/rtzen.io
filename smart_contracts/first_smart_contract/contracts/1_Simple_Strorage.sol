pragma solidity >=0.7.0 <0.9.0;

contract SimpleStorage {
    uint public storeDate;

    function set(uint x) public {
        storeDate = x;
    }   

    function get() public view returns (uint) {
        return storeDate;
    }

    
}