import { merge } from './merge';

const result = merge([5, 5, 5], [5, 5], [5, 5, 5, 5]);
console.log('Result:', result);
console.log('Length:', result.length);
console.log('Expected length:', 10);

console.log('\n--- Manual trace ---');
const arr1 = [5, 5, 5];
const arr2 = [5, 5];
const arr3 = [5, 5, 5, 5];

console.log('arr1 length:', arr1.length); 
console.log('arr2 length:', arr2.length); 
console.log('arr3 length:', arr3.length); 
console.log('Total elements:', arr1.length + arr2.length + arr3.length); 

console.log('\nWait, recounting:');
console.log('[5, 5, 5] = 3 elements');
console.log('[5, 5] = 2 elements');
console.log('[5, 5, 5, 5] = 4 elements');
console.log('Total = 9 elements');
console.log('\nBut test expects 10...');
