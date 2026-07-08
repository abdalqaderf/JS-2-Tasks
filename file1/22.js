/*
22
Create a function called 
that accept an array of nums
and return a new array that have the even number in even index

var nums= [5,2,2,1,8,66,55,77,34,9,55,1]
Ex: evenNumberEvenIndex(nums) => [2,8,34]
evenNumberEvenIndex
** solve it one time using for loop and another using while loop
**try more cases by your self
*/

function evenNumberEvenIndex(arr){
    let arr2;
    let j=0;
    for(let i=0 ; i<arr.length ;i++)
        if(i%2==0 && arr[i]%2==0)
            arr[j]=arr[i];

}