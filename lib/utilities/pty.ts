
import vars from "../core/vars.ts";

const pty = function utilities_pty(config:config_terminal, hash:string, callback:(pty:Bun.Terminal|shell_pty, pid:number) => void):void {
    if (vars.environment.runtime === "node") {
        (async function utilities_pty_nodeShell():Promise<void> {
            const name:string = "@lydell/node-pty",
                {spawn} = await import(name),
                pty_spawn:shell_pty = spawn(config.shell, [], {
                    cols: config.cols,
                    cwd: vars.path.project,
                    env: process.env,
                    name: hash,
                    rows: config.rows
                });
            (pty_spawn as shell_pty).onData(config.handler);
            (pty_spawn as shell_pty).onExit(function utilities_pty_nodeShell_exit():void {
                pty_spawn.kill();
            });
            if (callback !== null) {
                callback(pty_spawn, pty_spawn.pid);
            }
        }());
    } else {
        const handler = function utilities_pty_bunHandler(term:Bun.Terminal, output:Uint8Array<ArrayBuffer>):void {
                config.handler(output.toString());
            },
            pty:core_bun_terminal = new Bun.Terminal({
                cols: config.cols,
                data: handler,
                exit: function utilities_pty_bunExit():void {
                    pty_spawn.kill();
                },
                name: hash,
                rows: config.rows
            }),
            pty_spawn:Bun.Subprocess = Bun.spawn([config.shell], {
                terminal: pty,
                env: {
                    ...process.env,
                    TERM: "xterm-256color"
                },
                onExit() {
                    pty.close();
                }
            }) as Bun.Subprocess;
        pty.kill = pty.close;
        if (callback !== null) {
            callback(pty, pty_spawn.pid);
        }
    }
};

export default pty;