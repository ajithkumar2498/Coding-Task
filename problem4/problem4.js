function multiplesCount(arr) {
  let result = {}

  for (let n = 1; n <= 9; n++) {
    let count = 0

    for (let num of arr) {
      if (num % n === 0) {
        count++
    }
 }
    result[n] = count
}

  return result
}
const input = [1,2,8,9,12,36,55,85,68,99]
console.log(multiplesCount(input))
