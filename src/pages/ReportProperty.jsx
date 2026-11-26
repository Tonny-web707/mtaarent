
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ReportProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReport(event) {
    event.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:3001/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            propertyId: id,
            reason,
            details,
            status: "Pending",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit report");
      }

      alert("Your report has been submitted successfully!");

      navigate(`/properties/${id}`);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="form-page">
      <h1>Report Suspicious Listing</h1>

      <p>
        Help us keep MtaaRent safe by reporting
        suspicious property listings.
      </p>

      <form onSubmit={handleReport}>
        <label>Reason for reporting</label>

        <select
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          required
        >
          <option value="">Select a reason</option>
          <option value="Fake photographs">
            Fake photographs
          </option>
          <option value="Incorrect rental price">
            Incorrect rental price
          </option>
          <option value="Suspicious landlord">
            Suspicious landlord
          </option>
          <option value="Already occupied">
            Already occupied
          </option>
          <option value="Possible scam">
            Possible scam
          </option>
        </select>

        <label>Additional information</label>

        <textarea
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Explain why this listing is suspicious..."
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Report"}
        </button>
      </form>
    </section>
  );
}

export default ReportProperty;
