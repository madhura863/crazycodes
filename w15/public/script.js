fetch("/products")
.then(response => response.json())
.then(data => {
    const table = document.getElementById("userTable");

    data.forEach(product => {
        table.innerHTML += `
            <tr>
                <td>${product.name}</td>
                <td>₹${product.price}</td>
                <td><img src="${product.image}" alt="${product.name}" width="100"></td>
            </tr>
        `;
    });
});

