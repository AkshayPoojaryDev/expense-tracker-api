function  calculateTotalExpenses(expenses){
    let total=0;
    for(let expense of expenses){
        total+=expense.amount;
    }
    return total;
}
module.exports={ calculateTotalExpenses};