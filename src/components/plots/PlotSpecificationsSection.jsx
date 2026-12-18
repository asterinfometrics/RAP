import { HiShieldCheck } from 'react-icons/hi2'

/**
 * Plot overview, dimensions, pricing, layout plan, road access, and approval documents.
 */
export default function PlotSpecificationsSection({ plot }) {
  return (
    <div className="ls-detail-grid">
      <section className="ls-detail-card" aria-label="Plot Overview">
        <h2>Plot Overview</h2>
        <p>{plot.overview}</p>
      </section>

      <section className="ls-detail-card" aria-label="Plot Specifications">
        <h2>Plot Specifications</h2>
        <dl className="ls-spec-list">
          <div>
            <dt>Length</dt>
            <dd>{plot.lengthFt} ft</dd>
          </div>
          <div>
            <dt>Width</dt>
            <dd>{plot.widthFt} ft</dd>
          </div>
          <div>
            <dt>Total Area</dt>
            <dd>{plot.areaSqFt.toLocaleString()} sq.ft</dd>
          </div>
          <div>
            <dt>Facing</dt>
            <dd>{plot.facing}</dd>
          </div>
        </dl>
      </section>

      <section className="ls-detail-card" aria-label="Price Details">
        <h2>Price Details</h2>
        <dl className="ls-spec-list">
          <div>
            <dt>Total Price</dt>
            <dd>{plot.priceLabel}</dd>
          </div>
          <div>
            <dt>Price per sq.ft</dt>
            <dd>₹{plot.pricePerSqFt.toLocaleString()} / sq.ft</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>{plot.availability}</dd>
          </div>
        </dl>
      </section>

      <section className="ls-detail-card" aria-label="Layout Plan">
        <h2>Layout Plan</h2>
        <dl className="ls-spec-list">
          <div>
            <dt>Layout Name</dt>
            <dd>{plot.layoutName}</dd>
          </div>
          <div>
            <dt>Plot Number</dt>
            <dd>{plot.plotNumber}</dd>
          </div>
          <div>
            <dt>Total Plots in Layout</dt>
            <dd>{plot.totalPlotsInLayout} Plots</dd>
          </div>
        </dl>
      </section>

      <section className="ls-detail-card" aria-label="Road Details">
        <h2>Road Details</h2>
        <dl className="ls-spec-list">
          <div>
            <dt>Road Width</dt>
            <dd>{plot.roadWidth}</dd>
          </div>
          <div>
            <dt>Access</dt>
            <dd>{plot.roadAccess}</dd>
          </div>
          <div>
            <dt>Corner Plot</dt>
            <dd>{plot.cornerPlot ? 'Yes' : 'No'}</dd>
          </div>
        </dl>
      </section>

      <section className="ls-detail-card" aria-label="Approval Details">
        <h2>Approval Details ({plot.approvalType})</h2>
        <ul className="ls-doc-list">
          {plot.approvalDocs.map((doc) => (
            <li key={doc}>
              <HiShieldCheck aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
