/**
 * Adds two or more numbers
 * @param numbers - Numbers to sum
 * @returns the sum of all numbers
 * @throws Error if no numbers are provided
 */
export function sum(...numbers: number[]): number {
    if(numbers.length === 0){
        throw new Error("At least one number is required for sum operation")
    }

    return numbers.reduce((acc, curr) => {
        return acc + curr
    }, 0)
}
export function subtract(...numbers: number[]): number {
    const remainingNumbers = numbers.slice(1)

    return remainingNumbers.reduce((acc,curr) => {
        return acc-curr
    }, numbers[0])
}

export function multiply(...numbers: number[]): number {
    if(numbers.length === 0){
        throw new Error("At least one number is required for sum operation")

    }
    return numbers.reduce((acc, curr) => {
        return acc*curr
    }, 1)
}
export function divide(a: number, b: number): number {
    if(b === 0){
        throw new Error("Division by zero is not allowed")

    }
return a/b
}