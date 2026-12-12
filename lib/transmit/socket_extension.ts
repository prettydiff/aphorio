
import demo from "../services/demo.ts";
import get_address from "../core/get_address.ts";
import log from "../core/log.ts";
import message_handler from "./messageHandler.ts";
import message_inspection from "../services/message_inspection.ts";
import receiver from "./receiver.ts";
import send from "./send.ts";
import server_halt from "../server/server_halt.ts";
import socket_list_build from "./socket_list_build.ts";
import vars from "../core/vars.ts";

const socket_extension = function transmit_socketExtension(config:config_socket_extension):void {
    const encryption:type_encryption = (config.socket.encrypted === true)
        ? "secure"
        : "open";
    // permit if the socket is not already created
    if (vars.data_store.server[config.server].sockets_tcp[encryption].includes(config.socket) === false && config.identifier !== "" && config.socket.common === undefined) {
        const now:number = Date.now(),
            ping = function transmit_socketExtension_ping(ttl:number, callback:(err:node_error, roundtrip:bigint) => void):void {
                const errorObject = function transmit_socketExtension_ping_errorObject(code:string, message:string):node_error {
                        const err:node_error = new Error();
                        err.code = code;
                        err.message = `${message} Socket ${config.socket.common.hash} and name ${config.socket.common.hash}.`;
                        return err;
                    };
                if (config.socket.common.status !== "open") {
                    callback(errorObject("ECONNABORTED", "Ping error on websocket without 'open' status."), null);
                } else {
                    const nameSlice:string = config.socket.common.hash.slice(0, 125);
                    // send ping
                    send(Buffer.from(nameSlice), config.socket, 9);
                    config.socket.websocket.pong[nameSlice] = {
                        callback: callback,
                        start: process.hrtime.bigint(),
                        timeOut: setTimeout(function transmit_socketExtension_ping_delay():void {
                            callback(config.socket.websocket.pong[nameSlice].timeOutMessage, null);
                            delete config.socket.websocket.pong[nameSlice];
                        }, ttl),
                        timeOutMessage: errorObject("ETIMEDOUT", "Ping timeout on websocket."),
                        ttl: BigInt(ttl * 1e6)
                    };
                }
            },
            addresses:transmit_addresses_socket = get_address(config.socket),
            socket:supplemental_socket_application_tcp = {
                address: addresses,
                encrypted: (config.socket.encrypted === true),
                hash: config.identifier,
                proxy: (config.proxy === undefined || config.proxy === null)
                    ? null
                    : config.proxy.common.hash,
                role: config.role,
                server_id: config.server,
                server_name: vars.data.server[config.server].config.name,
                time: now,
                type_primary: config.type_primary,
                type_secondary: config.type_secondary,
                userAgent: config.userAgent
            },
            log_config:config_log = {
                error: null,
                message: `Socket ${config.identifier} opened.`,
                origin: config.server,
                section: "sockets-application-tcp",
                status: "informational",
                time: now
            },
            end = function transmit_socketExtension_end(socket:socket, error:node_error):void {
                const address_local:string = (socket.common.addresses.local.address.includes(":") === true)
                        ? `[${socket.common.addresses.local.address}]:${socket.common.addresses.local.port}`
                        : `${socket.common.addresses.local.address}:${socket.common.addresses.local.port}`,
                    address_remote:string = (socket.common.addresses.remote.address.includes(":") === true)
                        ? `[${socket.common.addresses.remote.address}]:${socket.common.addresses.remote.port}`
                        : `${socket.common.addresses.remote.address}:${socket.common.addresses.remote.port}`,
                    payload_log:config_log = {
                        error: error,
                        message: `Socket type ${socket.common.type_primary} with id ${socket.common.hash} from ${address_local} to ${address_remote} ended.`,
                        origin: socket.common.server_hash,
                        section: "sockets-application-tcp",
                        status: "error",
                        time: Date.now()
                    },
                    encryption:"open"|"secure" = (socket.encrypted === true)
                        ? "secure"
                        : "open";
                let index:number = vars.data_store.server[socket.common.server_hash].sockets_tcp[encryption].length;

                // kill any associated demo instances
                demo.kill(socket.common.hash, null);

                // kill any associated proxy
                if (socket.common.proxy !== null) {
                    socket.common.proxy.destroy();
                }

                // remove actual socket object from storage
                if (index > 0) {
                    do {
                        index = index - 1;
                        if (vars.data_store.server[socket.common.server_hash].sockets_tcp[encryption][index].common.hash === socket.common.hash) {
                            vars.data_store.server[socket.common.server_hash].sockets_tcp[encryption].splice(index, 1);
                            break;
                        }
                    } while (index > 0);
                }

                // remove socket data from socket storage
                index = vars.data.sockets_tcp.length;
                if (index > 0) {
                    do {
                        index = index - 1;
                        if (vars.data.sockets_tcp[index].hash === socket.common.hash) {
                            vars.data.sockets_tcp.splice(index, 1);
                            break;
                        }
                    } while (index > 0);
                }

                // remove socket data from server specific socket storage
                index = vars.data.server[socket.common.server_hash].sockets.length;
                if (index > 0) {
                    do {
                        index = index - 1;
                        if (socket.common.hash === vars.data.server[socket.common.server_hash].sockets[index].hash) {
                            vars.data.server[socket.common.server_hash].sockets.splice(index, 1);
                            break;
                        }
                    } while (index > 0);

                    // kill off an unused demo dashboard
                    if (vars.options.mode === "demo" && vars.data.server[socket.common.server_hash].sockets.length < 1 && (socket.common.type_primary !== "http" || (socket.common.type_primary === "http" && socket.common.type_secondary !== "get"))) {
                        setTimeout(function transmit_socketExtension_demoKill():void {
                            if (vars.data.server[socket.common.server_hash].sockets.length < 1) {
                                process.exit(0);
                            }
                        }, 5000);
                    } 
                }

                if (vars.data.server[socket.common.server_hash].config.id === vars.id.dashboard_server && socket.common.type_secondary === "dashboard") {
                    const payload:services_message_inspection = {
                        count: 0,
                        direction: "in",
                        maximum_size: 0,
                        message: "",
                        service: "",
                        throttle_size: 0,
                        throttle_time: 0,
                        type: "web-server"
                    };
                    message_inspection.set({
                        data: payload,
                        service: "services_message_inspection"
                    }, {
                        socket: socket,
                        type: "ws"
                    });
                }

                if (socket.common.type_secondary === "test-performance-socket" && error !== null && error !== undefined) {
                    const message:string = JSON.stringify(error),
                        output:services_test_performance_output = {
                            frame_body_size: 0,
                            memory: {
                                average: 0,
                                max: 0,
                                min: 0,
                                trials: [],
                                variance: 0
                            },
                            message_size: 0,
                            roundtrip: {
                                average: 0,
                                max: 0,
                                min: 0,
                                trials: [],
                                variance: 0
                            },
                            send: {
                                average: 0,
                                max: 0,
                                min: 0,
                                trials: [],
                                variance: 0
                            },
                            summary: (message === "{}")
                                ? error.message
                                : JSON.stringify(error),
                            quantity_tests: 0,
                            quantity_transmit: 0,
                            time: 0,
                            type: "websocket"
                        };
                    send({
                        data: output,
                        service: "services_test_performance_output"
                    }, socket.common.proxy, 3);
                }

                log.application(payload_log);
                socket.common.fragments = null;
                if (socket.websocket !== null) {
                    socket.websocket.handler = null;
                    socket.websocket.ping = null;
                    socket.websocket.pong = null;
                    socket.websocket.queue = null;
                    socket.websocket.queue_callback = null;
                }
                socket.removeAllListeners("close");
                socket.removeAllListeners("data");
                socket.removeAllListeners("end");
                socket.removeAllListeners("error");
                socket.removeAllListeners("ready");
                socket.removeAllListeners("timeout");
                socket.destroy();
                socket_list_build();
            },
            closed = function transmit_socketExtension_closed(this:socket):void {
                this.common.status = "closed";
                end(this, null);
            },
            ended = function transmit_socketExtension_ended(this:socket):void {
                this.common.status = "end";
                end(this, null);
            },
            end_error = function transmit_socketExtension_endError(this:socket, error:node_error):void {
                end(this, error);
            };
        config.socket.common = {
            // stores address and port for both ends of the socket
            addresses: addresses,
            // stores completed frame payloads, which may be fragments of a larger message
            fragments: [],
            // assigns a unique identifier to the socket based upon the socket's credentials
            hash: config.identifier,
            // assigns the relationship between a socket and its proxy, if any
            proxy: config.proxy,
            // assigns socket creation location
            role: config.role,
            // identifies which local server the given socket is connected to
            server_hash: config.server,
            // indicates current operating status of the socket, which is helpful to know if the socket is available, currently writing, or done
            status: "open",
            // whether the socket is HTTP or WebSocket
            type_primary: config.type_primary,
            // a secondary identifier to functionally name a common utility of sockets on a given server
            type_secondary: config.type_secondary,
            // Attempts to describe the socket by originating OS and browser name/version
            userAgent: config.userAgent
        };
        if (config.type_secondary === "test-websocket" || config.proxy === null) {
            if (config.type_primary === "http") {
                config.socket.http = {
                    // payload length as determined by the header, -1 = transfer-encoding chunked, 0 = no payload body, else specified content-length
                    content_length: 0,
                    // the http header string, all content preceding the first \r\n\r\n sequence
                    header: "",
                    // for http proxy, if a matching proxy rule specifies an HTTP method
                    rule_method: null,
                    // for http proxy, the incoming HTTP resource address
                    rule_resource_in: null,
                    // for http proxy, the HTTP resource address specified in a matching proxy rule
                    rule_resource_out: null
                };
                config.socket.websocket = null;
            } else if (config.type_primary === "ws") {
                config.socket.http = null;
                config.socket.websocket = {
                    // assigns an event handler to process incoming messages
                    handler: (config.handler === message_handler.default)
                        ? (message_handler[config.server] === undefined)
                            ? config.handler
                            : message_handler[config.server]
                        : config.handler,
                    // stores a growing payload
                    buffer: [],
                    // stores last received data frame header
                    frame: null,
                    // provides a means to insert a ping control frame and measure the round trip time of the returned pong frame
                    ping: ping, 
                    // stores termination times and callbacks for pong handling               
                    pong: {},
                    // stores messages for transmit, because websocket protocol cannot intermix messages
                    queue: [],
                    // indicates current position in message queue
                    queue_index: 0,
                    // stores a running byte length of data in memory pending write to the network buffer
                    queue_size: 0,
                    // maximum size of a WebSocket message frame body
                    segmentation: vars.data.server[config.server].config.message_segmentation,
                    // stores a running size of incoming data from the network
                    size_buffer: 0,
                    // stores a running joined fragment size so that it does not require computation
                    size_fragments: 0
                };
                if (config.socket.websocket.handler !== null && config.socket.websocket.handler !== undefined) {
                    config.socket.on("data", receiver);
                }
            }
            config.socket.common.status = "open"; // sets the status flag for the socket
            if (config.single_socket === true) {
                const death = function transmit_socketExtension_death(this:socket):void {
                    this.destroy();
                    server_halt({
                        action: "destroy",
                        server: vars.data.server[this.common.server_hash].config
                    }, null);
                };
                config.socket.on("close", death);
                config.socket.on("end", death);
                config.socket.on("error", death);
            } else {
                config.socket.on("close", closed);
                config.socket.on("end", ended);
                config.socket.on("error", end_error);
            }
        } else {
            config.socket.on("close", closed);
            config.socket.on("end", ended);
            config.socket.on("error", end_error);
        }
        if (config.callback !== null && config.callback !== undefined) {
            config.callback(config.socket);
        }
        if (config.proxy !== null && config.proxy !== undefined) {
            let index:number = vars.data.sockets_tcp.length;
            if (index > 0) {
                do {
                    index = index - 1;
                    if (vars.data.sockets_tcp[index].hash === socket.proxy) {
                        vars.data.sockets_tcp[index].proxy = config.identifier;
                        break;
                    }
                } while (index > 0);
            }
        }
        vars.data_store.server[config.server].sockets_tcp[encryption].push(config.socket);
        vars.data.sockets_tcp.push(socket);
        vars.data.server[config.server].sockets.push(socket);
        socket_list_build();
        log.application(log_config);
    } else {
        config.callback(config.socket);
    }
};

export default socket_extension;