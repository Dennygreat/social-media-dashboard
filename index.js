document.addEventListener('DOMContentLoaded', () => {
    // Referencing
    fetchAPI();
  


})


function action(){
  const white = document.querySelector('.white');
  const toggleIcon = document.querySelector('.toggle-icon');
  const firstContent = document.getElementsByClassName('insider');
  const secondContent = document.getElementsByClassName('box-cover');
  const body =document.querySelector('body');
 
 

  console.log(secondContent[0]);
  console.log(firstContent[0]);




  white.addEventListener('click',()=>{
  // // white.style.justifyContent='flex-start';
  // body.style.backgroundColor=' hsl(230, 17%, 14%)';
  // body.style.color='white'

    const aboutContent = firstContent;
    Array.from(aboutContent).forEach((garage) => {
      garage.classList.toggle('dark-first');



  });

  const aboutContent2 = secondContent;
    Array.from(aboutContent2).forEach((garage) => {
      garage.classList.toggle('dark-second')  
  });
  
  
 
  white.classList.toggle('switch-icon');
  body.classList.toggle('dark-body-mode');
  
  


});
  
  



}
 action
 ();



const fetchAPI = async () => {
    const url = './data.json';
     const url2 = './data2.json';
    try {
        const api = await fetch(url);
        const responses = await api.json();
        console.log(responses)
        updateDOM(responses)

        // second api
         const api2 = await fetch(url2);
        const response = await api2.json();
        console.log(response)
        updateDOM2(response)

    } catch (error) {
        console.log('Network Error: ' + error);
    }
}

const updateDOM = (data) => {
    const boxOne = document.querySelector('.box-one');

     let HTMLCONTENT = '';
     data.map((eachBox) =>{
        let box = `
          <article class="insider">
        <figure class="inside-image">
          <div>
          <img src="${eachBox.logo}">
          </div>
          <figcaption>${eachBox.name}</figcaption>
        </figure>
        <div class="insider-texts">
          <h1>${eachBox.description}</h1>
          <p> Followers</p>
        </div>
        <div class="up-image">
        <figure>
          <img src="${eachBox.image}">
        </figure>
        <p class=development>${eachBox.years}</p>
        </div>
      </article>
      `;

       HTMLCONTENT += box;

     } ) 
     boxOne.innerHTML = HTMLCONTENT


  function renew3 (){
  let brock = document.getElementsByClassName('development');
  brock[3].style.color = ' hsl(348, 97%, 39%)';
  console.log(brock[3])
}
renew3();

}

const updateDOM2 = (data2) => {
    const boxTwo = document.querySelector('.Above-all');

     let HTMLCONTENT2 = '';
     data2.map((eachBox2) =>{
        let box2 = `
         <article class="box-cover">
          <div class="format">
            <p>${eachBox2.name}</p>
            <figure>
              <img src="${eachBox2.logo}">
            </figure>
          </div>

          <div class="format-two">
            <p>${eachBox2.description}</p>
            <figure>
              <div>
              <img src="${eachBox2.up}">
              </div>
              <figcaption class="streak">${eachBox2.figcaption}</figcaption>
            </figure>
       </article>
       `;

       HTMLCONTENT2 += box2;

     } ) 
     boxTwo.innerHTML = HTMLCONTENT2



 function name (){
  let brown = document.getElementsByClassName('insider');
  brown[2].style.borderTop = '2px solid red';
  brown[3].style.borderTop = '2px solid  hsla(348, 88%, 51%, 1.00)';
  console.log(brown[2]);
  console.log(brown[3])

}
name();

function renew (){
  let brock = document.getElementsByClassName('streak');
  brock[1].style.color = ' hsl(348, 97%, 39%)';
  brock[6].style.color = ' hsl(348, 97%, 39%)';
  brock[7].style.color = ' hsl(348, 97%, 39%)';
}
renew();

}



