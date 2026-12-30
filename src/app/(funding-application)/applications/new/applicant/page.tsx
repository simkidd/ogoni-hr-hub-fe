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
{"Programme and applicant"}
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
<div style={{"padding": "12px", "background": "#F2C94C"}}>
{"● "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Applicant"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff"}}>
{"○ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Business"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff"}}>
{"○ "}
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Funding"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff"}}>
{"○ "}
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
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(1,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#145C3A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Programme"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Agro-processing Support · up to ₦750,000 · closes 31 Jan"}
</p>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Applicant"}
<input placeholder={"Sira Lekia"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Phone"}
<input placeholder={"0803 000 0000"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"LGA"}
<input placeholder={"Khana"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Community"}
<input placeholder={"Bori"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#fff", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Back ▸"}
</button>
<Link href="/applications/new/business" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Continue ▸"}
</Link>
</div>
</div>
  );
}
