
import log from "../core/log.ts";
import node from "../core/node.ts";
import socket_extension from "./socket_extension.ts";
import vars from "../core/vars.ts";

const create_socket = function transmit_createSocket(config:config_websocket_create):void {
    if (typeof config.ip !== "string" || config.ip === "") {
        config.callback(null, new Error(`Error: Host value does not appear valid: ${config.ip}`));
        return;
    }
    let startTime:bigint = null;
    const client:socket = (typeof config.timeout === "number" && config.timeout > 0)
            ? (config.secure === true)
                ? node.tls.connect({
                    host: config.ip,
                    port: config.port,
                    timeout: config.timeout,
                    rejectUnauthorized: false
                }) as socket
                : node.net.connect({
                    host: config.ip,
                    port: config.port,
                    timeout: config.timeout,
                }) as socket
            : (config.secure === true)
                ? node.tls.connect({
                    host: config.ip,
                    port: config.port,
                    rejectUnauthorized: false
                }) as socket
                : node.net.connect({
                    host: config.ip,
                    port: config.port,
                }) as socket,
        resource:string = (config.resource === null || config.resource === "" || config.resource === "/")
            ? "GET / HTTP/1.1"
            : config.resource,
        header:string[] = (config.headers === undefined || config.headers === null || config.headers.length < 1)
            ? [
                resource,
                (config.ip.indexOf(":") > -1)
                    ? `Host: [${config.ip}]:${config.port}`
                    : `Host: ${config.ip}:${config.port}`,
                "Upgrade: websocket",
                "Connection: Upgrade",
                "Sec-WebSocket-Version: 13",
                `Sec-WebSocket-Key: ${Buffer.from((Math.random().toString() + Math.random()).slice(2, 18)).toString("base64")}`,
                `Sec-WebSocket-Protocol: ${config.type}`
            ]
            : config.headers,
        callbackError = function transmit_createSocket_hash_error(errorMessage:node_error):void {
            log.application({
                error: errorMessage,
                message: `Error attempting websocket connect from client side on server. ${(config.proxy === null)
                    ? "Socket is not a proxy."
                    : `Socket is a proxy to ${config.proxy.common.hash} on server ${config.proxy.common.server_hash} (${vars.data.server[config.proxy.common.server_hash].config.name}).`}`,
                origin: config.server,
                section: (config.type === "test-websocket")
                    ? "test-websocket"
                    : "sockets-application-tcp",
                status: "error",
                time: Date.now()
            });
            client.destroy();
            if (typeof config.callback === "function") {
                config.callback(null, errorMessage);
            }
        },
        callbackReady = function transmit_createSocket_hash_ready():void {
            client.once("data", function transmit_createSocket_hash_ready_data(responseData:Buffer):void {
                const response:string = responseData.toString();
                if ((/^HTTP\/1.1 (4|5)\d{2}/).test(response) === true) {
                    let status:string = response.slice(response.indexOf(" ") + 1);
                    status = status.slice(0, status.indexOf(" "));
                    callbackError(new Error(`Remote server returned an HTTP response with status code ${status}.`));
                    return null;
                }
                startTime = process.hrtime.bigint() - startTime;
                if (config.proxy !== null) {
                    client.pipe(config.proxy);
                    config.proxy.pipe(client);
                }
                socket_extension({
                    callback: function transmit_createSocket_hash_ready_data_callback():void {
                        config.callback(client, null);
                    },
                    handler: config.handler,
                    identifier: config.hash,
                    proxy: config.proxy,
                    proxy_identifier: config.proxy.common.hash,
                    role: "client",
                    server: config.server,
                    socket: client,
                    type_primary: "ws",
                    type_secondary: config.type,
                    userAgent: `${vars.os.main.os.type}, ${vars.environment.name.capitalize()} Client Socket`
                });
            });
            header.push("");
            header.push("");
            client.write(header.join("\r\n"));
            startTime = process.hrtime.bigint();
        },
        // eslint-disable-next-line max-params
        callbackTimeout = function transmit_createSocket_hash_timeout(ip:string, port:number, family:number, errorItem?:node_error):void {
            const error:node_error = (errorItem === undefined)
                ? new Error("Socket handshake timed out.")
                : errorItem;
            error.code = (errorItem === undefined)
                ? "ETIMEDOUT"
                : errorItem.code;
            client.destroy();
            config.callback(null, error);
        };
    if (config.ip === "") {
        // an empty string defaults to loopback, which creates an endless feedback loop
        return;
    }
    client.on("error", callbackError);
    if (config.timeout > 0) {
        client.once("connectionAttemptTimeout", callbackTimeout);
    }
    client.on("connectionAttemptFailed", callbackTimeout);
    client.once("ready", callbackReady);
};

export default create_socket;