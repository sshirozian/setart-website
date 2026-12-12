document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("intakeForm");
  if (!form) return;

  const INTAKE_EMAIL = "setartdesigns@gmail.com";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);

    const items = data.getAll("items");
    const other = data.get("itemsOther");
    if (other) items.push(`Other: ${other}`);

    const lines = [
      "LIVE EMBROIDERY EVENT INTAKE",
      "",
      "Client Information",
      `Client Name: ${data.get("clientName") || ""}`,
      `Organization: ${data.get("organization") || ""}`,
      `Email: ${data.get("email") || ""}`,
      `Phone: ${data.get("phone") || ""}`,
      "",
      "Event Details",
      `Event Name: ${data.get("eventName") || ""}`,
      `Event Date: ${data.get("eventDate") || ""}`,
      `Venue Name: ${data.get("venueName") || ""}`,
      `Venue Address: ${data.get("venueAddress") || ""}`,
      `Estimated Guest Count: ${data.get("guestCount") || ""}`,
      `Event Type: ${data.get("eventType") || ""}`,
      "",
      "Items to Be Embroidered",
      items.length ? items.join(", ") : "None specified",
      "",
      "Workspace Requirements",
      `Table provided by venue: ${data.get("tableProvided") || ""}`,
      `Electrical outlet available: ${data.get("outletAvailable") || ""}`,
      `Parking for equipment unloading: ${data.get("parkingAvailable") || ""}`,
      `Any stairs or access restrictions: ${data.get("accessRestrictions") || ""}`,
      "",
      "Additional Notes",
      data.get("notes") || "(none)",
    ];

    const subject = `Live Embroidery Event Intake - ${data.get("eventName") || data.get("clientName") || "New Inquiry"}`;
    const body = lines.join("\n");
    window.location.href = `mailto:${INTAKE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
