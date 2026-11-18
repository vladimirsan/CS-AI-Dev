const express = require("express");

const server = express();
const PORT = 3100;


const database = [ {
    id: 1,
    name: "Kali",
}, 
{
    id: 2,
    name: "Khal"
}];

server.get("/health", (request, response) => {
    response.json({status: 'ok'});
});


server.listen(PORT, () => {
    console.log("Server is Ready!");
});


server.delete('/dogs/:id', (request, response) => {
    const idAsNumber = Number(request.params.id);

    const petTheUserWants = database.find((currentPet) => {
        if(currentPet.id === idAsNumber) {
            return true;
        }
        else{
            return false;
        }
    });    

    if(!petTheUserWants) { // if petTheUserWants IS NOT defined
        response.status(404).json({error: 'pet not found'});
    }

});