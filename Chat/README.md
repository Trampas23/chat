# Chat NGN con React + JavaScript

Proyecto educativo para explicar el funcionamiento de las Redes de Nueva Generación (NGN) mediante un sistema de chat en tiempo real entre dos equipos de cómputo conectados a la misma red local.

## Tecnologías utilizadas

- React + Vite
- JavaScript
- Node.js
- Express
- Socket.IO
- CSS

## Estructura del proyecto

```text
chat-ngn-react/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── Chat.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── src/
    │   └── server.js
    └── package.json
```

## Instalación

Abre dos terminales en VS Code.

### Terminal 1: servidor

```bash
cd server
npm install
npm run dev
```

El servidor se ejecutará en:

```text
http://localhost:4000
```

### Terminal 2: cliente React

```bash
cd client
npm install
npm run dev
```

El cliente se ejecutará en:

```text
http://localhost:5173
```

## Comunicación entre dos computadoras

1. Conecta las dos computadoras a la misma red WiFi.
2. En la computadora que ejecuta el servidor, identifica la IP local:
   - En Windows:
     ```bash
     ipconfig
     ```
   - Busca la dirección IPv4, por ejemplo:
     ```text
     192.168.1.25
     ```
3. En la segunda computadora, abre el navegador y entra a:
   ```text
   http://192.168.1.25:5173
   ```
4. Si el cliente no se conecta, revisa el archivo:
   ```text
   client/src/components/Chat.jsx
   ```
   y cambia:
   ```js
   const socket = io("http://localhost:4000");
   ```
   por:
   ```js
   const socket = io("http://192.168.1.25:4000");
   ```

## Relación con Redes de Nueva Generación

Este proyecto permite explicar:

- Comunicación cliente-servidor.
- Transmisión de mensajes en tiempo real.
- Uso de sockets como canal persistente.
- Intercambio de datos entre nodos conectados a una red.
- Baja latencia en servicios interactivos.
- Simulación básica de servicios usados en redes NGN, 5G, IoT y aplicaciones colaborativas.

## Actividad sugerida

Cada equipo debe abrir el sistema desde una computadora diferente. Un equipo enviará mensajes como “cliente emisor” y otro como “cliente receptor”. Posteriormente, deberán explicar qué ocurre cuando:

- Se conecta un usuario.
- Se envía un mensaje.
- El servidor recibe el mensaje.
- El servidor retransmite el mensaje.
- Otro cliente recibe la información.
