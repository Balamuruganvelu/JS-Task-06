function calculateTotal(){
    let marks = [90,85,95,80,135];
    let total = 0;
    for(let i=0; i < marks.length;i++ ){
        total += marks[i];
    }
    return total;
}
let result = calculateTotal();
console.log("Total Marks :"+ result);