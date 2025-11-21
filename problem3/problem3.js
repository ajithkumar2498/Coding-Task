function Series(a) {
  let res = []
  for (let i=1; i<= a; i+= 2) {
    res.push(i)
  }
  return res.join(",")
}
console.log(Series(24))
console.log(Series(10))

