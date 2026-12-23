
let album = document.getElementById("album");
let searchInput = document.getElementById("searchInput");
let pagination = document.getElementById("pagination");

let allPhotos = [];
let currentPage = 1;
let limit = 100;

async function fetchdata() {

    const res = await fetch("https://jsonplaceholder.typicode.com/photos");
    const data = await res.json();

    console.log(data);
    allPhotos = data;

    displayPhotos(allPhotos);
}


// Display Photos

function displayPhotos(data) {

    album.innerHTML = "";

    let start = (currentPage - 1) * limit;
    let end = start + limit;

    let showData = data.slice(start, end);

    showData.map((singlePost) => {
        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Id: ${singlePost.id}</h2>
            <h2>Title: ${singlePost.title}</h2>
            <img src="${singlePost.url}" alt="">
            <img src="${singlePost.thumbnailUrl}" alt="">
        `;

        album.append(div);

    });

    createPagination(data);

}


// Search

searchInput.addEventListener("input", () => {

    let searchValue = searchInput.value.toLowerCase();
    let filterData = allPhotos.filter((singlePost) => {
        return singlePost.title.toLowerCase().includes(searchValue);
    });

    currentPage = 1;

    displayPhotos(filterData);

});


// Pagination

function createPagination(data) {
    pagination.innerHTML = "";
    let totalPages = Math.ceil(data.length / limit);

    for (let i = 1; i <= totalPages; i++) {
        let btn = document.createElement("button");
        btn.innerText = i;

        if (currentPage === i) {
            btn.classList.add("active");
        }

        btn.addEventListener("click", () => {
            currentPage = i;
            displayPhotos(data);

        });

        pagination.append(btn);

    }

}

fetchdata();
