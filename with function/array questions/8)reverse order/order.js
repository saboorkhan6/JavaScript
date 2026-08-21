function reverseOrder (arr){
    var reversed =arr.join(' ').split(' ').reverse().join(' ');
    console.log(reversed);
}
reverseOrder([1,2,3,4,5,6]);