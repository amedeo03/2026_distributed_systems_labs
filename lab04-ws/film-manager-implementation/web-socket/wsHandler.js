export function wsHandler(ws, req) {
    console.log(`WebSocket client connected from ${req.socket.remoteAddress}`);

    ws.on('message', (data) => {
        let message;
        try {
        message = JSON.parse(data.toString());
        } catch {
        ws.send(JSON.stringify({ type: 'error', message: 'Invalid JSON' }));
        return;
        }

        switch (message.typeMessage) {
            default:
                ws.send(JSON.stringify({ type: 'error', message: `Unknown message type: ${message.type}` }));
            }
    });

    ws.on('close', (code) => {
        console.log(`WebSocket client disconnected (${code})`);
    });

    ws.on('error', console.error);
}
