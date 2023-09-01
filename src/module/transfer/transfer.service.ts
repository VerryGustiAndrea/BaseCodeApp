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

  async SendStarxToken(sendTokenDto:SendTokenDto): Promise<any> {

    //CHECK STARX BALANCE
    const contract = new ethers.Contract(process.env.STARX_CONTRACT_ADDRESS, genericErc20Abi, provider)
    const balanceSTARX = (await contract.balanceOf(sendTokenDto.addressFrom)).toString();
    const balanceInSTARX = ethers.formatEther(balanceSTARX);
    console.log(`balance: ${balanceInSTARX} STARX`)

    //TRANSFER
    const signer = new ethers.Wallet(sendTokenDto.PrivateKeyAddressFrom, provider);
    const amount = ethers.parseUnits(sendTokenDto.amount, "ether")
    let response={}

    if(balanceInSTARX > sendTokenDto.amount){
      console.log("saldo mencukupi")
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
              starxBalance: balanceInSTARX - Number(sendTokenDto.amount),
              transactionLink: `https://goerli.etherscan.io/tx/${tx.hash}`,
              block: receipt.blockNumber
            }

          }else{
            console.log('insufficient STARX amount')
          }
      if (response) {
      return response
    } else {
      return false
    }
  }

 
  async SendEtherium(sendTokenDto:SendTokenDto): Promise<any> {

    //CHECK ETH BALANCE
    let checkBalance = await providerEth.getBalance(sendTokenDto.addressFrom)
    const balanceInEth = ethers.formatEther(checkBalance);
    console.log(`balance: ${balanceInEth} ETH`)

    //TRANSFER
    const signer = new ethers.Wallet(sendTokenDto.PrivateKeyAddressFrom, providerEth);
    const amount = ethers.parseUnits(sendTokenDto.amount, "ether")
    let response={}

    console.log(balanceInEth , sendTokenDto.amount)

    if(balanceInEth > sendTokenDto.amount){
      console.log("saldo mencukupi")
          //create Transaction


          
            const tx = await signer.sendTransaction({
              to: sendTokenDto.addressTo,
              value: amount.toString()
          });
           console.log("disini")

            console.log("Mining transaction...");
            console.log(`https://goerli.etherscan.io/tx/${tx.txHash}`);
            // Waiting for the transaction to be mined
            const receipt = await tx.wait();
            // The transaction is now on chain!
            console.log(`Mined in block ${receipt.blockNumber}`);
            /////////////

            response = {
              EthBalance: checkBalance - Number(sendTokenDto.amount),
              transactionLink: `https://goerli.etherscan.io/tx/${tx.txHash}`,
              block: receipt.blockNumber
            }

          }else{
            console.log('insufficient STARX amount')
          }
      if (response) {
      return response
    } else {
      return false
    }
   
  }
}
