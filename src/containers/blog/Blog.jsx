import React from 'react';
import Article from '../../components/article/Article';
import { Screenshot_7, Screenshot_2,Screenshot_3,Screenshot_4,Screenshot_5 } from './import';
import './Blog.css';

const Blog = () => {
  return (
  <div className="gpt3__blog section__padding" id="projects">
  <div className="gpt3__blog-heading">
    <h1 className="gradient__text">A lot is happening, <br /> We are blogging about it.</h1>
  </div>
  <div className="gpt3__blog-container">
    <div className="gpt3__blog-container_groupA">
      <Article imgUrl={Screenshot_7} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />
    </div>
    <div className="gpt3__blog-container_groupB">
      <Article imgUrl={Screenshot_2} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />
      <Article imgUrl={Screenshot_3} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />
      <Article imgUrl={Screenshot_4} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />
      <Article imgUrl={Screenshot_5} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />
      <Article imgUrl={Screenshot_5} date="Sep 26, 2021" text="GPT-3 and Open  AI is the future. Let us exlore how it is?" />

    </div>
  </div>
</div>
  )
}

export default Blog