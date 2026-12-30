export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Overview"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"All figures are sample data"}
</p>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Export report ▸"}
</button>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"11,000"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Registered"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"4,180"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Verified"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"3,900"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Artisans"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"2,700"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Professionals"}
</span>
</div>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"3,100"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Job seekers"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"1,450"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Entrepreneurs"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"820"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Businesses"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"96"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Employers"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"64"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Active jobs"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"12"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Funding programmes"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"388"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Grant applications"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Registration by LGA"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Khana"}
</span>
</div>
<div style={{"height": "14px", "width": "76px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"38%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Gokana"}
</span>
</div>
<div style={{"height": "14px", "width": "62px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"31%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Tai"}
</span>
</div>
<div style={{"height": "14px", "width": "34px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"17%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Eleme"}
</span>
</div>
<div style={{"height": "14px", "width": "28px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"14%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Registration growth"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Sep"}
</span>
</div>
<div style={{"height": "14px", "width": "60px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"30%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Oct"}
</span>
</div>
<div style={{"height": "14px", "width": "96px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"48%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Nov"}
</span>
</div>
<div style={{"height": "14px", "width": "140px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"70%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Dec"}
</span>
</div>
<div style={{"height": "14px", "width": "190px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"95%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Workforce"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Artisans"}
</span>
</div>
<div style={{"height": "14px", "width": "88px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"44%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Professionals"}
</span>
</div>
<div style={{"height": "14px", "width": "62px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"31%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Students"}
</span>
</div>
<div style={{"height": "14px", "width": "50px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"25%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Employment status"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Employed"}
</span>
</div>
<div style={{"height": "14px", "width": "82px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"41%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Self"}
</span>
</div>
<div style={{"height": "14px", "width": "54px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"27%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Seeking"}
</span>
</div>
<div style={{"height": "14px", "width": "64px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"32%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Business categories"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Trade"}
</span>
</div>
<div style={{"height": "14px", "width": "80px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"40%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Agro"}
</span>
</div>
<div style={{"height": "14px", "width": "70px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"35%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Services"}
</span>
</div>
<div style={{"height": "14px", "width": "50px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"25%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Funding applications"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Submitted"}
</span>
</div>
<div style={{"height": "14px", "width": "120px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"60%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Review"}
</span>
</div>
<div style={{"height": "14px", "width": "56px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"28%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Approved"}
</span>
</div>
<div style={{"height": "14px", "width": "24px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"12%"}
</span>
</div>
</div>
</div>
</div>
  );
}
