import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: "noindex",
};

export default function Styleguide() {
  return (
    <main className="container" style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}>
      <h1 className="display-xl" style={{ marginBottom: "var(--section-space)" }}>Styleguide</h1>
      <p className="body-lg" style={{ marginBottom: "var(--section-space)", maxWidth: "68ch" }}>
        This page displays all design tokens, typography styles, and UI primitives for review.
        It is hidden from search engines (noindex).
      </p>

      {/* Colors */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Colors</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
          <ColorSwatch name="--color-maroon" value="#6E1423" />
          <ColorSwatch name="--color-maroon-deep" value="#4A0D18" />
          <ColorSwatch name="--color-black" value="#111010" />
          <ColorSwatch name="--color-white" value="#FFFFFF" />
          <ColorSwatch name="--color-paper" value="#F6F2EE" />
          <ColorSwatch name="--color-ink" value="#111010" />
          <ColorSwatch name="--color-hairline" value="rgba(17,16,16,0.16)" />
          <ColorSwatch name="--color-line-track" value="rgba(17,16,16,0.14)" />
          <ColorSwatch name="--color-line-fill" value="#6E1423" />
        </div>
      </section>

      {/* Typography */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Typography Scale</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <TypeSample label="Display XL" className="display-xl" text="Excellence and Faithful Service" />
          <TypeSample label="Display LG" className="display-lg" text="An icon of excellence" />
          <TypeSample label="H1" className="h1" text="Kanga High School" style={{ fontSize: "var(--text-h1)", lineHeight: "var(--text-h1-lh)" }} />
          <TypeSample label="H2" className="h2" text="Senior School Pathways" style={{ fontSize: "var(--text-h2)", lineHeight: "var(--text-h2-lh)" }} />
          <TypeSample label="H3" className="h3" text="STEM Pathway" style={{ fontSize: "var(--text-h3)", lineHeight: "var(--text-h3-lh)" }} />
          <TypeSample label="Body LG" className="body-lg" text="Kanga High School (Kanga Senior School) is a public boys boarding Cluster 1 school in Rongo, Migori County, Kenya." style={{ fontSize: "var(--text-body-lg)", lineHeight: "var(--text-body-lg-lh)" }} />
          <TypeSample label="Body" className="body" text="Established in 1985 through the initiative of the late Hezekiah Oyugi, the school has grown to become a national leader in academic excellence." style={{ fontSize: "var(--text-body)", lineHeight: "var(--text-body-lh)" }} />
          <TypeSample label="Eyebrow" className="eyebrow" text="About Kanga" />
          <TypeSample label="Quote (Serif)" className="quote serif" text="Excellence and Faithful Service" />
        </div>
      </section>

      {/* Fonts */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Font Families</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <FontSample name="Sans (DM Sans)" className="sans" text="The quick brown fox jumps over the lazy dog. 0123456789" />
          <FontSample name="Serif (Instrument Serif)" className="serif" text="The quick brown fox jumps over the lazy dog. 0123456789" />
          <FontSample name="Script (Playwrite CZ)" className="script" text="The quick brown fox jumps over the lazy dog." />
        </div>
      </section>

      {/* Buttons */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Buttons</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <button className="btn btn-primary">Primary Button</button>
          <button className="btn btn-outline">Outline Button</button>
          <button className="btn btn-on-dark">On Dark Button</button>
          <button className="btn btn-primary" disabled>Disabled Primary</button>
        </div>
      </section>

      {/* Links */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Links</h2>
        <p style={{ fontSize: "var(--text-body-lg)" }}>
          <a href="#">Standard link with animated underline</a>
        </p>
      </section>

      {/* Form Fields */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Form Fields</h2>
        <div style={{ maxWidth: "400px" }}>
          <div className="field" style={{ marginBottom: "1.5rem" }}>
            <label className="field-label" htmlFor="sample-input">Sample Input</label>
            <input className="field-input" id="sample-input" type="text" placeholder="Enter text..." />
          </div>
          <div className="field" style={{ marginBottom: "1.5rem" }}>
            <label className="field-label" htmlFor="sample-email">Email Address</label>
            <input className="field-input" id="sample-email" type="email" placeholder="you@example.com" />
            <span className="field-hint">We will never share your email.</span>
          </div>
          <div className="field" style={{ marginBottom: "1.5rem" }}>
            <label className="field-label" htmlFor="sample-textarea">Message</label>
            <textarea className="field-textarea" id="sample-textarea" rows={4} placeholder="Your message..."></textarea>
          </div>
          <div className="field" style={{ marginBottom: "1.5rem" }}>
            <label className="field-label" htmlFor="sample-error">Field with Error</label>
            <input className="field-input" id="sample-error" type="text" style={{ borderBottomColor: "var(--color-maroon)", borderBottomWidth: "2px" }} />
            <span className="field-error">This field is required.</span>
          </div>
        </div>
      </section>

      {/* Hairlines & Rules */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Hairlines & Rules</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <hr className="rule" />
          <hr className="rule rule-short" />
          <hr className="rule rule-maroon" />
          <div style={{ background: "var(--color-black)", padding: "2rem" }}>
            <hr className="rule rule-white" />
          </div>
        </div>
      </section>

      {/* Focus States */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Focus States</h2>
        <p>Tab through these elements to see focus styles:</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <button className="btn btn-primary">Focusable Button</button>
          <a href="#" className="btn btn-outline">Focusable Link</a>
          <input className="field-input" style={{ width: "200px" }} placeholder="Focusable input" />
        </div>
      </section>

      {/* Container & Grid */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Container & Grid</h2>
        <div className="container" style={{ background: "var(--color-paper)", padding: "2rem" }}>
          <div className="grid" style={{ marginTop: "1rem" }}>
            <div style={{ gridColumn: "span 12", background: "var(--color-maroon)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>12 columns (mobile)</div>
            <div style={{ gridColumn: "span 6", background: "var(--color-ink)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>6 columns</div>
            <div style={{ gridColumn: "span 6", background: "var(--color-ink)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>6 columns</div>
            <div style={{ gridColumn: "span 4", background: "var(--color-maroon)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>4 columns</div>
            <div style={{ gridColumn: "span 4", background: "var(--color-maroon)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>4 columns</div>
            <div style={{ gridColumn: "span 4", background: "var(--color-maroon)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>4 columns</div>
            <div style={{ gridColumn: "span 3", background: "var(--color-black)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>3 columns</div>
            <div style={{ gridColumn: "span 3", background: "var(--color-black)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>3 columns</div>
            <div style={{ gridColumn: "span 3", background: "var(--color-black)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>3 columns</div>
            <div style={{ gridColumn: "span 3", background: "var(--color-black)", color: "var(--color-white)", padding: "1rem", textAlign: "center" }}>3 columns</div>
          </div>
        </div>
      </section>

      {/* Banned Patterns Check */}
      <section style={{ marginBottom: "var(--section-space)" }}>
        <h2 className="h2" style={{ marginBottom: "2rem" }}>Banned Patterns (Should Not Appear)</h2>
        <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", lineHeight: "2" }}>
          <li>No border-radius &gt; 0 anywhere</li>
          <li>No box-shadow, glow, gradient or blur decoration</li>
          <li>No pill badges or chips</li>
          <li>No cards unless genuinely repeated collection</li>
          <li>No decorative icons</li>
          <li>No accent colors beyond maroon, black, white, paper</li>
          <li>No soft colored borders</li>
        </ul>
      </section>
    </main>
  );
}

function ColorSwatch({ name, value }: { name: string; value: string }) {
  const isDark = ["#6E1423", "#4A0D18", "#111010"].includes(value) || value.startsWith("rgba(17");
  return (
    <div style={{ border: "1px solid var(--color-hairline)", overflow: "hidden" }}>
      <div style={{ width: "100%", height: "80px", background: value }} />
      <div style={{ padding: "0.75rem", fontSize: "0.75rem", fontFamily: "monospace", background: isDark ? "#111" : "white", color: isDark ? "white" : "#111" }}>
        <div style={{ fontWeight: 500 }}>{name}</div>
        <div>{value}</div>
      </div>
    </div>
  );
}

function TypeSample({ label, className, text, style }: { label: string; className: string; text: string; style?: React.CSSProperties }) {
  return (
    <div>
      <div style={{ fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem", color: "var(--color-ink-muted)" }}>{label}</div>
      <div className={className} style={style}>{text}</div>
    </div>
  );
}

function FontSample({ name, className, text }: { name: string; className: string; text: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
      <span style={{ fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-ink-muted)", minWidth: "180px" }}>{name}</span>
      <div className={className} style={{ fontSize: "1.5rem", flex: 1, minWidth: "300px" }}>{text}</div>
    </div>
  );
}
