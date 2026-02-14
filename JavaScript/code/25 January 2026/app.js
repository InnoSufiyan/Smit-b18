// console.log("===>>>> javascript is running")


// var lunchKarogey = prompt("Yar dost, lunch ka time hai, ammi pouch rahi hain, lunch karogey ???")

// if (lunchKarogey == "haan") {
//   console.log("====>>> haan kaha dost ney")

//   var kyaKhaogey = prompt("Chal best hai, mujhey bhi bhook lag rahi, khaney main.. biryani hai, korma hai, aur bhindhi hai, ya baahir jaa k kuch khana hai??", "biryani")

//   if (kyaKhaogey == "biryani") {
//     alert("Ammi, Biryani khila deyn")
//   } else if (kyaKhaogey == "korma") {
//     alert("Ammi, korma khila deyn")
//   } else if(kyaKhaogey == "bhindhi") {
//     alert("Ammi, bhindi khila deyn")
//   } else {
//     alert("Ammi, " + kyaKhaogey)
//   }

// } else {
//   alert("Nahin ammi, dost lunch se mana kar raha hai")
// }



// var age = +prompt("Dost, what is your age??")

// console.log(age, "=====>>> age")
// console.log(typeof age, "=====>>> typeof age")

// var isBlind = prompt("kya aap blind ho ??")

// if (age >= 18 && isBlind == "No") {
//   alert("License is Allowed to drive")
// } else {
//   alert("Sorry you are not allowed to drive")
// }


var cssAssignmentsAllDone = prompt("Are your all CSS Assignments are done ??")

var yourAttendance = prompt("Is your attendace all present ??")

var yourHackathonIsPassed = prompt("Is your hackathon result is passed ???")

if ((cssAssignmentsAllDone == "Yes" && yourAttendance == "Yes") || yourHackathonIsPassed == "Yes") {
  alert("Yes you are allowed for JavaScript Module")
} else {
  alert("Sorry you need to repeat from HTML again ..!!! ")
}