const {  calculateTotalExpenses} = require('../../src/utils/calculations');
describe("calculateTotalExpenses",()=>{
    test("should calculate total expenses",()=>{
    const expenses=[
        {id:1,amount:100,category:"Food"},
        {id:2,amount:500,category:"Transport"},
        {id:3,amount:800,category:"Rent"},
    ]
    const total=calculateTotalExpenses(expenses)
    expect(total).toBe(1400);
})
test("it should return 0 if the array is empty",()=>{
    const expenses=[]
    const total=calculateTotalExpenses(expenses)
    expect(total).toBe(0);
})
});