export default function Book(args){//component=>any js funcn returns html directly
  return(
    <>
    <h1>{args.name}</h1>
    <img src={args.imageUrl} alt={args.name} style={{height:"100px"}}/>
    <h2>{args.price}</h2>
    <h3>{args.author}</h3>
    <h4>{args.rating}</h4>
    {/* //red line=linting(es.lint) */}
    </>
  );
}