
const test_listPerformance = function test_listPerformance():[services_test_performance_input, number][][] {
    const trials:[services_test_performance_input, number][][] = [
        // // ws - 4, send only
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000000,
        //         type: "websocket"
        //     }, 4]
        // ],
        // // ws - 4, round trip
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000000,
        //         type: "websocket"
        //     }, 4],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "roundtrip",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000000,
        //         type: "websocket"
        //     }, 4]
        // ],
        // // ws - 4096
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "websocket"
        //     }, 4096],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000,
        //         type: "websocket"
        //     }, 4096],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "websocket"
        //     }, 4096],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000,
        //         type: "websocket"
        //     }, 4096],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000000,
        //         type: "websocket"
        //     }, 4096],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000000,
        //         type: "websocket"
        //     }, 4096]
        // ],
        // // ws - 16384
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "websocket"
        //     }, 16384],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000,
        //         type: "websocket"
        //     }, 16384],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "websocket"
        //     }, 16384],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000,
        //         type: "websocket"
        //     }, 16384],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000000,
        //         type: "websocket"
        //     }, 16384],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000000,
        //         type: "websocket"
        //     }, 16384]
        // ],
        // // ws - 1024*1024, 16382
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "websocket"
        //     }, 1024 * 1024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 1000,
        //         type: "websocket"
        //     }, 1024 * 1024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "websocket"
        //     }, 1024 * 1024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100000,
        //         type: "websocket"
        //     }, 1024 * 1024]
        // ],
        // ws - 1024*1024, 1e6
        [
            // [{
            //     body: "",
            //     encryption: false,
            //     frame_body_size: 1e6,
            //     location: "127.0.0.1",
            //     measure: "send",
            //     port: 0,
            //     quantity_tests: 10,
            //     quantity_transmit: 100,
            //     type: "websocket"
            // }, 1024 * 1024],
            // [{
            //     body: "",
            //     encryption: false,
            //     frame_body_size: 1e6,
            //     location: "127.0.0.1",
            //     measure: "send",
            //     port: 0,
            //     quantity_tests: 10,
            //     quantity_transmit: 1000,
            //     type: "websocket"
            // }, 1024 * 1024],
            // [{
            //     body: "",
            //     encryption: false,
            //     frame_body_size: 1e6,
            //     location: "127.0.0.1",
            //     measure: "send",
            //     port: 0,
            //     quantity_tests: 10,
            //     quantity_transmit: 10000,
            //     type: "websocket"
            // }, 1024 * 1024],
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
        // // http - 14024
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "http"
        //     }, 14024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 2500,
        //         type: "http"
        //     }, 14024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "http"
        //     }, 14024]
        // ],
        // // http - 1024*1024
        // [
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 100,
        //         type: "http"
        //     }, 1024 * 1024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 2500,
        //         type: "http"
        //     }, 1024 * 1024],
        //     [{
        //         body: "",
        //         encryption: false,
        //         frame_body_size: 16382,
        //         location: "127.0.0.1",
        //         measure: "send",
        //         port: 0,
        //         quantity_tests: 10,
        //         quantity_transmit: 10000,
        //         type: "http"
        //     }, 1024 * 1024]
        // ]
    ];
    return trials;
};

export default test_listPerformance;