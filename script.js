const cards= [
  {
    url: "https://picsum.photos/id/237/400/300",
    title: "Cute Puppy",
    description: "A close-up of an adorable puppy with soft fur and curious eyes.",
  },
  {
    url: "https://picsum.photos/id/238/400/300",
    title: "Mountain Lake",
    description: "A serene mountain lake reflecting the clear blue sky and surrounding peaks.",
  },
  {
    url: "https://picsum.photos/id/239/400/300",
    title: "City Skyline",
    description: "A vibrant city skyline at dusk, with lights twinkling against the fading sunlight.",
  },
  {
    url: "https://picsum.photos/id/240/400/300",
    title: "Forest Path",
    description: "A peaceful path winding through a lush green forest, dappled with sunlight.",
  },
];

var container=document.querySelector('#container')
var btn=document.querySelector('#btn')

btn.addEventListener('click',()=>{
    container.innerHTML="";

    cards.forEach((items,idx)=>{
        var cardEle=document.createElement('div')
        cardEle.classList.add('card')

        var imgEle=document.createElement('img')
        imgEle.src=items.url


        var h2=document.createElement('h2')
        h2.textContent=items.title


        var p=document.createElement('p')
        p.textContent=items.description


        cardEle.appendChild(imgEle)
        cardEle.appendChild(h2)
        cardEle.appendChild(p)

        container.appendChild(cardEle)


      })

})