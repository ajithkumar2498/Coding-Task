class Calculator {
  constructor(a, b, operation) {
    this.a = a
    this.b = b
    this.operation = operation  }

  calculate() {
    switch (this.operation.toLowerCase()) {
 case "add":
        return this.a + this.b
    case "sub":
        return this.a - this.b
    case "mul":
        return this.a * this.b
    case "div":
        if (this.b === 0) {
          return "Error: Division by zero is not allowed!"
        }
        return this.a / this.b
default:
        return "Invalid operation! Use add, sub, mul, or div."  }
  }
}

const calc1 = new Calculator(10, 5, "add")
console.log("Addition:", calc1.calculate())
const calc2 = new Calculator(10, 5, "sub")
console.log("Subtraction:", calc2.calculate())
const calc3 = new Calculator(10, 5, "mul")
console.log("Multiplication:", calc3.calculate())
const calc4 = new Calculator(10, 5, "div")
console.log("Division:", calc4.calculate())
