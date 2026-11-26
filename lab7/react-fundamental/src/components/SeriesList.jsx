import Series from './Series.jsx';
import { series } from '../data.js';

function SeriesList() {
  return (
    <>
    <h1>Series List are : total {series.length} Series </h1>
    
    {series.map((item) =>(
        <Series{...item}/>
    ))}
    </>
  )
}

export default SeriesList