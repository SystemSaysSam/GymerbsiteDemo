import './membership.css'

export function Membership() {
    return (
        <section id="membership">
            <div className="membership-section">
                <div className="membership-header">
                    <p className="membership-tag">Choose Your Plan</p>
                    <h2 className="membership-title">Unlock Your Potential</h2>
                    <p className="membership-subtitle">No contracts. Cancel anytime. Start today.</p>
                </div>

                <div className="membership-cards">

                    {/* PLAN 1 */}
                    <div className="plan-card">
                        <div className="plan-top">
                            <p className="plan-label">Starter</p>
                            <h3 className="plan-name">IRON CORE</h3>
                            <div className="plan-price">
                                <span className="price-amount">₹999</span>
                                <span className="price-period">/month</span>
                            </div>
                        </div>
                        <ul className="plan-features">
                            <li>✓ 8-hour daily gym access</li>
                            <li>✓ 1 hour with certified trainer/week</li>
                            <li>✓ Access to cardio deck</li>
                            <li>✓ Locker room access</li>
                            <li className="disabled">✗ Personalised workout plan</li>
                            <li className="disabled">✗ Nutrition guidance</li>
                            <li className="disabled">✗ 24/7 access</li>
                        </ul>
                        <button className="plan-cta plan-cta--basic">Join Iron Core</button>
                    </div>

                    {/* PLAN 2 — POPULAR */}
                    <div className="plan-card plan-card--featured">
                        <div className="plan-badge">Most Popular</div>
                        <div className="plan-top">
                            <p className="plan-label">Performance</p>
                            <h3 className="plan-name">PULSE PRO</h3>
                            <div className="plan-price">
                                <span className="price-amount">₹1,999</span>
                                <span className="price-period">/month</span>
                            </div>
                        </div>
                        <ul className="plan-features">
                            <li>✓ 16-hour daily gym access</li>
                            <li>✓ 3 hours with certified trainer/week</li>
                            <li>✓ Personalised workout plan</li>
                            <li>✓ Access to all equipment</li>
                            <li>✓ Locker room + towel service</li>
                            <li>✓ Nutrition guidance</li>
                            <li className="disabled">✗ 24/7 access</li>
                        </ul>
                        <button className="plan-cta plan-cta--featured">Join Pulse Pro</button>
                    </div>

                    {/* PLAN 3 */}
                    <div className="plan-card">
                        <div className="plan-top">
                            <p className="plan-label">Elite</p>
                            <h3 className="plan-name">APEX UNLIMITED</h3>
                            <div className="plan-price">
                                <span className="price-amount">₹3,499</span>
                                <span className="price-period">/month</span>
                            </div>
                        </div>
                        <ul className="plan-features">
                            <li>✓ 24/7 unlimited gym access</li>
                            <li>✓ Dedicated personal trainer daily</li>
                            <li>✓ Fully personalised workout plan</li>
                            <li>✓ 1-on-1 nutrition coaching</li>
                            <li>✓ Priority equipment booking</li>
                            <li>✓ Monthly body composition analysis</li>
                            <li>✓ Guest pass (2/month)</li>
                        </ul>
                        <button className="plan-cta plan-cta--elite">Join Apex Unlimited</button>
                    </div>

                </div>
            </div>
        </section>
    )
}