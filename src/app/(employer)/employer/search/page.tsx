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
            {"Electricians"}
          </h1>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"24 candidates"}
          </p>
        </div>
      </div>
      <div
        className="stack-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(1,minmax(0,1fr))",
          gap: "1px",
          background: "#E2E6DF",
          border: "1px solid #E2E6DF",
        }}
      >
        <div style={{ padding: "14px", background: "#fff" }}>
          <label style={{ fontSize: "13px", fontWeight: "600" }}>
            {"Search"}
            <input
              placeholder={"electrician"}
              style={{
                display: "block",
                boxSizing: "border-box",
                width: "100%",
                minHeight: "44px",
                marginTop: "6px",
                border: "1px solid #AEB7AE",
                borderRadius: "8px",
                padding: "0 12px",
                font: "inherit",
              }}
            />
          </label>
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
            {"LGA: Eleme ▾"}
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
            {"Community ▾"}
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
            {"Skills ▾"}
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
            {"Experience: 3+ ▾"}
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
            {"Verified ▾"}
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
            {"Available ▾"}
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
          <i
            aria-hidden={"true"}
            style={{
              display: "inline-block",
              flex: "none",
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              background: "#145C3A",
            }}
          ></i>
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "21px",
              lineHeight: "1",
            }}
          >
            {"Dumnamene Obari"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Ogale · 6 years"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Solar, wiring"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"✓ Verified"}
          </p>
          <button
            style={{
              border: "0",
              borderRadius: "10px",
              minHeight: "44px",
              padding: "0 18px",
              background: "#DCF3E4",
              color: "#202A25",
              fontFamily: "'Space Mono',monospace",
              fontWeight: "700",
              fontSize: "12px",
              alignSelf: "flex-start",
            }}
          >
            {"Shortlist ▸"}
          </button>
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
          <i
            aria-hidden={"true"}
            style={{
              display: "inline-block",
              flex: "none",
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              background: "#F2C94C",
            }}
          ></i>
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "21px",
              lineHeight: "1",
            }}
          >
            {"Mene Kpakol"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Alesa · 4 years"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Industrial panels"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"✓ Verified"}
          </p>
          <button
            style={{
              border: "0",
              borderRadius: "10px",
              minHeight: "44px",
              padding: "0 18px",
              background: "#DCF3E4",
              color: "#202A25",
              fontFamily: "'Space Mono',monospace",
              fontWeight: "700",
              fontSize: "12px",
              alignSelf: "flex-start",
            }}
          >
            {"Shortlist ▸"}
          </button>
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
          <i
            aria-hidden={"true"}
            style={{
              display: "inline-block",
              flex: "none",
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              background: "#F3A58A",
            }}
          ></i>
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "21px",
              lineHeight: "1",
            }}
          >
            {"Lenu Barikor"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Onne · 3 years"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"House wiring"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Available"}
          </p>
          <button
            style={{
              border: "0",
              borderRadius: "10px",
              minHeight: "44px",
              padding: "0 18px",
              background: "#DCF3E4",
              color: "#202A25",
              fontFamily: "'Space Mono',monospace",
              fontWeight: "700",
              fontSize: "12px",
              alignSelf: "flex-start",
            }}
          >
            {"Shortlist ▸"}
          </button>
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
          <i
            aria-hidden={"true"}
            style={{
              display: "inline-block",
              flex: "none",
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              background: "#7BA58B",
            }}
          ></i>
          <h3
            style={{
              margin: "0",
              fontFamily: "'Bricolage Grotesque',sans-serif",
              fontWeight: "600",
              letterSpacing: "-.015em",
              fontSize: "21px",
              lineHeight: "1",
            }}
          >
            {"Deebom Saro"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Ogale · 8 years"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Maintenance"}
          </p>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"✓ Verified"}
          </p>
          <button
            style={{
              border: "0",
              borderRadius: "10px",
              minHeight: "44px",
              padding: "0 18px",
              background: "#DCF3E4",
              color: "#202A25",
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
  );
}
