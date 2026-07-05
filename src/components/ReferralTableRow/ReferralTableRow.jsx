import { useNavigate } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import { formatCurrency } from '../../utils/formatCurrency'
import './ReferralTableRow.css'

const ReferralTableRow = ({ referral }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/referral/${referral.id}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleClick()
    }
  }

  return (
    <tr
      className="referral-row"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
    >
      <td data-label="Name">{referral.name}</td>
      <td data-label="Service">{referral.serviceName}</td>
      <td data-label="Date">{formatDate(referral.date)}</td>
      <td data-label="Profit" className="referral-row-profit">
        {formatCurrency(referral.profit)}
      </td>
    </tr>
  )
}

export default ReferralTableRow