let count = 0;
let seconds = 5;
let progress = document.querySelector(".progress-bar");
let percenttext = document.querySelector("#percent")
 
 
 let intv = setInterval
         (function () {
         if (count <= 99) {
                  count++;
                  progress.style.width = `${count}%`;
                  percenttext.textContent =  `${count}%`;
         }
         else {
                  document.querySelector("h2").textContent = "Downloaded. ";
                  clearInterval(intv);
         }
},
         (seconds * 1000) / 100
);





















































// let count = 10;


// let interval = setInterval(function () {
//          if (count >= 0) {
//           console.log(count);
//        count--;
//          } else clearInterval(interval);
// }, 1000); 






































































//setinterval run code again again code
 
// setInterval(function () {
//           console.log("hey Rav  i")
//  }, 5000);

// setTimeout// set the time code how code runs//
// setTimeout(function () {
//          console.log("hey Rav  i")
//      }, 1000);

// claerinterval for clear the element//
/// let set = setTimeout(function () {
//          console.log("hey Rav  i")
// }, 5000);

// clearTimeout(set);

// Setinterval for clear //
// let set = setInterval(function () {
//          console.log("hey Rav  i")
// }, 1000);

// clearInterval(set);