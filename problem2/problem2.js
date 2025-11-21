function Series(a) {
  let res = []
  let num = 1

  for (let i = 0; i < a; i++) {
    res.push(num)
    num += 2  
  }
  return res.join(", ")
}


console.log(Series(1))
console.log(Series(2)) 
console.log(Series(25)) 
console.log(Series(8)) 
