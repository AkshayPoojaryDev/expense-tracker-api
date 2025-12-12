const expenses=[];
 
module.exports={
    getAll:()=>expenses,
    add:(expense)=>{expenses.push(expense)
    return expenses;
    }
};