// const arr = ["acer", ["asus", "macbook"], "tuf", "nitro",]
// const [acer, [a, b], tuf, nitro] = arr
// console.log()


// const name = "Eshmat"
// const user = {
//     name: "Temur",
//     age: 16,
//     kasb: "developer",
//     tillar: {
//         lang: "uzb",
//         langu: "eng"
//     }

// }
// const { name: ism, age, kasb, tillar: { lang, langu } } = user
// console.log(lang);
// const newTeam = ["abbos", "shomurod", "fayzi", ...arr]

// const arr = ["acer", "tuf", "nitro","macbook", "asus"]
// const [acer, tuf, ...other] = arr
// console.log(other)

// const user = {
//     name: "Temur",
//     age: 16,
//     kasb: "developer",
//     tillar: {
//         lang: "uzb",
//         langu: "eng"
//     }
// }
// const newUser = {wealth: "1$", chilren: 1, ...user}
// console.log(newUser);


// arr.forEach((val, index, ))



// 1 find bor narsani qaytarib berish uchun ishlatiladi 
// const res = players.find((value, index, array) => {
//     return value.length >= 6
// }) 
// console.log(res);


// 2 for each hc nmani return qilmaydi shunchaki arrayni aylanib chiqish uchun kerak boladi
// players.forEach((value, index, array) => {
//     console.log(value);
// })



// map bu yangi array qaytaradi va nimanidir return qiladi
// const newArr = players.map((value, index, array) => {
//     return value.length <= 6 ? value.slice(0, 3) : value
// })
// console.log(newArr);

// filters bu shartdan utganini arrayga qoshadi,otmaganini qushmaydi (true false)
// const newPlayers = players.filter((value, index, array) => {
//     // return value.includes("a")

// })
// console.log(newPlayers);

// every bu true false ni return qiladi

// const isCorrect = players.every((value, index,array) => {
//     return value.length >= 4
// })
// console.log(isCorrect);


// some bu hech bolmasa bittasi true bulsa trueni return qiladi, bulmasa yuq
// const isCorrect = players.some((value, index,array) => {
//     return value.includes("s")
// })
// console.log(isCorrect);

// findIndex bu topilgan narsani indexini return qiladi
// const indexFind = players.findIndex((value, index, array) => {
//     return value.includes("pele")
// })
// console.log(indexFind);

const players = ["mbappe", "banzema", "xusanov", "ronaldo", "pele", "messi",] //{name: "Temur", age: "16", precent: 5}

// reduce bu arraydagi sonlarni qushadi bir biriga
// const reduce = prices.reduce((acc,val) => {
//     return acc + val

// }, 0)
// console.log(reduce);

const prices = [18, 20, 5, 40, 50, 10]

// sort bu sort qiladi massivdagi sonlarni o'sish yoki pasayish tartibida qilib beradi
// const sort = prices.sort((a, b) => {
//     return b - a
// } )
// console.log(prices);

// players.sort()
// console.log(players);


// uy ishidagi masalalar
// 1-masala chala
// const students = [
//     { name: "Quincy", percent: 96 },
//     { name: "Jason", percent: 84 },
//     { name: "Alexis", percent: 100 },
//     { name: "Sam", percent: 65 },
//     { name: "Katie", percent: 90 },
//     { name: "Anna", percent: 75 },
// ];

// function getNamesByGrade(students = [], grade) {
//     const precent = students.filter((value, index, array) => {
//         if (value.percent >= 85 && value.percent < 100) {
//             return 5
//         } else if (value.percent >= 70 && value.percent <= 85) {
//             return 4
//         } else {
//             return 3
//         }
//     })
// }

// getNamesByGrade(students, 5)

// 2-masala //chala
// const animals = ["dog", "chicken", "cat", "dog","chicken", "chicken", "rabbit"]

// 3-masala
// const inp = [1, 2, 4, 4, 5]
// const res = inp.map((value) => {
//      return value ** 2
// })
// console.log(res);

// 4-masala
// const inp = [1, -4, 12, 0, -3, 29, -150]
// const res = inp.filter((val) => {
//     return val > 0

// })
// const out = res.reduce((acc, val) => {
//     return acc + val
// }, 0)
// console.log(out);

// 5-masala
// const text = 'George Raymond Richard Martin'
// const textArr = text.split(" ")

// const res = textArr.map((val) => {
//     const result = val[0]
//     return result
// })
// const yakunniy = res.join("")
// console.log(yakunniy);

// 6-masala
// const inp = [
//     { name: 'John', age: 13 },
//     { name: 'Mark', age: 56 },
//     { name: 'Rachel', age: 45 },
//     { name: 'Nate', age: 67 },
//     { name: 'Jeniffer', age: 64 }
// ];

// const sorted = [...inp].sort((a, b) => {
//     return a.age - b.age
// })

// const first = sorted[0].age
// const oxirgi = sorted[sorted.length - 1].age
// const sum = oxirgi - first
// console.log(sum);

// 7-masala
// const arr = [10, 34, 43, 57, 56, 78]

// const juft = arr.filter((val) => {
//     return val % 2 == 0
// })

// const toq = arr.filter((val) => {
//     return val % 2 !== 0
// })
// console.log(juft);
// console.log(toq);

// 8-masala // chala
// const arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5]
// const reduce = arr.reduce((acc, val) => {
//     return 
// }, 0)
// console.log(reduce);

// 9-masala
// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]

// const id = [...product].sort((a, b) => {
//     return a.id - b.id
// })
// const price = [...product].sort((a, b) => {
//     return a.price - b.price
// })
// const rating = [...product].sort((a, b) => {
//     return a.rating - b.rating
// })
// const discount = [...product].sort((a, b) => {
//     return a.discount - b.discount
// })
// console.log(id);
// console.log(price);
// console.log(rating);
// console.log(discount);

// 10-masala
// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]
// const rating = [...product].sort((a, b) => {
//     return a.rating - b.rating
// })
// console.log(rating[rating.length - 1]);

// 11-masala
// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]

// const narx = [...product].sort((a, b) => {
//     return a.discount - b.discount
// })
// console.log(narx[0]);

// 12-masala
// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]
// const reduce = product.reduce((acc, val) => {
//     return acc + val.price
// }, 0)
// console.log(reduce);

// 13-masala

// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]
// const name = product.map((val) => {
//     return val.name
// })
// console.log(name);

// 14-masala
// const product = [
//     { id: 1, name: "paypoq", price: 20, rating: 14, discount: 50 },
//     { id: 5, name: "jacket", price: 23, rating: 12, discount: 35 },
//     { id: 2, name: "kastyum", price: 34, rating: 18, discount: 45 },
//     { id: 3, name: "shim", price: 100, rating: 2, discount: 45 },
//     { id: 4, name: "paypoq", price: 150, rating: 5, discount: 45 }
// ]

// const find = product.find((val) => {
//     return val.id === 5
// })
// console.log(find.name);

// 15-masala
// let products = [
//     {
//         id: 6,
//         name: "Smarthpone",
//         price: 12000,
//         rating: 4.5,
//         discount: 20,
//     },
//     {
//         id: 2,
//         name: "Acer",
//         price: 10000,
//         rating: 4.3,
//         discount: 10,
//     },
//     {
//         id: 1,
//         name: "Mac book",
//         price: 17000,
//         rating: 4.7,
//         discount: 40,
//     },
//     {
//         id: 4,
//         name: "HP",
//         price: 21000,
//         rating: 4.1,
//         discount: 30,
//     },
//     {
//         id: 5,
//         name: "Dell",
//         price: 35000,
//         rating: 4.9,
//         discount: 30,
//     },
// ];

// products = products.filter((val) => {
//     return val.id !== 4
// })
// console.log(products);

// 16-masala
// const text = "Temur"
// const textArr = text.split("")
// const res = textArr.every((val) => {
//     return /[a-zA-Z]/.test(val)
// })
// console.log(res ? "yoq" : "bor");

// 17-masala
// function getTruthyFalsy(inp) {
//     const truthy = inp.filter((val) => {
//         return val
//     })
//     const falsy = inp.filter((val) => {
//         return !val
//     })
    
//     const obj = {
//         truthy: [...truthy],
//         false: [...falsy]
//     }
//     return obj
// }

// const res = getTruthyFalsy([false, 1, 10, "", null, "abdulaziz", 1.13, 0])
// console.log(res);

// 18-masala
// const text = "Men Abdulaziz Programmerman , salom dunyo"
// const textArr = text.split(" ")
// const res = textArr.map((val) => {
//     return val.length
// })

// console.log(res);

// 19-masala
const text = "Men Abdulaziz Programmerman"
const textArr = text.split("")
const res = textArr.some((val) => {
    return /\s/.test(val)
})
console.log(res);

