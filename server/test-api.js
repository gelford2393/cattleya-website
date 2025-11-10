// Simple test script to make GET requests to the API
// Run this with: node test-api.js

const http = require('http');

// Function to make a GET request
function makeGetRequest(path) {
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: path,
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      console.log(`\n=== GET ${path} ===`);
      console.log('Status Code:', res.statusCode);
      console.log('Response:', JSON.parse(data));
    });
  });

  req.on('error', (error) => {
    console.error(`Error making request to ${path}:`, error.message);
    console.log('Make sure the server is running with: npm run dev');
  });

  req.end();
}

// Test the API endpoints
console.log('Testing API endpoints...\n');

// Test 1: Root endpoint
makeGetRequest('/');

// Test 2: Get all users
setTimeout(() => {
  makeGetRequest('/api/users');
}, 500);

// Test 3: Get specific user (ID 1)
setTimeout(() => {
  makeGetRequest('/api/users/1');
}, 1000);
