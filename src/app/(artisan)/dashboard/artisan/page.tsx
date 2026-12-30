import Link from 'next/link';

export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Welcome, Barile"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"✓ Verified artisan · Bori"}
</p>
</div>
<Link href="/onboarding/professional" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Update skills ▸"}
</Link>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"80%"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Profile complete"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"4"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Saved jobs"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"3"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Applications"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"7"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Contracts open"}
</span>
</div>
</div>
<h2 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "24px", "lineHeight": "1"}}>
{"Recommended jobs"}
</h2>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#145C3A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Pipe welder"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Onne · closes 15 Jan"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Apply ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F2C94C"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Gate fabrication"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Bori · contract"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Apply ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F3A58A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Apprentice trainer"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Kpor · part time"}
</p>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Apply ▸"}
</button>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "0px"}}>
<div style={{"alignSelf": "flex-start", "background": "#fff", "border": "1px solid #E2E6DF", "borderBottom": "0", "padding": "8px 24px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Application status"}
</span>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Role"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Status"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Updated"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Pipe welder"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"● Under review"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"22 Dec"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Gate fabrication"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓ Shortlisted"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"27 Dec"}
</div>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Skills overview"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Welding"}
</span>
</div>
<div style={{"height": "14px", "width": "180px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"90%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Fabrication"}
</span>
</div>
<div style={{"height": "14px", "width": "150px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"75%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Fitting"}
</span>
</div>
<div style={{"height": "14px", "width": "110px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"55%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Recent opportunities"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Welding safety course, 12 Jan"}
<br  />
{"Tool support grant, 31 Jan"}
</p>
</div>
</div>
</div>
  );
}
