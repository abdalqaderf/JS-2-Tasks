/*
15
Create a function called removeFromArray
that accept an array and elemnt to remove
and return the array after remove this elemnt from it

var nums= [1,2,3,8,9]
Ex: minInArray(nums,8) => [1,2,3,9]

** solve it one time using for loop and another using while loop
**try more cases by your self
*/

function removeFromArrayM( arr , rem){
    arr.splice(indexOf(rem),1)

}

let nums=[1,2,3,8,9];
document.write(minInArray(nums,8));

function removeFromArray(arr ,rem){
    for(let i=0 ; i<arr.length ; i++){
        if(arr[i]==rem)
            arr.splice(i,1);
    }
}