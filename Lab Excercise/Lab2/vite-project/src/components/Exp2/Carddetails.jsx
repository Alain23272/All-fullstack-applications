import  { Component } from 'react'
import '/src/Carddetails.css'

export class Carddetails extends Component {
  render() {
    return (
        <div class="container">
        <div class="header">
            <div class="heading">Welcome to KL University</div>
            <div class="menu">
                <span>Home</span>
                <span>About</span>
                <span>Portfolio</span>
                <span>Login</span>
            </div>
        </div>
        <div class="card1">
            <div class="plogo">
                <img src="../images/impg1.jpg" alt="logo" />
            </div>
            <div class="pdetails">
                <div class="pname">Product Name - HP</div>
                <div class="pother">
                    <p>Product Description</p>
                    <p>Rs 30000</p>
                    <p>Year of Manufacture - 2024</p>
                </div>
            </div>
        </div>
        <div class="card2">
            <div class="plogo">
                <img src="../images/impg1.jpg" alt="logo" />
            </div>
            <div class="pdetails">
                <div class="pname">Product Name - Dell</div>
                <div class="pother">
                    <p>Product Description</p>
                    <p>Rs 40000</p>
                    <p>Year of Manufacture - 2023</p>
                </div>
            </div>
        </div>
        <div class="footer">
            <div class="icon">
                <img src="../images/img2.jpeg" alt="Facebook" />
            </div>
            <div class="icon">
                <img src="../images/img3.jpeg" alt="Twitter" />
            </div>
           
        </div>
    </div>
    
    )
  }
}

export default Carddetails