import { Injectable, Param } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateItemDto, SendTokenDto, UpdateItemDto } from '@/dto';
import { Big } from 'bigdecimal.js';
// import { Item } from './transfer.model';
const ethers = require('ethers');
const network = "goerli";
const provider = ethers.getDefaultProvider(network, {
    etherscan: '6WPBBEERN97Q3BTDJD1EWE462JQKRASVI4',
});
let providerEth = ethers.getDefaultProvider(network)

const genericErc20Abi = require('../../library/abi.json');


@Injectable()
export default class TransferService {
  constructor(
    
    // @InjectModel(Item)
    // private ItemModel: typeof Item,
  ) { }
  
  async CheckEnoughEthAmount(sendTokenDto:SendTokenDto): Promise<any> {
    //CHECK ETH BALANCE
    let checkBalance = await provider.getBalance(sendTokenDto.addressFrom)
    const balanceInEth = ethers.formatEther(checkBalance);
    console.log(`balance: ${balanceInEth} ETH`)

    if (checkBalance) {
      if(balanceInEth > sendTokenDto.amount){
        return balanceInEth
      }else{
        console.log('insufficient Etherium amount')
        return false
      }
    } else {
      console.log('Error Check Amount on Blockchain')
      return false
    }
  }

  async CheckEnoughStarxAmount(sendTokenDto:SendTokenDto): Promise<any> {
    //CHECK STARX BALANCE
    const contract = new ethers.Contract(process.env.STARX_CONTRACT_ADDRESS, genericErc20Abi, provider)
    const checkBalance = (await contract.balanceOf(sendTokenDto.addressFrom)).toString();
    const balanceInSTARX = ethers.formatEther(checkBalance);
    console.log(`balance: ${balanceInSTARX} STARX`)

    if (checkBalance) {
      if(balanceInSTARX > sendTokenDto.amount){
        return balanceInSTARX
      }else{
        console.log('insufficient STARX amount')
        return false
      }
    } else {
      console.log('Error Check Amount on Blockchain')
      return false
    }
  }



  async CheckBalanceToken(address:string): Promise<any> {

    //CHECK ETH BALANCE
    let checkBalance = await provider.getBalance(address)
    const balanceInEth = ethers.formatEther(checkBalance);
    console.log(`balance: ${balanceInEth} ETH`)
    //CHECK STARX BALANCE
    const contract = new ethers.Contract(process.env.STARX_CONTRACT_ADDRESS, genericErc20Abi, provider)
    const balanceSTARX = (await contract.balanceOf(address)).toString();
    const balanceInSTARX = ethers.formatEther(balanceSTARX);
    console.log(`balance: ${balanceInSTARX} STARX`)

    const response = {
                        ethBalance: balanceInEth,
                        starxBalance: balanceInSTARX
    }
      if (response) {
      return response
    } else {
      return false
    }
   
  }

  async SendStarxToken(sendTokenDto:SendTokenDto, balanceStarx : string): Promise<any> {

    let contract
    //handle error contract
    try {
    contract = new ethers.Contract(process.env.STARX_CONTRACT_ADDRESS, genericErc20Abi, provider)
    } catch (error) {

      return {status: false,
              message: "Error Contract Address"}
    }

    //TRANSFER
    const signer = new ethers.Wallet(sendTokenDto.PrivateKeyAddressFrom, provider);
    const amount = ethers.parseUnits(sendTokenDto.amount, "ether")
    let response={}
      // console.log("gas", ethers.parseUnits(amount.toString(), "ether"))
      const contractSigner = contract.connect(signer)
      
          //Define tx and transfer token amount to the destination address
            const tx = await contractSigner.transfer(sendTokenDto.addressTo, amount.toString());

            console.log("Mining transaction...");
            console.log(`https://goerli.etherscan.io/tx/${tx.hash}`);
            // Waiting for the transaction to be mined
            const receipt = await tx.wait();
            // The transaction is now on chain!
            console.log(`Mined in block ${receipt.blockNumber}`);
            /////////////

            response = {
              // starxBalance: balanceStarx - Number(sendTokenDto.amount),
              starxBalance: Big(balanceStarx).setScale(18, Big.prototype.ROUND_HALF_DOWN).subtract(Big(sendTokenDto.amount).setScale(18, Big.prototype.ROUND_HALF_DOWN)).toString(),
              transactionLink: `https://goerli.etherscan.io/tx/${tx.hash}`,
              block: receipt.blockNumber
            }
      if (response) {
      return response
    } else {
      return false
    }
  }

 
  async SendEtherium(sendTokenDto:SendTokenDto, balanceEth : string): Promise<any> {

    //TRANSFER
    const signer = new ethers.Wallet(sendTokenDto.PrivateKeyAddressFrom, providerEth);
    const amount = ethers.parseUnits(sendTokenDto.amount, "ether")
    let response={}

          //create Transaction         
            const tx = await signer.sendTransaction({to: sendTokenDto.addressTo, value: amount.toString()});
            console.log("Mining transaction...");
            console.log(`https://goerli.etherscan.io/tx/${tx.hash}`);
            // Waiting for the transaction to be mined
            const receipt = await tx.wait();
            // The transaction is now on chain!
            console.log(`Mined in block ${receipt.blockNumber}`);
            /////////////

            response = {
              // EthBalance: checkBalance - Number(sendTokenDto.amount),
              starxBalance: Big(balanceEth).setScale(18, Big.prototype.ROUND_HALF_DOWN).subtract(Big(sendTokenDto.amount).setScale(18, Big.prototype.ROUND_HALF_DOWN)).toString(),
              transactionLink: `https://goerli.etherscan.io/tx/${tx.hash}`,
              block: receipt.blockNumber
            }
      if (response) {
      return response
    } else {
      return false
    }
   
  }
}
