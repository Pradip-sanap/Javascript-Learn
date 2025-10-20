
// fetch('https://jsonplaceholder.typicode.com/posts')
//     .then(response => {
//         console.log(response)
//         if (!response.ok) {  // Check if the response is successful
//             throw new Error('Network response was not ok');
//         }
//         // return response.json();  // Parse the JSON from the response
//     })
//     //   .then(data => console.log(data))  // Log the data
//     .catch(error => console.error('Fetch error:', error));  // Handle errors



function level1() {
    level2();
}
function level2() {
    throw new Error("Boom!");
}

try {
    level1();
} catch (e) {
    console.log("Caught:", e.message); // Boom!
}
