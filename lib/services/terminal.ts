
import log from "../core/log.ts";
import pty from "../utilities/pty.ts";
import send from "../transmit/send.ts";
import vars from "../core/vars.ts";

const terminal:core_module_terminal = {
    resize: function services_terminalResize(socket_data:socket_data):void {
        const data:services_terminal_resize = socket_data.data as services_terminal_resize,
            socket:websocket_pty = (function services_terminalResize():websocket_pty {
                const sockets:socket[] = vars.data_store.server[vars.id.dashboard_server].sockets_tcp[data.secure];
                let index:number = sockets.length;
                if (index > 0) {
                    do {
                        index = index - 1;
                        if (sockets[index].common.hash === data.hash) {
                            return sockets[index] as websocket_pty;
                        }
                    } while (index > 0);
                }
                return null;
            }()),
            pty:shell_pty = (socket === null)
                ? null
                : socket.pty;
        if (pty !== null && Number.isNaN(data.cols) === false && Number.isNaN(data.rows) === false && data.cols > 0 && data.rows > 0) {
            pty.resize(Math.floor(data.cols), Math.floor(data.rows));
        }
    },
    shell: function services_terminalShell(socket:websocket_pty, config:config_terminal):void {
        const demo:boolean = (vars.options.mode === "demo"),
            close = function services_terminalShell_close():void {
                socket.pty.kill();
                socket.pty = null;
                socket.pty_status = "killed";
                socket.destroy();
            },
            error = function services_terminalShell_error(err:node_error):void {
                const config:config_log = {
                    error: err,
                    message: "Socket for dashboard terminal failed with error.",
                    origin: "services/terminal.ts",
                    section: "terminal",
                    status: "error",
                    time: Date.now()
                };
                socket.destroy();
                log.application(config);
                close();
            },
            handler = function services_terminalShell_handler(socket_pty:socket, data:Buffer):void {
                const socket:websocket_pty = socket_pty as websocket_pty;
                if (demo === true) {
                    const str:string = data.toString(),
                        ending:string = (process.platform === "win32")
                            ? "\r"
                            : "\n";
                    if (str === "l") {
                        socket.pty.write("l");
                        socket.pty.write("s");
                        socket.pty.write(ending);
                    } else if (str === "c") {
                        socket.pty.write("c");
                        socket.pty.write("a");
                        socket.pty.write("t");
                        socket.pty.write(" ");
                        socket.pty.write("f");
                        socket.pty.write("e");
                        socket.pty.write("a");
                        socket.pty.write("t");
                        socket.pty.write("u");
                        socket.pty.write("r");
                        socket.pty.write("e");
                        socket.pty.write("s");
                        socket.pty.write(".");
                        socket.pty.write("j");
                        socket.pty.write("s");
                        socket.pty.write("o");
                        socket.pty.write("n");
                        socket.pty.write(ending);
                    }
                } else {
                    socket.pty.write(data.toString());
                }
            },
            start = function services_terminalShell_start(term:Bun.Terminal|shell_pty, pid:number):void {
                const identifiers:terminal_identifiers = {
                    pid: pid,
                    port_browser: socket.common.addresses.remote.port,
                    port_terminal: socket.common.addresses.local.port,
                    server_name: socket.common.server_hash,
                    socket_hash: socket.common.hash
                };
                socket.websocket.handler = handler;
                socket.pty = term as shell_pty;
                socket.pty_status = "open";
                send(JSON.stringify(identifiers), socket, 1);
                socket.on("close", close);
                socket.on("end", close);
                socket.on("error", error);
            };
        pty(config, socket.common.server_hash, start);
    }
};

export default terminal;