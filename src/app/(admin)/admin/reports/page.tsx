export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Reports and analytics"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Sample data"}
</p>
</div>
<button style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Export CSV / PDF ▸"}
</button>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Date: 2026 ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"LGA: All ▾"}
</span>
</div>
<div style={{"padding": "10px 14px", "background": "#fff", "border": "1px solid #E2E6DF", "borderRadius": "8px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Community ▾"}
</span>
</div>
</div>
<div className="table-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"212"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Placements"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"47"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Beneficiaries"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"388"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Applications"}
</span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "36px", "lineHeight": "1"}}>
{"2,640"}
</h3>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Centre registrations"}
</span>
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Workforce"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Skilled"}
</span>
</div>
<div style={{"height": "14px", "width": "112px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"56%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Professional"}
</span>
</div>
<div style={{"height": "14px", "width": "78px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"39%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Communities"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Bori"}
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
{"Kpor"}
</span>
</div>
<div style={{"height": "14px", "width": "44px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"22%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Kira"}
</span>
</div>
<div style={{"height": "14px", "width": "28px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"14%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Ogale"}
</span>
</div>
<div style={{"height": "14px", "width": "38px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"19%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Artisans"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Building"}
</span>
</div>
<div style={{"height": "14px", "width": "84px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"42%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Fashion"}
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
{"Auto"}
</span>
</div>
<div style={{"height": "14px", "width": "36px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"18%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Professionals"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Teaching"}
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
{"Health"}
</span>
</div>
<div style={{"height": "14px", "width": "48px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"24%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Finance"}
</span>
</div>
<div style={{"height": "14px", "width": "32px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"16%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Businesses"}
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
{"Employment outcomes"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Hired"}
</span>
</div>
<div style={{"height": "14px", "width": "68px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"34%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Interview"}
</span>
</div>
<div style={{"height": "14px", "width": "42px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"21%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Funding"}
</h3>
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
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Declined"}
</span>
</div>
<div style={{"height": "14px", "width": "36px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"18%"}
</span>
</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "19px", "lineHeight": "1"}}>
{"Registration"}
</h3>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Online"}
</span>
</div>
<div style={{"height": "14px", "width": "152px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"76%"}
</span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<div style={{"width": "96px"}}>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"Centres"}
</span>
</div>
<div style={{"height": "14px", "width": "48px", "background": "#145C3A", "alignSelf": "center"}}>
</div>
<span style={{"fontFamily": "'Space Mono',monospace", "fontSize": "11px"}}>
{"24%"}
</span>
</div>
</div>
</div>
</div>
  );
}
