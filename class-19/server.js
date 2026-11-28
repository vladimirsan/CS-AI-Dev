const express = require("express");

const server = express();
const PORT = 3100;


const database = [ {
    id: 1,
    name: "Kali",
    age: 2,
}, 
{
    id: 2,
    name: "Khal",
    likes: "Fish",
}];

server.get("/health", (request, response) => {
    response.json({status: 'ok'});
});


server.listen(PORT, () => {
    console.log("Server is Ready!");
});


const NOT_FOUND = -1;

server.get("/dogs", (request, response) => {
    response.json(database);
});

server.delete('/dogs/:id', (request, response) => {
    const idAsNumber = Number(request.params.id);

    const indexFound = database.findIndex((currentPet) => {
        if(currentPet.id === idAsNumber) {
            return true;
        }
        else{
            return false;
        }
    });    
    console.log(indexFound);

    if(indexFound === NOT_FOUND) { 
        response.status(404).json({error: 'pet not found'});
        return;
    }

    database.splice(indexFound, 1);
    response.status(204).send(); // NO CONTENT - HTTP CODE

    console.log(database);
});