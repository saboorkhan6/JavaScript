var str = "I Love JavaScript";
var count = 1;

for (var i=0 ; i<str.length ; i++){
    if(str.charCodeAt(i) === 32){
        count++;
    }
}
console.log(count);