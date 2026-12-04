

const test_listProxy = function test_listProxy():test_list_proxy {
    const list_proxy:test_list_proxy = [
        {
            name: "Expecting a 404, no page in assets directory of test server",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/no_file_here.txt",
                timeout: 1000
            },
            unit: [
                {
                    property: "headers",
                    qualifier: "contains",
                    value: "404 NOT FOUND"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 2000
                }
            ]
        },
        {
            name: "Request directory list of /folder/",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/path/",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<h2>Directory List - /folder/</h2>"
                },
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<td class=\"file-name\"><span class=\"icon\">🗎</span> <a href=\"http://localhost:0/folder/style.css\">style.css</a></td>"
                },
                {
                    property: "body",
                    qualifier: "greater",
                    value: 20000
                }
            ]
        },
        {
            name: "Request directory list of /folder/ without trailing slash",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/path",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<h2>Directory List - /folder/</h2>"
                },
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<td class=\"file-name\"><span class=\"icon\">🗎</span> <a href=\"http://localhost:0/folder/style.css\">style.css</a></td>"
                },
                {
                    property: "body",
                    qualifier: "greater",
                    value: 20000
                }
            ]
        },
        {
            name: "Redirect asset from /google_1 to google.com without the scheme or slash",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_1",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                }
            ]
        },
        {
            name: "Do not redirect asset from /google_1.png to google.com",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_1.png",
                timeout: 1000
            },
            unit: [
                {
                    property: "headers",
                    qualifier: "contains",
                    value: "404 NOT FOUND"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 2000
                }
            ]
        },
        {
            name: "Redirect asset from /google_8.png to google.com/.png",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_8.png",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "The requested URL <code>/.png/</code> was not found on this server."
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 2000
                }
            ]
        },
        {
            name: "Redirect asset from /google_8 to google.com/",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_8",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                }
            ]
        },
        {
            name: "Redirect asset from /google_2 to google.com without slash",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_2",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                }
            ]
        },
        {
            name: "Redirect asset from /google_3 to google.com with scheme and slash",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_3",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                }
            ]
        },
        {
            name: "Redirect asset from /google_4 to google.com with scheme and slash and encryption from scheme",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_4",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: true
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Redirect asset from /google_4 to google.com with scheme and slash and encryption from rule",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_5",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: true
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Redirect asset from /google_6 to google.com using rules sorted by priority",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/google_6",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: true
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Redirect POST method for google to GET at google",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "POST",
                port: "server_0",
                resource: "/google_7",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<TITLE>301 Moved</TITLE></HEAD><BODY>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 1e3
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: true
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Provide new path for test.localhost subdomain only",
            request: {
                body: "test body",
                encryption: false,
                host: "test.localhost",
                method: "GET",
                port: "server_3",
                resource: "/",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<h2><em>Everything</em> in One Place!</h2>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 5500
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: false
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Ensures that subdomain rules do not effect parent domains",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_3",
                resource: "/servers.json",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "begins",
                    value: "[{\"activate\":true,\"domain_local\":[\"127.0.0.1\",\"::1\"],\"encryption\":\"both\",\"message_segmentation\":1000000,\"mutual_tls\":false,\"name\":\"server_0\""
                },
                {
                    property: "body",
                    qualifier: "greater",
                    value: 5000
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: false
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Redirect folder to different server",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/folder_1/",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "<title>Aphorio - Docker and Site Management</title>"
                },
                {
                    property: "body",
                    qualifier: "lesser",
                    value: 5500
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: false
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        },
        {
            name: "Redirect resource in folder to a different server",
            request: {
                body: "test body",
                encryption: false,
                host: "localhost",
                method: "GET",
                port: "server_0",
                resource: "/folder_1/style.css",
                timeout: 1000
            },
            unit: [
                {
                    property: "body",
                    qualifier: "contains",
                    value: "button:disabled{background:var(--background_textarea);box-shadow:-0.05em -0.05em 0.1em var(--background_textarea);color:var(--border-color);opacity:0.5}"
                },
                {
                    property: "body",
                    qualifier: "greater",
                    value: 250000
                },
                {
                    property: "encrypted_proxy",
                    qualifier: "is",
                    value: false
                },
                {
                    property: "encrypted_self",
                    qualifier: "is",
                    value: false
                }
            ]
        }
    ];
    list_proxy.name = "proxy object";
    list_proxy.type = "proxy";
    return list_proxy;
};

export default test_listProxy;