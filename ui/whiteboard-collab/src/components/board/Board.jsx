import React, { Component } from "react";
import { io } from "socket.io-client";
import "./style.css";

class Board extends Component {
  socket = io("http://localhost:5000");
  timeout = null;
  isDrawing = false;
  ctx = null;

  componentDidMount() {
    this.initCanvas();
    this.listenSocket();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.color !== this.props.color) {
      this.ctx.strokeStyle = this.props.color;
    }
    if (prevProps.size !== this.props.size) {
      this.ctx.lineWidth = this.props.size;
    }
  }

  listenSocket = () => {
    this.socket.on("canvas-data", (data) => {
      if (this.isDrawing) return;

      const image = new Image();
      const canvas = document.getElementById("board");
      const ctx = canvas.getContext("2d");

      image.onload = () => {
        ctx.drawImage(image, 0, 0);
      };

      image.src = data;
    });
  };

  initCanvas = () => {
    const canvas = document.getElementById("board");
    this.ctx = canvas.getContext("2d");

    const sketch = document.getElementById("sketch");
    const style = getComputedStyle(sketch);

    canvas.width = parseInt(style.getPropertyValue("width"));
    canvas.height = parseInt(style.getPropertyValue("height"));

    const mouse = { x: 0, y: 0 };
    const lastMouse = { x: 0, y: 0 };

    canvas.addEventListener("mousemove", (e) => {
      lastMouse.x = mouse.x;
      lastMouse.y = mouse.y;

      mouse.x = e.offsetX;
      mouse.y = e.offsetY;
    });

    this.ctx.lineJoin = "round";
    this.ctx.lineCap = "round";
    this.ctx.strokeStyle = this.props.color;
    this.ctx.lineWidth = this.props.size;

    const onPaint = () => {
      this.ctx.beginPath();
      this.ctx.moveTo(lastMouse.x, lastMouse.y);
      this.ctx.lineTo(mouse.x, mouse.y);
      this.ctx.closePath();
      this.ctx.stroke();

      if (this.timeout) clearTimeout(this.timeout);

      this.timeout = setTimeout(() => {
        const base64ImageData = canvas.toDataURL("image/png");
        this.socket.emit("canvas-data", base64ImageData);
      }, 500);
    };

    canvas.addEventListener("mousedown", () => {
      this.isDrawing = true;
      canvas.addEventListener("mousemove", onPaint);
    });

    canvas.addEventListener("mouseup", () => {
      this.isDrawing = false;
      canvas.removeEventListener("mousemove", onPaint);
    });
  };

  render() {
    return (
      <div className="sketch" id="sketch">
        <canvas className="board" id="board"></canvas>
      </div>
    );
  }
}

export default Board;
