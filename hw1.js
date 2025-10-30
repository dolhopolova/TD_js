// Dolhopolova Tetiana's answers:

'number' + 3 + 3 //response: number33 (string)
// because 'number' it's a string and 3 it's a number, so adding number value to string value will be concatenated

null + 3  //response: 3 (number)
// in js Number(null)) it's 0, so 0+3 = 3

5 && "qwerty" //response: qwerty (string)
// why? operator AND (&&) return the last truthy value if all operands are truthy
// we have 5 as a numebr  and it's a true, and we have "qwerty" as a string it's also is true, so last truthy value is "qwerty" returned

+'40' + +'2' + "hillel";  //response: 42hillel (string)
// in this example we see unary plus before string value that converts string into a number, so 40 (number) + 2 (number) = 42
// and concatenate with string "hillel"
// important + between numbers it's a binary plus, but + between number and string values or string and string values it's a concatenation

'10' - 5 === 6; //response: false (boolean)
// '10' is a string, and 5 is a number. operator - (subtraction) works only with numbers
// so string '10' is automatically converted to number 10-5 = 5
// next, 5 === 6 where === mean "strict equality operator", so 5 is not equal 6 it's a false

true + false //response: 1 (number)
// in js true means 1 and false means 0, so when we have + (binary plus) between boolean values they converted to number automatically
// and added together 1+0 = 1

'4px' - 3 //response: NaN (number)
// '4px' — a string, 3 — a number
// operator - (subtraction) works only with numbers, so JS tries to convert '4px' to a number, but '4px' contains letters
// and can not be converted to a number correctly Number('4px') it a NaN
// and any arithmetic operation with NaN results in NaN, so NaN-3 = NaN

'4' - 3  //response: 1 (number)
// '4' — a string, 3 — a number
// operator - (subtraction) works only with numbers, so JS converts '4' to a number automatically
// and 4-3 = 1

'6' + 3 ** 0; //response: 61 (string)
// the exponentiation operator ** has higher order than the + operator so we can transform to '6' + (3 ** 0)
// where (3 ** 0) = 1 (any non-zero number raised to the 0 power is equal 1)
// so we have '6' + 1 where + means concatenation between string and number values

12 / '6' //response: 2 (number)
// operator / (division) works only with numbers
// 12 is a number and '6' is a string so JS converts '6' to a number automatically
// as result we have 12/6 = 2

'10' + (5 === 6); //response: 10false (string)
// why? 5 === 6 is a false, where === mean "strict equality operator", so 5 is not equal 6 it's a false
// as '10' is a string so false will not be transformed  to a number
// so they just concatenated '10' + false = 10false

null == ''  //response: false (boolean)
// in JS null is not equal 0, false, or '' (empty string)
// == means equality operator
// so null is not equal == empty value ''

3 ** (9 / 3); //response: 27 (number)
// operator / (division) works only with numbers, so 9/3 = 3
// next 3**3 it's a 3 raised to the 3 power = 3*3*3 = 27

!!'false' == !!'true' //response: true (boolean)
// !! is the double logical NOT, which converts any value to a boolean
// 'false' is a string. In JS, any non-empty string is considered as true, even if it literally contains the word "false"
// so first !'false' = false and second !false = true (boolean)
// same with !!'true': first !'true' = false and second !false = true (boolean)
// true is equal true it's true

0 || '0' && 1  //response: 1 (number)
// && (AND) has higher order than || (OR)
// '0' && (AND) 1 = 1, because '0' → non-empty string value it's a true, and 1 just  a number it's also true, so will be returned latest true value 1
// next 0 || 1 return 1, because 0 is false and 1 is true, so returned latest true value (1 in our case)

(+null == false) < 1;  //response: false (boolean)
// unary plus (+) converts null to a number =0
// 0 == false it's a true
// true means 1 so 1 < 1 it's a false

false && true || true  //response: true (boolean)
// false && (AND) true means false
// false || (OR) true will return latest true value true  in our case

false && (false || true);  //response: false (boolean)
// (false || (OR) true) means true
// false && (AND) true will return false as not all operands are true

(+null == false) < 1 ** 5;  //response: false (boolean)
// +null means 0, so (0 == false) means true
// 1**5  it's a 1 raised to the 5 power = 1*1*1*1*1 = 1
// so true < 1 means 1 < 1 it's a false