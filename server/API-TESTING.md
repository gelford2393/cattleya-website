# API Testing Examples

## Using PowerShell (Invoke-WebRequest)

```powershell
# Test the root endpoint
Invoke-WebRequest -Uri http://localhost:5000/ -Method GET | Select-Object -Expand Content

# Get all users
Invoke-WebRequest -Uri http://localhost:5000/api/users -Method GET | Select-Object -Expand Content

# Get specific user by ID
Invoke-WebRequest -Uri http://localhost:5000/api/users/1 -Method GET | Select-Object -Expand Content
```

## Using PowerShell (Invoke-RestMethod - simpler output)

```powershell
# Test the root endpoint
Invoke-RestMethod -Uri http://localhost:5000/ -Method GET

# Get all users
Invoke-RestMethod -Uri http://localhost:5000/api/users -Method GET

# Get specific user by ID
Invoke-RestMethod -Uri http://localhost:5000/api/users/1 -Method GET
```

## Using curl (if installed)

```bash
# Test the root endpoint
curl http://localhost:5000/

# Get all users
curl http://localhost:5000/api/users

# Get specific user by ID
curl http://localhost:5000/api/users/1

# Pretty print JSON
curl http://localhost:5000/api/users | ConvertFrom-Json | ConvertTo-Json
```

## Using Node.js test script

```bash
# Run the included test script
node test-api.js
```

## Using your browser

Simply open these URLs in your browser:
- http://localhost:5000/
- http://localhost:5000/api/users
- http://localhost:5000/api/users/1

## Using fetch in JavaScript (for frontend)

```javascript
// Get all users
fetch('http://localhost:5000/api/users')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// Get specific user
fetch('http://localhost:5000/api/users/1')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// Using async/await
async function getUsers() {
  try {
    const response = await fetch('http://localhost:5000/api/users');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## Before Testing

Make sure the server is running:
```bash
npm run dev
```
