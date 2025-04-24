/* eslint-disable no-console */
import { Args, Mas } from '@massalabs/massa-web3';
import { getScByteCode, getAccountProvider } from './utils';

async function deployContract() {
  const provider = await getAccountProvider();

  console.log('Deploying contract...');

  const byteCode = getScByteCode('build', 'main.wasm');

  const constructorArgs = new Args().addString('Massa');

  const contract = await provider.deploySC({
    coins: Mas.fromString('1'),
    byteCode,
    parameter: constructorArgs.serialize(),
  });

  console.log('Contract deployed at:', contract.address);
  console.log(
    `You might want to add the line: \nCONTRACT_ADDRESS="${contract.address}"\n to your .env file`,
  );

  const events = await provider.getEvents({
    smartContractAddress: contract.address,
  });

  for (const event of events) {
    console.log('Event message:', event.data);
  }
}

await deployContract();
