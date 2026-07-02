

//let count=0

function App() {
  return (
    <div>
      <h1>Keeping Component Pure in React Js</h1>
      <Cup guest={1}/>
      <Cup guest={3}/>
    </div>
  );
}

// const Counter = ({ count }) => {
//   return <h1>Counter {count}</h1>;
// };


const Cup = ({guest}) => {
  let count = guest;
  return(
    <h1>We have {count} guest and we have to make {count} cup of tea</h1>
  )
}

export default App;
