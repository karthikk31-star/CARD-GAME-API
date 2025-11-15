// fetch() → starts a background task to get data (like sending a delivery guy).

// .then() → tells the code what to do when the data comes back.

// While waiting, your code continues running — it doesn’t pause.

// const res = fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
//   .then((res) => {
//     console.log(res);
//     return res.json();
//   })
//   .then((data) => {
//     console.log(data);
//     document.querySelector("body").innerHTML += `
//     <p>${data.success}</p>
//     <p>${data.deck_id}</p>
//     <p>${data.remaining}</p>
//     `;
//   });

// first then is the promise number 1 => the job of this guy is to simply get the response and take json object and convert it in to normal object

console.log("hiii");
const res = fetch("https://api.thecatapi.com/v1/images/search")
  .then((res) => {
    if (!res.ok) {
      console.log(res);
      throw new Error("Hey the room or path is wrong check the route");
    } else {
      return res.json();
    }
  })
  .then((data) => {
    console.log(data);
    document.querySelector("body").innerHTML = `<img src="${data[0].url}"/>`;
  })
  .catch((error) => {
    console.log(error);
    document.querySelector("body").innerHTML = `<h1>${error} </h1>`;
  });

console.log("hiii");
console.log("hiii");
console.log("hiii");
console.log("hiii");
// const response = fetch("https://auth-mongodb-blond.vercel.app/api/users/")
//   .then((response) => {
//     console.log(response);
//     return response.json();
//   })
//   .then((data) => {
//     console.log(data[0].username);
//     // document.querySelector("body").innerHTML = `<img src="${data[0].url}"/>`;
//   });
