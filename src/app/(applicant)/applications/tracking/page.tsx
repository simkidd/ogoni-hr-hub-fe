export default function Page() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <h1
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "40px",
              lineHeight: "1",
            }}
          >
            {"Application OG-0418"}
          </h1>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Cassava processing grant · ₦750,000"}
          </p>
        </div>
      </div>
      <div
        className="table-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,minmax(0,1fr))",
          gap: "1px",
          background: "#E2E6DF",
          border: "1px solid #E2E6DF",
        }}
      >
        <div style={{ padding: "12px", background: "#DCF3E4" }}>
          {"✓ "}
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Submitted"}
          </span>
        </div>
        <div style={{ padding: "12px", background: "#F2C94C" }}>
          {"● "}
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Under review"}
          </span>
        </div>
        <div style={{ padding: "12px", background: "#fff" }}>
          {"○ "}
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Shortlisted"}
          </span>
        </div>
        <div style={{ padding: "12px", background: "#fff" }}>
          {"○ "}
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Approved / Rejected"}
          </span>
        </div>
      </div>
      <div
        style={{
          display: "inline-flex",
          gap: "8px",
          alignItems: "center",
          background: "#202A25",
          padding: "5px 8px",
          alignSelf: "flex-start",
        }}
      >
        <i
          aria-hidden={"true"}
          style={{
            display: "inline-block",
            flex: "none",
            width: "14px",
            height: "14px",
            borderRadius: "2px",
            background: "#fff",
          }}
        ></i>
        <b
          style={{
            fontFamily: "'Space Mono',monospace",
            fontSize: "24px",
            background: "#FF8A4C",
            color: "#202A25",
            padding: "0 6px",
          }}
        >
          {"#under review"}
        </b>
      </div>
      <p
        style={{
          margin: "0",
          fontSize: "14px",
          lineHeight: "1.5",
          color: "#454F49",
        }}
      >
        {
          "A screening officer is checking your documents. Nothing is needed from you."
        }
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
        <div
          style={{
            alignSelf: "flex-start",
            background: "#fff",
            border: "1px solid #E2E6DF",
            borderBottom: "0",
            padding: "8px 24px",
          }}
        >
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"History"}
          </span>
        </div>
        <div
          className="stack-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: "1px",
            background: "#E2E6DF",
            border: "1px solid #E2E6DF",
          }}
        >
          <div style={{ padding: "12px", background: "#F3F5F0" }}>
            <span
              style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
            >
              {"Date"}
            </span>
          </div>
          <div style={{ padding: "12px", background: "#F3F5F0" }}>
            <span
              style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
            >
              {"Event"}
            </span>
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"22 Dec"}
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"Screening started"}
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"18 Dec"}
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"Submitted"}
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"16 Dec"}
          </div>
          <div
            style={{
              padding: "12px",
              background: "#fff",
              fontSize: "13px",
              minWidth: "0",
            }}
          >
            {"Draft created"}
          </div>
        </div>
      </div>
      <div
        className="stack-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,minmax(0,1fr))",
          gap: "1px",
          background: "#E2E6DF",
          border: "1px solid #E2E6DF",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "22px",
            background: "#DCF3E4",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "22px",
              lineHeight: "1",
            }}
          >
            {"✓ Approved"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"You will see the amount and next steps."}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "22px",
            background: "#FBE0DA",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "22px",
              lineHeight: "1",
            }}
          >
            {"✕ Not selected"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"You will see the reason and other programmes."}
          </p>
        </div>
      </div>
    </div>
  );
}
