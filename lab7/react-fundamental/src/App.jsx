//function must return single element 
// <> </> : fragment is used to group multiple elements
// compnent - any js function returns html directly
// component can be called as html tag
// the tag must closed
// component first character must be capital

import BookList from "./components/BookList";



export default function App() {
  

return (
   <>
    <h1>Hello React</h1>
    <BookList />
  </>
);
}

App();