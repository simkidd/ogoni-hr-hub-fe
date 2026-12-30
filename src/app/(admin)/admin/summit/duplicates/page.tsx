export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Review duplicate"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"1 of 212"}
</p>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "22px", "lineHeight": "1"}}>
{"Leyira Deebom"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"0803 ··· 4411"}
<br  />
{"Kpor · Tailor"}
</p>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "22px", "lineHeight": "1"}}>
{"L. Deebom"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"0803 ··· 4411"}
<br  />
{"Kpor · Designer"}
</p>
</div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Merge records ▸"}
</button>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#fff", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Keep both ▸"}
</button>
</div>
<h2 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "26px", "lineHeight": "1"}}>
{"Classify record"}
</h2>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Artisan ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Professional ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Entrepreneur ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Business owner ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Student ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Job seeker ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Other ▾"}
</span>
</div>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#145C3A", "color": "#fff", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Save and next ▸"}
</button>
</div>
  );
}
