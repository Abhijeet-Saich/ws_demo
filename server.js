const Websocket = require('ws');

const PORT=8000;
//creating a websocket server class
const wss = new Websocket.Server({ port:PORT });
console.log(`Websocket socket running on server : ${PORT}`);

// storing all the connections
const sockets = [];
//storing messages sent by clients
const mem_cache = [];

// when server receives a connection request
wss.on('connection', (ws) =>{

    console.log("New client connected!");
    // add the new connection to sockets list
    sockets.push(ws);

    ws.send("welcome to abhijeet's websocket!");

    // when a client sends a message
    ws.on('message',(message)=>{
        //store the message in memory
        mem_cache.push(message);

        console.log(`New message arrived`);
        let msg = `New message : ${message} `
        //broadcast the message to all the active connections
        sendAll(sockets, msg);
    })

    // when a client closes a connection
    ws.on('close',()=>{
        console.log("Client Disconnected!!")
    })

})


// a helper function to send message to all the connected clients
function sendAll(sockets, msg){
    sockets.forEach(ws => {
        ws.send(msg)
    });
}







// CODE FOR REGESTERING CLIENT IN BROWSER CONSOLE

// const ws = new WebSocket("ws://localhost:8000");

// ws.onopen = () => {
//   console.log("Connected to server");
// };

// ws.onmessage = (event) => {
//   console.log(event.data);
// };

// ws.onclose = () => {
//   console.log("Disconnected");
// };
