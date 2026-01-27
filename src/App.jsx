import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css';


export default class App extends Component {
  constructor(){
    super();
    this.state={courses:[
      {name:"Data Structure and Algorithms", duration:" 40 hrs", price:" Rs.599",img:"1.jpeg"},
      {name:"Web Development", duration:" 50 hrs", price:" Rs.899",img:"2.jpg"},
      {name:"Machine Learning", duration:" 60 hrs", price:" Rs.499",img:"3.png"},
      {name:"React JS", duration:" 70 hrs", price:" Rs.999",img:"image.png"},
    ]
  };
}
  render() {
    return (
      <div>
        <div className='app'>
          <div className='header'>
            <h2>Course Catalog</h2>
            <h3>2500032620- Yuna</h3>
      </div>
      <div className='section'>
        {this.state.courses.map((data)=>(
          <CourseCard data={data}/>
        ))}
      </div>
      <div className='footer'>
        <h3>©️ KL University</h3>
      </div>
      </div>
      </div>
    )
  }
}