import Link from 'next/link';

export default function Page() {
  return (
<div style={{"display": "flex", "flexDirection": "column", "gap": "28px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<h1 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "40px", "lineHeight": "1"}}>
{"Business profile"}
</h1>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"✓ Verified business"}
</p>
</div>
<Link href="/onboarding/personal" style={{"border": "0", "borderRadius": "10px", "minHeight": "44px", "padding": "0 18px", "background": "#F2C94C", "color": "#202A25", "fontFamily": "'Space Mono',monospace", "fontWeight": "700", "fontSize": "12px", "alignSelf": "flex-start"}}>
{"Edit profile ▸"}
</Link>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}>
<div data-picture-slot={"contain"} style={{"width": "120px", "height": "120px", "background": "#E3EBE4"}}>
{"Logo"}
</div>
<div data-picture-slot style={{"width": "200px", "height": "120px", "background": "#E3EBE4"}}>
{"Business photo"}
</div>
<div data-picture-slot style={{"width": "200px", "height": "120px", "background": "#E3EBE4"}}>
{"Business photo"}
</div>
<div data-picture-slot style={{"width": "200px", "height": "120px", "background": "#E3EBE4"}}>
{"Business photo"}
</div>
</div>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Name"}
<input placeholder={"Sira Foods"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Category"}
<input placeholder={"Food processing"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Location"}
<input placeholder={"Bori, Khana"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Owner"}
<input placeholder={"Sira Lekia"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Funding interests"}
<input placeholder={"Grant, equipment loan"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
<div style={{"padding": "14px", "background": "#fff"}}>
<label style={{"fontSize": "13px", "fontWeight": "600"}}>
{"Verification"}
<input placeholder={"Verified 4 Dec"} style={{"display": "block", "boxSizing": "border-box", "width": "100%", "minHeight": "44px", "marginTop": "6px", "border": "1px solid #AEB7AE", "borderRadius": "8px", "padding": "0 12px", "font": "inherit"}} />
</label>
</div>
</div>
<h2 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "24px", "lineHeight": "1"}}>
{"Products and services"}
</h2>
<div className="stack-grid" style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "1px", "background": "#E2E6DF", "border": "1px solid #E2E6DF"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#145C3A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Cassava flour"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"5 kg and 25 kg"}
</p>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F2C94C"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Garri"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"White and yellow"}
</p>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "padding": "22px", "background": "#fff", "minWidth": "0"}}>
<i aria-hidden={"true"} style={{"display": "inline-block", "flex": "none", "width": "30px", "height": "30px", "borderRadius": "8px", "background": "#F3A58A"}}>
</i>
<h3 style={{"margin": "0", "fontFamily": "'Bricolage Grotesque',sans-serif", "fontWeight": "600", "letterSpacing": "-.015em", "fontSize": "21px", "lineHeight": "1"}}>
{"Milling service"}
</h3>
<p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "#454F49"}}>
{"Per bag"}
</p>
</div>
</div>
</div>
  );
}
