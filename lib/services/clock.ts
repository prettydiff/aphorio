
import broadcast from "../transmit/broadcast.ts";
import node from "../core/node.ts";
import vars from "../core/vars.ts";

const clock = function services_clock():void {
    const now:number = Date.now(),
        mem:number = (vars.options.mode === "server")
            ? node.os.freemem() / 10
            : node.os.freemem(),
        payload:services_status_clock = {
            time_local: now,
            time_zulu: (now + (new Date().getTimezoneOffset() * 60000))
        };
    broadcast(vars.id.dashboard_server, "dashboard", {
        data: payload,
        service: "services_status_clock"
    });
    vars.environment.writable = mem;
    setTimeout(services_clock, 950);
};

export default clock;