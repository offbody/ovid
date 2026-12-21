import { Link } from "../router";

export default function PrivacyPolicy() {
  return (
    <main className="legalPage sectionPad">
      <Link className="wordmark dark" href="/">OVID <span>REAL ESTATE</span></Link>
      <p className="sectionKicker">Legal / Privacy</p>
      <h1>Privacy policy</h1>
      <div className="legalCopy">
        <p>Ovid Real Estate respects your privacy. When you contact us, we use the information you provide solely to answer your enquiry and arrange requested property services.</p>
        <p>For questions about personal information, contact <a href="mailto:info@ovid-group.com">info@ovid-group.com</a>.</p>
      </div>
    </main>
  );
}
