// Write your code here
import {Component} from 'react'
import './index.css'

const headsImage = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const tailsImage = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {
    tossResultImage: headsImage,
    headsCount: 0,
    tailsCount: 0,
  }

  onTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)
    if (tossResult === 0) {
      this.setState(prevState => ({
        tossResultImage: headsImage,
        headsCount: prevState.headsCount + 1,
      }))
    } else {
      this.setState(prevState => ({
        tossResultImage: tailsImage,
        tailsCount: prevState.tailsCount + 1,
      }))
    }
  }

  render() {
    const {tossResultImage, headsCount, tailsCount} = this.state
    const total = headsCount + tailsCount

    return (
      <div className="coin-toss-container">
        <h1 className="heading">Coin Toss Game</h1>
        <p className="description">Heads (or) Tails</p>
        <img src={tossResultImage} alt="toss result" className="coin-image" />
        <button type="button" onClick={this.onTossCoin} className="toss-button">
          Toss Coin
        </button>
        <div className="result-counts">
          <p>Total: {total}</p>
          <p>Heads: {headsCount}</p>
          <p>Tails: {tailsCount}</p>
        </div>
      </div>
    )
  }
}

export default CoinToss
