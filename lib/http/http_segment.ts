
const http_segment = function http_segment(config:config_http_segment):void {
    const complete = function http_segment_complete(payload:Buffer):void {
            const header:string = `${config.socket.http.header.replace(/\s+$/, "")}\r\n\r\n`;
            config.socket.http.header = "";
            config.socket.http.content_length = 0;
            config.socket.common.fragments = [];
            if (config.meta !== null) {
                config.meta.response_body_raw = payload.toString();
                config.meta.response_headers = config.socket.http.header;
            }
            config.callback(config.socket, Buffer.concat([Buffer.from(header), payload]), config.meta);
            if (config.meta !== null) {
                config.meta.chunked = false;
                config.meta.chunks = 0;
            }
        },
        segmentation = function http_segment_segmentation(data:Buffer):void {
            if (config.socket.common.fragments.length === 0) {
                const index:number = data.indexOf("\r\n\r\n");
                config.socket.http.header = (index > 0)
                    ? data.subarray(0, index + 4).toString()
                    : data.toString();
                data = (index < 0)
                    ? Buffer.from("")
                    : data.subarray(index + 4);
                if ((/transfer-encoding:\s*chunked/).test(config.socket.http.header.toLowerCase()) === true) {
                    config.socket.http.content_length = -1;
                } else if ((/content-length:\s*\d+/).test(config.socket.http.header.toLowerCase()) === true) {
                    const str:string = config.socket.http.header.toLowerCase().split("content-length:")[1],
                        end_index:number = str.indexOf("\r\n");
                    if (end_index > 0) {
                        config.socket.http.content_length = Number(str.slice(0, end_index).trim());
                    } else {
                        config.socket.http.content_length = Number(str.trim());
                    }
                } else {
                    config.socket.http.content_length = 0;
                }
            }

            // no body
            if (config.socket.http.content_length === 0) {
                const header:string = config.socket.http.header;
                config.socket.http.header = "";
                config.callback(config.socket, Buffer.from(header), config.meta);
            // chunked
            } else if (config.socket.http.content_length === -1) {
                if (config.meta !== null) {
                    config.meta.chunked = true;
                    config.meta.chunks = config.meta.chunks + 1;
                }
                if (data.toString() === "\r\n0\r\n\r\n") {
                    complete(Buffer.concat(config.socket.common.fragments));
                } else if (data.indexOf("\r\n0\r\n\r\n") === data.byteLength - 7) {
                    config.socket.common.fragments.push(data.subarray(0, data.byteLength - 7));
                    complete(Buffer.concat(config.socket.common.fragments));
                } else {
                    config.socket.common.fragments.push(data.subarray(data.indexOf("\r\n", 2) + 2));
                }
            // content-length
            } else {
                if (config.meta !== null) {
                    config.meta.chunked = false;
                }
                config.socket.common.fragments.push(data);
                const payload:Buffer = Buffer.concat(config.socket.common.fragments);
                if (payload.byteLength === config.socket.http.content_length) {
                    if (config.meta !== null) {
                        config.meta.chunks = 1;
                    }
                    complete(Buffer.concat(config.socket.common.fragments));
                } else if (payload.byteLength > config.socket.http.content_length) {
                    const ending:number = config.socket.http.content_length;
                    if (config.meta !== null) {
                        config.meta.chunks = 1;
                    }
                    complete(payload);
                    http_segment_segmentation(payload.subarray(ending));
                }
            }
        };
    segmentation(config.data);
};

export default http_segment;