/**
 * Embedded Google Maps frame and categorized nearby locations for PlotDetailsPage.
 */
export default function PlotLocationNearbySection({ plot }) {
  return (
    <div className="ls-detail-grid">
      <section className="ls-detail-card" aria-label="Location Map">
        <h2>Location</h2>
        <div className="ls-map-frame">
          <iframe
            title={`${plot.title} Google Map`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              plot.mapQuery || plot.location
            )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="ls-detail-card" aria-label="Nearby Locations">
        <h2>Nearby Locations</h2>
        <div className="ls-nearby-groups">
          <div>
            <h3>Schools</h3>
            <ul>
              {plot.nearby.schools.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Hospitals</h3>
            <ul>
              {plot.nearby.hospitals.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Transport</h3>
            <ul>
              {plot.nearby.transport.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
