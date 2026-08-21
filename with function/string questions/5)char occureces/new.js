function countChar(str,newStr){
    var char=str.split("");
    var count =0;
    for(var i=0; i<char.length; i++){
        if(char[i] === newStr){
            count++;
        }
    }
    console.log(count);
}
countChar("programming", "g");