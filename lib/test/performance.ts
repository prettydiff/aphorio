
// powering application mode - performance
// a script to execute a variety of performance tests in test mode
import log from "../core/log.ts";
import os_list from "../utilities/os_lists.ts";
import performance from "../utilities/performance.ts";
import vars from "../core/vars.ts";

const test_performance = function test_performance():void {
    const time_start:bigint = process.hrtime.bigint(),
        servers:string[] = Object.keys(vars.data.server),
        len_servers:number = servers.length;
    let index:number = 0,
        time_trial_start:bigint = 0n;
    servers.sort(function test_performance_serverSort(a:string, b:string):-1|1 {
        if (vars.data.server[a].config.name < vars.data.server[b].config.name) {
            return -1;
        }
        return 1;
    });
    do {
        vars.test.servers.push({
            id: servers[index],
            name: vars.data.server[servers[index]].config.name,
            port_open: vars.data.server[servers[index]].ports.open,
            port_secure: vars.data.server[servers[index]].ports.secure
        });
        index = index + 1;
    } while (index < len_servers);
    vars.id.dashboard_server = vars.test.servers[0].id;
    os_list("main", function test_performance_OS(data:socket_data):void {
        vars.os.main = data.data as services_os_main;
        const heading = function test_performance_heading(message:string):string {
                return vars.text.underline + message + vars.text.none;
            },
            html_output:string[] = [],
            message = function test_performance_message(trial:number, html:boolean):string {
                const word_send:string = (trials[trial][0][0].measure === "send")
                        ? "send only"
                        : "roundtrip",
                    value:string = (trials[trial][0][0].type === "websocket")
                        ? `WebSocket, ${trials[trial][0][1].commas()} byte message, ${word_send}, message segmentation at ${trials[trial][0][0].frame_body_size.commas()} bytes`
                        : `HTTP, ${(
                            // static header string length
                            484 +
                            // port size after coercion to string
                            vars.test.servers[0].port_open.toString().length +
                            // timeout size after coercion to string
                            Math.max(2000, Math.floor(trials[trial][0][1] / 1000)).toString().length +
                            // body length after coercion to string
                            trials[trial][0][1].toString().length +
                            // body length
                            trials[trial][0][1]
                        ).commas()} byte request message size`;
                if (html === true) {
                    return `<tr><th colspan="5">${value}</th></tr>`;
                }
                return value;
            },
            callback = function test_performance_callback(output:services_test_performance_output):void {
                const word_send:string = (output.send.trials.length > 0 && output.roundtrip.trials.length < 1)
                        ? "send only"
                        : "roundtrip",
                    pad = function test_performance_callback_pad(input:string, size:number, direction:"left"|"right"):string {
                        if (input.length < size) {
                            do {
                                if (direction === "left") {
                                    input = ` ${input}`;
                                } else {
                                    input = `${input} `;
                                }
                            } while (input.length < size);
                        }
                        return input;
                    };
                trials[index][index_trial][0].body = "a";
                index_trial = index_trial + 1;
                if (output.summary === "Test complete.") {
                    log.shell([`${asterisk} ${(word_send === "send only") ? pad((output.send.average / 1e9).commas(), 10, "right") : pad((output.roundtrip.average / 1e9).commas(), 10, "right")} seconds - ${pad(output.quantity_transmit.commas(), 9, "left")} transmissions, ${Math.round(output.memory.average).bytes_long()} memory consumed, ${(Number(process.hrtime.bigint() - time_trial_start) / 1e9).commas()} trial time`]);
                    html_output.push("<tr>");
                    // 1 - average time in seconds
                    html_output.push(`    <td>${(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas()}</td>`);
                    // 2 - total memory consumed
                    html_output.push(`    <td>${Math.round(output.memory.average).bytes_long()}</td>`);
                    // 3 - send or roundtrip
                    html_output.push(`    <td>${word_send}</td>`);
                    // 4 - number of transmissions
                    html_output.push(`    <td>${output.quantity_transmit.commas()}</td>`);
                    // 5 - message payload size
                    html_output.push(`    <td>${output.message_size.commas()}</td>`);
                    html_output.push("</tr>");
                } else {
                    log.shell([output.summary]);
                    html_output.push(`<tr><td class="error" colspan="5">Error - ${output.summary}</td></tr>`);
                }
                if (index_trial < len_trial) {
                    performance(test_create(index, index_trial), vars.test.servers[0].id, test_performance_callback);
                } else {
                    index = index + 1;
                    if (index < len_groups) {
                        index_trial = 0;
                        len_trial = trials[index].length;
                        html_output.push(message(index, true));
                        log.shell([
                            "",
                            vars.text.cyan + message(index, false) + vars.text.none
                        ]);
                        time_trial_start = process.hrtime.bigint();
                        performance(test_create(index, 0), vars.test.servers[0].id, test_performance_callback);
                    } else {
                        const output:string[] = [
                            "",
                            "All tasks complete!",
                            `Total execution time: ${(Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()}`,
                            ""
                        ];
                        if (process.argv.includes("html") === true) {
                            html_output[5] = html_output[5].replace("<span>", `<span>${(Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()}`);
                            output.push(html_output.join("\n"))
                        }
                        log.shell(output);
                        process.exit(0);
                    }
                }
            },
            test_create = function test_performance_testCreate(index_primary:number, index_minor:number):services_test_performance_input {
                const test_item:[services_test_performance_input, number] = trials[index_primary][index_minor];
                test_item[0].body = "a".repeat(test_item[1]);
                return test_item[0];
            },
            trials:[services_test_performance_input, number][][] = [
                // ws - 4, send only
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000000,
                        type: "websocket"
                    }, 4]
                ],
                // ws - 4, round trip
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000000,
                        type: "websocket"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "roundtrip",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000000,
                        type: "websocket"
                    }, 4]
                ],
                // ws - 4096
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 4096],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 4096],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 4096],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 4096],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }, 4096],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000000,
                        type: "websocket"
                    }, 4096]
                ],
                // ws - 16384
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 16384],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 16384],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 16384],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 16384],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }, 16384],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000000,
                        type: "websocket"
                    }, 16384]
                ],
                // ws - 1024*1024, 16382
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 1024 * 1024]
                ],
                // ws - 1024*1024, 1e6
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    }, 1024 * 1024]
                ],
                // http - 4
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 2500,
                        type: "http"
                    }, 4],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }, 4]
                ],
                // http - 14024
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    }, 14024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 2500,
                        type: "http"
                    }, 14024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }, 14024]
                ],
                // http - 1024*1024
                [
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 2500,
                        type: "http"
                    }, 1024 * 1024],
                    [{
                        body: "",
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }, 1024 * 1024]
                ]
            ],
            len_groups:number = trials.length,
            asterisk:string = `${vars.text.angry}*${vars.text.none} `,
            os:string =     `${asterisk + vars.text.cyan}OS${vars.text.none}     - ${vars.os.main.os.name} ${vars.os.main.os.release}`,
            cpu:string =    `${asterisk + vars.text.cyan}CPU${vars.text.none}    - ${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz`,
            memory:string = `${asterisk + vars.text.cyan}Memory${vars.text.none} - ${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free`;
        let index_trial:number = 0,
            len_trial:number = trials[0].length;
        if (len_trial > 0) {
            index = 0;
            log.shell([
                "",
                heading("Machine Information"),
                cpu,
                memory,
                os
            ]);
            html_output.push("<ul>");
            html_output.push(`<li><strong>Runtime</strong> <span>${vars.environment.runtime} ${vars.environment.runtime_version}</span></li>`);
            html_output.push(`<li><strong>OS</strong> <span>${vars.os.main.os.name} ${vars.os.main.os.release}</span></li>`);
            html_output.push(`<li><strong>Memory</strong> <span>${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free</span></li>`);
            html_output.push(`<li><strong>CPU</strong> <span>${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz</span></li>`);
            html_output.push("<li><strong>Time</strong> <span></span></li>");
            html_output.push("</ul>");
            html_output.push(message(0, true));
            log.shell([
                "",
                vars.text.cyan + message(0, false) + vars.text.none
            ]);
            time_trial_start = process.hrtime.bigint();
            performance(test_create(0, 0), vars.test.servers[0].id, callback);
        } else {
            log.shell(["No tests in test list."]);
        }
    });
};

export default test_performance;