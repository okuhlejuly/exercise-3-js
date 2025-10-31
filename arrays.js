const colors = []
colors.push('Pinky')
colors.push('Black')
colors.push('Green')
let number = []
number.push(18)
number.push(28)
number.push(38)
number.push(48)
number.push(58) 
colors.pop()
colors[2] = colors[1]
colors[1] =colors[0]
colors[0] = 'White'
console.log("length of colors is", colors.length)
console.log("length of number is", number.length)
