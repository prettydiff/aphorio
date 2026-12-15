
import clock from "../services/clock.ts";
import demo from "../services/demo.ts";
import log from "../core/log.ts";
import node from "../core/node.ts";
import ports_application from "../services/ports_application.ts";
import server_start from "../server/server_start.ts";
import statistics_resources from "../services/statistics_resources.ts";
import test_index_dashboard from "../test/dashboard/index.ts";
import test_index_performance from "../test/performance/index.ts";
import test_remove from "../test/remove.ts";
import vars from "../core/vars.ts";

const ready_services = function start_readyServices(count_task:number):void {
    const servers:string[] = Object.keys(vars.data.server),
        testing:boolean = (vars.test.testing === true && vars.options.mode !== "test-performance"),
        total:number = (testing === true)
            ? 1
            : servers.length,
        callback = function start_readyServices_serverCallback():void {
            count_servers = count_servers + 1;
            if (count_servers === total) {
                if (testing === true) {
                    if (vars.options.mode === "test-dashboard") {
                        startup_logger();
                    }
                    test_remove(vars.path.project, test_index_dashboard);
                } else if (vars.options.mode === "demo" || vars.options.mode === "test-performance" || vars.options.mode === "server") {
                    startup_logger();
                }
            }
        },
        startup_logger = function start_readyServices_startupLogger():void {
            const heading = function start_readyServices_startupLogger_heading(message:string):string {
                    return vars.text.underline + message + vars.text.none;
                },
                servers:string[] = Object.keys(vars.data.server),
                time:number = Number(process.hrtime.bigint() - vars.environment.start_time),
                asterisk:string = `${vars.text.angry}*${vars.text.none}`,
                bun:string = process.versions.bun,
                versions:string = (bun === undefined)
                    ? `${asterisk} Application executed from ${vars.text.green}Node.js${vars.text.none} at version ${vars.text.cyan + process.versions.node + vars.text.none}.`
                    : `${asterisk} Application executed from ${vars.text.green}bun${vars.text.none} at Node.js API version ${vars.text.cyan + process.versions.node + vars.text.none} and bun version ${vars.text.cyan + bun + vars.text.none}.`,
                mode_text:string = (function start_readyServices_startupLogger_mode():string {
                    if (vars.options.mode === "server") {
                        return `${vars.text.green}server${vars.text.none}`;
                    }
                    return `${vars.text.angry + vars.options.mode + vars.text.none}`;
                }()),
                logs:string[] = [
                    "",
                    heading("Startup Complete"),
                    versions,
                    `${asterisk} Application completed ${vars.text.cyan + count_task + vars.text.none} startup tasks in ${vars.text.cyan + (time / 1e9) + vars.text.none} seconds.`,
                    `${asterisk} Application is running in ${mode_text} mode.`,
                    `${asterisk} Process ID: ${vars.text.cyan + process.pid + vars.text.none}`,
                    "",
                    heading("Web Server Ports"),
                ],
                pad = function start_readyServices_pad(str:string, num:number, dir:"left"|"right"):string {
                    let item:number = longest[num] - str.length;
                    if (item > 0) {
                        do {
                            if (dir === "left") {
                                str = ` ${str}`;
                            } else {
                                str = `${str} `;
                            }
                            item = item - 1;
                        } while (item > 0);
                    }
                    return str;
                },
                log_start = function start_readyServices_startupLogger_logStart(config:config_log_start):void {
                    const value:string = (config.type === "tcp" || config.type === "udp")
                            ? vars.text.green + pad(config.value.toString(), 2, "left") + vars.text.none
                            : (config.conflict === true)
                                ? vars.text.angry + pad(config.value.toString(), 2, "left") + vars.text.none
                                : vars.text.green + pad(config.value.toString(), 2, "left") + vars.text.none,
                        str:string = `${asterisk} ${pad(config.name, 0, "right")} - ${pad(config.type, 1, "right")} - ${value}`;
                    if (config.conflict === true) {
                        if (config.value < 1025) {
                            logs.push(`${str} (Server offline, typically due to insufficient access for reserved port or port conflict.)`);
                        } else {
                            logs.push(`${str} (Server offline, typically due to port conflict.)`);
                        }
                    } else {
                        logs.push(str);
                    }
                },
                keys:string[] = Object.keys(vars.data.containers);
            let index:number = 0,
                name:string = "",
                ports:type_docker_ports = null,
                longest:number[] = [0, 4, 0],
                len:number = servers.length,
                port:number = 0;
            vars.environment.hashes = node.crypto.getHashes();
            clock();
            statistics_resources.data();
            if (vars.environment.features["ports-application"] === true) {
                ports_application();
            }
            if (vars.options.mode === "demo") {
                demo.clock_self();
            }
            vars.os.main.process.runtime = (bun === undefined)
                ? "node"
                : "bun";
            servers.sort(function start_readyServices_serverSort(a:string, b:string):-1|1 {
                if (vars.data.server[a].config.name < vars.data.server[b].config.name) {
                    return -1;
                }
                return 1;
            });
            // get string column width
            do {
                name = vars.data.server[servers[index]].config.name;
                if (name.length > longest[0]) {
                    longest[0] = name.length;
                }
                if (vars.data.server[servers[index]].config.encryption === "both") {
                    port = vars.data.server[servers[index]].ports["secure"].toString().length;
                    longest[2] = (port > longest[2])
                        ? port
                        : longest[2];
                    port = vars.data.server[servers[index]].ports["open"].toString().length;
                    longest[2] = (port > longest[2])
                        ? port
                        : longest[2];
                    longest[1] = 6;
                } else if (vars.data.server[servers[index]].config.encryption === "secure") {
                    port = vars.data.server[servers[index]].ports["secure"].toString().length;
                    longest[2] = (port > longest[2])
                        ? port
                        : longest[2];
                    longest[1] = 6;
                } else {
                    port = vars.data.server[servers[index]].ports["open"].toString().length;
                    longest[2] = (port > longest[2])
                        ? port
                        : longest[2];
                }
                index = index + 1;
            } while (index < servers.length);
            // from servers
            index = 0;
            // server[servers[index]].config.ports = user assigned port value
            // server[servers[index]].ports        = actual system port in use
            do {
                if (vars.data.server[servers[index]].ports !== undefined) {
                    if (vars.data.server[servers[index]].config.encryption === "both") {
                        log_start({
                            conflict: (vars.data.server[servers[index]].ports.open === 0),
                            name: vars.data.server[servers[index]].config.name,
                            type: "open",
                            value: vars.data.server[servers[index]].ports.open
                        });
                        log_start({
                            conflict: (vars.data.server[servers[index]].ports.secure === 0),
                            name: vars.data.server[servers[index]].config.name,
                            type: "secure",
                            value: vars.data.server[servers[index]].ports.secure
                        });
                    } else if (vars.data.server[servers[index]].config.encryption === "open") {
                        log_start({
                            conflict: (vars.data.server[servers[index]].ports.open === 0),
                            name: vars.data.server[servers[index]].config.name,
                            type: "open",
                            value: vars.data.server[servers[index]].ports.open
                        });
                    } else if (vars.data.server[servers[index]].config.encryption === "secure") {
                        log_start({
                            conflict: (vars.data.server[servers[index]].ports.secure === 0),
                            name: vars.data.server[servers[index]].config.name,
                            type: "secure",
                            value: vars.data.server[servers[index]].ports.secure
                        });
                    }
                }
                index = index + 1;
            } while (index < len);

            // from containers
            len = keys.length;
            if (len > 0) {
                const sort = function start_readyServices_startupLogger_sort(a:[number, "tcp"|"udp"], b:[number, "tcp"|"udp"]):-1|1 {
                    if (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])) {
                        return -1;
                    }
                    return 1;
                };
                let index_ports:number = 0,
                    len_ports:number = 0,
                    title:boolean = false;
                index = 0;
                longest = [0, 3, 0];
                keys.sort();
                // find the longest name and longest port
                do {
                    ports = vars.data.containers[keys[index]].ports;
                    len_ports = (ports === null)
                        ? 0
                        : ports.length;
                    if (vars.data.containers[keys[index]].name.length > longest[0]) {
                        longest[0] = vars.data.containers[keys[index]].name.length;
                    }
                    if (len_ports > 0) {
                        index_ports = 0;
                        do {
                            port = ports[index_ports][0].toString().length;
                            longest[2] = (port > longest[2])
                                ? port
                                : longest[2];
                            index_ports = index_ports + 1;
                        } while (index_ports < len_ports);
                    }
                    index = index + 1;
                } while (index < len);
                index = 0;
                do {
                    ports = vars.data.containers[keys[index]].ports;
                    len_ports = (ports === null)
                        ? 0
                        : ports.length;
                    if (len_ports > 0) {
                        if (title === false) {
                            logs.push("");
                            logs.push(heading("Container Ports"));
                            title = true;
                        }
                        ports.sort(sort);
                        index_ports = 0;
                        do {
                            log_start({
                                conflict: false,
                                name: vars.data.containers[keys[index]].name,
                                type: ports[index_ports][1],
                                value: ports[index_ports][0]
                            });
                            index_ports = index_ports + 1;
                        } while (index_ports < len_ports);
                    }
                    index = index + 1;
                } while (index < len);
            }
            // logs.push("");
            // logs.push(heading("Help"));
            // logs.push(`${vars.environment.name.capitalize()} also supports shell interactions.`);
            // logs.push(`Execute with shell argument '${vars.text.cyan}help${vars.text.none}' to see a command list.`);
            log.shell(logs, true);

            if (vars.options.mode === "test-performance") {
                test_index_performance();
            }
        };
    let count_servers:number = 0,
        index:number = 0;
    if (testing === true) {
        server_start(vars.data.server[vars.id.dashboard_server].config.id, callback);
    } else {
        do {
            server_start(vars.data.server[servers[index]].config.id, callback);
            index = index + 1;
        } while (index < total);
    }
    vars.environment.loading = false;
};

export default ready_services;