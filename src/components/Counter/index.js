import {Component} from 'react'

import {v4 as uuidV4} from 'uuid'

import Characters from '../Characters'

import './index.css'

class Counter extends Component {
  state = {nameInput: '', CharacterList: []}

  onChangeInput = event => {
    this.setState({nameInput: event.target.value})
  }

  submitButton = event => {
    event.preventDefault()
    const {nameInput} = this.state
    const count = nameInput.length
    const newCharacterCounter = {
      id: uuidV4(),
      name: nameInput,
      count,
    }
    this.setState(prevState => ({
      nameInput: '',
      CharacterList: [...prevState.CharacterList, newCharacterCounter],
    }))
  }

  render() {
    const {CharacterList, nameInput} = this.state
    const countLength = CharacterList.length
    return (
      <div className="app-container">
        <div className="characters-count-card">
          <div className="counts-card">
            <h1 className="heading">Count the characters like a Boss...</h1>
            <ul className="ul-counter">
              {countLength > 0 ? (
                CharacterList.map(each => (
                  <Characters Details={each} key={each.id} />
                ))
              ) : (
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
                  className="image"
                  alt="no user inputs"
                />
              )}
            </ul>
          </div>
          <div className="characters-input-card">
            <h1 className="characters-heading">Character Counter</h1>
            <form className="input-card" onSubmit={this.submitButton}>
              <input
                className="input"
                type="text"
                value={nameInput}
                placeholder="Enter the Characters here"
                onChange={this.onChangeInput}
              />
              <button className="button" type="submit">
                Add
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default Counter
