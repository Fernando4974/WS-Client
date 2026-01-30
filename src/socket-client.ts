import { Manager, Socket} from "socket.io-client";
let manager: Manager;
export const connectToServer = ()=> {
    if (manager) return  manager;
    manager = new Manager('http://localhost:3001/socket.io/socket.io.js');
    const socket = manager.socket('/');
    addListeners(socket)
    return manager;
    

}

const addListeners = (socket: Socket) => {
    // 1. Seleccionamos los elementos UNA SOLA VEZ al inicio
    const serverStatusLabel = document.querySelector('#server-status')!;
    const clientsUl = document.querySelector('#clients-ul')!;
    const messageForm = document.querySelector<HTMLFormElement>('#message-form')!;
    const messageInput = document.querySelector<HTMLInputElement>('#message-input')!;
    const messagesUl = document.querySelector<HTMLUListElement>('#messages-ul')!;

    // Eventos de Conexión
    socket.on('connect', () => {
        serverStatusLabel.innerHTML = 'Online';
        serverStatusLabel.classList.replace('offline', 'online'); // Tip: para estilos
    });

    socket.on('disconnect', () => {
        serverStatusLabel.innerHTML = 'Offline';
        serverStatusLabel.classList.replace('online', 'offline');
    });

    // Actualización de lista de clientes
    socket.on('clients-updated', (clients: string[]) => {
        const clientsHtml = clients.map(clientId => `<li>${clientId}</li>`).join('');
        clientsUl.innerHTML = clientsHtml;
    });

    // Envío de mensajes
    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const messageValue = messageInput.value.trim();
        if (messageValue.length <= 0) return;

        socket.emit('message-from-client', { 
            id: socket.id, 
            message: messageValue 
        });

        messageForm.reset();
        messageInput.focus();
    });
    socket.off('message-from-server');
    // Recepción de mensajes (Pintar en pantalla)
    socket.on('message-from-server', (payload: { id: string, message: string }) => {
        const newMessage = `
            <li>
                <strong>${payload.id}:</strong> 
                <span>${payload.message}</span>
            </li>
        `;
        messagesUl.innerHTML += newMessage;
        
        // Auto-scroll al recibir mensaje
        //messagesUl.scrollTop = messagesUl.scrollHeight;
    });
}