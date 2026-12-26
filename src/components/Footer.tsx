

export default function Footer() {
  return (
<footer className="footer">
<div className="wrap">
<div className="footer-main">
<div className="footer-brand">
<a className="brand" href="#top"><img src="/images/logo.png" width={52} height={52} alt="" /><span>{"Cà Phê Xanh"}</span></a>
<p>{"Authentic Vietnamese Coffee · Premium Matcha · Homemade Tiramisu"}</p>
</div>
<div className="footer-links">
<a href="https://www.facebook.com/caphexanhviet" target="_blank" rel="noopener noreferrer"><strong>{"Facebook "}<svg className="verified" viewBox="0 0 24 24" aria-label="Verified" role="img"><path d="m9 12 2 2 4-4"></path><circle cx="12" cy="12" r="10"></circle></svg></strong><span>{"Verified page, 21K followers"}</span></a>
<a href="https://www.instagram.com/caphexanh.ph/" target="_blank" rel="noopener noreferrer"><strong>{"Instagram"}</strong><span>{"@caphexanh.ph"}</span></a>
<div className="delivery"><strong>{"Shopee Food"}</strong><span>{"Delivery in Quezon City"}</span></div>
</div>
</div>
<div className="footer-bottom">
<p>{"© 2026 Cà Phê Xanh. Quezon City & Santiago City, Philippines."}</p>
<a href="#top">{"Back to top"}</a>
</div>
</div>
</footer>
  );
}
