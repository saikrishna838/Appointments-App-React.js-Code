// Write your code here
import {format} from 'date-fns'
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, toggleStar} = props
  const {id, title, date, isStarred} = appointmentDetails

  const formattedDate = date ? format(new Date(date), 'dd MMMM yyyy, EEEE') : ''

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const onClickStar = () => {
    toggleStar(id)
  }

  return (
    <li className="appointment-item">
      <div className="appointment-info">
        <p className="title">{title}</p>
        <p className="date">{formattedDate}</p>
      </div>
      <button
        type="button"
        data-testid="star"
        className="star-button"
        onClick={onClickStar}
      >
        <img src={starImgUrl} alt="star" className="star-icon" />
      </button>
    </li>
  )
}

export default AppointmentItem
