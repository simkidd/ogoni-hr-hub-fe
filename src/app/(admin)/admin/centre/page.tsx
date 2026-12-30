export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Bori Centre"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Officer T. Bari · Khana"}
</p>
</div>
<button type="button" disabled style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"+ New registration (planned)"}
</button>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"980"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Total"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"14"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Today"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"23"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Pending"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#145C3A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Register artisan"}
</h3>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Start ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F2C94C"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Register professional"}
</h3>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Start ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F3A58A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Register entrepreneur"}
</h3>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Start ▸"}
</button>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#7BA58B"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Register business"}
</h3>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#DCF3E4", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Start ▸"}
</button>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(1,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Search existing individual"}
<input placeholder={"Name or phone number"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Name"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Needs"}
</span>
</div>
<div style={{"padding": "12px", "background": "#F3F5F0"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Action"}
</span>
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Kabari Nwibe"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Photo"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Update profile"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Mene Kpakol"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"LGA"}
</div>
<div style={{"padding": "12px", "background": "#fff", "fontSize": "13px", "minWidth": "0"}}>
{"Update profile"}
</div>
</div>
</div>
  );
}
