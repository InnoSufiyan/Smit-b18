console.log("===>> javascript is running")

var resturant = ['chicken biryani', 'mutton biryani', 'daal chawal', 'chicken korma', 'karahi', 'ghulab jaman', 'jalebi']

resturant.push('Water Bottle')

resturant.splice(5, 0, 'roti')

console.log(resturant, "==>> resturant")

var officeMenu = resturant.slice(0, 3)

console.log(officeMenu, "==>> officeMenu")

var experimentedOfficeMenu = resturant.slice(3, 6)

console.log(experimentedOfficeMenu, "==>> experimentedOfficeMenu")
