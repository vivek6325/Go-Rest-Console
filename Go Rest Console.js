let consoleForm = document.getElementById("consoleForm");
let requestUrlEl = document.getElementById("requestUrl");
let requestUrlErrMsgEl = document.getElementById("requestUrlErrMsg");
let requestMethodEl = document.getElementById("requestMethod");
let requestBodyEl = document.getElementById("requestBody");
let responseStatusEl = document.getElementById("responseStatus");
let responseBodyEl = document.getElementById("responseBody");

consoleForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  let requestUrl = requestUrlEl.value.trim();
  let requestMethod = requestMethodEl.value;
  let requestBody = requestBodyEl.value;

  // Validation
  if (requestUrl === "") {
    requestUrlErrMsgEl.textContent = "Required*";
    return;
  } else {
    requestUrlErrMsgEl.textContent = "";
  }

  try {
    let options = {
      method: requestMethod,
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer 45766e932417d161b6b1b4b6232c0d934c13bd9b8cb1c7a608118be727dbf040",
      },
    };

    // Attach body only for POST and PUT
    if (requestMethod === "POST" || requestMethod === "PUT") {
      try {
        options.body = JSON.stringify(JSON.parse(requestBody));
      } catch (err) {
        responseStatusEl.value = "Invalid JSON";
        responseBodyEl.value = "Request body must be valid JSON.";
        return;
      }
    }

    let response = await fetch(requestUrl, options);

    responseStatusEl.value = response.status;
    let data = await response.json();
    responseBodyEl.value = JSON.stringify(data, null, 2);
  } catch (error) {
    responseStatusEl.value = "Error";
    responseBodyEl.value =
      "Request failed. Please check the URL, token, or run from a local server.\n\nDetails: " +
      error.message;
  }
});

// let consoleFormEl = document.getElementById("consoleForm");
// let requestUrlEl = document.getElementById("requestUrl");
// let requestUrlErrMsgEl = document.getElementById("requestUrlErrMsg");
// let requestMethodEl = document.getElementById("requestMethod");

// let requestBodyEl = document.getElementById("requestBody");

// let responseStatusEl = document.getElementById("responseStatus");
// let responseBodyEl = document.getElementById("responseBody");

// let formData = {
//     requestUrl: "https://gorest.co.in/public-api/users",
//     requestMethod: "POST",
//     requestBody: ""
// };

// requestUrlEl.addEventListener("change", function(event) {
//     formData.requestUrl = event.target.value;
// });

// requestMethodEl.addEventListener("change", function(event) {
//     formData.requestMethod = event.target.value;
// });

// requestBodyEl.addEventListener("change", function(event) {
//     formData.requestBody = event.target.value;
// });

// function validateRequestUrl(formData) {
//     let {
//         requestUrl
//     } = formData;
//     if (requestUrl === "") {
//         requestUrlErrMsgEl.textContent = "Required*";
//     } else {
//         requestUrlErrMsgEl.textContent = "";
//     }
// }

// function sendRequest(formData) {
//     let {
//         requestUrl,
//         requestMethod,
//         requestBody
//     } = formData;

//     let options = {
//         method: requestMethod,
//         headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//             Authorization: "Bearer b2d8461de1f1eac9ca5df728892265d23f55ebe156521d9ee866aa61132526e6"
//         },
//         body: requestBody
//     };

//     fetch(requestUrl, options)
//         .then(function(response) {
//             return response.json();
//         })
//         .then(function(jsonData) {
//             let responseStatus = jsonData.code;
//             let responseBody = JSON.stringify(jsonData);
//             responseStatusEl.value = responseStatus;
//             responseBodyEl.value = responseBody;
//         });
// }

// consoleFormEl.addEventListener("submit", function(event) {
//     event.preventDefault();
//     validateRequestUrl(formData);
//     sendRequest(formData);
// });


