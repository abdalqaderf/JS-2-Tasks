/*
20
Create a function called evenIndexOddLength
that accept an array of strings
and return a new array that have the string with odd length in even index

var strings= ["alex","mercer","madrasa","rashed2","emad","hala"]
Ex: evenIndexOddLength(strings) => ["madrasa"]

** solve it one time using for loop and another using while loop
**try more cases by your self
*/
function evenIndexOddLength (arr){
    let arr2;
    let j=0;
    for(let i=0;i<arr.length ;i++){
        if(arr[i].length%2!=0 && i%2==0){
            arr2[j]=arr[i]
            j++;
        }
        return arr2;
    }

}