import Link from 'next/link';

export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Cassava processing grant"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Review and submit"}
</p>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Save draft ▸"}
</button>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(6,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#DCF3E4"}}>
{"✓ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Programme"}
</span>
</div>
<div style={{"padding": "12px", "background": "#DCF3E4"}}>
{"✓ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Applicant"}
</span>
</div>
<div style={{"padding": "12px", "background": "#DCF3E4"}}>
{"✓ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Business"}
</span>
</div>
<div style={{"padding": "12px", "background": "#DCF3E4"}}>
{"✓ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Funding"}
</span>
</div>
<div style={{"padding": "12px", "background": "#DCF3E4"}}>
{"✓ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Documents"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F2C94C"}}>
{"● "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Review"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Item"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Your answer"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Applicant"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Sira Lekia"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Business"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Sira Foods"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Amount"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"₦750,000"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Use"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Dryer and packaging"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Documents"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"3 attached"}
</div>
</div>
<div style={{"padding": "5px 10px", "borderRadius": "8px", "background": "#fff", "alignSelf": "flex-start"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"☐ I confirm these details are true"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<Link href="/applications/new/documents" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#fff", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Back ▸"}
</Link>
<Link href="/applications/tracking" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Submit application ▸"}
</Link>
</div>
</div>
  );
}
