import fetch from 'node-fetch';

async function getExample() {
    const response = await fetch('https://api.github.com/users/octocat');
    const data = await response.json();
    console.log(data);
}

async function postExample() {
    const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        body: JSON.stringify({ name: "Anish" }),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const data = await response.json();
    console.log(data);
}

await getExample();
await postExample();