import { useState } from 'react'
import './App.css'

function MyButton() {
  const [counter, setCounter] = useState(0);  
  function updateCounter() {
    setCounter(counter + 1);
  }

  return (
    <button className='counter' onClick={updateCounter}>Number of times clicked: {counter} </button>
  )
}

function App() {
  const products = [
    { name: 'Macbook Pro', id: 1},
    { name: 'ROG Zephyrus', id: 2},
    { name: 'Lenovo Legion', id: 3},
    { name: 'Blade 16', id: 4},
    { name: 'Nebula Note', id: 5}
  ];

  const productList = products.map(product =>
    <li key={product.id}>
      {product.name}
    </li>
  );

  return (
    <>
      <h1>React with Javascript</h1>
      {productList}
      <MyButton />
      <MyButton />
      <MyButton />
      <MyButton />
    </>
  )
}

export default App
