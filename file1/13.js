
// all the exercises below should solved 2 times: 1- for loop 2- while lopp
/*
13
Create a function called sumArray
that accept an array
and return the summation of all elemnt in this array

var nums= [1,2,3,8,9]
Ex: sumArray(nums) => 23

** solve it one time using for loop and another using while loop
**try more cases by your self
*/
let sumi=0;
let sumj=0
function sumArray(arr){
    for(let i=0 ; i<arr.length ;i++)
        sumi+=arr[i];

    let j=0;
    while(j<arr.length)
        sumj+=arr[j]
}