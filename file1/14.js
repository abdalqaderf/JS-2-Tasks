/*
14
Create a function called minInArray
that accept an array
and return the minimum value inside this array

var nums= [1,2,3,8,9]
Ex: minInArray(nums) => 1

** solve it one time using for loop and another using while loop
**try more cases by your self
*/

function minInArray(arr){
    let min=arr[0];
    for(let i=0 ; i<arr.length ; i++){
        if(arr[i]<min)
            min=arr[i];
    }
    let j=0;
    while(j<arr.length){
        if(arr[i]<min)
            min=arr[i];
    }


}