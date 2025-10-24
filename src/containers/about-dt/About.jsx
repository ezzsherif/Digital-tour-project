import React from 'react';
import Feature from '../../components/feature/Feature';
import './About.css';

const About = () => {
  return (
    <div className="gpt3__whatgpt3 section__margin" id="">
    <div className="gpt3__whatgpt3-feature">
      <Feature title="What Digtial Tour" text="A Digital Tour is the best way to build your business because we offer you the best services at the best prices." />
    </div>
    <div className="gpt3__whatgpt3-heading">
      <h1 className="gradient__text">The possibilities are beyond your imagination</h1>
      <p>Explore the Library</p>
    </div>
    <div className="gpt3__whatgpt3-container">
      <Feature title="Web Development" text="We so opinion friends me message as delight. Whole front do of plate heard oh ought." />
      <Feature title="E-commerce system" text="At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments b" />
      <Feature title="Graffic Design" text="At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments b" />
    </div>
  </div>
  )
}

export default About