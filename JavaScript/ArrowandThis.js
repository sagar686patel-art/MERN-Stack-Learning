// {}
//     let username = "John";


// console.log(username); // ReferenceError: username is not defined

// switch(1)
// {
//     case 1 :
//         console.log("case 1");
        
//     case 2 :
//         console.log("case 2");
//         // break;
//     default :
//         console.log("default case");
//         break;        
// }

// if("0")
// {
//     console.log("if block");
// }

// let val;
// val = undefined ??  null
// console.log(val); // null
// let n=3,ans="";
// for(let i=1;i<=n;i++)
// {   ans = "";
//     for(let j=1;j<=((2*i)+1);j++)
//     {   if(j < n-i)
//         ans += " ";
//         else
//         ans += "*";
//     }
//     console.log(ans);
// }
let array = [13,35,,64,,45]
let map = new Map();
map.set('IN', 'India');
map.set('US', 'United States');
map.set('FR', 'France');
map.set('DE', 'Germany');
map.set('JP', 'Japan');
map.set('CN', 'China');

for (let [key, value] of map) {
    console.log(key + ' = ' + value);
}

array.forEach(element => {
    
});