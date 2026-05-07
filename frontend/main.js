let postForm = document.getElementById('postForm');
let postsDiv = document.getElementById('posts');


postForm.addEventListener('submit',async function (e) {
    e.preventDefault();
    let data = {
        title:e.target[0].value,
        poster:e.target[1].value
    }
    console.log(data)
    let res = await fetch("http://127.0.0.1:8000/api/post/create",{
        method:"POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify(data)
    })
    let result = await res.json();
    console.log(result);
    getData();
});


async function displayData(data) 
{
    postsDiv.innerHTML = "";
    for(let i of data)
    {
        postsDiv.innerHTML+= `
        <div class="postCard">
            <img src="${i.poster}" alt="">
            <h2>${i.title}</h2>
            <button>Edit</button>
            <button>Delete</button>
        </div>
        `

    }
    
}

async function getData()
{

    let res = await fetch("http://127.0.0.1:8000/api/post/getAll");
    let data = await res.json();
    console.log(data);
    displayData(data);
}




getData()