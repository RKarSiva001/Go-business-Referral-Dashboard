import { useState } from 'react'
import './ShareReferral.css'

const ShareReferral = ({ referral }) => {
  const [linkCopied, setLinkCopied] = useState(false)
  const [codeCopied, setCodeCopied] = useState(false)

  if (!referral) return null

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(referral.link)
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 1500)
  }

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(referral.code)
    setCodeCopied(true)
    setTimeout(() => setCodeCopied(false), 1500)
  }

  return (
    <section
      className="share-referral-section"
      role="region"
      aria-label="Share referral"
    >
      <h2 className="share-referral-title">Refer friends and earn more</h2>

      <div className="share-referral-grid">
        <div className="share-referral-field">
          <label htmlFor="referral-link">Your Referral Link</label>
          <div className="share-referral-input-row">
            <input
              id="referral-link"
              type="text"
              value={referral.link}
              readOnly
            />
            <button type="button" onClick={handleCopyLink}>
              {linkCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="share-referral-field">
          <label htmlFor="referral-code">Your Referral Code</label>
          <div className="share-referral-input-row">
            <input
              id="referral-code"
              type="text"
              value={referral.code}
              readOnly
            />
            <button type="button" onClick={handleCopyCode}>
              {codeCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShareReferral