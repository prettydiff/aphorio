
import http_segment from "./http_segment.ts";
import node from "../core/node.ts";
import socket_extension from "../transmit/socket_extension.ts";
import vars from "../core/vars.ts";

const http_client = function http_client(config:transmit_http_client):socket {
    const socket:socket = (typeof config.timeout === "number" && config.timeout > 0)
        ? (config.encryption === true)
            ? node.tls.connect({
                host: config.host,
                port: config.port,
                timeout: config.timeout,
                rejectUnauthorized: false
            }) as socket
            : node.net.connect({
                host: config.host,
                port: config.port,
                timeout: config.timeout,
            }) as socket
        : (config.encryption === true)
            ? node.tls.connect({
                host: config.host,
                port: config.port,
                rejectUnauthorized: false
            }) as socket
            : node.net.connect({
                host: config.host,
                port: config.port,
            }) as socket;
    socket.on("error", function http_client_error(this:socket, error:node_error):void {
        this.destroy();
        config.callback_error(this, error);
    });
    socket.on("ready", function http_client_ready():void {
        const meta:config_http_request_output = {
            chunked: true,
            chunks: 0,
            encrypted_self: config.encryption,
            encrypted_proxy: null,
            response_body_raw: null,
            response_headers: null
        };
        socket.on("data", function http_client_data(this:socket, data:Buffer):void {
            http_segment({
                callback: config.callback_response,
                data: data,
                meta: meta,
                socket: this
            });
        });
        if (config.timeout > 0) {
            socket.on("timeout", function http_client_ready_timeout(this:socket):void {
                const error:node_error = new Error();
                error.message = "HTTP socket timeout.";
                socket.destroy();
                config.callback_error(this, error);
            });
        }
        socket_extension({
            callback: function http_client_ready_extensionCallback(client:socket):void {
                client.write(config.message);
            },
            handler: null,
            identifier: `http-${config.host}-${config.port}-${Math.random()}`,
            proxy: null,
            proxy_identifier: null,
            role: "client",
            server: (vars.options.mode === "test-proxy")
                ? vars.test.servers[0].id
                : vars.id.dashboard_server,
            socket: socket,
            type_primary: "http",
            type_secondary: config.type,
            userAgent: `aphorio-${vars.environment.version}`
        });
    });
    return socket;
};

export default http_client;