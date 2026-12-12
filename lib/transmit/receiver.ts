
import message_inspection from "../services/message_inspection.ts";
import node from "../core/node.ts";
import send from "./send.ts";
import vars from "../core/vars.ts";

const receiver = function transmit_receiver(this:socket, buf:Buffer):void {
    //    RFC 6455, 5.2.  Base Framing Protocol
    //     0                   1                   2                   3
    //     0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
    //    +-+-+-+-+-------+-+-------------+-------------------------------+
    //    |F|R|R|R| opcode|M| Payload len |    Extended payload length    |
    //    |I|S|S|S|  (4)  |A|     (7)     |             (16/64)           |
    //    |N|V|V|V|       |S|             |   (if payload len==126/127)   |
    //    | |1|2|3|       |K|             |                               |
    //    +-+-+-+-+-------+-+-------------+ - - - - - - - - - - - - - - - +
    //    |     Extended payload length continued, if payload len == 127  |
    //    + - - - - - - - - - - - - - - - +-------------------------------+
    //    |                               |Masking-key, if MASK set to 1  |
    //    +-------------------------------+-------------------------------+
    //    | Masking-key (continued)       |          Payload Data         |
    //    +-------------------------------- - - - - - - - - - - - - - - - +
    //    :                     Payload Data continued ...                :
    //    + - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - +
    //    |                     Payload Data continued ...                |
    //    +---------------------------------------------------------------+

    const socket:socket = this as socket,
        maximum = function transmit_receiver_maximum(size:number):boolean {
            if (max_fired === true) {
                return true;
            }
            if (size > vars.environment.writable) {
                send("max size exceeded.", socket, 8);
                socket.end();
                setTimeout(function transmit_receiver_frameReader_delay():void {
                    socket.destroy();
                }, 50);
                max_fired = true;
                return true;
            }
            return false;
        },
        frame_reader = function transmit_receiver_frameReader(input:Buffer):websocket_frame {
            const bits0:string = input[0].toString(2).padStart(8, "0"), // bit string - convert byte number (0 - 255) to 8 bits
                mask:boolean = input[1] > 127,
                len:number = (mask === true)
                    ? input[1] - 128
                    : input[1],
                keyOffset:number = (mask === true)
                    ? 4
                    : 0,
                startByte:number = (len < 126)
                    ? 2 + keyOffset
                    : (len === 126)
                        ? 4 + keyOffset
                        : 10 + keyOffset,
                lengthExtended:number = (len < 126)
                    ? len
                    : (len === 126)
                        ? input.subarray(2, 4).readUInt16BE(0)
                        : input.subarray(4, 10).readUIntBE(0, 6);
            if (maximum(input.byteLength) === true) {
                return null;
            }
            if (len === 0) {
                return transmit_receiver_frameReader(input.subarray(startByte));
            }
            return {
                extended: lengthExtended,
                fin: (input[0] > 127),
                len: len,
                mask: mask,
                maskKey: (mask === true)
                    ? input.subarray(startByte - 4, startByte)
                    : null,
                opcode: ((Number(bits0.charAt(4)) * 8) + (Number(bits0.charAt(5)) * 4) + (Number(bits0.charAt(6)) * 2) + Number(bits0.charAt(7))),
                rsv1: (bits0.charAt(1) === "1"),
                rsv2: (bits0.charAt(2) === "1"),
                rsv3: (bits0.charAt(3) === "1"),
                size_buffer: socket.websocket.size_buffer,
                size_fragment: 0,
                startByte: startByte
            };
        },
        unmask = function transmit_receiver_unmask(input:Buffer, key:Buffer):Buffer {
            if (key !== null) {
                // RFC 6455, 5.3.  Client-to-Server Masking
                // j                   = i MOD 4
                // transformed-octet-i = original-octet-i XOR masking-key-octet-j
                const len:number = input.length;
                let index:number = 0;
                if (len > 0) {
                    do {
                        // input[index] = input[index] ^ key[index % 4];
                        input[index] = input[index] ^ key[0];
                        input[index + 1] = input[index + 1] ^ key[1];
                        input[index + 2] = input[index + 2] ^ key[2];
                        input[index + 3] = input[index + 3] ^ key[3];
                        index = index + 4;
                    } while (index < len);
                }
            }
            return input;
        },
        evaluation = function transmit_receiver_evaluation():void {
            let frame:websocket_frame = null;
            const payload:Buffer = (function transmit_receiver_evaluation_payload():Buffer {
                // Payload processing must contend with these 4 constraints:
                // 1. Message Fragmentation - RFC6455 allows messages to be fragmented from a single transmission into multiple transmission frames independently sent and received.
                // 2. Header Separation     - Firefox sends frame headers separated from frame bodies.
                // 3. Node Concatenation    - If Node.js receives message frames too quickly the various binary buffers are concatenated into a single deliverable to the processing application.
                // 4. TLS Max Packet Size   - TLS forces a maximum payload size of 65536 bytes.
                //
                // Segmentation Order:
                // 1. Messages frames must not be inter-spliced with frames from other messages, except for control frames
                // 2. Messages can be divided into a base frame and 0 or more continuation frames.  Browsers appear to segment messages into a maximum frame size of 65536 unencrypted or 16384 under TLS.
                // 3. Frames can be further divided to contend with network constraints and traffic congestion.
                // 4. Multiple frames can be joined into a single buffer from a single data event.

                let fragment:Buffer = null;
                const buffer_instance:Buffer = (function transmit_receiver_evaluation_payload_bufferInstance():Buffer {
                    if (recursion === false) {
                        // 1. add the latest data to the existing buffer of socket data
                        socket.websocket.buffer.push(buf);
                        socket.websocket.size_buffer = socket.websocket.size_buffer + buf.byteLength;
                        if (socket.websocket.frame !== null && socket.websocket.size_buffer < socket.websocket.frame.extended + socket.websocket.frame.startByte) {
                            recursion = false;
                            return null;
                        }

                        // 2. evaluate the frame header if one is not stored
                        const buffer_payload:Buffer = Buffer.concat(socket.websocket.buffer);
                        if (socket.websocket.frame === null) {
                            const frame_instance:websocket_frame = frame_reader(buffer_payload);
                            if (frame_instance === null) {
                                return null;
                            }
                            socket.websocket.frame = frame_instance;
                            socket.websocket.frame.size_fragment = buf.length;
                        }
                        return buffer_payload;
                    }
                    if (socket.websocket.buffer.length === 1) {
                        return socket.websocket.buffer[0];
                    }
                    return Buffer.concat(socket.websocket.buffer);
                }());

                // 3. exit when the current buffer is smaller than the frame size
                if (buffer_instance === null || socket.websocket.size_buffer < socket.websocket.frame.extended + socket.websocket.frame.startByte) {
                    recursion = false;
                    return null;
                }

                // 4. externalize the current frame data
                frame = socket.websocket.frame;

                // 5. unmask the complete frame
                fragment = unmask(buffer_instance.subarray(frame.startByte, frame.startByte + frame.extended), frame.maskKey);

                // 6. if the frame is a data frame add it to the list of message fragments.
                // data messages can comprise multiple frames that must come in order without intermixing
                // control messages are single frames and can be intermixed between frames of a single data message
                if (frame.opcode < 8) {
                    socket.common.fragments.push(fragment);
                    socket.websocket.size_fragments = socket.websocket.size_fragments + fragment.byteLength;
                    if (maximum(socket.websocket.size_fragments) === true) {
                        recursion = false;
                        return null;
                    }
                }

                // 7. remove the frame data from the socket's buffer
                socket.websocket.buffer = [buffer_instance.subarray(frame.startByte + frame.extended)];
                socket.websocket.size_buffer = socket.websocket.buffer[0].byteLength;

                // 8. evaluate the next frame header from the remaining buffer data, if any, to determine needs for recursion
                socket.websocket.frame = (socket.websocket.size_buffer < 2)
                    ? null
                    : frame_reader(socket.websocket.buffer[0]);
                recursion = (socket.websocket.frame !== null);
                if (recursion === true) {
                    socket.websocket.frame.size_fragment = 0;
                }

                // 9. if the the current frame header has the fin bit then build the payload from the "fragments" array and clear that array
                if (frame.fin === true) {
                    const output:Buffer = (frame.opcode < 8)
                        ? (socket.common.fragments.length === 1)
                            ? socket.common.fragments[0]
                            : Buffer.concat(socket.common.fragments)
                        : fragment;
                    if (frame.opcode < 8) {
                        socket.common.fragments = [];
                        socket.websocket.size_fragments = 0;
                    }
                    return output;
                }
                return null;
            }());

            if (payload === null) {
                return;
            }
            if (frame.opcode === 8) {
                // socket close
                payload[0] = 136;
                payload[1] = (frame.mask === true)
                    ? payload[1] - 128
                    : payload[1];
                send(payload, socket, 8);
                setTimeout(function transmit_receiver_evaluation_delay():void {
                    socket.destroy();
                }, 500);
            } else if (frame.opcode === 9) {
                // respond to "ping" as "pong"
                send(payload, socket, 10);
            } else if (frame.opcode === 10) {
                // pong
                const payloadString:string = payload.toString(),
                    pong:websocket_pong = socket.websocket.pong[payloadString],
                    time:bigint = process.hrtime.bigint();
                if (pong !== undefined) {
                    if (time < pong.start + pong.ttl) {
                        clearTimeout(pong.timeOut);
                        pong.callback(null, time - pong.start);
                    }
                    delete socket.websocket.pong[payloadString];
                }
            } else {
                socket.websocket.handler(socket, payload, frame);
                if (vars.options.mode === "server") {
                    message_inspection.send({
                        count: 0,
                        direction: "in",
                        maximum_size: 0,
                        message: new node.stringDecoder.StringDecoder("utf8").end(payload),
                        service: socket.common.server_hash,
                        throttle_size: 0,
                        throttle_time: 0,
                        type: "web-server"
                    });
                }
            }
        };
    let recursion:boolean = false,
        max_fired:boolean = false;
    do {
        evaluation();
    // @ts-expect-error the value is assigned from a child function
    } while (recursion === true);
};

export default receiver;