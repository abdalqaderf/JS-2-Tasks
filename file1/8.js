/*
8
Create a function called middleOfArray
that take an array as a parameter
and return the middle element in an array if it is have an odd elemnets
and return the two middle elemnt in an array if it is have an even elemnets

Ex: middleOfArray([1,4,5]) => 4
Ex: middleOfArray(["t","u","g","x"]) =>"u and g"
*/
function middleOfArray(arr){
    if(arr.length%2==0){
        document.write( arr[(arr.length/2)])
        document.write(arr[(arr.length/2)-1])}
    else
        return arr[(arr.length/2)+.5]
}