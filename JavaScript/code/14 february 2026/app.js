// const resturant = ['biryani', 'korma', 'karahi']

// const userDemand = 'burger'

// const flag = false

// for(i = 0; i < resturant.length; i++) {
// 	if(userDemand == resturant[i]) {
//     flag = true
// 		console.log("jee haan aap ko khana mil jaeyga")
// 	}
// }

// if(flag === false) {
//   alert("Aap ki marzi ka khana available nahin hai")
// }



// for (i = 0; i < 10; i++) {
//   document.writeln('*')
//   for(j = 0; j < 5; j++) {
//     document.writeln('-')
//     for(k=0; k < 2; k++) {
//       document.writeln('-->>')
//     }
//   }
//   document.writeln('<br />')
// }


var resturantFood = ['biryani', 'korma', 'karahi', 'biryani', 'karahi']
var userDemand = 'karahi'

for(i = 0; i < resturantFood.length; i++) {
  if( i == 0 || i == 2) {
    continue
  }
  if(userDemand == resturantFood[i]) {
    console.log("Yes we have " + userDemand + " in our resturant at counter number " + i)
    break;
  }
}



// var resturantDrinks = ['Pakola', 'ColaNext', 'Mint Lemonade']

// for (i = 0; i < resturantFood.length; i++) {
//   for (j = 0; j < resturantDrinks.length; j++) {
//     // console.log(resturantFood[i])
//     // console.log(resturantDrinks[j])
//     console.log("Hum de rahey hain ap ko ... " + resturantFood[i] + " ek free drink k sath, jis ka naam hai " + resturantDrinks[j])
//   }
  
// }