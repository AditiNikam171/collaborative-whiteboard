import React, { Component } from "react";
import Board from "../board/Board";
import "./style.css";

class Container extends Component {
  constructor(props) {
    super(props);

    this.state = {
      color: "#000000",
      size: "5"
    };
  }

  changeColor = (e) => {
    this.setState({ color: e.target.value });
  };

  changeSize = (e) => {
    this.setState({ size: e.target.value });
  };

  render() {
    return (
      <div className="container">
        <div className="tools-section">
          <div className="color-picker-container">
            Select Brush Color :
            <input
              type="color"
              value={this.state.color}
              onChange={this.changeColor}
            />
          </div>

          <div className="brushsize-container">
            Select Brush Size :
            <select value={this.state.size} onChange={this.changeSize}>
              <option>5</option>
              <option>10</option>
              <option>15</option>
              <option>20</option>
              <option>25</option>
              <option>30</option>
            </select>
          </div>
        </div>

        <div className="board-container">
          <Board color={this.state.color} size={this.state.size} />
        </div>
      </div>
    );
  }
}

export default Container;
