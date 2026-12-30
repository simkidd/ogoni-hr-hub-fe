export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Leyira Deebom"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"● Pending verification"}
</p>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Approve verification ▸"}
</button>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Phone"}
<input placeholder={"0803 000 4411"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"LGA / community"}
<input placeholder={"Gokana, Kpor"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Occupation"}
<input placeholder={"Designer"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Experience"}
<input placeholder={"5 years"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "0px"}}>
<div style={{"alignSelf": "flex-start", "background": "#fff", "border": "1px solid #E2E6DF", "borderBottom": "0", "padding": "8px 24px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Documents"}
</span>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"File"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Status"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"National ID"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓ Checked"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Trade certificate"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"● To review"}
</div>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "0px"}}>
<div style={{"alignSelf": "flex-start", "background": "#fff", "border": "1px solid #E2E6DF", "borderBottom": "0", "padding": "8px 24px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Registration history"}
</span>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Date"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Event"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"By"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"5 Dec"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Registered at Kpor centre"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Officer Bari"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"6 Dec"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Documents added"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Member"}
</div>
</div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#fff", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Request changes ▸"}
</button>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#FBE0DA", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Reject ▸"}
</button>
</div>
</div>
  );
}
