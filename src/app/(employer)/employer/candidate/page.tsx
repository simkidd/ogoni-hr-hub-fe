import Image from "next/image";

export default function Page() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        <div
          data-picture-slot
          style={{ width: "170px", height: "170px", background: "#E3EBE4" }}
        >
          {"Photo"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <h1
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "42px",
              lineHeight: "1",
            }}
          >
            {"Dumnamene Obari"}
          </h1>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Electrician · Ogale, Eleme · Available now"}
          </p>
          <div
            style={{
              padding: "5px 10px",
              borderRadius: "8px",
              background: "#DCF3E4",
              alignSelf: "flex-start",
            }}
          >
            <span
              style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
            >
              {"✓ Verified"}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button
              style={{
                border: "0",
                borderRadius: "10px",
                minHeight: "44px",
                padding: "0 18px",
                background: "#F2C94C",
                color: "#202A25",
                fontFamily: "'Space Mono',monospace",
                fontWeight: "700",
                fontSize: "12px",
                alignSelf: "flex-start",
              }}
            >
              {"Contact ▸"}
            </button>
            <button
              style={{
                border: "0",
                borderRadius: "10px",
                minHeight: "44px",
                padding: "0 18px",
                background: "#202A25",
                color: "#fff",
                fontFamily: "'Space Mono',monospace",
                fontWeight: "700",
                fontSize: "12px",
                alignSelf: "flex-start",
              }}
            >
              {"Shortlist ▸"}
            </button>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <div
          style={{
            padding: "10px 14px",
            background: "#fff",
            border: "1px solid #E2E6DF",
            borderRadius: "8px",
          }}
        >
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Solar ▾"}
          </span>
        </div>
        <div
          style={{
            padding: "10px 14px",
            background: "#fff",
            border: "1px solid #E2E6DF",
            borderRadius: "8px",
          }}
        >
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"House wiring ▾"}
          </span>
        </div>
        <div
          style={{
            padding: "10px 14px",
            background: "#fff",
            border: "1px solid #E2E6DF",
            borderRadius: "8px",
          }}
        >
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Fault finding ▾"}
          </span>
        </div>
        <div
          style={{
            padding: "10px 14px",
            background: "#fff",
            border: "1px solid #E2E6DF",
            borderRadius: "8px",
          }}
        >
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Safety ▾"}
          </span>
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
            background: "#fff",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "20px",
              lineHeight: "1",
            }}
          >
            {"Experience"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Tamba Works, 2023–2026"}
            <br />
            {"Independent contractor, 2020–2023"}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "22px",
            background: "#fff",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "20px",
              lineHeight: "1",
            }}
          >
            {"Education"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Technical college, electrical installation"}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "22px",
            background: "#fff",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "20px",
              lineHeight: "1",
            }}
          >
            {"Certifications"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Solar installer (sample)"}
            <br />
            {"Site safety"}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "22px",
            background: "#fff",
            minWidth: "0",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "20px",
              lineHeight: "1",
            }}
          >
            {"Location"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Ogale · willing to travel in Rivers State"}
          </p>
        </div>
      </div>
      <h2
        style={{
          margin: "0",
          fontFamily: "'Bricolage Grotesque',sans-serif",
          fontWeight: "600",
          letterSpacing: "-.015em",
          fontSize: "24px",
          lineHeight: "1",
        }}
      >
        {"Portfolio"}
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <Image
          src="/photos/candidate-work-1.jpg"
          alt="Wiring an electrical distribution board"
          width={280}
          height={180}
          style={{ width: "280px", height: "180px", objectFit: "cover" }}
        />
        <Image
          src="/photos/candidate-work-2.jpg"
          alt="Testing a solar inverter with a digital multimeter"
          width={280}
          height={180}
          style={{ width: "280px", height: "180px", objectFit: "cover" }}
        />
        <div
          data-picture-slot
          style={{ width: "280px", height: "180px", background: "#E3EBE4" }}
        >
          {"Work photo"}
        </div>
      </div>
    </div>
  );
}
