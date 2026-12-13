export function FindInfo() {
  return (
    <>
<section className="compat-section">

    <h2>Blood Compatibility Chart</h2>
    <p className="section-description">Know which blood type can donate to and receive from.</p>

    <div className="compat-table-wrap">
        <table className="compat-table">
            <thead>
                <tr>
                    <th>Blood Group</th>
                    <th>Can Donate To</th>
                    <th>Can Receive From</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>O-</td>
                    <td>All Blood Groups</td>
                    <td>O-</td>
                </tr>
                <tr>
                    <td>O+</td>
                    <td>O+, A+, B+, AB+</td>
                    <td>O+, O-</td>
                </tr>
                <tr>
                    <td>A-</td>
                    <td>A-, A+, AB-, AB+</td>
                    <td>A-, O-</td>
                </tr>
                <tr>
                    <td>A+</td>
                    <td>A+, AB+</td>
                    <td>A+, A-, O+, O-</td>
                </tr>
                <tr>
                    <td>B-</td>
                    <td>B-, B+, AB-, AB+</td>
                    <td>B-, O-</td>
                </tr>
                <tr>
                    <td>B+</td>
                    <td>B+, AB+</td>
                    <td>B+, B-, O+, O-</td>
                </tr>
                <tr>
                    <td>AB-</td>
                    <td>AB-, AB+</td>
                    <td>A-, B-, AB-, O-</td>
                </tr>
                <tr>
                    <td>AB+</td>
                    <td>AB+</td>
                    <td>All Blood Groups</td>
                </tr>
            </tbody>
        </table>
    </div>

</section>
<section className="bank-section">

    <h2>Blood Banks Near You</h2>
    <p className="section-description">Find verified blood banks in your area.</p>

    <div className="bank-cards">

        <div className="bank-card">
            <h3>🏥 PGI Blood Bank</h3>
            <p>📍 Sector 12, Chandigarh</p>
            <p>🕐 Open 24 Hours</p>
            <p className="bank-phone">📞 0172-2746018</p>
        </div>

        <div className="bank-card">
            <h3>🏥 GMCH Blood Bank</h3>
            <p>📍 Sector 32, Chandigarh</p>
            <p>🕐 8:00 AM – 8:00 PM</p>
            <p className="bank-phone">📞 0172-2665253</p>
        </div>

        <div className="bank-card">
            <h3>🏥 Red Cross Blood Bank</h3>
            <p>📍 Sector 16, Chandigarh</p>
            <p>🕐 9:00 AM – 5:00 PM</p>
            <p className="bank-phone">📞 0172-2700069</p>
        </div>

    </div>

</section>
    </>
  );
}

export function Eligibility() {
  return (
    <>
<section className="eligibility-section">
        <div className="eligibility-card">
            <h3> Are You Eligible to Donate?</h3>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>Age between 18 – 65 years</span>
            </div>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>Weight above 45 kg</span>
            </div>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>No tattoo or piercing in the last 6 months</span>
            </div>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>Not pregnant or breastfeeding</span>
            </div>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>No serious medical conditions</span>
            </div>

            <div className="eligibility-item">
                <span className="check">✓</span>
                <span>Hemoglobin level above 12.5 g/dL</span>
            </div>
        </div>
    </section>
    </>
  );
}

export function WhyDonate() {
  return (
    <>
<section className="info-section">
        <h2>Why Donate Blood?</h2>
        <p className="section-description">A few minutes of your time can mean a lifetime for someone else.</p>

        <div className="info-cards">

            <div className="info-card">
                <div className="icon">🩸</div>
                <h3>Save 3 Lives</h3>
                <p>One blood donation can save up to 3 lives. Your single donation is split into red cells, plasma, and
                    platelets.</p>
            </div>

            <div className="info-card">
                <div className="icon">⏱️</div>
                <h3>Takes Only 15 Minutes</h3>
                <p>The actual blood donation process takes just 10–15 minutes. It's quick, safe, and supervised by
                    professionals.</p>
            </div>

            <div className="info-card">
                <div className="icon">🔄</div>
                <h3>Blood Regenerates</h3>
                <p>Your body replaces the donated blood within 24–48 hours. You'll be back to normal in no time.</p>
            </div>

        </div>
    </section>
    </>
  );
}

