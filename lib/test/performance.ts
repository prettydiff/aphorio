
// powering application mode - performance
// a script to execute a variety of performance tests in test mode
import file from "../utilities/file.ts";
import log from "../core/log.ts";
import os_list from "../utilities/os_lists.ts";
import performance from "../utilities/performance.ts";
import spawn from "../core/spawn.ts";
import vars from "../core/vars.ts";

const test_performance = function test_performance():void {
    const total_time:bigint = process.hrtime.bigint(),
        trials:[services_test_performance_input, number][][] = [
            // ws - 4, send only
            [
                [{
                    body: "",
                    encryption: false,
                    frame_body_size: 16382,
                    location: "127.0.0.1",
                    measure: "send",
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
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
                    port: 0,
                    quantity_tests: 10,
                    quantity_transmit: 10000,
                    type: "http"
                }, 1024 * 1024]
            ]
        ],
        servers:string[] = Object.keys(vars.data.server),
        len_servers:number = servers.length,
        secondary:string = (vars.environment.runtime === "bun")
            ? "node --version"
            : "bun --version",
        flags:store_flag = {
            both: false,
            primary: false,
            main: false,
            secondary: false,
            secondary_test: false
        },
        indexes:store_number = {
            bun: 0,
            node: 0,
            total: 0
        },
        versions:store_string = {
            node: "",
            bun: ""
        },
        begin = function test_performance_begin():void {
           if (flags.main === true && flags.secondary_test === true) {
                const time_start:bigint = process.hrtime.bigint(),
                    span:"5"|"7" = (flags.both === true)
                        ? "7"
                        : "5",
                    heading = function test_performance_begin_heading(message:string):string {
                        return vars.text.underline + message + vars.text.none;
                    },
                    error_output:string[] = [],
                    html_output:string[] = [],
                    secondary_output:[string, string][] = [],
                    message = function test_performance_begin_message(trial:number, html:boolean):string {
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
                            return `<tr><th colspan="${span}">${value}</th></tr>`;
                        }
                        return value;
                    },
                    callback = function test_performance_begin_callback(output:services_test_performance_output):void {
                        const word_send:string = (output.send.trials.length > 0 && output.roundtrip.trials.length < 1)
                                ? "send only"
                                : "roundtrip",
                            pad = function test_performance_begin_callback_pad(input:string, size:number, direction:"left"|"right"):string {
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
                        // test complete, no error
                        if (output.summary === "Test complete.") {
                            log.shell([`${asterisk} ${(word_send === "send only") ? pad((output.send.average / 1e9).commas(), 10, "right") : pad((output.roundtrip.average / 1e9).commas(), 10, "right")} seconds - ${pad(output.quantity_transmit.commas(), 11, "left")} transmissions, ${Math.round(output.memory.average).bytes_long()} memory consumed, ${(Number(process.hrtime.bigint() - time_trial_start) / 1e9).commas()} trial time`]);
                            if (flags.primary === true) {
                                html_output.push("<tr>");
                                if (flags.both === true) {
                                    if (vars.environment.runtime === "bun") {
                                        // 1 - bun average time in seconds
                                        html_output.push(`    <td>${(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas()}</td>`);
                                        // 2 - bun total memory consumed
                                        html_output.push(`    <td>${Math.round(output.memory.average).bytes_long()}</td>`);
                                        // 1a - node average time in seconds
                                        html_output.push("<td></td>");
                                        // 2a - node total memory consumed
                                        html_output.push("<td></td>");
                                    } else {
                                        // 1 - bun average time in seconds
                                        html_output.push("<td></td>");
                                        // 2 - bun total memory consumed
                                        html_output.push("<td></td>");
                                        // 1a - node average time in seconds
                                        html_output.push(`    <td>${(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas()}</td>`);
                                        // 2a - node total memory consumed
                                        html_output.push(`    <td>${Math.round(output.memory.average).bytes_long()}</td>`);
                                    }
                                } else {
                                    // 1 - average time in seconds
                                    html_output.push(`    <td>${(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas()}</td>`);
                                    // 2 - total memory consumed
                                    html_output.push(`    <td>${Math.round(output.memory.average).bytes_long()}</td>`);
                                }
                                // 3 - send or roundtrip
                                html_output.push(`    <td>${word_send}</td>`);
                                // 4 - number of transmissions
                                html_output.push(`    <td>${output.quantity_transmit.commas()}</td>`);
                                // 5 - message payload size
                                html_output.push(`    <td>${output.message_size.commas()}</td>`);
                                html_output.push("</tr>");
                            } else {
                                secondary_output.push([(word_send === "send only") ? (output.send.average / 1e9).commas() : (output.roundtrip.average / 1e9).commas(), Math.round(output.memory.average).bytes_long()]);
                            }
                        // test complete, with unexpected result
                        } else {
                            log.shell([`${asterisk} ${output.summary}`]);
                            if (flags.primary === true) {
                                if (flags.both === true) {
                                    error_count = error_count + 1;
                                    error_output.push(`<li id="error-${error_count}">${error_count}. ${output.summary}</li>`);
                                    if (vars.environment.runtime === "bun") {
                                        // 1 - bun average time in seconds
                                        html_output.push(`    <td class="error">Error <sup><a href="#error-${error_count}">${error_count}</a></sup></td>`);
                                        // 2 - bun total memory consumed
                                        html_output.push("    <td class=\"error\">Error</td>");
                                        // 1a - node average time in seconds
                                        html_output.push("<td></td>");
                                        // 2a - node total memory consumed
                                        html_output.push("<td></td>");
                                    } else {
                                        // 1 - bun average time in seconds
                                        html_output.push("<td></td>");
                                        // 2 - bun total memory consumed
                                        html_output.push("<td></td>");
                                        // 1a - node average time in seconds
                                        html_output.push(`    <td class="error">Error <sup><a href="#error-${error_count}">${error_count}</a></sup></td>`);
                                        // 2a - node total memory consumed
                                        html_output.push("    <td class=\"error\"<>Error</td>");
                                    }
                                } else {
                                    html_output.push(`<tr><td class="error" colspan="${span}">Error - ${output.summary}</td></tr>`);
                                }
                            } else {
                                secondary_output.push([output.summary, ""]);
                            }
                        }
                        // more trials in the given trial group
                        if (index_trial < len_trial) {
                            performance(test_create(index, index_trial), vars.test.servers[0].id, test_performance_begin_callback);
                        // all tests in the given trail group complete
                        } else {
                            index = index + 1;
                            // more trail groups remaining
                            if (index < len_groups) {
                                index_trial = 0;
                                len_trial = trials[index].length;
                                if (flags.primary === true) {
                                    html_output.push(message(index, true));
                                }
                                log.shell([
                                    "",
                                    vars.text.cyan + message(index, false) + vars.text.none
                                ]);
                                time_trial_start = process.hrtime.bigint();
                                performance(test_create(index, 0), vars.test.servers[0].id, test_performance_begin_callback);
                            // all trial groups complete
                            } else {
                                const final = function test_performance_callback_final(secondary_time:string):void {
                                    const output:string[] = [
                                        "",
                                        "All tasks complete!"
                                    ];
                                    if (flags.both === true) {
                                        if (vars.environment.runtime === "bun") {
                                            output.push(`bun execution time: ${primary_time}`);
                                            output.push(`node execution time: ${secondary_time}`);
                                        } else {
                                            output.push(`bun execution time: ${secondary_time}`);
                                            output.push(`node execution time: ${primary_time}`);
                                        }
                                        output.push(`Total execution time: ${(Number(process.hrtime.bigint() - total_time) / 1e9).time_elapsed()}`);
                                    } else {
                                        output.push(`${vars.environment.runtime} execution time: ${(Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()}`);
                                    }
                                    if (error_output.length === 1) {
                                        error_output.push("<li>none</li>");
                                    }
                                    error_output.push("</ul>");
                                    html_output.push("</tbody></table>");
                                    html_output.push("");
                                    file.write({
                                        callback: null,
                                        contents: (flags.both === true)
                                            ? html_output.join("\n") + error_output.join("\n")
                                            : html_output.join("\n"),
                                        location: `${vars.path.project.replace(`${vars.path.sep}test-proxy`, "")}test-dashboard${vars.path.sep}performance.html`,
                                        section: "test-automation"
                                    });
                                    output.push("\u0007\u0007");
                                    log.shell(output);
                                    process.exit(0);
                                };
                                if (flags.both === true) {
                                    const command:string = (vars.environment.runtime === "bun")
                                            ? "npm run test-performance-node secondary"
                                            : "npm run test-performance-bun secondary",
                                        secondary:core_module_spawn = spawn(command, function test_performance_callback_secondary(output:core_spawn_output):void {
                                            const output_secondary:[string, string][] = JSON.parse(output.stderr),
                                                len:number = html_output.length;
                                            let index_html:number = 0,
                                                index_secondary:number = 0;
                                            do {
                                                if (html_output[index_html] === "<td></td>") {
                                                    if (output_secondary[index_secondary][1] === "") {
                                                        error_count = error_count + 1;
                                                        error_output.push(`<li id="error-${error_count}">${error_count}. ${output_secondary[index_secondary][0]}</li>`);
                                                        html_output[index_html] = `    <td class="error">Error <sup><a href="#error-${error_count}">${error_count}</a></sup></td>`;
                                                        html_output[index_html + 1] = "    <td class=\"error\">Error</td>";
                                                    } else {
                                                        html_output[index_html] = `    <td>${output_secondary[index_secondary][0]}</td>`;
                                                        html_output[index_html + 1] = `    <td>${output_secondary[index_secondary][1]}</td>`;
                                                    }
                                                    index_html = index_html + 1;
                                                    index_secondary = index_secondary + 1;
                                                }
                                                index_html = index_html + 1;
                                            } while (index_html < len);
                                            if (vars.environment.runtime === "bun") {
                                                html_output[indexes.bun] = html_output[indexes.bun].replace("<span></span>", `<span>${primary_time}</span>`);
                                                html_output[indexes.node] = html_output[indexes.node].replace("<span></span>", `<span>${output_secondary[output_secondary.length - 1][1]}</span>`);
                                            } else {
                                                html_output[indexes.bun] = html_output[indexes.bun].replace("<span></span>", `<span>${output_secondary[output_secondary.length - 1][1]}</span>`);
                                                html_output[indexes.node] = html_output[indexes.node].replace("<span></span>", `<span>${primary_time}</span>`);
                                            }
                                            html_output[indexes.total] = html_output[indexes.total].replace("<span></span>", `<span>${(Number(process.hrtime.bigint() - total_time) / 1e9).time_elapsed()}</span>`);
                                            final(output_secondary[output_secondary.length - 1][1]);
                                        });
                                    primary_time = (Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed();
                                    log.shell([
                                        "",
                                        `${vars.text.cyan}Primary runtime is complete. Starting secondary runtime.${vars.text.none}`,
                                        "\u0007"
                                    ]);
                                    secondary.execute();
                                    secondary.spawn.stdout.pipe(process.stdout);
                                } else if (flags.secondary === true) {
                                    secondary_output.push(["", (Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()]);
                                    process.stderr.write(JSON.stringify(secondary_output));
                                    process.exit(0);
                                } else {
                                    html_output[indexes[vars.environment.runtime]] = html_output[indexes[vars.environment.runtime]].replace("<span></span>", `<span>${(Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()}</span>`);
                                    final("");
                                }
                            }
                        }
                    },
                    test_create = function test_performance_begin_testCreate(index_primary:number, index_minor:number):services_test_performance_input {
                        const test_item:[services_test_performance_input, number] = trials[index_primary][index_minor];
                        test_item[0].body = "a".repeat(test_item[1]);
                        test_item[0].port = (test_item[0].encryption === true)
                            ? vars.test.servers[0].port_secure
                            : vars.test.servers[0].port_open;
                        return test_item[0];
                    },
                    len_groups:number = trials.length,
                    asterisk:string = `${vars.text.angry}*${vars.text.none} `,
                    os:string =     `${asterisk + vars.text.cyan}OS${vars.text.none}     - ${vars.os.main.os.name} ${vars.os.main.os.release}`,
                    cpu:string =    `${asterisk + vars.text.cyan}CPU${vars.text.none}    - ${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz`,
                    memory:string = `${asterisk + vars.text.cyan}Memory${vars.text.none} - ${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free`;
                let index_trial:number = 0,
                    error_count:number = 0,
                    len_trial:number = trials[0].length,
                    primary_time:string = "";
                if (flags.primary === true) {
                    flags.html = true;
                }
                if (len_trial > 0) {
                    index = 0;
                    log.shell([
                        "",
                        heading("Machine Information"),
                        cpu,
                        memory,
                        os
                    ]);
                    if (flags.primary === true) {
                        error_output.push("<h4>Errors</h4><ul>");
                        html_output.push("<ul>");
                        html_output.push(`<li><strong>Start Time</strong> <span>${Date.now().dateTime(true, new Date().getTimezoneOffset() / 60)}</span></li>`);
                        if (flags.both === true) {
                            html_output.push(`<li><strong>Runtime</strong> <span>bun ${versions.bun}</span></li>`);
                            html_output.push(`<li><strong>Runtime</strong> <span>node ${versions.node}</span></li>`);
                        } else {
                            html_output.push(`<li><strong>Runtime</strong> <span>${vars.environment.runtime} ${vars.environment.runtime_version}</span></li>`);
                        }
                        html_output.push(`<li><strong>OS</strong> <span>${vars.os.main.os.name} ${vars.os.main.os.release}</span></li>`);
                        html_output.push(`<li><strong>Memory</strong> <span>${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free</span></li>`);
                        html_output.push(`<li><strong>CPU</strong> <span>${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz</span></li>`);
                        if (flags.both === true) {
                            indexes.bun = html_output.length;
                            html_output.push("<li><strong>Execution Time bun</strong> <span></span></li>");
                            indexes.node = html_output.length;
                            html_output.push("<li><strong>Execution Time node</strong> <span></span></li>");
                            indexes.total = html_output.length;
                            html_output.push("<li><strong>Execution Time total</strong> <span></span></li>");
                        } else {
                            indexes[vars.environment.runtime] = html_output.length;
                            html_output.push(`<li><strong>Execution Time ${vars.environment.runtime}</strong> <span></span></li>`);
                        }
                        html_output.push("</ul>");
                        html_output.push("<table><thead><tr>");
                        if (flags.both === true || vars.environment.runtime === "bun") {
                            html_output.push("<th>Bun Time (seconds)</th>");
                            html_output.push("<th>Bun Memory (bytes)</th>");
                        }
                        if (flags.both === true || vars.environment.runtime === "node") {
                            html_output.push("<th>Node Time (seconds)</th>");
                            html_output.push("<th>Node Memory (bytes)</th>");
                        }
                        html_output.push("<th>Test Type</th>");
                        html_output.push("<th>Message Quantity</th>");
                        html_output.push("<th>Payload Size (bytes)</th>");
                        html_output.push("</tr></thead><tbody>");
                        html_output.push(message(0, true));
                    }
                    log.shell([
                        "",
                        vars.text.cyan + message(0, false) + vars.text.none
                    ]);
                    time_trial_start = process.hrtime.bigint();
                    performance(test_create(0, 0), vars.test.servers[0].id, callback);
                } else {
                    log.shell(["No tests in test list."]);
                }
            }
        };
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
    if (process.argv.includes("secondary") === true) {
        flags.both = false;
        flags.secondary = true;
        flags.secondary_test = true;
        begin();
    } else if (process.argv.includes("primary") === true) {
        flags.primary = true;
        spawn(secondary, function test_performance_secondary(output:core_spawn_output):void {
            if ((/^v?\d+\.\d+\.\d+\s+$/).test(output.stdout) === true) {
                if (vars.environment.runtime === "bun") {
                    versions.bun = vars.environment.runtime_version;
                    versions.node = output.stdout.replace(/\s+$/, "");
                } else {
                    versions.bun = output.stdout.replace(/\s+$/, "");
                    versions.node = vars.environment.runtime_version
                }
                flags.both = true;
            } else {
                versions[vars.environment.runtime] = vars.environment.runtime_version;
            }
            flags.secondary_test = true;
            begin();
        }).execute();
    } else {
        flags.primary = true;
        flags.secondary_test = true;
        begin();
    }
    os_list("main", function test_performance_OS(data:socket_data):void {
        vars.os.main = data.data as services_os_main;
        flags.main = true;
        begin();
    });
};

export default test_performance;