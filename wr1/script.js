const product =[
    {
    img: "earphone.png",
    name: "Wireless Headphones",
    price: "₹7,999",
    desc: "Noise-cancelling over-ear.",
  },
  {
    img: "watch.png",
    name: "Smartwatch",
    price: "₹12,999",
    desc: "Fitness tracking watch.",
  },
  {
    img: "earphone.png",
    name: "Gaming Mouse",
    price: "₹2,499",
    desc: "Ergonomic mouse.",
  },
  {
    img: "watch.png",
    name: "Laptop Stand",
    price: "₹1,999",
    desc: "Adjustable aluminum.",
  },
  {
    img: "earphone.png",
    name: "Mechanical Keyboard",
    price: "₹4,500",
    desc: "RGB Backlit.",
  },
  {
    img: "watch.png",
    name: "Webcam",
    price: "₹3,000",
    desc: "1080p Streaming.",
  },
];

const rowperpage=2;
const currpage=1;

function displaytable(page)
{
    const tableBody=document.getElementById("tablebody");
    tableBody.innerHTML="";

    const start=(page-1)*rowsPerPage;
    const end =start+rowsPerPage;
    const pi=product.slice(start,end);

    pi.forEach((item) => {
        let row =`<tr>
            <td><img src="${item.img} "></td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.desc}</td>
        </tr>`;
        tableBody.innerHTML+= row;
    });
}

displaytable(currentpage);