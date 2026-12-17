//function must retm single element
//<></> : fragments
//component 1st ch capital.  tag must be closed.  component can be called as html tag



// export default function App(){
//   const books = [
//   {
//     "name": "Atomic Habits",
//     "author": "James Clear",
//     "price": 499,
//     "rating": 4.8,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
//   },
//   {
//     "name": "The Alchemist",
//     "author": "Paulo Coelho",
//     "price": 299,
//     "rating": 4.6,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
//   },
//   {
//     "name": "Rich Dad Poor Dad",
//     "author": "Robert Kiyosaki",
//     "price": 399,
//     "rating": 4.5,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
//   },
//   {
//     "name": "The Psychology of Money",
//     "author": "Morgan Housel",
//     "price": 449,
//     "rating": 4.7,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
//   },
//   {
//     "name": "Ikigai",
//     "author": "Hector Garcia and Francesc Miralles",
//     "price": 350,
//     "rating": 4.4,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
//   },
//   {
//     "name": "Deep Work",
//     "author": "Cal Newport",
//     "price": 450,
//     "rating": 4.6,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
//   },
//   {
//     "name": "The Subtle Art of Not Giving a F*ck",
//     "author": "Mark Manson",
//     "price": 399,
//     "rating": 4.3,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9780062641540-L.jpg"
//   },
//   {
//     "name": "Can't Hurt Me",
//     "author": "David Goggins",
//     "price": 499,
//     "rating": 4.7,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg"
//   },
//   {
//     "name": "Think and Grow Rich",
//     "author": "Napoleon Hill",
//     "price": 299,
//     "rating": 4.5,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg"
//   },
//   {
//     "name": "The 5 AM Club",
//     "author": "Robin Sharma",
//     "price": 450,
//     "rating": 4.4,
//     "imageUrl": "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg"
//     }
//   ]
// }
//   return(
//     <><h1>hello react</h1>
//     <Hello name="Let us C" price="355" author="yashwant katiyar"/>
//     {/*<Hello/> */}
//     {/*<Hello/> */}
//     <Hello {...books[0]}/>{//any no of data or post can be displayed with this
//       books.map((item)=><Hello{...item}/>)
//     }
//     </>
//   );
// }
// import { useState } from "react";

// function MyButton({ onClick }) {
//   return <button onClick={onClick}>Click</button>;
// }

// export default function App() {
//   const [counter, setCounter] = useState(10);

//   function handleClick() {
//     setCounter(prev => prev + 1);
//   }
//   return (
//     <>
//       <h1>Hello React</h1>
//       <h2>Counter: {counter}</h2>

//       <MyButton onClick={handleClick} />
//       <MyButton onClick={handleClick} />
//       <MyButton onClick={handleClick} />
//       <MyButton onClick={handleClick} />
//     </>
//   );
// }

import Products from "./components/Products";

export default function App() {
  return (
    <>
      <Products />
    </>
  );
}