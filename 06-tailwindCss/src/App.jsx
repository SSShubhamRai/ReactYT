import React from "react";
import Section1 from "./Components/Section1/Section1";
import Section2 from "./Components/Section2/Section2";

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi, cumque! A quidem ut eveniet. Repellendus!',
      tag: "Satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661629259850-9a893425f1f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fG1vZGVsfGVufDB8fDB8fHww",
      intro: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi vel saepe, placeat quisquam voluptates enim.',
      tag: "Underserved",
    },
    {
      img: "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1vZGVsfGVufDB8fDB8fHww",
      intro: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi aperiam, ipsa impedit dolor commodi sint.',
      tag: "Underbanked",
    },
  ];
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
