import './whyjoinus.css'
import { TbCheck, TbX } from 'react-icons/tb'

const features = [
    { feature: '24/7 Access',                pulse: true,  others: false },
    { feature: 'Personal Trainer Included',  pulse: true,  others: false },
    { feature: 'Nutrition Guidance',         pulse: true,  others: false },
    { feature: 'Modern Equipment',           pulse: true,  others: true  },
    { feature: 'Locker Room & Shower',       pulse: true,  others: true  },
    { feature: 'Group Classes',              pulse: true,  others: true  },
    { feature: 'Body Composition Analysis',  pulse: true,  others: false },
    { feature: 'Guest Passes',               pulse: true,  others: false },
    { feature: 'Certified Coaches',          pulse: true,  others: true  },
    { feature: 'Free Trial Available',       pulse: true,  others: false },
]

export function WhyJoinUs() {
    return (
        <>
        <section id="whyjoin"></section>
            <div className="whyjoin-section">

                <div className="whyjoin-header">
                    <p className="whyjoin-tag">The Pulse Difference</p>
                    <h2 className="whyjoin-title">Why Join Us?</h2>
                    <p className="whyjoin-subtitle">See how we stack up against the rest.</p>
                </div>

                <div className="whyjoin-table-wrap">
                    <table className="whyjoin-table">
                        <thead>
                            <tr>
                                <th className="col-feature">Feature</th>
                                <th className="col-pulse">
                                    <span className="pulse-badge">Pulse Fitness</span>
                                </th>
                                <th className="col-others">Other Gyms</th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((row, i) => (
                                <tr key={i} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
                                    <td className="col-feature">{row.feature}</td>
                                    <td className="col-pulse">
                                        {row.pulse
                                            ? <span className="icon-yes"><TbCheck /></span>
                                            : <span className="icon-no"><TbX /></span>
                                        }
                                    </td>
                                    <td className="col-others">
                                        {row.others
                                            ? <span className="icon-yes"><TbCheck /></span>
                                            : <span className="icon-no"><TbX /></span>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="whyjoin-cta">
    <p className="whyjoin-cta-text">Ready to make the switch?</p>
    <a href="/membership" className="whyjoin-cta-btn">Check Our Memberships</a>
</div>
            </div>
        </>
        
    )
    
}