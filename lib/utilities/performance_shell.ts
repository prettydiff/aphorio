
// powering application mode - performance
// a script to execute a variety of performance tests in test mode
import log from "../core/log.ts";
import os_list from "./os_lists.ts";
import performance from "./performance.ts";
import vars from "../core/vars.ts";

const performance_shell = function utilities_performanceShell():void {
    const servers:string[] = Object.keys(vars.data.server),
        len_servers:number = servers.length;
    let index:number = 0;
    servers.sort(function utilities_performanceShell_serverSort(a:string, b:string):-1|1 {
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
    os_list("main", function utilities_performanceShell_OS(data:socket_data):void {
        vars.os.main = data.data as services_os_main;
        const heading = function utilities_performanceShell_heading(message:string):string {
                return vars.text.underline + message + vars.text.none;
            },
            html_output:String[] = [],
            message = function utilities_performanceShell_message(trial:number):string {
                const word_send:string = (trials[trial][0].measure === "send")
                    ? "send only"
                    : "roundtrip";
                return (trials[trial][0].type === "websocket")
                    ? `WebSocket, ${trials[trial][0].body.length.commas()} byte message, ${word_send}, message segmentation at ${trials[trial][0].frame_body_size.commas()} bytes`
                    : `HTTP, ${(
                        // static header string length
                        484 +
                        // port size after coercion to string
                        vars.test.servers[0].port_open.toString().length +
                        // timeout size after coercion to string
                        Math.max(2000, Math.floor(trials[trial][0].body.length / 1000)).toString.length +
                        // body length after coercion to string
                        trials[trial][0].body.length.toString().length + 
                        // body length
                        trials[trial][0].body.length
                    ).commas()} byte request message size`;
            },
            callback = function utilities_performanceShell_callback(output:services_test_performance_output) {
                const word_send:string = (output.send.trials.length > 0 && output.roundtrip.trials.length < 1)
                        ? "send only"
                        : "roundtrip",
                    pad = function utilities_performanceShell_callback_pad(input:string, size:number, direction:"left"|"right"):string {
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
                index_trial = index_trial + 1;
                log.shell([
                    (output.summary === "Test complete.")
                        ? `${asterisk} ${(word_send === "send only") ? pad((output.send.average / 1e9).commas(), 10, "right") : pad((output.roundtrip.average / 1e9).commas(), 10, "right")} seconds - ${pad(output.quantity_transmit.commas(), 9, "left")} transmissions`
                        : output.summary
                ]);
                html_output.push(`<tr><td>${(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas()}</td><td>${output.quantity_transmit.commas()}</td><td>${output.message_size.commas()}</td></tr>`);
                if (index_trial < len_trial) {
                    performance(trials[index][index_trial], vars.test.servers[0].id, utilities_performanceShell_callback);
                } else {
                    index = index + 1;
                    if (index < len_groups) {
                        setTimeout(function utilities_performanceShell_callback_delay():void {
                            index_trial = 0;
                            len_trial = trials[index].length;
                            html_output.push(`<tr><th colspan="3">${message(index)}</th></tr>`);
                            log.shell([
                                "",
                                vars.text.cyan + message(index) + vars.text.none
                            ]);
                            performance(trials[index][0], vars.test.servers[0].id, utilities_performanceShell_callback);
                        }, 2000);
                    } else {
                        log.shell([
                            "",
                            "All tasks complete!"
                        ]);
                        console.log(html_output.join("\n"));
                        process.exit(0);
                    }
                }
            },
            trials:services_test_performance_input[][] = [
                // ws - 4
                [
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }
                ],
                // ws - 4096
                [
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000000,
                        type: "websocket"
                    }
                ],
                // ws - 16384
                [
                    {
                        body: "test".repeat(16384),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(16384),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(16384),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(16384),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100000,
                        type: "websocket"
                    },
                    // {
                    //     body: "test".repeat(16384),
                    //     call_stack: true,
                    //     encryption: false,
                    //     frame_body_size: 16382,
                    //     location: "127.0.0.1",
                    //     measure: "send",
                    //     port: vars.test.servers[0].port_open,
                    //     quantity_tests: 10,
                    //     quantity_transmit: 1000000,
                    //     type: "websocket"
                    // }
                ],
                // ws - 1024*1024, 16382
                [
                    {
                        body: "test".repeat(1024*1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024*1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }
                ],
                // ws - 1024*1024, 1e6
                [
                    {
                        body: "test".repeat(1024*1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "websocket"
                    },
                    {
                        body: "test".repeat(1024*1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 1e6,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "websocket"
                    }
                ],
                // http - 4
                [
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "http"
                    },
                    {
                        body: "test",
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }
                ],
                // http - 1024
                [
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "http"
                    },
                    {
                        body: "test".repeat(1024),
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }
                ],
                // http - 1024*1024
                [
                    {
                        body: `${"test".repeat(1024*1024)}end!end!end!`,
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 100,
                        type: "http"
                    },
                    {
                        body: `${"test".repeat(1024*1024)}end!end!end!`,
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 1000,
                        type: "http"
                    },
                    {
                        body: `${"test".repeat(1024*1024)}end!end!end!`,
                        call_stack: true,
                        encryption: false,
                        frame_body_size: 16382,
                        location: "127.0.0.1",
                        measure: "send",
                        port: vars.test.servers[0].port_open,
                        quantity_tests: 10,
                        quantity_transmit: 10000,
                        type: "http"
                    }
                ]
            ],
            len_groups:number = trials.length,
            asterisk:string = `${vars.text.angry}*${vars.text.none} `,
            cpu:string =    `${asterisk + vars.text.cyan}CPU${vars.text.none}    - ${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz`,
            memory:string = `${asterisk + vars.text.cyan}Memory${vars.text.none} - ${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free`;
        let index_trial:number = 0,
            len_trial:number = trials[0].length;
        index = 0;
        log.shell([
            "",
            heading("Machine Information"),
            cpu,
            memory
        ]);
        html_output.push(message(0));
        log.shell([
            "",
            vars.text.cyan + message(0) + vars.text.none
        ]);
        performance(trials[0][0], vars.test.servers[0].id, callback);
    });
};

export default performance_shell;