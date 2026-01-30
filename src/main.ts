import './style.css'
import { connectToServer } from './socket-client';

// En tu main.ts o donde inyectas el HTML
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Web Socket</h1>
    <span id="server-status">Offline</span>
    <ul id="clients-ul"></ul>

    <form id="message-form">
       <input type="text" id="message-input" placeholder="Message..." autocomplete="off"/><br><br>
       <button type="submit">Send</button>
    </form>

    <div id="messages-div">
       <h3>Messages</h3>
       <ul id="messages-ul"></ul>
    </div>
  </div>
`;

// Ahora que el HTML ya existe, conectamos
connectToServer();
//setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)

connectToServer();