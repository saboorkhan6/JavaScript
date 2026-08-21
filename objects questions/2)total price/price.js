const order={
    items:[
        {name:'shirt',price:500, quantity:2},
        {name:"shoes",price:1500, quantity:1}
    ]
};
var sum=0;
for(var value of order.items){
    sum=sum+value.price*value.quantity;
}
console.log(sum);
