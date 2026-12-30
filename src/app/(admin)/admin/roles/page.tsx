export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Roles and permissions"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Who can do what"}
</p>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Invite user ▸"}
</button>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(5,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Permission"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Administrator"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Registration officer"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Verification officer"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Funding reviewer"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Register people"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Verify profiles"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Review grants"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Export data"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Manage users"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"✓"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"–"}
</div>
</div>
</div>
  );
}
