# 🚀 Go Rest Console

A simple REST API console built with **HTML, CSS, Bootstrap, and JavaScript** to practice making HTTP requests (POST & PUT) using the [GoRest API](https://gorest.co.in/).  

---

## 📖 Features
- Input field for **Request URL**  
- Dropdown for selecting **Request Method** (POST / PUT)  
- Textarea for entering **Request Body** in JSON format  
- Displays **Response Status Code**  
- Displays **Response Body** (formatted JSON)  
- Basic validation:  
  - Shows *Required* message if Request URL is empty  

---

## 🛠️ Tech Stack
- **HTML**  
- **CSS / Bootstrap**  
- **JavaScript (Fetch API)**  

---

## 📝 Sample Request Body
Use the following JSON object in the **Request Body** textarea when testing the console:

```json
{
  "id": 101,
  "name": "Vivek Aripalli",
  "email": "vivek101@example.com",
  "gender": "male",
  "status": "active"
}
⚡ Notes:

Always keep double quotes around keys and string values.

Use POST for creating a new user, and PUT for updating an existing user.
