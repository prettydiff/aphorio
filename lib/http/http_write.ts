
import message_inspection from "../services/message_inspection.ts";
import vars from "../core/vars.ts";

const http_write = function http_write(socket:socket, payload:Buffer|string):void {
    socket.write(payload);
    if (vars.options.mode === "server") {
        message_inspection.send({
            count: 0,
            direction: "out",
            maximum_size: 0,
            message: payload.toString(),
            service: socket.common.server_hash,
            throttle_size: 0,
            throttle_time: 0,
            type: "web-server"
        });
    }
};

export default http_write;