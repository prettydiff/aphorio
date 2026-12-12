
import http_client from "../http/http_client.ts";
import log from "../core/log.ts";
import node from "../core/node.ts";
import send from "../transmit/send.ts";
import spawn from "../core/spawn.ts";
import vars from "../core/vars.ts";

const test_runner:test_runner = {
    assert: {
        "begins": function test_runner_assert_begins(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const nullable:boolean = (unit.nullable === true && value_actual === null),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                test:boolean = (String(value_actual).indexOf(String(value_test)) === 0);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` begins with ${typeof value_test}\n${value_test}`
                        : ` begins with ${typeof value_test}\n${value_actual.toString().slice(0, String(value_test).length)}\nnot ${typeof value_test}\n${value_test}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "contains": function test_runner_assert_contains(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const s_value:string = String(value_actual),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                s_unit:string = String(value_test),
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (String(value_actual).includes(String(value_test)) === true);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${s_value}\nwhich contains\n${s_unit}`
                        : ` is ${typeof value_actual}\n${s_value}\nwhich does not contain ${typeof value_test}\n${s_unit}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "ends": function test_runner_assert_ends(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const str_value:string = String(value_actual),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                str_unit:string = String(value_test),
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (str_value.indexOf(str_unit) === str_value.length - str_unit.length);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${str_value}\nwhich ends with ${typeof value_test}\n${str_unit}`
                        :  ` ends with\n${str_value.slice(str_value.length - str_unit.length)}\nnot ${typeof value_test}\n${str_unit}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "greater": function test_runner_assert_greater(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const nullable:boolean = (unit.nullable === true && value_actual === null),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                test:boolean = (((typeof value_actual === "bigint" || (typeof value_actual === "string" && (/^\d+n$/).test(String(value_actual)) === true)) && BigInt(value_actual as string) > BigInt(value_test)) || Number(value_actual) > Number(value_test));
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${value_actual}\nwhich is greater than\n${value_test}`
                        : ` is ${typeof value_actual}\n${value_actual}\nwhich is not greater than ${typeof value_test}\n${value_test}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "is": function test_runner_assert_is(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const s_value:string = String(value_actual),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                s_unit:string = String(value_test),
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (value_actual === value_test);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is exactly ${typeof value_test}\n${s_unit}`
                        : ` is ${typeof value_actual}\n${s_value}\nwhich is not ${typeof value_test}\n${s_unit}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "lesser": function test_runner_assert_lesser(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const nullable:boolean = (unit.nullable === true && value_actual === null),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                test:boolean = (((typeof value_actual === "bigint" || (typeof value_actual === "string" && (/^\d+n$/).test(String(value_actual)) === true)) && BigInt(value_actual as string) < BigInt(value_test)) || Number(value_actual) < Number(value_test));
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${value_actual}\nwhich is lesser than ${typeof value_test}\n${value_test}`
                        : ` is ${typeof value_actual}\n${value_actual}\nwhich is not lesser than ${typeof value_test}\n${value_test}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "not": function test_runner_assert_begins(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const s_value:string = String(value_actual),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                s_unit:string = String(value_test),
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (value_actual !== value_test);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${s_value}\nnot ${typeof value_test}\n${s_unit}`
                        : ` is exactly ${typeof value_actual}\n${s_value}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "not contains": function test_runner_assert_notContains(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const s_value:string = String(value_actual),
                value_test:type_test_primitive = test_runner.tools.get_value(value_actual, unit.value),
                s_unit:string = String(value_test),
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (String(value_actual).includes(String(value_test)) === false);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\n${s_value}\nwhich does not contain ${typeof value_test}\n${s_unit}`
                        : ` is ${typeof value_actual}\n${s_value}\nwhich contains ${typeof value_test}\n${s_unit}`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        },
        "numeric": function test_runner_assert_numeric(value_actual:type_test_primitive, unit:test_assertion_command|test_assertion_proxy, location:string):test_assert {
            const n_value:number = (typeof value_actual !== "number")
                    ? Number(value_actual)
                    : value_actual,
                nullable:boolean = (unit.nullable === true && value_actual === null),
                test:boolean = (isNaN(n_value) === false);
            return {
                assessment: (nullable === true)
                    ? " is null, which is accepted"
                    : (test === true)
                        ? ` is ${typeof value_actual}\nis numeric`
                        : ` is ${typeof value_actual}\nis not numeric`,
                error: null,
                location: location,
                pass: (test === true || nullable === true),
                store: unit.store,
                value: value_actual
            };
        }
    },
    count: 0,
    execution: {
        dashboard: function test_runner_executeDashboard():void {
            if (vars.test.browser_start === false) {
                test_runner.tools.browser_open();
                return;
            }
            const item_service:services_test_browser = {
                    index: vars.test.index,
                    magicString: vars.test.magicString,
                    result: null,
                    store: vars.test.store,
                    suite_name: vars.test.list[vars.test.index].name,
                    test: vars.test.list[vars.test.index] as test_item_dom
                },
                payload:socket_data = {
                    data: item_service,
                    service: "services_test_browser"
                };
            send(payload, test_runner.socket, 3);
        },
        proxy: function test_runner_executionProxy():void {
            const proxy_list:test_list_proxy = vars.test.list as test_list_proxy,
                test_item:test_item_proxy = proxy_list[vars.test.index] as test_item_proxy,
                port:number = (function test_runner_executionProxy_port():number {
                    const encrypt:boolean = test_item.request.encryption,
                        port_value:number = Math.floor(Number(test_item.request.port));
                    if (typeof test_item.request.port === "string") {
                        const server_index:number = Number(test_item.request.port.split("_")[1]);
                        if (encrypt === true) {
                            return vars.test.servers[server_index].port_secure;
                        }
                        return vars.test.servers[server_index].port_open;
                    }
                    if (test_item.request.port === undefined) {
                        return null;
                    }
                    if (isNaN(port_value) === true || port_value < 1 || port_value > 65535) {
                        if (encrypt === true) {
                            return 443;
                        }
                        return 80;
                    }
                    return port_value;
                }()),
                host:string = (port === null)
                    ? test_item.request.host
                    : (node.net.isIPv6(test_item.request.host) === true)
                        ? `[${test_item.request.host}]:${port}`
                        : `${test_item.request.host}:${port}`,
                headers:string[] = [
                    `${test_item.request.method} ${test_item.request.resource} HTTP/1.1`,
                    `Host: ${host}`,
                    "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:156.0) Gecko/20100101 Firefox/156.0",
                    "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                    "Accept-Language: en-US,en;q=0.9",
                    "Accept-Encoding: gzip, deflate",
                    "Connection: keep-alive",
                    "Upgrade-Insecure-Requests: 1",
                    "Priority: u=0, i"
                ],
                assertions:test_assert[] = [];
            http_client({
                callback_error: function test_runner_executionProxy_error(socket:socket, error:node_error):void {
                    assertions.push({
                        assessment: "",
                        error: error,
                        location: "",
                        pass: false,
                        store: false,
                        value: "Error"
                    });
                    socket.destroy();
                    test_runner.logger(assertions);
                    test_runner.tools.next();
                },
                callback_response: function test_runner_executionProxy_response(socket:socket, response:Buffer):void {
                    if (socket.closed === false) {
                        const response_string:string = response.toString().replace(/^\s+/, ""),
                            header_index:number = response_string.indexOf("\r\n\r\n"),
                            body:string = response_string.slice(header_index + 4),
                            headers:string = response_string.slice(0, header_index),
                            unit:test_assertion_proxy[] = proxy_list[vars.test.index].unit,
                            len:number = unit.length;
                        let index:number = 0,
                            value:type_test_primitive = null;
                        do {
                            if (unit[index].property === "body") {
                                value = body;
                            } else if (unit[index].property === "encrypted_proxy") {
                                value = vars.test.encrypted_proxy;
                            } else if (unit[index].property === "encrypted_self") {
                                value = (socket.encrypted === true);
                            } else if (unit[index].property === "headers") {
                                value = headers;
                            }
                            if (unit[index].qualifier === "greater" || unit[index].qualifier === "lesser") {
                                value = value.toString().length;
                            }
                            assertions.push(test_runner.assert[unit[index].qualifier](value, unit[index], unit[index].property));
                            index = index + 1;
                        } while (index < len);
                        vars.test.encrypted_proxy = false;
                        socket.destroy();
                        test_runner.logger(assertions);
                        test_runner.tools.next();
                    }
                },
                encryption: test_item.request.encryption,
                host: test_item.request.host,
                port: port,
                message: Buffer.from(`${headers.join("\r\n")}\r\n\r\n${test_item.request.body}`),
                timeout: 1000,
                type: "test-proxy"
            });
        }
    },
    list: function test_runner_list(list:test_list_dom|test_list_proxy, callback:(name:string) => void):void {
        const len_list:number = list.length;
        log.shell(["", "", `Test list ${vars.text.cyan + list.name + vars.text.none}`]);
        vars.test.index = 0;
        vars.test.list = list;
        vars.test.total_lists = vars.test.total_lists + 1;
        vars.test.total_tests = vars.test.total_tests + len_list;
        vars.test.counts[list.name] = {
            assertions: 0,
            assertions_fail: 0,
            tests_attempted: 0,
            tests_failed: 0,
            tests_skipped: 0,
            tests_total: len_list,
            time_end: 0n,
            time_start: process.hrtime.bigint()
        };
        test_runner.count = 0;
        test_runner.tools.callback = callback;
        if (test_runner.execution[vars.test.list.type] === undefined) {
            test_runner.logger([{
                assessment: `Test type not specified for test named '${vars.test.list.name}'.`,
                error: null,
                location: "",
                pass: false,
                store: false,
                value: ""
            }]);
            test_runner.tools.next();
        } else {
            test_runner.execution[vars.test.list.type]();
        }
    },
    logs: [],
    logger: function test_runner_toolsLogger(assertions:test_assert[]):void {
        const logs:string[] = [],
            len:number = assertions.length,
            star:string = `    ${vars.text.angry}*${vars.text.none} `,
            pass:string = `${vars.text.green}Pass${vars.text.none}: `,
            fail:string = `${vars.text.angry}Fail${vars.text.none}: `,
            count = function test_runner_toolsLogger_count():string {
                const padLen:number = vars.test.list.length.toString().length;
                let str:string = String(test_runner.count),
                    strLen:number = str.length;
                if (strLen < padLen) {
                    do {
                        str = ` ${str}`;
                        strLen = strLen + 1;
                    } while (strLen < padLen);
                }
                return str;
            };
        let index:number = 0,
            fail_test:boolean = false;

        // assertions
        if (len > 0) {
            do {
                // add assertion value to store
                if (assertions[index].store === true) {
                    vars.test.store = assertions[index].value;
                }

                // pass or fail report text
                if (assertions[index].pass === true) {
                    logs.push(star + vars.text.green + assertions[index].location + assertions[index].assessment + vars.text.none);
                } else if (assertions[index].error === null) {
                    fail_test = true;
                    if (assertions[index].assessment === "failed to parse output into JSON") {
                        logs.push(`${star + vars.text.red + assertions[index].assessment + vars.text.none}\n${assertions[index].location}`);
                    } else {
                        logs.push(star + vars.text.red + assertions[index].location + assertions[index].assessment + vars.text.none);
                    }
                    vars.test.total_assertions_fail = vars.test.total_assertions_fail + 1;
                    vars.test.counts[vars.test.list.name].assertions_fail = vars.test.counts[vars.test.list.name].assertions_fail + 1;
                } else {
                    fail_test = true;
                    logs.push(star + vars.text.red + assertions[index].error.message + vars.text.none);
                    logs.push(assertions[index].error.stack.replace(assertions[index].error.message, ""));
                    vars.test.total_assertions_fail = vars.test.total_assertions_fail + 1;
                    vars.test.counts[vars.test.list.name].assertions_fail = vars.test.counts[vars.test.list.name].assertions_fail + 1;
                }

                // assertion counts
                vars.test.total_assertions = vars.test.total_assertions + 1;
                vars.test.counts[vars.test.list.name].assertions = vars.test.counts[vars.test.list.name].assertions + 1;
                index = index + 1;
            } while (index < len);
        }
        test_runner.count = test_runner.count + 1;

        // test pass/fail line
        if (fail_test === true) {
            logs.splice(0, 0, `${test_runner.tools.time()} ${count()} ${fail + vars.test.list[vars.test.index].name}`);
            log.shell(logs);
            vars.test.total_tests_fail = vars.test.total_tests_fail + 1;
            vars.test.counts[vars.test.list.name].tests_failed = vars.test.counts[vars.test.list.name].tests_failed + 1;
        } else {
            log.shell([`${test_runner.tools.time()} ${count()} ${pass + vars.test.list[vars.test.index].name}`]);
        }
    },
    receive: function test_runner_receive(socket_data:socket_data):void {
        const data:services_test_browser = socket_data.data as services_test_browser,
            current_test:test_item_dom = vars.test.list[vars.test.index] as test_item_dom,
            results:test_assert[] = data.result,
            interactions:test_event[] = current_test.interaction;
        let index:number = (interactions === null)
                ? 0
                : interactions.length,
            refresh:boolean = false;
        if (index > 0) {
            do {
                index = index - 1;
                if (interactions[index].event === "refresh") {
                    refresh = true;
                    break;
                }
            } while (index > 0);
        }
        test_runner.logger(results);
        if (refresh === false) {
            test_runner.tools.next();
        } else {
            test_runner.tools.get_socket(test_runner.tools.next);
        }
    },
    socket: null,
    tools: {
        browser_open: function test_runner_toolsBrowser():void {
            const browserCommand = function test_runner_toolsBrowser_browserCommand():string {
                    const path:string = `http://localhost:${vars.data.server[vars.id.dashboard_server].ports.open}/?test-dashboard`;
                    if (vars.test.test_browser !== "" && vars.test.test_browser !== null) {
                        if (vars.test.browser_args.length > 0) {
                            return `${vars.commands.open} "${vars.test.test_browser}" "${path}" ${vars.test.browser_args.join(" ")}`;
                        }
                        return `${vars.commands.open} "${vars.test.test_browser}" "${path}"`;
                    }
                    return `${vars.commands.open} "${path}"`;
                };
            vars.test.browser_start = true;
            vars.test.browser_child = spawn(browserCommand(), null, {
                shell: (process.platform === "win32" || process.platform === "cygwin")
                    ? "powershell"
                    : "bash"
            });
            vars.test.browser_child.execute();
            setTimeout(function test_runner_toolsBrowser_delay():void {
                test_runner.tools.get_socket(test_runner.execution.dashboard);
            }, 300);
        },
        callback: null,
        get_socket: function test_runner_getSocket(callback:() => void):void {
            const len:number = vars.data_store.server[vars.id.dashboard_server].sockets_tcp.open.length;
            let index:number = 0;
            if (len === 0) {
                setTimeout(function test_runner_getSocket_delay():void {
                    test_runner_getSocket(callback);
                }, 50);
            } else {
                do {
                    if (vars.data_store.server[vars.id.dashboard_server].sockets_tcp.open[index].common.type_primary === "ws") {
                        test_runner.socket = vars.data_store.server[vars.id.dashboard_server].sockets_tcp.open[index];
                        callback();
                        return;
                    }
                    index = index + 1;
                } while (index < len);
                setTimeout(function test_runner_getSocket_delay():void {
                    test_runner_getSocket(callback);
                }, 50);
            }
        },
        get_value: function test_runner_getValue(value_actual:type_test_primitive, value_test:type_test_primitive|type_test_primitive[]):type_test_primitive {
            if (Array.isArray(value_test) === true) {
                const index:number = (value_test as type_test_primitive[]).indexOf(value_actual);
                if (index > -1) {
                    return value_test[index];
                }
                return JSON.stringify(value_test);
            }
            return value_test as type_test_primitive;
        },
        next: function test_runner_toolsNext():void {
            vars.test.index = vars.test.index + 1;
            vars.test.counts[vars.test.list.name].tests_attempted = vars.test.counts[vars.test.list.name].tests_attempted + 1;
            if ((vars.options["stop-on-fail"] === true && vars.test.counts[vars.test.list.name].assertions_fail > 0) || vars.test.index === vars.test.list.length) {
                const skipped:number = vars.test.list.length - vars.test.index;
                vars.test.counts[vars.test.list.name].tests_skipped = vars.test.counts[vars.test.list.name].tests_skipped + skipped;
                vars.test.total_tests_skipped = vars.test.total_tests_skipped + skipped;
                vars.test.counts[vars.test.list.name].time_end = process.hrtime.bigint();
                test_runner.tools.callback(vars.test.list.name);
            } else {
                if (vars.test.list[vars.test.index] === null) {
                    vars.test.counts[vars.test.list.name].tests_skipped = vars.test.counts[vars.test.list.name].tests_skipped + 1;
                    vars.test.total_tests_skipped = vars.test.total_tests_skipped + 1;
                    test_runner_toolsNext();
                } else if (vars.test.list[vars.test.index] === undefined) {
                    test_runner_toolsNext();
                } else {
                    if (test_runner.execution[vars.test.list.type] !== undefined) {
                        test_runner.execution[vars.test.list.type]();
                    }
                }
            }
        },
        time: function test_runner_toolsTime():string {
            return `${vars.text.cyan}${process.hrtime.bigint().time_elapsed(vars.test.counts[vars.test.list.name].time_start)}${vars.text.none}`;
        }
    }
};

export default test_runner;