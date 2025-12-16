// Write your code here
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    title: '',
    date: '',
    appointmentsList: [],
    isStarredFilterActive: false,
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeDate = event => {
    this.setState({date: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state

    if (title.trim() !== '' && date.trim() !== '') {
      const newAppointment = {
        id: uuidv4(),
        title,
        date,
        isStarred: false,
      }

      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        title: '',
        date: '',
      }))
    }
  }

  toggleStar = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each => {
        if (each.id === id) {
          return {...each, isStarred: !each.isStarred}
        }
        return each
      }),
    }))
  }

  toggleStarredFilter = () => {
    this.setState(prevState => ({
      isStarredFilterActive: !prevState.isStarredFilterActive,
    }))
  }

  render() {
    const {title, date, appointmentsList, isStarredFilterActive} = this.state

    const filteredList = isStarredFilterActive
      ? appointmentsList.filter(each => each.isStarred)
      : appointmentsList

    return (
      <div className="appointments-app">
        <div className="appointments-container">
          <form className="form" onSubmit={this.onAddAppointment}>
            <h1 className="main-heading">Add Appointment</h1>
            <label htmlFor="title" className="label">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={this.onChangeTitle}
              className="input"
            />

            <label htmlFor="date" className="label">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={this.onChangeDate}
              className="input"
            />

            <button type="submit" className="add-button">
              Add
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
            alt="appointments"
            className="appointments-img"
          />
        </div>

        <hr className="separator" />

        <div className="appointments-list-header">
          <h1 className="main-heading">Appointments</h1>
          <button
            type="button"
            className={`starred-filter-button ${
              isStarredFilterActive ? 'active' : ''
            }`}
            onClick={this.toggleStarredFilter}
          >
            Starred
          </button>
        </div>

        <ul className="appointments-list">
          {filteredList.map(each => (
            <AppointmentItem
              key={each.id}
              appointmentDetails={each}
              toggleStar={this.toggleStar}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default Appointments
