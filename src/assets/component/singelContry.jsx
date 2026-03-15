import { useState } from 'react';
import './countrys.css'

const SingelContry = ({country,handelVisitedCountry,handelFlag}) => {
    // console.log(country)
    const {name,flags,population,area,languages,region}=country;
    const flag=flags.flags;

    const [visited,setVisited]=useState(false);
    const handelClick=()=>{
        //1st system
        // if(visited){
        //     setVisited(false);
        // }
        // else{
        //     setVisited(true)
        // }

        //2nd system
        // setVisited(visited ? false : true );

        //3rd system
        setVisited(!visited);
        handelVisitedCountry(country);
    }
    return (
        <div className={`single ${visited && 'single-visited'}`}>
            <img src={flag.png} alt={flag.alt} />
            <div className='text'>
            <h3>Country : {name.common}</h3>
            <p>Pooulation : {population.population}</p>
            <p>Area : {area.area} skm - {area.area >300000 ? 'Big country' : 'Small country'}</p>
            <p>Region : {region.region}</p>
            <p>Language : {languages.nor}</p>
            <button onClick={handelClick}>{visited ? 'Vidited' : 'Not Visited'}</button>
            <button onClick={()=>{handelFlag(flag.png)}}>Add a Flag</button>
            </div>
        </div>
    );
};

export default SingelContry;