
// powering application mode - performance
// a script to execute a variety of performance tests in test mode
import file from "../../utilities/file.ts";
import list_performance from "./list_performance.ts";
import log from "../../core/log.ts";
import os_list from "../../utilities/os_lists.ts";
import performance from "../../utilities/performance.ts";
import spawn from "../../core/spawn.ts";
import vars from "../../core/vars.ts";

const test_performance = function test_performance():void {
    const total_time:bigint = process.hrtime.bigint(),
        trials:[services_test_performance_input, number][][] = list_performance(),
        servers:string[] = Object.keys(vars.data.server),
        secondary:string = (vars.environment.runtime === "bun")
            ? "node --version"
            : "bun --version",
        flags:store_flag = {
            both: false,
            negative: false,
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
                group_heading = function test_performance_begin_groupHeading(trial:number, html:boolean):string {
                    const word_send:string = (trials[trial][0][0].measure === "send")
                            ? "send only"
                            : "roundtrip",
                        value:string = (trials[trial][0][0].type === "websocket")
                            ? `${trial + 1} of ${len_groups}, WebSocket, ${trials[trial][0][1].commas()} byte message, ${word_send}, message segmentation at ${trials[trial][0][0].frame_body_size.commas()} bytes`
                            : `${trial + 1} of ${len_groups}, HTTP, ${(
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
                    const word_send:string = (trials[index][index_trial][0].measure === "send")
                            ? "send only"
                            : "roundtrip",
                        pass:boolean = (output.summary === "Test complete."),
                        delay:number = (pass === true)
                            ? 2000
                            : 5000,
                        groups_complete = function test_performance_begin_callback_groupsComplete():void {
                            const final = function test_performance_callback_final(secondary_time:string):void {
                                const html_report:string = (function test_performance_callback_final_HTMLReport():string {
                                    html_output.push("</tbody></table>");
                                    html_output.push("");
                                    if (error_output.length === 1) {
                                        error_output.push("<li>none</li>");
                                    }
                                    error_output.push("</ul>");
                                    return (flags.both === true)
                                        ? html_output.join("\n") + error_output.join("\n")
                                        : html_output.join("\n");
                                }());
                                file.write({
                                    callback: function test_performance_callback_final_writeCallback():void {
                                        const output:string[] = (function test_performance_callback_final_output():string[] {
                                            const list:string[] = [
                                                "",
                                                "All tasks complete!"
                                            ];
                                            if (flags.both === true) {
                                                if (vars.environment.runtime === "bun") {
                                                    list.push(`bun execution time: ${primary_time}`);
                                                    list.push(`node execution time: ${secondary_time}`);
                                                } else {
                                                    list.push(`bun execution time: ${secondary_time}`);
                                                    list.push(`node execution time: ${primary_time}`);
                                                }
                                                list.push(`Total execution time: ${(Number(process.hrtime.bigint() - total_time) / 1e9).time_elapsed()}`);
                                            } else {
                                                list.push(`${vars.environment.runtime} execution time: ${(Number(process.hrtime.bigint() - time_start) / 1e9).time_elapsed()}`);
                                            }
                                            list.push("\u0007\u0007");
                                            return list;
                                        }());
                                        log.shell(output);
                                        process.exit(0);
                                    },
                                    contents: html_report,
                                    location: `${vars.path.project.replace(`${vars.path.sep}test-proxy`, "")}test-dashboard${vars.path.sep}performance.html`,
                                    section: "test-automation"
                                });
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
                                                    error_output.push(`    <li id="error-${error_count}">${error_count}. ${output_secondary[index_secondary][0]}</li>`);
                                                    html_output[index_html] = `    <td class="error">Error <sup><a href="#error-${error_count}">${error_count}</a></sup></td>`;
                                                    html_output[index_html + 1] = "    <td class=\"error\">Error</td>";
                                                } else {
                                                    html_output[index_html] = `    <td>${output_secondary[index_secondary][0]}</td>`;
                                                    if (output_secondary[index_secondary][1].charAt(0) === "-") {
                                                        if (flags.negative === true) {
                                                            html_output[index_html + 1] = `    <td class="negative">${output_secondary[index_secondary][1]}</td>`;
                                                        } else {
                                                            flags.negative = true;
                                                            error_count = error_count + 1;
                                                            error_output.push(`    <li id="error-${error_count}">${error_count}. Node.js can occasionally report negative memory consumption at the conclusion of a test due to language garbage collection of memory.</li>`);
                                                            html_output[index_html + 1] = `    <td class="negative">${output_secondary[index_secondary][1]}<sup><a href="#error-${error_count}">${error_count}</a></sup></td>`;
                                                        }
                                                    }
                                                    html_output[index_html + 1] = `    <td>${output_secondary[index_secondary][1]}</td>`;
                                                }
                                                index_html = index_html + 1;
                                                index_secondary = index_secondary + 1;
                                            }
                                            index_html = index_html + 1;
                                        } while (index_html < len);
                                        // execution times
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
                        },
                        groups_next = function test_performance_begin_callback_groupsNext():void {
                            index_trial = 0;
                            len_trial = trials[index].length;
                            if (flags.primary === true) {
                                html_output.push(group_heading(index, true));
                            }
                            log.shell([
                                "",
                                vars.text.cyan + group_heading(index, false) + vars.text.none
                            ]);
                            time_trial_start = process.hrtime.bigint();
                            setTimeout(function test_performance_begin_callback_delay_trialGroupError():void {
                                performance(test_create(index, 0), vars.test.servers[0].id, test_performance_begin_callback);
                            }, delay);
                        },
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
                        },
                        test_fail = function test_performance_begin_callback_testFail():void {
                            log.shell([`${asterisk} Error - ${output.summary}`]);
                            if (flags.primary === true) {
                                if (flags.both === true) {
                                    error_count = error_count + 1;
                                    error_output.push(`    <li id="error-${error_count}">${error_count}. ${output.summary}</li>`);
                                    html_output.push("<tr>");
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
                                        html_output.push("    <td class=\"error\">Error</td>");
                                    }
                                    // 3 - send or roundtrip
                                    html_output.push(`    <td>${word_send}</td>`);
                                    // 4 - number of transmissions
                                    html_output.push(`    <td>${output.quantity_transmit.commas()}</td>`);
                                    // 5 - message payload size
                                    html_output.push(`    <td>${output.message_size.commas()}</td>`);
                                    html_output.push("</tr>");
                                } else {
                                    html_output.push(`<tr><td class="error" colspan="${span}">Error - ${output.summary}</td></tr>`);
                                }
                            } else {
                                secondary_output.push([output.summary, ""]);
                            }
                        },
                        test_pass = function test_performance_begin_callback_testPass():void {
                            log.shell([`${asterisk} ${(word_send === "send only") ? pad((output.send.average / 1e9).commas(), 12, "left") : pad((output.roundtrip.average / 1e9).commas(), 12, "left")} seconds - ${pad(output.quantity_transmit.commas(), 11, "left")} transmissions, ${Math.round(output.memory.average).bytes_long()} memory consumed, ${(Number(process.hrtime.bigint() - time_trial_start) / 1e9).commas()} trial time`]);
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
                                        if (output.memory.average < 0) {
                                            if (flags.negative === true) {
                                                html_output.push(`    <td class="negative">${Math.round(output.memory.average).bytes_long()}</td>`);
                                            } else {
                                                flags.negative = true;
                                                error_count = error_count + 1;
                                                error_output.push(`    <li id="error-${error_count}">${error_count}. Node.js can occasionally report negative memory consumption at the conclusion of a test due to language garbage collection of memory.</li>`);
                                                html_output.push(`    <td class="negative">${Math.round(output.memory.average).bytes_long()}<sup><a href="#error-${error_count}">${error_count}</a></sup></td>`);
                                            }
                                        } else {
                                            html_output.push(`    <td>${Math.round(output.memory.average).bytes_long()}</td>`);
                                        }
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
                        };
                    trials[index][index_trial][0].body = "a";
                    index_trial = index_trial + 1;
                    if (pass === true) {
                        test_pass();
                    } else {
                        test_fail();
                    }
                    if (index_trial < len_trial) {
                        setTimeout(function test_performance_begin_callback_delay_trialError():void {
                            performance(test_create(index, index_trial), vars.test.servers[0].id, test_performance_begin_callback);
                        }, delay);
                    } else {
                        index = index + 1;
                        if (index < len_groups) {
                            groups_next();
                        } else {
                            groups_complete();
                        }
                    }
                },
                test_create = function test_performance_begin_testCreate(index_primary:number, index_minor:number):services_test_performance_input {
                    const test_item:[services_test_performance_input, number] = trials[index_primary][index_minor];
                    test_item[0].body = "a".repeat(test_item[1]);
                    test_item[0].measure = (test_item[0].type === "http")
                        ? "roundtrip"
                        : test_item[0].measure;
                    test_item[0].port = (test_item[0].encryption === true)
                        ? vars.test.servers[0].port_secure
                        : vars.test.servers[0].port_open;
                    return test_item[0];
                },
                preamble = function test_performance_begin_preamble():void {
                    const  now:string = Date.now().dateTime(true, new Date().getTimezoneOffset() / 60),
                        os:string =         `${asterisk + vars.text.cyan}OS${vars.text.none}         - ${vars.os.main.os.name} ${vars.os.main.os.release}`,
                        cpu:string =        `${asterisk + vars.text.cyan}CPU${vars.text.none}        - ${vars.os.main.machine.cpu.name} at ${vars.os.main.machine.cpu.frequency}MHz`,
                        memory:string =     `${asterisk + vars.text.cyan}Memory${vars.text.none}     - ${vars.os.main.machine.memory.total.bytes()} at ${vars.os.main.machine.memory.speed}, ${vars.os.main.machine.memory.free.bytes()} free`,
                        start_time:string = `${asterisk + vars.text.cyan}Start Time${vars.text.none} - ${now}`;
                    if (len_trial > 0) {
                        index = 0;
                        log.shell([
                            "",
                            heading("Machine Information"),
                            cpu,
                            memory,
                            os,
                            start_time
                        ]);
                        if (flags.primary === true) {
                            error_output.push("<h4>Information</h4><ul>");
                            html_output.push("<ul>");
                            html_output.push(`<li><strong>Start Time</strong> <span>${now}</span></li>`);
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
                            html_output.push("<table>");
                            html_output.push("<thead><tr>");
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
                            html_output.push("</tr></thead>");
                            html_output.push("<tbody>");
                            html_output.push(group_heading(0, true));
                        }
                        log.shell([
                            "",
                            vars.text.cyan + group_heading(0, false) + vars.text.none
                        ]);
                        time_trial_start = process.hrtime.bigint();
                        performance(test_create(0, 0), vars.test.servers[0].id, callback);
                    } else {
                        log.shell(["No trail groups or no tests in the first trial group."]);
                    }
                },
                len_groups:number = trials.length,
                asterisk:string = `${vars.text.angry}*${vars.text.none} `;
            let index:number = 0,
                index_trial:number = 0,
                error_count:number = 0,
                len_trial:number = (len_groups > 0)
                    ? trials[0].length
                    : 0,
                primary_time:string = "";
            preamble();
        },
        begin_test = function test_performance_beginTest():void {
           if (flags.main === true && flags.secondary_test === true) {
                if (flags.primary === true) {
                    flags.html = true;
                }
                begin();
            }
        };
    let time_trial_start:bigint = 0n;
    vars.test.servers.push({
        id: servers[0],
        name: vars.data.server[servers[0]].config.name,
        port_open: vars.data.server[servers[0]].ports.open,
        port_secure: vars.data.server[servers[0]].ports.secure
    });
    vars.id.dashboard_server = servers[0];
    // is secondary?
    if (process.argv.includes("secondary") === true) {
        flags.both = false;
        flags.secondary = true;
        flags.secondary_test = true;
        begin_test();
    // is primary?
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
            begin_test();
        }).execute();
    // default
    } else {
        flags.primary = true;
        flags.secondary_test = true;
        begin_test();
    }
    os_list("main", function test_performance_OS(data:socket_data):void {
        vars.os.main = data.data as services_os_main;
        flags.main = true;
        begin_test();
    });
};

export default test_performance;