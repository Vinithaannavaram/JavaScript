// Fetch data from the API
fetch("https://dummy.restapiexample.com/api/v1/employees")
  .then(response => {
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.status);
    }
    return response.json(); // Parse response to JSON
  })
  .then(data => {
    console.log("Retrieved Data:", data); // Display retrieved data
  })
  .catch(error => {
    console.error("Fetch error:", error); // Handle errors
  });