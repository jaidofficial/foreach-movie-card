const cl = console.log;

const cardArray = [
    {
        title: "Avengers: Endgame",
        content: "After Thanos destroys half of all life, the surviving Avengers come together once more, travel through time, and make huge sacrifices to undo the damage and restore the universe."
    },
    {
        title: "Inception",
        content: "A skilled thief who steals secrets by entering people's dreams is given one final job: planting an idea inside a target's mind, while his own past keeps haunting him."
    },
    {
        title: "The Dark Knight",
        content: "Batman, Lieutenant Gordon and Harvey Dent try to stop the Joker, a clever criminal who spreads chaos across Gotham City and forces the hero to question everything he believes."
    },
    {
        title: "Interstellar",
        content: "As Earth slowly becomes unable to grow food, a former pilot leads a team of explorers through a wormhole to search distant galaxies for a new home for humanity."
    },
    {
        title: "Jawan",
        content: "A mysterious man, along with a team of brave women, fights against a corrupt system, takes on powerful villains, and tries to bring justice and hope to ordinary people."
    }
];








const cardInfo =document.getElementById('cardInfo');
cl(cardInfo, typeof cardInfo);

let result = ``;


cardArray.forEach((params) => {
    result += `<div class="col-6 offset-3 mb-4">
                    <div class="card">
                         <div class="card-header">
                             <h2>${params.title}</h2>
                             </div>
                            <div class="card-body">
                             <p>${params.content}</p>
                             </div>
                            <div class="card-footer">
                          <button class="btn btn-sm btn-outline-info">Edit</button>
                        <button class="btn btn-sm btn-outline-danger">Remove</button>
                     </div>
                 </div>
                 </div>`
})

cl(result);
cardInfo.innerHTML = result;