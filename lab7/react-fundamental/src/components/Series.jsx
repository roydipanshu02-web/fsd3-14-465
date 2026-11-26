export default function Series(args){
    return(
        <>
        <h1>{args.name}</h1>
        <img src={args.imageUrl} alt={args.name} style={{heigth:"666px",width:"757px"}}/>
        <h2>Imdb:{args.imdbRating}</h2>
        <h3>Director:{args.director}</h3>
        </>
    );
}