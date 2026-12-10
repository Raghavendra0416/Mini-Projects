// Validation of id,name,price... other are not yet added
// and also validation fails we need to throw safe error.

const url = "/src/data/fallback-products.json"
// const url = new URL("../data/fallback-products.json", import.meta.url);


function fetchProducts() {
    return fetch(url).then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json()
    })
    // .then((data) => {
    //     return data;
    // }).catch((err) => {
    //     console.log('Error fetching JSON:', err);
    // });
}

async function limitFetchedData(currentPage) {
    const limit = 10;
    const end = currentPage * 10;
    const start = end - limit;

    const products = await fetchProducts();

    //  Calculating no.of pages
    const pages = Math.ceil(products.length / 10);
    // console.log(pages);

    // limit products based on selected page
    const displayedProducts = products.slice(start, end);
    return { displayedProducts, pages };

}

export { limitFetchedData };

//Why are we using relative path from index.html or new URL("path",import.meta.url) ?
//Because the script will be loded in html and if we are to give path from the js file
//we are writing then browser/node will not be able to get the data.