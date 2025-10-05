// Write your code here

import './index.css'

import {Component} from 'react'

class Speedometer extends Component {
  state = {speed: 0}

  onIncrement = () => {
    this.setState(prevState => {
      const {speed} = prevState
      if (speed < 200) {
        return {speed: speed + 10}
      }
      return null
    })
  }

  onDecrement = () => {
    this.setState(prevState => {
      const {speed} = prevState
      if (speed > 0) {
        return {speed: speed - 10}
      }
      return null
    })
  }

  render() {
    const {speed} = this.state
    return (
      <div className="speed-main-container">
        <h1 className="main-speedometer-heading"> SPEEDOMETER</h1>
        <img
          className="image"
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="speedometer-img"
        />
        <h1 className="count-description">Speed is {speed}mph</h1>
        <p className="min-max-description">
          Min Limit is 0mph, Max Limit is 200mph
        </p>
        <div>
          <button
            onClick={this.onIncrement}
            className="acc-button"
            type="button"
          >
            Accelerate
          </button>
          <button
            onClick={this.onDecrement}
            className="brake-button"
            type="button"
          >
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
