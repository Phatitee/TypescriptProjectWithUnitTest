import { merge } from './merge';


// ex 1
const collection1 = [1, 3, 5, 7, 9];
const collection2 = [2, 4, 6, 8, 10];
const collection3 = [15, 13, 11, 5, 3]; 

console.log('Example 1 : Ascending');
console.log('collection_1 :', collection1);
console.log('collection_2 :', collection2);
console.log('collection_3 :', collection3);
console.log('Merged result:', merge(collection1, collection2, collection3));
console.log();

// ex 2
const col1 = [1, 2, 2, 5];
const col2 = [2, 3, 4];
const col3 = [6, 5, 2, 1]; 
console.log('Example 2 : Duplicates');
console.log('collection_1 :', col1);
console.log('collection_2 :', col2);
console.log('collection_3 :', col3);
console.log('Merged result:', merge(col1, col2, col3));
console.log();

//ex 3
const neg1 = [-10, -5, 0, 5];
const neg2 = [-3, -1, 2];
const neg3 = [10, 8, -2, -8];

console.log('Example 3 : Negative');
console.log('collection_1 :', neg1);
console.log('collection_2 :', neg2);
console.log('collection_3 :', neg3);
console.log('Merged result:', merge(neg1, neg2, neg3));
console.log();

// ex 4
const empty1: number[] = [];
const empty2 = [1, 2, 3];
const empty3 = [6, 5, 4]; 

console.log('Example 4 (empty):');
console.log('collection_1 (empty):', empty1);
console.log('collection_2 (ascending):', empty2);
console.log('collection_3 (descending):', empty3);
console.log('Merged result:', merge(empty1, empty2, empty3));
