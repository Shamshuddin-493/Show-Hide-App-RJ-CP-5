// Write your code here
import {Component} from 'react'

import './index.css'

class ShowHide extends Component {
  state = {showBtn: false, hideBtn: false}

  firstnamebtn = () => {
    this.setState(prevState => ({
      showBtn: !prevState.showBtn,
    }))
  }

  lastnamebtn = () => {
    this.setState(prevState => ({
      hideBtn: !prevState.hideBtn,
    }))
  }

  render() {
    const {showBtn, hideBtn} = this.state
    let authbtn
    let authbtn1
    if (showBtn === true) {
      authbtn = <p className="name">Joe</p>
    }
    if (hideBtn === true) {
      authbtn1 = <p className="name">Jonas</p>
    }
    return (
      <div>
        <h1>Show/Hide</h1>
        <div className="btn-cntnr">
          <div>
            <button onClick={this.firstnamebtn} type="button">
              Show/Hide Firstname
            </button>
            {authbtn}
          </div>
          <div>
            <button onClick={this.lastnamebtn} type="button">
              Show/Hide Lastname
            </button>
            {authbtn1}
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
