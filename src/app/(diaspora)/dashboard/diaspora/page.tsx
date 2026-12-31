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
            {"Welcome, Dr Nwibe"}
          </h1>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Finance · London · from Bodo, Gokana"}
          </p>
        </div>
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
          {"Offer mentorship ▸"}
        </button>
      </div>
      <div
        className="stack-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,minmax(0,1fr))",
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
              fontSize: "36px",
              lineHeight: "1",
            }}
          >
            {"3"}
          </h3>
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Mentees"}
          </span>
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
              fontSize: "36px",
              lineHeight: "1",
            }}
          >
            {"14"}
          </h3>
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Connections"}
          </span>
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
              fontSize: "36px",
              lineHeight: "1",
            }}
          >
            {"2"}
          </h3>
          <span
            style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px" }}
          >
            {"Saved ventures"}
          </span>
        </div>
      </div>
      <div
        className="stack-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,minmax(0,1fr))",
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
            {"Mentorship"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"4 people request finance guidance"}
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
            {"Open ▸"}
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
            {"Investment"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Bodo Fresh seeks cold storage"}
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
            {"Open ▸"}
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
            {"Business connections"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Sira Foods wants export advice"}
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
            {"Open ▸"}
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
            {"Talent discovery"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"12 accountants match"}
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
            {"Open ▸"}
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
              background: "#202A25",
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
            {"Community impact"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Sponsor a Kpor training cohort"}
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
            {"Open ▸"}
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
              background: "#E75A9B",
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
            {"My professional profile"}
          </h3>
          <p
            style={{
              margin: "0",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "#454F49",
            }}
          >
            {"Public and verified"}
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
            {"Open ▸"}
          </button>
        </div>
      </div>
    </div>
  );
}
