//function must return single element 
// <> </> : fragment is used to group multiple elements
// compnent - any js function returns html directly
// component can be called as html tag
// the tag must closed
// component first character must be capital
function Hello(args){
  return(
    <>
     <h1>{args.name}</h1>
     <img src={args.imageUrl} alt={args.name} style={{height:"666px",width:"757px"}}/>
     <h2>Rs.{args.price}</h2>
     <h3>Author {args.author}</h3>
     <h4>Rating {args.rating}</h4>
     </>
  );
}


export default function App() {
  const books = [
  {
    "name": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 12.99,
    "rating": 4.4,
    "imageUrl": "https://images.unsplash.com/photo-1544947950-fa07a98d237f"
  },
  {
    "name": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "price": 10.99,
    "rating": 4.8,
    "imageUrl": "https://images.unsplash.com/photo-1512820790803-83ca734da794"
  },
  {
    "name": "1984",
    "author": "George Orwell",
    "price": 11.49,
    "rating": 4.7,
    "imageUrl": "https://images.unsplash.com/photo-1495446815901-a7297e633e8d"
  },
  {
    "name": "Pride and Prejudice",
    "author": "Jane Austen",
    "price": 9.99,
    "rating": 4.6,
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da"
  },
  {
    "name": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 14.99,
    "rating": 4.8,
    "imageUrl": "https://images.unsplash.com/photo-1516979187457-637abb4f9353"
  },
  {
    "name": "The Catcher in the Rye",
    "author": "J.D. Salinger",
    "price": 10.49,
    "rating": 4.1,
    "imageUrl": "https://images.unsplash.com/photo-1519682337058-a94d519337bc"
  },
  {
    "name": "Brave New World",
    "author": "Aldous Huxley",
    "price": 13.25,
    "rating": 4.5,
    "imageUrl": "https://images.unsplash.com/photo-1507842217343-583bb7270b66"
  },
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 15.99,
    "rating": 4.7,
    "imageUrl": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570"
  },
  {
    "name": "Sapiens",
    "author": "Yuval Noah Harari",
    "price": 18.99,
    "rating": 4.8,
    "imageUrl": "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 16.99,
    "rating": 4.9,
    "imageUrl": "https://images.unsplash.com/photo-1511108690759-009324a90311"
  }
]

return (
   <div>
    <h1>Hello React</h1>
    <Hello name="Let us C" price="355" author="Yashwant Kanitkar" />
    <Hello name="Grave of The Fireflies" price="299" author="Hosinoko"/>
    <Hello {...books[0]}/>
    {
      books.map((item)=><Hello {...item}/>)
    }
   </div>
);
}

App();