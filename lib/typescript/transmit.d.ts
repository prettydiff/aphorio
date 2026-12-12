
// cspell: words ifindex, ifname, linkmode, netnsid, operstate, qdisc

interface socket extends node_tls_TLSSocket {
    common: {
        addresses: transmit_addresses_socket;
        fragments: Buffer[];
        hash: string;
        proxy: socket;
        role: "client"|"server";
        server_hash: string;
        status: type_socket_status;
        type_primary: "http" | "ws";
        type_secondary: string;
        userAgent: string;
    };
    http: {
        content_length: number;
        header: string;
        rule_method: type_http_method;
        rule_resource_in: string;
        rule_resource_out: string;
    };
    websocket: {
        buffer: Buffer[];
        frame: websocket_frame;
        handler: websocket_message_handler;
        ping: (ttl:number, callback:(err:node_error, roundtrip:bigint) => void) => void;
        pong: {
            [key:string]: websocket_pong;
        };
        queue: [Buffer, Buffer][];
        queue_callback?: () => void;
        queue_index: number;
        queue_size: number;
        segmentation: number;
        size_buffer: number;
        size_fragments: number;
    };
}

interface stat_item extends node_fs_Stats {
    path: string;
    type: type_file;
}
type statList = stat_item[];

interface transmit_addresses_socket {
    local: {
        address: string;
        port: number;
    };
    remote: {
        address: string;
        port: number;
    };
}

interface transmit_http_client {
    callback_error: (socket:socket, error:node_error) => void;
    callback_response: (socket:socket, response:Buffer, meta?:config_http_request_output) => void;
    encryption: boolean;
    host: string;
    message: Buffer;
    port: number;
    timeout: number;
    type: string;
}

interface transmit_receiver {
    [key:string]: type_receiver;
}

interface transmit_socket {
    socket: node_http_ClientRequest | node_http_ServerResponse | socket;
    type: "http" | "ws";
}

interface transmit_socket_messageHandler {
    [key:string]: websocket_message_handler;
}

interface transmit_tlsCerts {
    ca: string;
    cert: string;
    key: string;
}

interface transmit_tlsOptions {
    certificates: transmit_tlsCerts;
    fileFlag: {
        ca: boolean;
        cert: boolean;
        key: boolean;
    };
}

interface transmit_udp extends node_dgram_Socket {
    addresses: transmit_addresses_socket;
    hash: string;
    multicast_type: "membership" | "none" | "source";
    role: "client" | "server";
    time: number;
    type: "ipv4" | "ipv6";
}

interface websocket_pty extends socket {
    pty: shell_pty;
    pty_status: "killed" | "open";
}

interface websocket_event extends Event {
    data: string;
}

interface websocket_frame {
    extended: number;
    fin: boolean;
    len: number;
    mask: boolean;
    maskKey: Buffer;
    opcode: number;
    rsv1: boolean;
    rsv2: boolean;
    rsv3: boolean;
    size_buffer: number;
    size_fragment: number;
    startByte: number;
}

interface websocket_list {
    [key:string]: socket;
}

interface websocket_meta {
    lengthExtended: number;
    lengthShort: number;
    mask: boolean;
    startByte: number;
}

interface websocket_pong {
    callback: (err:node_error, roundTrip:bigint) => void;
    start: bigint;
    timeOut: NodeJS.Timeout;
    timeOutMessage: node_error;
    ttl: bigint;
}

interface websocket_store {
    [key:string]: websocket_list;
}

interface websocket_test {
    find_socket: (direction:"in"|"out", hashString:string) => socket;
    handler_client: websocket_message_handler;
    handshake: type_receiver;
    message: type_receiver;
}