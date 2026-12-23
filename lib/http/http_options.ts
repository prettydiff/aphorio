
import http_write from "./http_write.ts";
import vars from "../core/vars.ts";

const http_options = function http_trace(config:config_http, socket:socket):void {
    const options:string[] = ["GET", "CONNECT", "OPTIONS", "TRACE"],
        output:string[] = [
            "HTTP/1.1 200 OK",
            `allow: ${options.join(", ")}`,
            `date: ${new Date(Date.now()).toUTCString()}`,
            `server: ${vars.environment.name}`,
            "content-type: message/http",
            ""
        ];
    http_write(socket, output.join("\r\n"));
};

export default http_options;