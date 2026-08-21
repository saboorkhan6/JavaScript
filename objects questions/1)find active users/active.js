const data={
    users:[
        {id:1,name:"Aalim",isActive:true},
        {id:2,name:"Zoya",isActive:false},
        {id:3,name:"Rahul",isActive:true}
    ]
};
var active=[];
for(var value of data.users){
    if(value.isActive==true){
        active.push(value.name);
    }
}
console.log(active);