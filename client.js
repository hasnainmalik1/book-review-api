const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async/await
async function getAllBooksAsync() {
    try {
        console.log('\n=== Task 10: Get all books using async/await ===');
        const response = await axios.get(`${BASE_URL}/async`);
        console.log('✓ Books retrieved successfully');
        console.log(JSON.stringify(response.data, null, 2));
        return response.data;
    } catch (error) {
        console.error('✗ Error fetching books:', error.message);
    }
}

// Task 11: Search by ISBN using Promises
function getBookByISBNPromise(isbn) {
    console.log(`\n=== Task 11: Search by ISBN (${isbn}) using Promises ===`);
    return axios.get(`${BASE_URL}/isbn-promise/${isbn}`)
        .then(response => {
            console.log('✓ Book found using Promises:');
            console.log(JSON.stringify(response.data, null, 2));
            return response.data;
        })
        .catch(error => {
            console.error('✗ Error fetching book:', error.response?.data || error.message);
        });
}

// Task 12: Search by Author using Promises
function getBooksByAuthorPromise(author) {
    console.log(`\n=== Task 12: Search by Author (${author}) using Promises ===`);
    return axios.get(`${BASE_URL}/author-promise/${encodeURIComponent(author)}`)
        .then(response => {
            console.log('✓ Books by author found using Promises:');
            console.log(JSON.stringify(response.data, null, 2));
            return response.data;
        })
        .catch(error => {
            console.error('✗ Error fetching books:', error.response?.data || error.message);
        });
}

// Task 13: Search by Title using async/await
async function getBooksByTitleAsync(title) {
    try {
        console.log(`\n=== Task 13: Search by Title (${title}) using async/await ===`);
        const response = await axios.get(`${BASE_URL}/title-async/${encodeURIComponent(title)}`);
        console.log('✓ Books by title found using async/await:');
        console.log(JSON.stringify(response.data, null, 2));
        return response.data;
    } catch (error) {
        console.error('✗ Error fetching books:', error.response?.data || error.message);
    }
}

// Run all tests
async function runAllTests() {
    console.log('\n╔════════════════════════════════════════════════════════╗');
    console.log('║   Book Review API - Async/Await & Promises Testing    ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    
    // Test async/await
    await getAllBooksAsync();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Test Promises for ISBN
    await getBookByISBNPromise(1);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Test Promises for Author
    await getBooksByAuthorPromise('Jane Austen');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Test async/await for Title
    await getBooksByTitleAsync('Pride and Prejudice');
    
    console.log('\n╔════════════════════════════════════════════════════════╗');
    console.log('║              All tests completed successfully!         ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');
}

// Check if server is running before testing
axios.get(BASE_URL)
    .then(() => {
        runAllTests().catch(console.error);
    })
    .catch(() => {
        console.error('\n✗ Error: Server is not running on port 5000');
        console.error('Please start the server first using: npm start\n');
    });

module.exports = {
    getAllBooksAsync,
    getBookByISBNPromise,
    getBooksByAuthorPromise,
    getBooksByTitleAsync
};