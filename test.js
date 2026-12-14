
async function testAPI() {
    const url = 'http://localhost:3000/books';

    // POST
    let response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: 'Harry Potter',
            author: 'J.K. Rowling'
        })
    });
    console.log('POST:', await response.json());

    // GET
    response = await fetch(url);
    console.log('GET:', await response.json());

    // PUT
    response = await fetch(url + '/3', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: 'Harry Potter Updated',
            author: 'J.K. Rowling'
        })
    });
    console.log('PUT:', await response.json());

    // DELETE
    response = await fetch(url + '/3', {
        method: 'DELETE'
    });
    console.log('DELETE:', await response.json());
}

testAPI().catch(console.error);
