import React from "react";

export default function FleetMock() {
  const nav = ["Dashboard", "Vehicles", "Drivers", "Trips", "Accounts", "Reports"];
  const stats = [
    ["Vehicles", "24"],
    ["Active Trips", "9"],
    ["Income", "₹4.2L"],
    ["Expenses", "₹1.8L"],
  ];
  const rows = [
    ["T-1042", "Innova", "HYD → VJA", "Running"],
    ["T-1041", "Dzire", "VJA → RJY", "Done"],
    ["T-1040", "Tempo", "HYD → TNI", "Done"],
    ["T-1039", "Ertiga", "RJY → VZG", "Pending"],
  ];

  return (
    <div className="fleet-wrap" aria-hidden="true">
      <div className="fleet">
        <aside>
          <b>
            NRK Fleet
            <br />
            Suite
          </b>
          {nav.map((n, i) => (
            <span key={n} className={i === 0 ? "on" : ""}>
              {n}
            </span>
          ))}
        </aside>
        <section>
          <header>
            <strong>Dashboard</strong>
            <em>Trips · Vehicles · Accounts</em>
          </header>
          <div className="f-stats">
            {stats.map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <div className="f-main">
            <div className="f-table">
              <div className="f-th">
                <span>Trip</span>
                <span>Vehicle</span>
                <span>Route</span>
                <span>Status</span>
              </div>
              {rows.map((r) => (
                <div className="f-tr" key={r[0]}>
                  {r.map((c, i) => (
                    <span key={i} className={i === 3 ? `st ${c.toLowerCase()}` : ""}>
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="f-chart">
              {[46, 62, 40, 78, 58, 88, 70].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
