
import message_inspection from "../services/message_inspection.ts";
import vars from "../core/vars.ts";

const send = function transmit_send(body:Buffer|socket_data|string, socket:websocket_client, opcode:0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15):void {
    if (socket === undefined || socket === null || socket.writable === false) {
        return;
    }
    const writeFrame = function transmit_send_writeFrame():void {
            const writeCallback = function transmit_send_writeFrame_writeCallback():void {
                socket.queue_size = socket.queue_size - (socket.queue[socket.queue_index][0].byteLength + socket.queue[socket.queue_index][1].byteLength);
                socket.queue[socket.queue_index] = null;
                socket.queue_index = socket.queue_index + 1;
                if (socket.queue_index > 10000) {
                    socket.queue.splice(0, socket.queue_index);
                    socket.queue_index = 0;
                }
                if (socket.queue.length > socket.queue_index) {
                    transmit_send_writeFrame();
                } else {
                    socket.queue = [];
                    socket.queue_index = 0;
                    socket.status = "open";
                    if (socket.queue_callback !== null && socket.queue_callback !== undefined) {
                        socket.queue_callback();
                    }
                }
            };
            
            // prevent large jobs from crashing the application
            if (socket.queue_size > vars.environment.writable || dataPackage.byteLength > vars.environment.writable) {
                if (vars.options.mode === "test-performance") {
                    socket.userAgent = `Data queued for transfer (${socket.queue_size.commas()} bytes) exceeds the maximum authorized memory space: ${vars.environment.writable.commas()} bytes.`;
                }
                socket.destroy();
                return;
            }
            if (socket.writable === false) {
                return;
            }
            if (socket.status === "open") {
                socket.status = "pending";
            }
            if (socket.write(Buffer.concat(socket.queue[socket.queue_index])) === true) {
                if (socket.queue_index % 100 === 0) {
                    process.nextTick(writeCallback);
                } else {
                    writeCallback()
                }
            } else {
                socket.once("drain", writeCallback);
            }
        },
        socketData:socket_data = body as socket_data,
        isBuffer:boolean = (opcode === 2),
        stringBody:string = (isBuffer === true)
            ? null
            : (opcode === 3)
                ? JSON.stringify(socketData)
                : body.toString();
    let dataPackage:Buffer = (isBuffer === true)
        ? body as Buffer
        : Buffer.from(stringBody);
    if (typeof socket.segmentation !== "number") {
        socket.segmentation = 16382;
    }
    if (vars.options.mode === "server" && (opcode !== 3 || (opcode === 3 && socketData.service !== "services_message_inspection"))) {
        message_inspection.send({
            count: 0,
            direction: "out",
            maximum_size: 0,
            message: (opcode === 1)
                ? body as string
                : (Buffer.isBuffer(body) === true)
                    ? body.toString()
                    : JSON.stringify(body),
            service: socket.server_hash,
            throttle_size: 0,
            throttle_time: 0,
            type: "web-server"
        });
    }
    // OPCODES
    // ## Messages
    // 0 - continuation - fragments of a message payload following an initial fragment
    // 1 - text string
    // 2 - binary message
    // 3 - socketData, the internal message object format, but normally reserved for future use
    // 4-7 - officially (reserved for future use)
    //
    // ## Control Frames
    // 8 - close, the remote is destroying the socket
    // 9 - ping, a connectivity health check
    // a - pong, a response to a ping
    // b-f - reserved for future use
    //
    // ## Notes
    // * Message frame fragments must be transmitted in order and not interleaved with other messages.
    // * Message types may be supplied as buffer or socketData types, but will always be transmitted as buffers.
    // * Control frames are always granted priority and may occur between fragments of a single message.
    // * Control frames will always be supplied as buffer data types.
    //
    // ## Masking
    // * All traffic coming from the browser will be websocket masked.
    // * I have not tested if the browsers will process masked data as they shouldn't according to RFC 6455.
    // * This application supports both masked and unmasked transmission so long as the mask bit is set and a 32bit mask key is supplied.
    // * Mask bit is set as payload length (up to 127) + 128 assigned to frame header second byte.
    // * Mask key is first 4 bytes following payload length bytes (if any).
    if (opcode === 1 || opcode === 2 || opcode === 3 || opcode === 4 || opcode === 5 || opcode === 6 || opcode === 7) {
        const op:1|2 = (isBuffer === true)
                ? 2
                : 1;
        let first:boolean = true,
            finish:boolean = false,
            frameBody:Buffer = null,
            frameHeader:Buffer = null,
            size:number = 0;
        do {
            if (socket.segmentation < 1 || dataPackage.byteLength < socket.segmentation + 1) {
                finish = true;
                frameBody = dataPackage;
            } else {
                frameBody = dataPackage.subarray(0, socket.segmentation);
                dataPackage = dataPackage.subarray(socket.segmentation);
            }
            size = frameBody.byteLength;
            frameHeader = (size < 126)
                ? Buffer.alloc(2)
                : (size < 65536)
                    ? Buffer.alloc(4)
                    : Buffer.alloc(10);
            frameHeader[0] = (finish === true ? 128 : 0) + (first === true ? op : 0);
            frameHeader[1] = (size < 126)
                ? size
                : (size < 65536)
                    ? 126
                    : 127;
            if (size > 125) {
                if (size < 65536) {
                    frameHeader.writeUInt16BE(size, 2);
                } else {
                    frameHeader.writeUIntBE(size, 4, 6);
                }
            }
            first = false;
            socket.queue_size = socket.queue_size + frameHeader.byteLength + frameBody.byteLength;
            socket.queue.push([frameHeader, frameBody]);
        } while (finish === false);
        if (socket.status === "open") {
            writeFrame();
        }
    } else if (opcode === 8 || opcode === 9 || opcode === 10 || opcode === 11 || opcode === 12 || opcode === 13 || opcode === 14 || opcode === 15) {
        const frameHeader:Buffer = Buffer.alloc(2),
            frameBody:Buffer = Buffer.from(body as Buffer).subarray(0, 125);
        frameHeader[0] = 128 + opcode;
        frameHeader[1] = frameBody.byteLength;
        if (opcode === 8) {
            socket.queue = [[frameHeader, frameBody]];
            socket.queue_index = 0;
            socket.status = "closed";
            writeFrame();
        } else {
            socket.queue.splice((socket.status === "open")
                ? socket.queue_index
                : socket.queue_index + 1, 0, [frameHeader, frameBody]);
            if (socket.status === "open") {
                writeFrame();
            }
        }
    }
};

export default send;