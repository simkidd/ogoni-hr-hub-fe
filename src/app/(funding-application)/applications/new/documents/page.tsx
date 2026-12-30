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
{"Documents"}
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
<div style={{"padding": "12px", "background": "#F2C94C"}}>
{"● "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Documents"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff"}}>
{"○ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Review"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#145C3A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Business proposal"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"proposal.pdf ✓ uploaded"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Upload ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F2C94C"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Proof of business"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"registration.jpg ✓ uploaded"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Upload ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F3A58A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Equipment quote"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Drop a PDF or JPG here"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Upload ▸"}
</button>
</div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<Link href="/applications/new/business" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#fff", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Back ▸"}
</Link>
<Link href="/applications/new/review" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Continue ▸"}
</Link>
</div>
</div>
  );
}
