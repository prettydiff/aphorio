
import get_address from "../core/get_address.ts";
import http_segment from "./http_segment.ts";
import node from "../core/node.ts";
import socket_extension from "../transmit/socket_extension.ts";
import vars from "../core/vars.ts";

const http_client = function http_client(config:transmit_http_client):websocket_client {
    const socket:websocket_client = (config.encryption === true)
            ? node.tls.connect({
                host: config.host,
                port: config.port,
                timeout: config.timeout,
                rejectUnauthorized: false
            }) as websocket_client
            : node.net.connect({
                host: config.host,
                port: config.port,
                timeout: config.timeout,
            }) as websocket_client;
    socket.on("error", function http_client_error(this:websocket_client, error:node_error):void {
        const socket:websocket_client = this;
        socket.destroy();
        config.callback_error(socket, error);
    });
    socket.on("ready", function http_client_ready(this:websocket_client):void {
        const socket:websocket_client = this,
            meta:config_http_request_output = {
                chunked: true,
                chunks: 0,
                encrypted_self: config.encryption,
                encrypted_proxy: null,
                response_body_raw: null,
                response_headers: null
            };
        socket.on("data", function http_client_data(this:websocket_client, data:Buffer):void {
            http_segment({
                callback: config.callback_response,
                data: data,
                meta: meta,
                socket: this
            });
        });
        if (config.timeout > 0) {
            socket.on("timeout", function http_client_ready_timeout(this:websocket_client):void {
                const socket:websocket_client = this;
                socket.destroy();
            });
        }
        socket.addresses = get_address(socket);
        socket_extension({
            callback: function http_client_ready_extensionCallback(client:websocket_client):void {
                client.write(config.message);
            },
            handler: null,
            identifier: `http-${config.host}-${config.port}-${Math.random()}`,
            proxy: null,
            role: "client",
            server: (vars.options.mode === "test-proxy")
                ? vars.test.servers[0].id
                : vars.id.dashboard_server,
            single_socket: false,
            socket: socket,
            type_primary: "http",
            type_secondary: config.type,
            userAgent: `aphorio-${vars.environment.version}`
        });
    });
    return socket;
};

export default http_client;