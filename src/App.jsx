import Item from './Item';

function App(){

const name = "Yuna";

const items = [
'Item 1',
'Item 2',
'Item 3'
];

return(
<>

<h1>Hello, {name}!</h1>

<p>Welcome to React with JSX.</p>

<h2>My Items:</h2>

<ul>

{items.map((item,index)=>(

<Item
key={index}
name={item}
/>

))}

</ul>

</>
);

}

export default App;