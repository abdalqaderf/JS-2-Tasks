/*1 */
document.write("Hello" +" " +"World"+"<br>");

/* 2 */
let t2="javascript";
document.write(t2.length +"<br>");

/* 3 */
let t3="Programming";
document.write(t3[0]+"<br>");

/* 4 */
let t4="coding is fun";
document.write(t4.slice(0,6) +"<br>");

/* 5 */
let t5="cat";
document.write(t5.replace("a","e")+"<br>");

/* 6 */
let t6="javascript";
document.write(t6.toUpperCase() +"<br>");

/* 7 */
let t7="apple,banana,orange";
document.write(t7.split(",") +"<br>")

/* 8 */
let t8= ["hello" , "world"];
document.write(t8.join(" ")+"<br>");

/* 9 */
let t9= " hello world "
document.write(t9.trim()+ "<br>");

/* 10 */
let t10 = "hello world";
document.write(t10.includes("world") + "<br>");

/* 11 */
let t11="hello";
let tt11="";
let j=0;
for(let i=t11.length-1 ; i>=0 ;i--){
    tt11+=t11[i];
}
document.write(tt11 + "<br>");

/* 12 */
let t12 ="elephant";
let ecount=0;
for(let i=0 ; i<t12.length ;i++)
    if(t12[i]=="e")
        ecount++;
document.write(ecount + "<br>");

/* 13 */
let t13="racecar";
let tt13="";
for(let i=t13.length-1 ; i>=0 ; i--)
    tt13+=t13[i];
if(t13==tt13)
    document.write(true +"<br>") ;
else 
    document.write(false +"<br>") ;

/* 14 */
let t14 = "hello world";
let tt14 = "";

for (let i = 0; i < t14.length; i++) {
    if (i === 0 || t14[i - 1] === " ") {
        tt14 += t14[i].toUpperCase();
    } 
    else {
        tt14 += t14[i];
    }
}

document.write(tt14+"<br>");

/* 15 */
let t15= 1234.5678;
document.write(t15.toFixed(2)+"<br>");

/* 16 */
let t16 = "There are 3 apples and 2 oranges";
let tt16="";
for (let i = 0; i < t16.length; i++) {
    if (t16[i] >= "0" && t16[i] <= "9") {
        tt16+=t16[i];
    }
}
document.write(tt16 + "<br>");

/* 17 */
let t17="";
if (t17.includes("@") && t17.includes(".com")) 
    document.write(true + "<br>");
else 
    document.write(false + "<br>") ;

/* 18 */
let t18="This is a bad word";

document.write(t18.replace("bad" , "good") + "<br>");

/* 19 */
let t19="aabbcc";
let tt19=t19[0];
for(let i=1;i<t19.length ; i++){
    if(!tt19.includes(t19[i]))
        tt19+=t19[i];
}
document.write(tt19+ "<br>")

/* 20 */
let t20="hello";
document.write(t20.split("").sort().join("") + "<br>" )

/* 21 */
let t21 = "listen";
let tt21 = "silent";

let arrt21 = t21.split("");
let arrtt21 = tt21.split("");

if (t21.length == tt21.length) {

    for (let i = 0; i < arrt21.length; i++) {
        for (let j = 0; j < arrt21.length - 1; j++) {
            if (arrt21[j] > arrt21[j + 1]) {
                let temp = arrt21[j];
                arrt21[j] = arrt21[j + 1];
                arrt21[j + 1] = temp;
            }
        }
    }

    for (let i = 0; i < arrtt21.length; i++) {
        for (let j = 0; j < arrtt21.length - 1; j++) {
            if (arrtt21[j] > arrtt21[j + 1]) {
                let temp = arrtt21[j];
                arrtt21[j] = arrtt21[j + 1];
                arrtt21[j + 1] = temp;
            }
        }
    }

    if (arrt21.join("") == arrtt21.join("")) {
        document.write(true + "<br>");
    } else {
        document.write(false + "<br>");
    }

} else {
    document.write(false + "<br>");
}


/* 22 */
let t22="The quick brown fox" ;
let arr22=t22.split(" ");
let rev22="";
for(let i=arr22.length-1;i>=0;i--)
    rev22+=arr22[i]+" ";
document.write(rev22+ "<br>");


/* 23 */
let t23="Web development is fascinating" ;
let arr23=t23.split(" ");
let longest=arr23[0];

for (let i=1;i<arr23.length ;i++)
    if(longest.length<arr23[i].length)
        longest=arr23[i];

document.write(longest +"<br>");


/* 24 */
let t24="A man, a plan, a canal, Panama!";
t24=t24.toLowerCase();
let clean24="";
for(let i=0;i<t24.length;i++){
    if((t24[i]>="a" && t24[i]<="z") || (t24[i]>="0" && t24[i]<="9"))
        clean24+=t24[i];
}
let rev24="";
for(let i=clean24.length-1 ; i>=0 ;i--){
    rev24+=clean24[i];
}
if(clean24==rev24)
    document.write(true + "<br>")
else 
    document.write(false);

/* 25 */
let str="mississippi" ;
 let result25 = {};

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (result25[char] === undefined) {
            result25[char] = 1;
        } else {
            result25[char]++;
        }
    }
console.log(result25);


/* 26 */
function replaceVowels(str) {
    let result26 = "";

    for (let i = 0; i < str.length; i++) {
        let char = str[i].toLowerCase();

        if (char === "a") {
            result26 += "1";
        } else if (char === "e") {
            result26 += "2";
        } else if (char === "i") {
            result26 += "3";
        } else if (char === "o") {
            result26 += "4";
        } else if (char === "u") {
            result26 += "5";
        } else {
            result26 += str[i];
        }
    }

    return result26;
}

document.write(replaceVowels("Hello World"));